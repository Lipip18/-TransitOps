const express = require("express");

const router = express.Router();

const {
  getUsers,
  deleteUser,
} = require("../controllers/adminController");

const {
  protect,
  authorize,
} = require("../middleware/authMiddleware");

router.get(
  "/users",
  protect,
  authorize("FleetManager"),
  getUsers
);

router.delete(
  "/users/:id",
  protect,
  authorize("FleetManager"),
  deleteUser
);

module.exports = router;