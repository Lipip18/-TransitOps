const Trip = require("../models/Trip");
const Vehicle = require("../models/Vehicle");
const Driver = require("../models/Driver");
const { createNotification } = require("./notificationController");

// ===================================
// GET ALL TRIPS
// ===================================
const getTrips = async (req, res) => {
  try {
    const trips = await Trip.find()
      .populate("vehicle")
      .populate("driver")
      .sort({ createdAt: -1 });

    res.status(200).json(trips);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ===================================
// CREATE TRIP
// ===================================
const createTrip = async (req, res) => {
  try {
    const {
      source,
      destination,
      vehicle,
      driver,
      cargoWeight,
      plannedDistance,
    } = req.body;

    const selectedVehicle = await Vehicle.findById(vehicle);
    const selectedDriver = await Driver.findById(driver);

    if (!selectedVehicle) {
      return res.status(404).json({
        message: "Vehicle not found",
      });
    }

    if (!selectedDriver) {
      return res.status(404).json({
        message: "Driver not found",
      });
    }

    if (selectedVehicle.status !== "Available") {
      return res.status(400).json({
        message: "Vehicle unavailable",
      });
    }

    if (selectedDriver.status !== "Available") {
      return res.status(400).json({
        message: "Driver unavailable",
      });
    }

    if (
      new Date(selectedDriver.licenseExpiryDate) <
      new Date()
    ) {
      return res.status(400).json({
        message: "Driver license expired",
      });
    }

    if (
      cargoWeight >
      selectedVehicle.maximumLoadCapacity
    ) {
      return res.status(400).json({
        message: "Cargo exceeds vehicle capacity",
      });
    }

    const trip = await Trip.create({
      source,
      destination,
      vehicle,
      driver,
      cargoWeight,
      plannedDistance,
    });

    await createNotification(
      "Trip Created",
      `Trip ${trip._id} has been scheduled.`,
      "trip"
    );

    res.status(201).json(trip);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ===================================
// DISPATCH TRIP
// ===================================
const dispatchTrip = async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id);

    if (!trip) {
      return res.status(404).json({
        message: "Trip not found",
      });
    }

    if (trip.status !== "Draft") {
      return res.status(400).json({
        message: "Trip already dispatched",
      });
    }

    const vehicle = await Vehicle.findById(trip.vehicle);
    const driver = await Driver.findById(trip.driver);

    vehicle.status = "On Trip";
    driver.status = "On Trip";

    await vehicle.save();
    await driver.save();

    trip.status = "Dispatched";

    await trip.save();

    await createNotification(
      "Trip Dispatched",
      `Trip ${trip._id} has started.`,
      "trip"
    );

    res.status(200).json(trip);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ===================================
// COMPLETE TRIP
// ===================================
const completeTrip = async (req, res) => {
  try {

    const {
      actualDistance,
      fuelConsumed,
    } = req.body;

    const trip = await Trip.findById(req.params.id);

    if (!trip) {
      return res.status(404).json({
        message: "Trip not found",
      });
    }

    const vehicle = await Vehicle.findById(trip.vehicle);
    const driver = await Driver.findById(trip.driver);

    vehicle.status = "Available";
    vehicle.odometer += Number(actualDistance);

    driver.status = "Available";

    await vehicle.save();
    await driver.save();

    trip.status = "Completed";
    trip.actualDistance = actualDistance;
    trip.fuelConsumed = fuelConsumed;

    await trip.save();

    await createNotification(
      "Trip Completed",
      `Trip ${trip._id} has been completed.`,
      "trip"
    );

    res.status(200).json(trip);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ===================================
// CANCEL TRIP
// ===================================
const cancelTrip = async (req, res) => {
  try {

    const trip = await Trip.findById(req.params.id);

    if (!trip) {
      return res.status(404).json({
        message: "Trip not found",
      });
    }

    const vehicle = await Vehicle.findById(trip.vehicle);
    const driver = await Driver.findById(trip.driver);

    vehicle.status = "Available";
    driver.status = "Available";

    await vehicle.save();
    await driver.save();

    trip.status = "Cancelled";

    await trip.save();

    await createNotification(
      "Trip Cancelled",
      `Trip ${trip._id} has been cancelled.`,
      "trip"
    );

    res.status(200).json(trip);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getTrips,
  createTrip,
  dispatchTrip,
  completeTrip,
  cancelTrip,
};