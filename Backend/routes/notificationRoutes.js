const express = require('express');
const router = express.Router();
const {
  getNotifications,
  markAsSeen
} = require('../controllers/notificationController');
const authMiddleware = require('../middleware/auth');

router.get('/', authMiddleware, getNotifications);
router.patch('/:id/seen', authMiddleware, markAsSeen);

module.exports = router;
