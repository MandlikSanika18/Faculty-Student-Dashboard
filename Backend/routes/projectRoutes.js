const express = require('express');
const router = express.Router();
const multer = require('multer');
const storage = multer.memoryStorage();
const {
  createProject,
  getProjects
} = require('../controllers/projectController');
const authMiddleware = require('../middleware/auth');
const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    // allow pdf, doc, docx, images
    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "image/jpeg",
      "image/png",
      "image/jpg",
    ];

    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Only PDF, DOC, DOCX, JPG, and PNG files are allowed"));
    }
  },
});

// Faculty posts project idea
router.post("/create", authMiddleware, upload.array("files"), createProject);

// All users can view project ideas
router.get('/all', authMiddleware, getProjects);

module.exports = router;
