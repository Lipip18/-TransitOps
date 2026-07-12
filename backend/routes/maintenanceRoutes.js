const express = require("express");

const router = express.Router();

const {
  createMaintenance,
  getMaintenance,
  completeMaintenance,
} = require("../controllers/maintenanceController");

const {
  protect,
  authorize,
} = require("../middleware/authMiddleware");

router.get("/", protect, getMaintenance);

router.post(
  "/",
  protect,
  authorize("Fleet Manager"),
  createMaintenance
);

router.put(
  "/:id",
  protect,
  authorize("Fleet Manager"),
  completeMaintenance
);

module.exports = router;