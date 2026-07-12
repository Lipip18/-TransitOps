const Driver = require("../models/Driver");

// GET ALL DRIVERS
const getDrivers = async (req, res) => {
  try {
    const drivers = await Driver.find().sort({
      createdAt: -1,
    });

    res.status(200).json(drivers);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET DRIVER BY ID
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

// CREATE DRIVER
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

    res.status(201).json(driver);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};

// UPDATE DRIVER
const updateDriver = async (req, res) => {
  try {
    const driver = await Driver.findById(req.params.id);

    if (!driver) {
      return res.status(404).json({
        message: "Driver not found",
      });
    }

    const updatedDriver =
      await Driver.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
          runValidators: true,
        }
      );

    res.status(200).json(updatedDriver);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// DELETE DRIVER
const deleteDriver = async (req, res) => {
  try {
    const driver = await Driver.findById(req.params.id);

    if (!driver) {
      return res.status(404).json({
        message: "Driver not found",
      });
    }

    await driver.deleteOne();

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