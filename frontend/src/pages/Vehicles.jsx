import { useEffect, useState } from "react";
import { CSVLink } from "react-csv";
import API from "../services/api";

import SearchBar from "../components/SearchBar";
import StatusFilter from "../components/StatusFilter";

function Vehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);

  const [totalPages, setTotalPages] = useState(1);
  const [totalVehicles, setTotalVehicles] = useState(0);

  useEffect(() => {
    fetchVehicles();
  }, [page, search, status]);

  const fetchVehicles = async () => {
    try {
      const { data } = await API.get("/vehicles", {
        params: {
          page,
          limit: 5,
          search,
          status,
        },
      });

      setVehicles(data.vehicles);
      setTotalPages(data.totalPages);
      setTotalVehicles(data.totalVehicles);
    } catch (error) {
      console.error(error);
    }
  };

  const csvData = vehicles.map((vehicle) => ({
    Registration: vehicle.registrationNumber,
    Name: vehicle.vehicleName,
    Type: vehicle.type,
    Status: vehicle.status,
    Capacity: vehicle.maximumLoadCapacity,
    Odometer: vehicle.odometer,
  }));

  return (
    <div style={{ padding: 20 }}>
      <h1>Fleet Vehicles</h1>

      <p>Total Vehicles : {totalVehicles}</p>

      {/* Search & Filter */}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 20,
          flexWrap: "wrap",
          gap: 15,
        }}
      >
        <div
          style={{
            display: "flex",
            gap: 15,
          }}
        >
          <SearchBar
            value={search}
            placeholder="Search Vehicle..."
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />

          <StatusFilter
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
            options={[
              "",
              "Available",
              "On Trip",
              "In Shop",
              "Retired",
            ]}
          />
        </div>

        <CSVLink
          filename="vehicles.csv"
          data={csvData}
          style={{
            background: "#2563eb",
            color: "white",
            padding: "10px 18px",
            borderRadius: 6,
            textDecoration: "none",
          }}
        >
          Export CSV
        </CSVLink>
      </div>

      {/* Table */}

      <table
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
            <th>Registration</th>
            <th>Name</th>
            <th>Type</th>
            <th>Capacity</th>
            <th>Odometer</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {vehicles.length === 0 ? (
            <tr>
              <td
                colSpan={6}
                style={{
                  padding: 20,
                  textAlign: "center",
                }}
              >
                No Vehicles Found
              </td>
            </tr>
          ) : (
            vehicles.map((vehicle) => (
              <tr key={vehicle._id}>
                <td>{vehicle.registrationNumber}</td>
                <td>{vehicle.vehicleName}</td>
                <td>{vehicle.type}</td>
                <td>{vehicle.maximumLoadCapacity}</td>
                <td>{vehicle.odometer}</td>
                <td>{vehicle.status}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* Pagination */}

      <div
        style={{
          marginTop: 25,
          display: "flex",
          justifyContent: "center",
          gap: 20,
          alignItems: "center",
        }}
      >
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Previous
        </button>

        <span>
          Page {page} of {totalPages}
        </span>

        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Vehicles;