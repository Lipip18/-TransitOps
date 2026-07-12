import { useEffect, useState } from "react";
import KPIcard from "../components/KPIcard";
import API from "../services/api";

function Reports() {
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const { data } = await API.get("/reports/analytics");
      setAnalytics(data);
    } catch (error) {
      console.error("Error fetching analytics:", error);
    }
  };

  const exportCSV = () => {
    const rows = [
      ["Metric", "Value"],
      ["Total Trips", analytics.totalTrips || 0],
      ["Total Distance", analytics.totalDistance || 0],
      ["Total Fuel", analytics.totalFuel || 0],
      ["Fuel Efficiency", analytics.fuelEfficiency || 0],
      ["Fuel Cost", analytics.totalFuelCost || 0],
      ["Maintenance Cost", analytics.totalMaintenanceCost || 0],
      ["Operational Cost", analytics.operationalCost || 0],
      ["Fleet Utilization", analytics.fleetUtilization || 0],
      ["Vehicle ROI", analytics.vehicleROI || 0],
    ];

    const csvContent = rows.map((row) => row.join(",")).join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv",
    });

    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "transitops-report.csv";
    a.click();

    window.URL.revokeObjectURL(url);
  };

  if (!analytics) {
    return <h2>Loading Reports...</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Reports & Analytics</h1>

      {/* KPI Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        <KPIcard
          title="Total Trips"
          value={analytics.totalTrips || 0}
        />

        <KPIcard
          title="Total Distance"
          value={`${analytics.totalDistance || 0} km`}
        />

        <KPIcard
          title="Fuel Used"
          value={`${analytics.totalFuel || 0} L`}
        />

        <KPIcard
          title="Fuel Efficiency"
          value={`${analytics.fuelEfficiency || 0} km/L`}
        />

        <KPIcard
          title="Fuel Cost"
          value={`₹${analytics.totalFuelCost || 0}`}
        />

        <KPIcard
          title="Maintenance Cost"
          value={`₹${analytics.totalMaintenanceCost || 0}`}
        />

        <KPIcard
          title="Operational Cost"
          value={`₹${analytics.operationalCost || 0}`}
        />

        <KPIcard
          title="Fleet Utilization"
          value={`${analytics.fleetUtilization || 0}%`}
        />

        <KPIcard
          title="Vehicle ROI"
          value={`${analytics.vehicleROI || 0}%`}
        />
      </div>

      {/* CSV Export */}
      <button
        onClick={exportCSV}
        style={{
          marginTop: "30px",
          padding: "12px 20px",
          background: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        Export Report CSV
      </button>
    </div>
  );
}

export default Reports;