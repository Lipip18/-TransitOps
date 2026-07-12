const express = require("express");

const {
  getFuelLogs,
  createFuelLog,
} = require("../controllers/fuelController");

const {
  protect,
} = require("../middleware/authMiddleware");

const router = express.Router();

router
  .route("/")
  .get(protect, getFuelLogs)
  .post(protect, createFuelLog);

module.exports = router;