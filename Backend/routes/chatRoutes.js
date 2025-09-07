const express = require('express');
const router = express.Router();
const {
  sendMessage,
  getChatWithUser
} = require('../controllers/chatController');
const authMiddleware = require('../middleware/auth');

// Send message
router.post('/send', authMiddleware, sendMessage);

// Get chat with a specific user
router.get('/with/:userId', authMiddleware, getChatWithUser);

module.exports = router;
