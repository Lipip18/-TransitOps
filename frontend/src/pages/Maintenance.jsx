import { useEffect, useState } from "react";
import MaintenanceForm from "../components/MaintenanceForm";
import API from "../services/api";

function Maintenance() {
  const [maintenanceLogs, setMaintenanceLogs] = useState([]);

  useEffect(() => {
    fetchMaintenanceLogs();
  }, []);

  const fetchMaintenanceLogs = async () => {
    try {
      const { data } = await API.get("/maintenance");
      setMaintenanceLogs(data);
    } catch (error) {
      console.error(error);
      alert("Failed to load maintenance records.");
    }
  };

  const completeMaintenance = async (id) => {
    try {
      await API.put(`/maintenance/${id}/complete`);

      alert("Maintenance completed successfully.");

      fetchMaintenanceLogs();
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Unable to complete maintenance."
      );
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Maintenance Management</h1>

      <MaintenanceForm
        onMaintenanceAdded={fetchMaintenanceLogs}
      />

      <br />

      <table
        border="1"
        cellPadding="10"
        style={{
          width: "100%",
          borderCollapse: "collapse",
          background: "white",
        }}
      >
        <thead
          style={{
            background: "#1e293b",
            color: "white",
          }}
        >
          <tr>
            <th>Vehicle</th>
            <th>Maintenance Type</th>
            <th>Description</th>
            <th>Cost</th>
            <th>Status</th>
            <th>Start Date</th>
            <th>Completed Date</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {maintenanceLogs.length > 0 ? (
            maintenanceLogs.map((log) => (
              <tr key={log._id}>
                <td>
                  {log.vehicle?.vehicleName || "N/A"}
                </td>

                <td>{log.maintenanceType}</td>

                <td>{log.description}</td>

                <td>₹{log.cost}</td>

                <td>{log.status}</td>

                <td>
                  {log.startDate
                    ? new Date(
                        log.startDate
                      ).toLocaleDateString()
                    : "-"}
                </td>

                <td>
                  {log.completedDate
                    ? new Date(
                        log.completedDate
                      ).toLocaleDateString()
                    : "-"}
                </td>

                <td>
                  {log.status === "Active" ? (
                    <button
                      onClick={() =>
                        completeMaintenance(log._id)
                      }
                    >
                      Complete
                    </button>
                  ) : (
                    "✔ Completed"
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="8"
                style={{
                  textAlign: "center",
                  padding: "20px",
                }}
              >
                No maintenance records found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Maintenance;