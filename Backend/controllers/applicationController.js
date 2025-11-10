const Application = require("../models/Application");
const Opportunity = require("../models/Opportunity");

const { createNotification } = require('./notificationController');

exports.apply = async (req, res) => {
  const { opportunityId } = req.params;

  try {
    const existingApplication = await Application.findOne({
      student: req.user.id,
      opportunity: opportunityId,
    });

    if (existingApplication) {
      return res.status(400).json({ message: "You have already applied for this opportunity." });
    }

    if (!req.file || !req.file.path) {
      return res.status(400).json({ message: "Resume file is required." });
    }

    const newApp = await Application.create({
      student: req.user.id,
      opportunity: opportunityId,
      resumeUrl: req.file.path,
    });

    await Opportunity.findByIdAndUpdate(opportunityId, {
      $push: { applicants: newApp._id },
    });

    // 🔔 Create notification
    await createNotification({
      recipient: req.user.id,
      type: 'new_opportunity',
      message: `You successfully applied for the opportunity.`,
    });

    res.status(201).json(newApp);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get Student Applications
exports.getStudentApplications = async (req, res) => {
  console.log("Fetching student applications for user:", req.user.id);
  try {
    const applications = await Application.find({
      student: req.user.id,
    }).populate("opportunity");
    res.json(applications);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Faculty Feedback on Application
exports.giveFeedback = async (req, res) => {
  try {
    const application = await Application.findByIdAndUpdate(
      req.params.applicationId,
      { feedback: req.body.feedback, status: req.body.status },
      { new: true }
    );

    // 🔔 Create notification for the student
    await createNotification({
      recipient: application.student,
      type: 'resume_feedback',
      message: `Feedback has been given for your application for "${application.opportunity}"`,
    });

    res.json(application);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.getApplicationsForFaculty = async (req, res) => {
  try {
    console.log("Fetching applications for faculty:", req.user.id);
    // 1. Find all opportunities posted by this faculty
    const opportunities = await Opportunity.find({
      postedBy: req.user.id,
    }).select("_id");

    const opportunityIds = opportunities.map((op) => op._id);

    // 2. Find all applications for those opportunities
    const applications = await Application.find({
      opportunity: { $in: opportunityIds },
    })
      .populate("student", "name email") // fetch student details
      .populate("opportunity", "title description"); // fetch opportunity details

    res.status(200).json(applications);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

// Update application status

exports.updateStatus = async (req, res) => {
  const { id } = req.params;
  const { status, feedback } = req.body;

  const statusMapping = {
    'accept': 'Selected',
    'reject': 'Rejected',
    'accepted': 'Selected',
    'rejected': 'Rejected',
    'pending': 'Applied',
    'under review': 'Under Review'
  };

  const backendStatus = statusMapping[status?.toLowerCase()];

  if (!backendStatus) return res.status(400).json({ error: "Invalid status value" });

  try {
    const application = await Application.findById(id);
    if (!application) return res.status(404).json({ error: "Application not found" });

    application.status = backendStatus;
    if (feedback !== undefined) application.feedback = feedback;
    await application.save();

    // 🔔 Notification for status update
    await createNotification({
      recipient: application.student,
      type: 'application_status',
      message: `Your application status has been updated to "${backendStatus}".`,
    });

    const updatedApplication = await Application.findById(id)
      .populate("student", "name email")
      .populate("opportunity", "title type company");

    res.json(updatedApplication);
  } catch (error) {
    res.status(500).json({ error: "Server error while updating application" });
  }
};
