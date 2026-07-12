const express = require("express");

const router = express.Router();

const {
  createTrip,
  getTrips,
  dispatchTrip,
  completeTrip,
} = require("../controllers/tripController");

const {
  protect,
  authorize,
} = require("../middleware/authMiddleware");

router.get("/", protect, getTrips);

router.post(
  "/",
  protect,
  authorize("Fleet Manager", "Driver"),
  createTrip
);

router.put(
  "/dispatch/:id",
  protect,
  authorize("Fleet Manager"),
  dispatchTrip
);

router.put(
  "/complete/:id",
  protect,
  authorize("Fleet Manager"),
  completeTrip
);

module.exports = router;