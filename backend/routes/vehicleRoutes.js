const express = require("express");

const {
  getVehicles,
  createVehicle,
} = require("../controllers/vehicleController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router
  .route("/")
  .get(protect, getVehicles)
  .post(protect, createVehicle);

module.exports = router;