const express = require('express');
const router = express.Router();
const isFaculty = require('../middleware/isFaculty');
const authMiddleware = require('../middleware/auth');
const upload = require("../middleware/upload");
const {
  createOpportunity,
  getAllOpen,
  updateStatus,
  getOpportunitiesByFaculty
} = require('../controllers/opportunityController');

// Faculty creates an opportunity
router.post('/create', authMiddleware,isFaculty,upload.single('description'),createOpportunity);

// Get all open opportunities (students)
router.get('/open', authMiddleware, getAllOpen);

// Faculty updates status
router.patch('/:id/status', authMiddleware, updateStatus);

router.get(
  "/faculty",
  authMiddleware,
  isFaculty,
  getOpportunitiesByFaculty
);

module.exports = router;
