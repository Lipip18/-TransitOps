const Trip = require("../models/Trip");
const FuelLog = require("../models/FuelLog");

const getAnalytics = async (
  req,
  res
) => {
  try {
    const trips =
      await Trip.find();

    const fuelLogs =
      await FuelLog.find();

    const totalDistance =
      trips.reduce(
        (sum, trip) =>
          sum + (trip.actualDistance || 0),
        0
      );
const vehicleROI =
(
  (revenue -
    (fuelCost +
      maintenanceCost)) /
  acquisitionCost
) * 100;
    const totalFuel =
      fuelLogs.reduce(
        (sum, fuel) =>
          sum + fuel.liters,
        0
      );

    const fuelEfficiency =
      totalFuel > 0
        ? (
            totalDistance /
            totalFuel
          ).toFixed(2)
        : 0;

    res.json({
      totalTrips: trips.length,
      totalDistance,
      totalFuel,
      fuelEfficiency,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getAnalytics,
};