const mongoose = require("mongoose");

const maintenanceSchema = new mongoose.Schema(
  {
    vehicle: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vehicle",
      required: true,
    },

    maintenanceType: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    cost: {
      type: Number,
      required: true,
      default: 0,
    },

    status: {
      type: String,
      enum: ["Active", "Completed"],
      default: "Active",
    },

    startDate: {
      type: Date,
      default: Date.now,
    },

    completedDate: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Maintenance",
  maintenanceSchema
);