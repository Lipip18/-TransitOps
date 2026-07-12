import { useEffect, useState } from "react";

import API from "../services/api";

import FleetChart from "../components/FleetChart";
import KPIcard from "../components/KPIcard";
import Loader from "../components/Loader";
import RecentTrips from "../components/RecentTrips";
import UtilizationChart from "../components/UtilizationChart";
import VehicleStatusChart from "../components/VehicleStatusChart";

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      setLoading(true);

      const { data } = await API.get("/dashboard");

      setStats(data);
    } catch (error) {
      console.error(error);
      alert("Failed to load dashboard.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  if (!stats) {
    return (
      <div style={{ padding: "20px" }}>
        <h2>Unable to load dashboard.</h2>

        <button
          onClick={fetchDashboard}
          style={{
            marginTop: "15px",
            padding: "10px 16px",
            cursor: "pointer",
          }}
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      {/* Header */}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "25px",
        }}
      >
        <h1>🚚 TransitOps Dashboard</h1>

        <button
          onClick={fetchDashboard}
          style={{
            padding: "10px 16px",
            cursor: "pointer",
          }}
        >
          Refresh
        </button>
      </div>

      {/* KPI Cards */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(220px,1fr))",
          gap: "20px",
        }}
      >
        <KPIcard
          title="Total Vehicles"
          value={stats.totalVehicles ?? 0}
        />

        <KPIcard
          title="Available Vehicles"
          value={stats.availableVehicles ?? 0}
        />

        <KPIcard
          title="Vehicles in Maintenance"
          value={stats.vehiclesInMaintenance ?? 0}
        />

        <KPIcard
          title="Retired Vehicles"
          value={stats.retiredVehicles ?? 0}
        />

        <KPIcard
          title="Active Trips"
          value={stats.activeTrips ?? 0}
        />

        <KPIcard
          title="Completed Trips"
          value={stats.completedTrips ?? 0}
        />

        <KPIcard
          title="Available Drivers"
          value={stats.availableDrivers ?? 0}
        />

        <KPIcard
          title="Fleet Utilization"
          value={`${stats.fleetUtilization ?? 0}%`}
        />
      </div>

      {/* Charts */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(380px,1fr))",
          gap: "25px",
          marginTop: "35px",
        }}
      >
        <div
          style={{
            background: "#fff",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 2px 8px rgba(0,0,0,.08)",
          }}
        >
          <h3>Fleet Status</h3>

          <FleetChart
            available={stats.availableVehicles ?? 0}
            maintenance={stats.vehiclesInMaintenance ?? 0}
            active={stats.activeTrips ?? 0}
          />
        </div>

        <div
          style={{
            background: "#fff",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 2px 8px rgba(0,0,0,.08)",
          }}
        >
          <h3>Vehicle Status</h3>

          <VehicleStatusChart
            available={stats.availableVehicles ?? 0}
            maintenance={stats.vehiclesInMaintenance ?? 0}
            retired={stats.retiredVehicles ?? 0}
          />
        </div>

        <div
          style={{
            background: "#fff",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 2px 8px rgba(0,0,0,.08)",
          }}
        >
          <h3>Fleet Utilization</h3>

          <UtilizationChart
            utilization={Number(
              stats.fleetUtilization ?? 0
            )}
          />
        </div>
      </div>

      {/* Recent Trips */}

      <div style={{ marginTop: "40px" }}>
        <RecentTrips />
      </div>
    </div>
  );
}

export default Dashboard;