const Vehicle = require("../models/Vehicle");
const Trip = require("../models/Trip");
const Maintenance = require("../models/Maintenance");
const { createNotification } = require("./notificationController");

// ======================================
// GET ALL VEHICLES
// SEARCH + FILTER + PAGINATION
// ======================================
const getVehicles = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 5;
    const search = req.query.search || "";
    const status = req.query.status || "";

    const query = {};

    // Search by registration or vehicle name
    if (search) {
      query.$or = [
        {
          registrationNumber: {
            $regex: search,
            $options: "i",
          },
        },
        {
          vehicleName: {
            $regex: search,
            $options: "i",
          },
        },
      ];
    }

    // Filter by status
    if (status) {
      query.status = status;
    }

    const totalVehicles = await Vehicle.countDocuments(query);

    const vehicles = await Vehicle.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    res.status(200).json({
      vehicles,
      currentPage: page,
      totalPages: Math.ceil(totalVehicles / limit),
      totalVehicles,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ======================================
// GET SINGLE VEHICLE
// ======================================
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

// ======================================
// CREATE VEHICLE
// ======================================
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
        message: "Vehicle registration number already exists",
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

    await createNotification(
      "Vehicle Added",
      `${vehicle.vehicleName} has been added to the fleet.`,
      "vehicle"
    );

    res.status(201).json(vehicle);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};

// ======================================
// UPDATE VEHICLE
// ======================================
const updateVehicle = async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);

    if (!vehicle) {
      return res.status(404).json({
        message: "Vehicle not found",
      });
    }

    if (
      req.body.registrationNumber &&
      req.body.registrationNumber !== vehicle.registrationNumber
    ) {
      const exists = await Vehicle.findOne({
        registrationNumber: req.body.registrationNumber,
      });

      if (exists) {
        return res.status(400).json({
          message: "Registration number already exists",
        });
      }
    }

    const updatedVehicle = await Vehicle.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    await createNotification(
      "Vehicle Updated",
      `${updatedVehicle.vehicleName} details updated.`,
      "vehicle"
    );

    res.status(200).json(updatedVehicle);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ======================================
// DELETE VEHICLE
// ======================================
const deleteVehicle = async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);

    if (!vehicle) {
      return res.status(404).json({
        message: "Vehicle not found",
      });
    }

    const activeTrip = await Trip.findOne({
      vehicle: vehicle._id,
      status: {
        $in: ["Draft", "Dispatched", "In Progress"],
      },
    });

    if (activeTrip) {
      return res.status(400).json({
        message: "Vehicle cannot be deleted while assigned to a trip.",
      });
    }

    const maintenance = await Maintenance.findOne({
      vehicle: vehicle._id,
      status: {
        $in: ["Scheduled", "Active"],
      },
    });

    if (maintenance) {
      return res.status(400).json({
        message: "Vehicle is currently under maintenance.",
      });
    }

    await vehicle.deleteOne();

    await createNotification(
      "Vehicle Deleted",
      `${vehicle.vehicleName} removed from fleet.`,
      "vehicle"
    );

    res.status(200).json({
      message: "Vehicle deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ======================================
// RETIRE VEHICLE
// ======================================
const retireVehicle = async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);

    if (!vehicle) {
      return res.status(404).json({
        message: "Vehicle not found",
      });
    }

    vehicle.status = "Retired";

    await vehicle.save();

    await createNotification(
      "Vehicle Retired",
      `${vehicle.vehicleName} retired from fleet.`,
      "vehicle"
    );

    res.status(200).json(vehicle);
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
  retireVehicle,
};