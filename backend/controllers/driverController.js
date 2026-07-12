const Driver = require("../models/Driver");
const Trip = require("../models/Trip");
const { createNotification } = require("./notificationController");

// =====================================
// GET ALL DRIVERS
// SEARCH + FILTER + PAGINATION
// =====================================
const getDrivers = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 5;
    const search = req.query.search || "";
    const status = req.query.status || "";

    const query = {};

    if (search) {
      query.$or = [
        {
          name: {
            $regex: search,
            $options: "i",
          },
        },
        {
          licenseNumber: {
            $regex: search,
            $options: "i",
          },
        },
      ];
    }

    if (status) {
      query.status = status;
    }

    const totalDrivers = await Driver.countDocuments(query);

    const drivers = await Driver.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    res.status(200).json({
      drivers,
      currentPage: page,
      totalPages: Math.ceil(totalDrivers / limit),
      totalDrivers,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// =====================================
// GET DRIVER BY ID
// =====================================
const getDriverById = async (req, res) => {
  try {
    const driver = await Driver.findById(req.params.id);

    if (!driver) {
      return res.status(404).json({
        message: "Driver not found",
      });
    }

    res.status(200).json(driver);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// =====================================
// CREATE DRIVER
// =====================================
const createDriver = async (req, res) => {
  try {
    const {
      name,
      licenseNumber,
      licenseCategory,
      licenseExpiryDate,
      contactNumber,
      safetyScore,
      status,
    } = req.body;

    const existingDriver = await Driver.findOne({
      licenseNumber,
    });

    if (existingDriver) {
      return res.status(400).json({
        message: "License number already exists",
      });
    }

    const driver = await Driver.create({
      name,
      licenseNumber,
      licenseCategory,
      licenseExpiryDate,
      contactNumber,
      safetyScore,
      status,
    });

    await createNotification(
      "Driver Added",
      `${driver.name} joined the fleet.`,
      "driver"
    );

    res.status(201).json(driver);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};

// =====================================
// UPDATE DRIVER
// =====================================
const updateDriver = async (req, res) => {
  try {
    const driver = await Driver.findById(req.params.id);

    if (!driver) {
      return res.status(404).json({
        message: "Driver not found",
      });
    }

    if (
      req.body.licenseNumber &&
      req.body.licenseNumber !== driver.licenseNumber
    ) {
      const exists = await Driver.findOne({
        licenseNumber: req.body.licenseNumber,
      });

      if (exists) {
        return res.status(400).json({
          message: "License number already exists",
        });
      }
    }

    const updatedDriver = await Driver.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    await createNotification(
      "Driver Updated",
      `${updatedDriver.name} details updated.`,
      "driver"
    );

    res.status(200).json(updatedDriver);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// =====================================
// DELETE DRIVER
// =====================================
const deleteDriver = async (req, res) => {
  try {
    const driver = await Driver.findById(req.params.id);

    if (!driver) {
      return res.status(404).json({
        message: "Driver not found",
      });
    }

    // Prevent deletion if assigned to active trip
    const activeTrip = await Trip.findOne({
      driver: driver._id,
      status: {
        $in: ["Draft", "Dispatched", "In Progress"],
      },
    });

    if (activeTrip) {
      return res.status(400).json({
        message:
          "Driver cannot be deleted while assigned to an active trip.",
      });
    }

    await driver.deleteOne();

    await createNotification(
      "Driver Removed",
      `${driver.name} removed from fleet.`,
      "driver"
    );

    res.status(200).json({
      message: "Driver deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getDrivers,
  getDriverById,
  createDriver,
  updateDriver,
  deleteDriver,
};