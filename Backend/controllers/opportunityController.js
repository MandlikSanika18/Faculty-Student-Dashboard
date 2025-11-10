const Opportunity = require('../models/Opportunity');
const isFaculty = require('../middleware/isFaculty');

const cloudinary = require('cloudinary').v2;

exports.createOpportunity = async (req, res) => {
  try {
    let fileUrl = '';

    if (req.file) {
      // Upload PDF to Cloudinary
      const uploadResult = await cloudinary.uploader.upload(req.file.path, {
        resource_type: "raw", // allows PDF, DOCX, etc.
        folder: "opportunity_descriptions"
      });
      fileUrl = uploadResult.secure_url;
    }

    const skillsArray = req.body.skillsRequired
      ? req.body.skillsRequired.split(',').map(skill => skill.trim())
      : [];

    const opportunity = new Opportunity({
      ...req.body,
      description: fileUrl,
      skillsRequired: skillsArray,
      postedBy: req.user.id
    });

    await opportunity.save();
    res.status(201).json(opportunity);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get All Open Opportunities (Students)
exports.getAllOpen = async (req, res) => {
  try {
    const opportunities = await Opportunity.aggregate([
      {
        $match: { status: "Open" } // Filter only open opportunities
      },
      {
        $lookup: {
          from: "users", // collection name for postedBy
          localField: "postedBy",
          foreignField: "_id",
          as: "postedBy"
        }
      },
      {
        $unwind: "$postedBy" // Convert postedBy array into object
      },
      {
        $lookup: {
          from: "applications", // join with Application collection
          localField: "_id",
          foreignField: "opportunity",
          as: "applications"
        }
      },
      {
        $addFields: {
          applicationCount: { $size: "$applications" } // count applications
        }
      },
      {
        $project: {
          "postedBy.password": 0, // hide password if present
          applications: 0 // remove full application details from result
        }
      }
    ]);

    res.json(opportunities);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update Status (Filled/Open)
exports.updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const opportunity = await Opportunity.findByIdAndUpdate(id, { status: req.body.status }, { new: true });
    res.json(opportunity);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Reject all applications except selected ones
exports.rejectAllExceptSelected = async (req, res) => {
  try {
    const { opportunityId } = req.params;

    // Update all applications for this opportunity where status is NOT 'Selected'
    const result = await Application.updateMany(
      { opportunity: opportunityId, status: { $ne: 'Selected' } },
      { $set: { status: 'Rejected' } }
    );

    res.json({
      message: `Applications updated: ${result.modifiedCount} rejected`,
      modifiedCount: result.modifiedCount
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getOpportunitiesByFaculty = async (req, res) => {
  try {
    console.log("Fetching opportunities for faculty:", req.user);
    const facultyId = req.user.id; // assuming req.user is populated by authMiddleware

    const opportunities = await Opportunity.find({ postedBy: facultyId })
      .populate("postedBy", "name email" ) 
      .populate("applicants")  
      .sort({ createdAt: -1 });

    res.status(200).json(opportunities);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};