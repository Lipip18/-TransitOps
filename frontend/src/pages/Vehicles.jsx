import { useEffect, useState } from "react";
import { CSVLink } from "react-csv";
import API from "../services/api";
function Vehicles() {
  const [vehicles, setVehicles] = useState([]);

  useEffect(() => {
    fetchVehicles();
  }, []);

  const fetchVehicles = async () => {
    try {
      const { data } = await API.get("/vehicles");
      setVehicles(data);
    } catch (error) {
      console.error("Error fetching vehicles:", error);
    }
  };

  const csvData = vehicles.map((vehicle) => ({
    Registration: vehicle.registrationNumber,
    Name: vehicle.vehicleName,
    Status: vehicle.status,
  }));

  return (
    <div style={{ padding: "20px" }}>
      <h1>Vehicles</h1>

      <CSVLink
        data={csvData}
        filename="vehicles-report.csv"
        style={{
          padding: "10px 15px",
          background: "#2563eb",
          color: "white",
          textDecoration: "none",
          borderRadius: "5px",
          display: "inline-block",
          marginBottom: "20px",
        }}
      >
        Export CSV
      </CSVLink>

      <table
        border="1"
        cellPadding="10"
        style={{
          width: "100%",
          borderCollapse: "collapse",
        }}
      >
        <thead>
          <tr>
            <th>Registration</th>
            <th>Name</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {vehicles.map((vehicle) => (
            <tr key={vehicle._id}>
              <td>{vehicle.registrationNumber}</td>
              <td>{vehicle.vehicleName}</td>
              <td>{vehicle.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Vehicles;