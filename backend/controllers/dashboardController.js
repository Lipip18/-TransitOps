const Vehicle = require("../models/Vehicle");
const Driver = require("../models/Driver");
const Trip = require("../models/Trip");
const Maintenance = require("../models/Maintenance");

const getDashboard = async (req, res) => {
  try {
    const totalVehicles = await Vehicle.countDocuments();

    const availableVehicles =
      await Vehicle.countDocuments({
        status: "Available",
      });

    const vehiclesInMaintenance =
      await Vehicle.countDocuments({
        status: "In Shop",
      });

    const retiredVehicles =
      await Vehicle.countDocuments({
        status: "Retired",
      });

    const activeTrips =
      await Trip.countDocuments({
        status: "Dispatched",
      });

    const completedTrips =
      await Trip.countDocuments({
        status: "Completed",
      });

    const availableDrivers =
      await Driver.countDocuments({
        status: "Available",
      });

    const onTripDrivers =
      await Driver.countDocuments({
        status: "On Trip",
      });

    const fleetUtilization =
      totalVehicles === 0
        ? 0
        : (
            ((totalVehicles -
              availableVehicles) /
              totalVehicles) *
            100
          ).toFixed(1);

    res.json({
      totalVehicles,
      availableVehicles,
      vehiclesInMaintenance,
      retiredVehicles,
      activeTrips,
      completedTrips,
      availableDrivers,
      onTripDrivers,
      fleetUtilization,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

module.exports = {
  getDashboard,
};