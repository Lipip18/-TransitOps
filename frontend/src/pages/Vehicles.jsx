import { useEffect, useState } from "react";
import { CSVLink } from "react-csv";

import API from "../services/api";

import DataTable from "../components/DataTable";
import EmptyState from "../components/EmptyState";
import PageHeader from "../components/PageHeader";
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

      setVehicles(data.vehicles || []);
      setTotalPages(data.totalPages || 1);
      setTotalVehicles(data.totalVehicles || 0);
    } catch (err) {
      console.error(err);
    }
  };

  const columns = [
    {
      Header: "Registration",
      accessor: "registrationNumber",
    },
    {
      Header: "Vehicle",
      accessor: "vehicleName",
    },
    {
      Header: "Type",
      accessor: "type",
    },
    {
      Header: "Capacity",
      accessor: "maximumLoadCapacity",
    },
    {
      Header: "Odometer",
      accessor: "odometer",
    },
    {
      Header: "Status",
      accessor: "status",
    },
  ];

  const csvData = vehicles.map((vehicle) => ({
    Registration: vehicle.registrationNumber,
    Vehicle: vehicle.vehicleName,
    Type: vehicle.type,
    Capacity: vehicle.maximumLoadCapacity,
    Odometer: vehicle.odometer,
    Status: vehicle.status,
  }));

  return (
    <div>

      <PageHeader
        title="Fleet Vehicles"
        subtitle={`Total Vehicles : ${totalVehicles}`}
        action={
          <CSVLink
            data={csvData}
            filename="vehicles.csv"
            className="primary-btn"
          >
            Export CSV
          </CSVLink>
        }
      />

      <div
        style={{
          display: "flex",
          gap: "15px",
          marginBottom: "20px",
          flexWrap: "wrap",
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

      {vehicles.length === 0 ? (
        <EmptyState
          title="No Vehicles Found"
          description="There are no vehicles matching your search."
        />
      ) : (
        <DataTable
          columns={columns}
          data={vehicles}
        />
      )}

      <div
        style={{
          marginTop: 30,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 20,
        }}
      >
        <button
          className="primary-btn"
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Previous
        </button>

        <span>
          Page {page} of {totalPages}
        </span>

        <button
          className="primary-btn"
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