import KPIcard from "../components/KPIcard";

function Dashboard() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Dashboard</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        <KPIcard title="Active Vehicles" value="25" />
        <KPIcard title="Drivers" value="18" />
        <KPIcard title="Trips" value="12" />
        <KPIcard title="Maintenance" value="3" />
      </div>
    </div>
  );
}

export default Dashboard;