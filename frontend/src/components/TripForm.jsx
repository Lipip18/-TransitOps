import { useEffect, useState } from "react";
import API from "../services/api";

function TripForm({ onTripAdded }) {
  const [vehicles, setVehicles] = useState([]);
  const [drivers, setDrivers] = useState([]);

  const [formData, setFormData] = useState({
    source: "",
    destination: "",
    vehicle: "",
    driver: "",
    cargoWeight: "",
    plannedDistance: "",
  });

  useEffect(() => {
    fetchVehicles();
    fetchDrivers();
  }, []);

  const fetchVehicles = async () => {
    const { data } = await API.get("/vehicles");
    setVehicles(
      data.filter(
        (v) => v.status === "Available"
      )
    );
  };

  const fetchDrivers = async () => {
    const { data } = await API.get("/drivers");
    setDrivers(
      data.filter(
        (d) => d.status === "Available"
      )
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/trips", formData);

      alert("Trip Created");

      onTripAdded();
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Failed"
      );
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Create Trip</h3>

      <input
        placeholder="Source"
        value={formData.source}
        onChange={(e) =>
          setFormData({
            ...formData,
            source: e.target.value,
          })
        }
      />

      <input
        placeholder="Destination"
        value={formData.destination}
        onChange={(e) =>
          setFormData({
            ...formData,
            destination:
              e.target.value,
          })
        }
      />

      <input
        type="number"
        placeholder="Cargo Weight"
        value={formData.cargoWeight}
        onChange={(e) =>
          setFormData({
            ...formData,
            cargoWeight:
              e.target.value,
          })
        }
      />

      <input
        type="number"
        placeholder="Distance"
        value={
          formData.plannedDistance
        }
        onChange={(e) =>
          setFormData({
            ...formData,
            plannedDistance:
              e.target.value,
          })
        }
      />

      <select
        onChange={(e) =>
          setFormData({
            ...formData,
            vehicle: e.target.value,
          })
        }
      >
        <option>
          Select Vehicle
        </option>

        {vehicles.map((v) => (
          <option
            key={v._id}
            value={v._id}
          >
            {v.vehicleName}
          </option>
        ))}
      </select>

      <select
        onChange={(e) =>
          setFormData({
            ...formData,
            driver: e.target.value,
          })
        }
      >
        <option>
          Select Driver
        </option>

        {drivers.map((d) => (
          <option
            key={d._id}
            value={d._id}
          >
            {d.name}
          </option>
        ))}
      </select>

      <button type="submit">
        Create Trip
      </button>
    </form>
  );
}

export default TripForm;