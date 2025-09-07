const Notification = require('../models/Notification');

// Get All Notifications
exports.getNotifications = async (req, res) => {
  try {
    const notifs = await Notification.find({ recipient: req.user.id }).sort({ createdAt: -1 });
    res.json(notifs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Mark Notification as Seen
exports.markAsSeen = async (req, res) => {
  try {
    const notif = await Notification.findByIdAndUpdate(req.params.id, { seen: true }, { new: true });
    res.json(notif);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
