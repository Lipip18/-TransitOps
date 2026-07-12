const Notification = require("../models/Notification");

// =====================================
// GET ALL NOTIFICATIONS
// =====================================
const getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find().sort({
      createdAt: -1,
    });

    res.status(200).json(notifications);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// =====================================
// CREATE NOTIFICATION
// =====================================
const createNotification = async (title, message, type) => {
  try {
    const notification = await Notification.create({
      title,
      message,
      type,
    });

    return notification;
  } catch (error) {
    console.error("Notification Error:", error.message);
    return null;
  }
};

// =====================================
// MARK AS READ
// =====================================
const markAsRead = async (req, res) => {
  try {
    const notification = await Notification.findById(req.params.id);

    if (!notification) {
      return res.status(404).json({
        message: "Notification not found",
      });
    }

    notification.isRead = true;

    await notification.save();

    res.status(200).json(notification);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getNotifications,
  createNotification,
  markAsRead,
};