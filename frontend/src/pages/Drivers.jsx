import { useEffect, useState } from "react";
import { CSVLink } from "react-csv";
import DriverForm from "../components/DriverForm";
import API from "../services/api";

function Drivers() {
  const [drivers, setDrivers] = useState([]);

  useEffect(() => {
    fetchDrivers();
  }, []);

  const fetchDrivers = async () => {
    try {
      const { data } = await API.get("/drivers");
      setDrivers(data);
    } catch (error) {
      console.error("Error fetching drivers:", error);
    }
  };

  const csvData = drivers.map((driver) => ({
    Name: driver.name,
    LicenseNumber: driver.licenseNumber,
    LicenseCategory: driver.licenseCategory,
    ContactNumber: driver.contactNumber,
    SafetyScore: driver.safetyScore,
    Status: driver.status,
    LicenseExpiryDate: driver.licenseExpiryDate,
  }));

  return (
    <div style={{ padding: "20px" }}>
      <h1>Driver Management</h1>

      {/* Driver Form */}
      <DriverForm onDriverAdded={fetchDrivers} />

      <br />

      {/* CSV Export */}
      <CSVLink
        data={csvData}
        filename="drivers-report.csv"
        style={{
          padding: "10px 15px",
          background: "#16a34a",
          color: "white",
          textDecoration: "none",
          borderRadius: "5px",
          display: "inline-block",
          marginBottom: "20px",
        }}
      >
        Export Drivers CSV
      </CSVLink>

      {/* Drivers Table */}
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
            <th>Name</th>
            <th>License Number</th>
            <th>Category</th>
            <th>Contact</th>
            <th>Safety Score</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {drivers.length > 0 ? (
            drivers.map((driver) => (
              <tr key={driver._id}>
                <td>{driver.name}</td>
                <td>{driver.licenseNumber}</td>
                <td>{driver.licenseCategory}</td>
                <td>{driver.contactNumber}</td>
                <td>{driver.safetyScore}</td>
                <td>{driver.status}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="6"
                style={{
                  textAlign: "center",
                }}
              >
                No drivers found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Drivers;