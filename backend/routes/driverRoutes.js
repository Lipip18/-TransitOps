const express = require("express");

const {
  getDrivers,
  getDriverById,
  createDriver,
  updateDriver,
  deleteDriver,
} = require("../controllers/driverController");

const {
  protect,
} = require("../middleware/authMiddleware");

const router = express.Router();

router
  .route("/")
  .get(protect, getDrivers)
  .post(protect, createDriver);

router
  .route("/:id")
  .get(protect, getDriverById)
  .put(protect, updateDriver)
  .delete(protect, deleteDriver);

module.exports = router;