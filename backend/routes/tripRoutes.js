const express = require("express");

const {
  getTrips,
  createTrip,
  dispatchTrip,
  completeTrip,
  cancelTrip,
} = require("../controllers/tripController");

const {
  protect,
} = require("../middleware/authMiddleware");

const router = express.Router();

router
  .route("/")
  .get(protect, getTrips)
  .post(protect, createTrip);

router.put(
  "/:id/dispatch",
  protect,
  dispatchTrip
);

router.put(
  "/:id/complete",
  protect,
  completeTrip
);

router.put(
  "/:id/cancel",
  protect,
  cancelTrip
);

module.exports = router;