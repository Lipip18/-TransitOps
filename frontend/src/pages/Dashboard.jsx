import { useEffect, useState } from "react";
import FleetChart from "../components/FleetChart";
import KPIcard from "../components/KPIcard";
import UtilizationChart from "../components/UtilizationChart";
import API from "../services/api";

function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const { data } = await API.get("/dashboard");
      setStats(data);
    } catch (error) {
      console.log(error);
    }
  };

  if (!stats) {
    return <h2>Loading Dashboard...</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>TransitOps Dashboard</h1>

      {/* KPI CARDS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        <KPIcard
          title="Total Vehicles"
          value={stats.totalVehicles || 0}
        />

        <KPIcard
          title="Available Vehicles"
          value={stats.availableVehicles || 0}
        />

        <KPIcard
          title="Active Trips"
          value={stats.activeTrips || 0}
        />

        <KPIcard
          title="Fleet Utilization"
          value={`${stats.fleetUtilization || 0}%`}
        />

        <KPIcard
          title="Fuel Cost"
          value={`₹${stats.totalFuelCost || 0}`}
        />

        <KPIcard
          title="Maintenance Cost"
          value={`₹${stats.totalMaintenanceCost || 0}`}
        />

        <KPIcard
          title="Operational Cost"
          value={`₹${stats.operationalCost || 0}`}
        />

        <KPIcard
          title="Vehicle ROI"
          value={`${stats.vehicleROI || 0}%`}
        />
      </div>

      {/* CHARTS */}
      <div
        style={{
          display: "flex",
          gap: "40px",
          marginTop: "40px",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            padding: "20px",
            border: "1px solid #ddd",
            borderRadius: "10px",
          }}
        >
          <h3>Fleet Status</h3>

          <FleetChart
            available={stats.availableVehicles || 0}
            maintenance={stats.vehiclesInMaintenance || 0}
            active={stats.activeTrips || 0}
          />
        </div>

        <div
          style={{
            padding: "20px",
            border: "1px solid #ddd",
            borderRadius: "10px",
          }}
        >
          <h3>Fleet Utilization</h3>

          <UtilizationChart
            utilization={stats.fleetUtilization || 0}
          />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;