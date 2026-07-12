const Vehicle = require("../models/Vehicle");
const Driver = require("../models/Driver");
const Trip = require("../models/Trip");
const Maintenance = require("../models/Maintenance");
const FuelLog = require("../models/FuelLog");
const Expense = require("../models/Expense");

const getDashboardStats = async (req, res) => {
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

    const activeTrips =
      await Trip.countDocuments({
        status: "Dispatched",
      });

    const pendingTrips =
      await Trip.countDocuments({
        status: "Draft",
      });

    const driversOnDuty =
      await Driver.countDocuments({
        status: "On Trip",
      });

    const fuelLogs =
      await FuelLog.find();

    const expenses =
      await Expense.find();

    const maintenanceLogs =
      await Maintenance.find();

    const totalFuelCost =
      fuelLogs.reduce(
        (sum, item) => sum + item.cost,
        0
      );

    const totalExpenseCost =
      expenses.reduce(
        (sum, item) => sum + item.amount,
        0
      );

    const totalMaintenanceCost =
      maintenanceLogs.reduce(
        (sum, item) => sum + item.cost,
        0
      );

    const operationalCost =
      totalFuelCost +
      totalExpenseCost +
      totalMaintenanceCost;

    const fleetUtilization =
      totalVehicles > 0
        ? (
            ((totalVehicles -
              availableVehicles) /
              totalVehicles) *
            100
          ).toFixed(2)
        : 0;

    res.json({
      totalVehicles,
      availableVehicles,
      vehiclesInMaintenance,
      activeTrips,
      pendingTrips,
      driversOnDuty,
      fleetUtilization,

      totalFuelCost,
      totalExpenseCost,
      totalMaintenanceCost,
      operationalCost,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getDashboardStats,
};