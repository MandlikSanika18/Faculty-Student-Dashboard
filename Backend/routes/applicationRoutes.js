const express = require('express');
const router = express.Router();
const {
  apply,
  getStudentApplications,
  giveFeedback,
  getApplicationsForFaculty
} = require('../controllers/applicationController');
const authMiddleware = require('../middleware/auth');
const isStudent = require('../middleware/isStudent');
const upload = require("../middleware/upload");
const isFaculty = require('../middleware/isFaculty');

// Student applies
router.post('/:opportunityId/apply', authMiddleware,  upload.single("resume"),isStudent,apply);

// Student views their applications
router.get('/my', authMiddleware, getStudentApplications);

// Faculty views applications for an opportunity
router.get('/faculty/applications', authMiddleware, isFaculty, getApplicationsForFaculty);

// Faculty gives feedback
router.patch('/:applicationId/feedback', authMiddleware, giveFeedback);

module.exports = router;
