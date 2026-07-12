require("dotenv").config();
console.log("MONGO_URI:", process.env.MONGO_URI);

const express = require("express");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const vehicleRoutes = require("./routes/vehicleRoutes");
const driverRoutes = require("./routes/driverRoutes");
const tripRoutes = require("./routes/tripRoutes");
const maintenanceRoutes = require("./routes/maintenanceRoutes");
const fuelRoutes =require("./routes/fuelRoutes");
const expenseRoutes =require("./routes/expenseRoutes");
const dashboardRoutes =require("./routes/dashboardRoutes");
const reportRoutes =require("./routes/reportRoutes");

const app = express();

connectDB();

app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/vehicles", vehicleRoutes);
app.use("/api/drivers", driverRoutes);
app.use("/api/trips", tripRoutes);
app.use("/api/maintenance",maintenanceRoutes);
app.use("/api/fuel", fuelRoutes);
app.use("/api/expenses", expenseRoutes);
app.use("/api/dashboard",dashboardRoutes);
app.use("/api/reports",reportRoutes);

app.get("/", (req, res) => {
  res.send("TransitOps API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

const Vehicle = require("./models/Vehicle");

app.get("/test", async (req, res) => {
  const vehicle = await Vehicle.create({
    registrationNumber: "GJ01AB1234",
    vehicleName: "Van-01",
    model: "Tata Ace",
    vehicleType: "Mini Truck",
    maxLoadCapacity: 500,
    acquisitionCost: 400000,
  });

  res.json(vehicle);
});