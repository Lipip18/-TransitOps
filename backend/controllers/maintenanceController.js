const Maintenance = require("../models/Maintenance");
const Vehicle = require("../models/Vehicle");

// GET ALL MAINTENANCE RECORDS
const getMaintenance = async (req, res) => {
  try {
    const logs = await Maintenance.find().populate("vehicle");

    res.status(200).json(logs);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// CREATE MAINTENANCE
const createMaintenance = async (req, res) => {
  try {
    const {
      vehicle,
      maintenanceType,
      description,
      cost,
    } = req.body;

    const selectedVehicle = await Vehicle.findById(vehicle);

    if (!selectedVehicle) {
      return res.status(404).json({
        message: "Vehicle not found",
      });
    }

    // Change vehicle status
    selectedVehicle.status = "In Shop";
    await selectedVehicle.save();

    const maintenance = await Maintenance.create({
      vehicle,
      maintenanceType,
      description,
      cost,
      status: "Active",
    });

    res.status(201).json(maintenance);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// COMPLETE MAINTENANCE
const completeMaintenance = async (req, res) => {
  try {
    const maintenance = await Maintenance.findById(req.params.id);

    if (!maintenance) {
      return res.status(404).json({
        message: "Maintenance not found",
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

    res.status(200).json(maintenance);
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
};