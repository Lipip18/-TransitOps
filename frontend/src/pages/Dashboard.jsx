import { useEffect, useState } from "react";
import FleetChart from "../components/FleetChart";
import KPIcard from "../components/KPIcard";
import API from "../services/api";

function Dashboard() {
  const [stats, setStats] =
    useState(null);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const { data } =
        await API.get("/dashboard");

      setStats(data);
    } catch (error) {
      console.log(error);
    }
  };

  if (!stats) {
    return <h2>Loading...</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Dashboard</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(4,1fr)",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        <KPIcard
          title="Vehicles"
          value={stats.totalVehicles}
        />

        <KPIcard
          title="Available"
          value={
            stats.availableVehicles
          }
        />

        <KPIcard
          title="Trips"
          value={stats.activeTrips}
        />

        <KPIcard
          title="Utilization %"
          value={
            stats.fleetUtilization
          }
        />
        <FleetChart
  available={
    stats.availableVehicles
  }
  maintenance={
    stats.vehiclesInMaintenance
  }
  active={stats.activeTrips}
/>
      </div>
    </div>
  );
}

export default Dashboard;