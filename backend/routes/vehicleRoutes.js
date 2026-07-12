const express = require("express");

const router = express.Router();

const {
  createVehicle,
  getVehicles,
  getVehicleById,
  updateVehicle,
  deleteVehicle,
} = require("../controllers/vehicleController");

const {
  protect,
  authorize,
} = require("../middleware/authMiddleware");

// Everyone logged in can view vehicles
router.get("/", protect, getVehicles);

router.get("/:id", protect, getVehicleById);

// Only Fleet Manager can modify vehicles
router.post(
  "/",
  protect,
  authorize("Fleet Manager"),
  createVehicle
);

router.put(
  "/:id",
  protect,
  authorize("Fleet Manager"),
  updateVehicle
);

router.delete(
  "/:id",
  protect,
  authorize("Fleet Manager"),
  deleteVehicle
);

module.exports = router;