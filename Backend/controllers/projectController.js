const Project = require('../models/Project');
const cloudinary = require('../config/cloudinary');


exports.createProject = async (req, res) => {
  try {
    const { title, description, technologies } = req.body;

    let resourceLinks = [];

    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        // Wrap cloudinary upload in a Promise
        const uploadPromise = new Promise((resolve, reject) => {
          const stream = cloudinary.uploader.upload_stream(
            {
              folder: "projects", // optional: keep files organized
              resource_type: "auto", // auto-detects pdf, docs, images, etc.
              public_id: file.originalname.split(".")[0], // save with filename
              use_filename: true,
              unique_filename: true,
            },
            (error, result) => {
              if (error) reject(error);
              else resolve(result.secure_url);
            }
          );
          stream.end(file.buffer);
        });

        const url = await uploadPromise;
        resourceLinks.push(url);
      }
    }

    const newProject = new Project({
      title,
      description,
      technologies: technologies
        ? technologies.split(",").map((t) => t.trim())
        : [],
      postedBy: req.user.id,
      resources: resourceLinks,
    });

    await newProject.save();
    res.status(201).json(newProject);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all projects
exports.getProjects = async (req, res) => {
  try {
    const projects = await Project.find()
      .populate("postedBy", "name email role") // get faculty info
      .sort({ createdAt: -1 });
    res.json(projects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

