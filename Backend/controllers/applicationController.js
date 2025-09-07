const Application = require('../models/Application');
const Opportunity = require('../models/Opportunity');

exports.apply = async (req, res) => {
  const { opportunityId } = req.params;

  try {
    // Check duplicate
    const existingApplication = await Application.findOne({
      student: req.user.id,
      opportunity: opportunityId,
    });

    if (existingApplication) {
      return res.status(400).json({
        message: "You have already applied for this opportunity.",
      });
    }

    if (!req.file || !req.file.path) {
      return res.status(400).json({ message: "Resume file is required." });
    }

    // Create new application
    const newApp = new Application({
      student: req.user.id,
      opportunity: opportunityId,
      resumeUrl: req.file.path, // Cloudinary URL
    });

    await newApp.save();
    res.status(201).json(newApp);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// Get Student Applications
exports.getStudentApplications = async (req, res) => {
  try {
    const applications = await Application.find({ student: req.user.id }).populate('opportunity');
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
      {
        feedback: req.body.feedback,
        status: req.body.status,
      },
      { new: true }
    );
    res.json(application);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.getApplicationsForFaculty = async (req, res) => {
  try {
    console.log("Fetching applications for faculty:", req.user.id);
    // 1. Find all opportunities posted by this faculty
    const opportunities = await Opportunity.find({ postedBy: req.user.id }).select('_id');

    const opportunityIds = opportunities.map(op => op._id);

    // 2. Find all applications for those opportunities
    const applications = await Application.find({ opportunity: { $in: opportunityIds } })
      .populate('student', 'name email') // fetch student details
      .populate('opportunity', 'title description'); // fetch opportunity details

    res.status(200).json(applications);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};