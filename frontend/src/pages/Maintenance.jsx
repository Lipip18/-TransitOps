import { useEffect, useState } from "react";
import MaintenanceForm from "../components/MaintenanceForm";
import API from "../services/api";

function Maintenance() {
  const [maintenanceLogs, setLogs] =
    useState([]);

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {
      const { data } =
        await API.get("/maintenance");

      setLogs(data);
    } catch (error) {
      console.log(error);
    }
  };

  const closeMaintenance =
    async (id) => {
      try {
        await API.put(
          `/maintenance/${id}/close`
        );

        fetchLogs();
      } catch (error) {
        console.log(error);
      }
    };

  return (
    <div style={{ padding: 20 }}>
      <h1>
        Maintenance Management
      </h1>

      <MaintenanceForm
        onMaintenanceAdded={
          fetchLogs
        }
      />

      <br />

      <table
        border="1"
        cellPadding="10"
      >
        <thead>
          <tr>
            <th>Vehicle</th>
            <th>Type</th>
            <th>Cost</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {maintenanceLogs.map(
            (log) => (
              <tr key={log._id}>
                <td>
                  {log.vehicle
                    ?.vehicleName ||
                    "N/A"}
                </td>

                <td>
                  {
                    log.maintenanceType
                  }
                </td>

                <td>
                  ₹{log.cost}
                </td>

                <td>
                  {log.status}
                </td>

                <td>
                  {log.status ===
                    "Active" && (
                    <button
                      onClick={() =>
                        closeMaintenance(
                          log._id
                        )
                      }
                    >
                      Close
                    </button>
                  )}
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Maintenance;