const FuelLog = require("../models/FuelLog");
const Vehicle = require("../models/Vehicle");
const { createNotification } = require("./notificationController");

// ==========================================
// GET ALL FUEL LOGS
// ==========================================
const getFuelLogs = async (req, res) => {
  try {
    const logs = await FuelLog.find()
      .populate("vehicle")
      .populate("driver")
      .populate("trip")
      .sort({ createdAt: -1 });

    res.status(200).json(logs);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ==========================================
// CREATE FUEL LOG
// ==========================================
const createFuelLog = async (req, res) => {
  try {
    const {
      vehicle,
      driver,
      trip,
      fuelType,
      fuelStation,
      odometerReading,
      liters,
      pricePerLiter,
      paymentMethod,
      receiptNumber,
      filledBy,
      remarks,
    } = req.body;

    // Check vehicle exists
    const selectedVehicle = await Vehicle.findById(vehicle);

    if (!selectedVehicle) {
      return res.status(404).json({
        message: "Vehicle not found",
      });
    }

    // Calculate total cost automatically
    const cost = liters * pricePerLiter;

    const fuelLog = await FuelLog.create({
      vehicle,
      driver,
      trip,
      fuelType,
      fuelStation,
      odometerReading,
      liters,
      pricePerLiter,
      cost,
      paymentMethod,
      receiptNumber,
      filledBy,
      remarks,
    });

    // Send notification
    if (createNotification) {
      await createNotification(
        "Fuel Added",
        `${liters} L fuel added to ${selectedVehicle.vehicleName}.`,
        "fuel"
      );
    }

    res.status(201).json(fuelLog);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

// ==========================================
// DELETE FUEL LOG
// ==========================================
const deleteFuelLog = async (req, res) => {

  try {

    const fuelLog = await FuelLog.findById(req.params.id);

    if (!fuelLog) {
      return res.status(404).json({
        message: "Fuel log not found",
      });
    }

    await fuelLog.deleteOne();

    res.status(200).json({
      message: "Fuel log deleted successfully",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

module.exports = {
  getFuelLogs,
  createFuelLog,
  deleteFuelLog,
};