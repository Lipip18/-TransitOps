const Maintenance = require("../models/Maintenance");
const Vehicle = require("../models/Vehicle");
const { createNotification } = require("./notificationController");

// ========================================
// GET ALL MAINTENANCE RECORDS
// ========================================
const getMaintenance = async (req, res) => {
  try {
    const logs = await Maintenance.find()
      .populate("vehicle")
      .sort({ createdAt: -1 });

    res.status(200).json(logs);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ========================================
// CREATE MAINTENANCE
// ========================================
const createMaintenance = async (req, res) => {
  try {
    const {
      vehicle,
      maintenanceType,
      description,
      serviceCenter,
      technician,
      invoiceNumber,
      partsCost,
      laborCost,
      cost,
      odometerReading,
      priority,
      nextServiceDate,
      nextServiceOdometer,
      remarks,
    } = req.body;

    const selectedVehicle = await Vehicle.findById(vehicle);

    if (!selectedVehicle) {
      return res.status(404).json({
        message: "Vehicle not found",
      });
    }

    if (selectedVehicle.status === "In Shop") {
      return res.status(400).json({
        message: "Vehicle is already under maintenance",
      });
    }

    // Update vehicle status
    selectedVehicle.status = "In Shop";
    await selectedVehicle.save();

    const maintenance = await Maintenance.create({
      vehicle,
      maintenanceType,
      description,
      serviceCenter,
      technician,
      invoiceNumber,
      partsCost,
      laborCost,
      cost,
      odometerReading,
      priority,
      nextServiceDate,
      nextServiceOdometer,
      remarks,
      status: "Active",
    });

    if (createNotification) {
      await createNotification(
        "Maintenance Started",
        `${selectedVehicle.vehicleName} moved to maintenance.`,
        "maintenance"
      );
    }

    res.status(201).json(maintenance);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

// ========================================
// COMPLETE MAINTENANCE
// ========================================
const completeMaintenance = async (req, res) => {

  try {

    const maintenance = await Maintenance.findById(req.params.id);

    if (!maintenance) {
      return res.status(404).json({
        message: "Maintenance record not found",
      });
    }

    if (maintenance.status === "Completed") {
      return res.status(400).json({
        message: "Maintenance already completed",
      });
    }

    maintenance.status = "Completed";
    maintenance.completedDate = new Date();

    await maintenance.save();

    const vehicle = await Vehicle.findById(
      maintenance.vehicle
    );

    if (vehicle && vehicle.status !== "Retired") {
      vehicle.status = "Available";
      await vehicle.save();
    }

    if (createNotification) {
      await createNotification(
        "Maintenance Completed",
        `${vehicle.vehicleName} is now available.`,
        "maintenance"
      );
    }

    res.status(200).json(maintenance);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

// ========================================
// DELETE MAINTENANCE RECORD
// ========================================
const deleteMaintenance = async (req, res) => {

  try {

    const maintenance = await Maintenance.findById(req.params.id);

    if (!maintenance) {
      return res.status(404).json({
        message: "Maintenance record not found",
      });
    }

    await maintenance.deleteOne();

    res.status(200).json({
      message: "Maintenance record deleted successfully",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

module.exports = {
  getMaintenance,
  createMaintenance,
  completeMaintenance,
  deleteMaintenance,
};