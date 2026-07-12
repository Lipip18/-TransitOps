const Trip = require("../models/Trip");
const FuelLog = require("../models/FuelLog");
const Maintenance = require("../models/Maintenance");
const Vehicle = require("../models/Vehicle");

const getAnalytics = async (req, res) => {
  try {
    const trips = await Trip.find();
    const fuelLogs = await FuelLog.find();
    const maintenanceLogs = await Maintenance.find();
    const vehicles = await Vehicle.find();

    // Total Distance
    const totalDistance = trips.reduce(
      (sum, trip) => sum + (trip.actualDistance || 0),
      0
    );

    // Total Fuel
    const totalFuel = fuelLogs.reduce(
      (sum, fuel) => sum + (fuel.liters || 0),
      0
    );

    // Fuel Cost
    const fuelCost = fuelLogs.reduce(
      (sum, fuel) => sum + (fuel.cost || 0),
      0
    );

    // Maintenance Cost
    const maintenanceCost = maintenanceLogs.reduce(
      (sum, item) => sum + (item.cost || 0),
      0
    );

    // Operational Cost
    const operationalCost = fuelCost + maintenanceCost;

    // Fuel Efficiency
    const fuelEfficiency =
      totalFuel > 0
        ? Number((totalDistance / totalFuel).toFixed(2))
        : 0;

    // Fleet Utilization
    const availableVehicles = vehicles.filter(
      (v) => v.status === "Available"
    ).length;

    const fleetUtilization =
      vehicles.length > 0
        ? Number(
            (
              ((vehicles.length - availableVehicles) /
                vehicles.length) *
              100
            ).toFixed(2)
          )
        : 0;

    // Simple ROI Calculation
    const acquisitionCost = vehicles.reduce(
      (sum, vehicle) => sum + (vehicle.acquisitionCost || 0),
      0
    );

    const revenue = totalDistance * 20;

    const vehicleROI =
      acquisitionCost > 0
        ? Number(
            (
              ((revenue - operationalCost) /
                acquisitionCost) *
              100
            ).toFixed(2)
          )
        : 0;

    res.status(200).json({
      totalTrips: trips.length,
      totalDistance,
      totalFuel,
      fuelEfficiency,
      fuelCost,
      maintenanceCost,
      operationalCost,
      fleetUtilization,
      vehicleROI,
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