const Vehicle = require("../models/Vehicle");

// GET ALL VEHICLES
const getVehicles = async (req, res) => {
  try {
    const vehicles = await Vehicle.find().sort({
      createdAt: -1,
    });

    res.status(200).json(vehicles);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET SINGLE VEHICLE
const getVehicleById = async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);

    if (!vehicle) {
      return res.status(404).json({
        message: "Vehicle not found",
      });
    }

    res.status(200).json(vehicle);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// CREATE VEHICLE
const createVehicle = async (req, res) => {
  try {
    const {
      registrationNumber,
      vehicleName,
      type,
      maximumLoadCapacity,
      odometer,
      acquisitionCost,
      status,
    } = req.body;

    const existingVehicle = await Vehicle.findOne({
      registrationNumber,
    });

    if (existingVehicle) {
      return res.status(400).json({
        message:
          "Vehicle registration number already exists",
      });
    }

    const vehicle = await Vehicle.create({
      registrationNumber,
      vehicleName,
      type,
      maximumLoadCapacity,
      odometer,
      acquisitionCost,
      status,
    });

    res.status(201).json(vehicle);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};

// UPDATE VEHICLE
const updateVehicle = async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);

    if (!vehicle) {
      return res.status(404).json({
        message: "Vehicle not found",
      });
    }

    const updatedVehicle =
      await Vehicle.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
          runValidators: true,
        }
      );

    res.status(200).json(updatedVehicle);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// DELETE VEHICLE
const deleteVehicle = async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);

    if (!vehicle) {
      return res.status(404).json({
        message: "Vehicle not found",
      });
    }

    await vehicle.deleteOne();

    res.status(200).json({
      message: "Vehicle deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getVehicles,
  getVehicleById,
  createVehicle,
  updateVehicle,
  deleteVehicle,
};