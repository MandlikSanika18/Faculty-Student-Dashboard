const express = require('express');
const router = express.Router();
const {
  getNotifications,
  markAsSeen
} = require('../controllers/notificationController');
const authMiddleware = require('../middleware/auth');

// Get user's notifications
router.get('/', authMiddleware, getNotifications);

// Mark notification as seen
router.patch('/:id/seen', authMiddleware, markAsSeen);

module.exports = router;
