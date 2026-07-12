const express = require("express");

const {
  getMaintenanceLogs,
  createMaintenance,
  completeMaintenance,
} = require("../controllers/maintenanceController");

const {
  protect,
} = require("../middleware/authMiddleware");

const router = express.Router();

router
  .route("/")
  .get(protect, getMaintenanceLogs)
  .post(protect, createMaintenance);

router.put(
  "/:id/complete",
  protect,
  completeMaintenance
);

module.exports = router;