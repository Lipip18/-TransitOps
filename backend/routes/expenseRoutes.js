const express = require("express");

const {
  getExpenses,
  createExpense,
} = require("../controllers/expenseController");

const {
  protect,
} = require("../middleware/authMiddleware");

const router = express.Router();

router
  .route("/")
  .get(protect, getExpenses)
  .post(protect, createExpense);

module.exports = router;