// controllers/notificationController.js
const Notification = require('../models/Notification');

// Fetch all notifications for a student
exports.getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({ recipient: req.user.id })
      .sort({ createdAt: -1 }); // latest first
    res.json(notifications);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Mark a notification as seen
exports.markAsSeen = async (req, res) => {
  try {
    console.log("Marking notification as seen:", req.params.id);
    const notification = await Notification.findByIdAndUpdate(
      req.params.id,
      { seen: true },
      { new: true }
    );
    res.json(notification);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Utility function to create a notification (can be imported in other controllers)
exports.createNotification = async ({ recipient, type, message }) => {
  try {
    const notification = await Notification.create({ recipient, type, message });
    return notification;
  } catch (err) {
    console.error('Error creating notification:', err.message);
  }
};
