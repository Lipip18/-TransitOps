const FuelLog = require("../models/FuelLog");

// GET ALL FUEL LOGS
const getFuelLogs = async (req, res) => {
  try {
    const logs = await FuelLog.find()
      .populate("vehicle")
      .sort({ createdAt: -1 });

    res.status(200).json(logs);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// CREATE FUEL LOG
const createFuelLog = async (req, res) => {
  try {
    const {
      vehicle,
      liters,
      cost,
    } = req.body;

    const fuelLog =
      await FuelLog.create({
        vehicle,
        liters,
        cost,
      });

    res.status(201).json(fuelLog);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getFuelLogs,
  createFuelLog,
};