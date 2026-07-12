const express = require("express");

const router = express.Router();

const {
  createDriver,
  getDrivers,
  getDriverById,
  updateDriver,
  deleteDriver,
} = require("../controllers/driverController");

const {
  protect,
  authorize,
} = require("../middleware/authMiddleware");

router.get("/", protect, getDrivers);

router.get("/:id", protect, getDriverById);

router.post(
  "/",
  protect,
  authorize("Fleet Manager"),
  createDriver
);

router.put(
  "/:id",
  protect,
  authorize("Fleet Manager"),
  updateDriver
);

router.delete(
  "/:id",
  protect,
  authorize("Fleet Manager"),
  deleteDriver
);

module.exports = router;