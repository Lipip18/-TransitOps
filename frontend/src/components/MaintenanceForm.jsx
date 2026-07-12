import { useEffect, useState } from "react";
import API from "../services/api";

function MaintenanceForm({ onMaintenanceAdded }) {
  const [vehicles, setVehicles] = useState([]);

  const [formData, setFormData] = useState({
    vehicle: "",
    maintenanceType: "",
    cost: "",
    notes: "",
  });

  useEffect(() => {
    fetchVehicles();
  }, []);

  const fetchVehicles = async () => {
    try {
      const { data } = await API.get("/vehicles");

      const availableVehicles = data.filter(
        (vehicle) =>
          vehicle.status === "Available"
      );

      setVehicles(availableVehicles);
    } catch (error) {
      console.log(error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post(
        "/maintenance",
        formData
      );

      alert("Maintenance Created");

      setFormData({
        vehicle: "",
        maintenanceType: "",
        cost: "",
        notes: "",
      });

      onMaintenanceAdded();
    } catch (error) {
      console.log(error);
      alert("Failed");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Create Maintenance</h3>

      <select
        value={formData.vehicle}
        onChange={(e) =>
          setFormData({
            ...formData,
            vehicle: e.target.value,
          })
        }
      >
        <option value="">
          Select Vehicle
        </option>

        {vehicles.map((vehicle) => (
          <option
            key={vehicle._id}
            value={vehicle._id}
          >
            {vehicle.vehicleName}
          </option>
        ))}
      </select>

      <input
        type="text"
        placeholder="Maintenance Type"
        value={
          formData.maintenanceType
        }
        onChange={(e) =>
          setFormData({
            ...formData,
            maintenanceType:
              e.target.value,
          })
        }
      />

      <input
        type="number"
        placeholder="Cost"
        value={formData.cost}
        onChange={(e) =>
          setFormData({
            ...formData,
            cost: e.target.value,
          })
        }
      />

      <textarea
        placeholder="Notes"
        value={formData.notes}
        onChange={(e) =>
          setFormData({
            ...formData,
            notes: e.target.value,
          })
        }
      />

      <button type="submit">
        Start Maintenance
      </button>
    </form>
  );
}

export default MaintenanceForm;