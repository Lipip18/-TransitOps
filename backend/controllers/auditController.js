const AuditLog = require("../models/AuditLog");

// GET ALL LOGS
const getAuditLogs = async (req, res) => {
  try {
    const logs = await AuditLog.find().sort({
      createdAt: -1,
    });

    res.json(logs);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Utility Function
const createAuditLog = async (
  user,
  action,
  module,
  details
) => {
  try {
    await AuditLog.create({
      user,
      action,
      module,
      details,
    });
  } catch (err) {
    console.log(err);
  }
};

module.exports = {
  getAuditLogs,
  createAuditLog,
};