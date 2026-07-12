import { useEffect, useState } from "react";
import API from "../services/api";

function FuelForm({ refresh }) {
  const [vehicles, setVehicles] = useState([]);

  const [formData, setFormData] = useState({
    vehicle: "",
    liters: "",
    cost: "",
  });

  useEffect(() => {
    loadVehicles();
  }, []);

  const loadVehicles = async () => {
    const { data } = await API.get("/vehicles");

    setVehicles(data);
  };

  const submit = async (e) => {
    e.preventDefault();

    await API.post("/fuel", formData);

    refresh();

    setFormData({
      vehicle: "",
      liters: "",
      cost: "",
    });
  };

  return (
    <form onSubmit={submit}>
      <h3>Add Fuel Log</h3>

      <select
        value={formData.vehicle}
        onChange={(e) =>
          setFormData({
            ...formData,
            vehicle: e.target.value,
          })
        }
      >
        <option>Select Vehicle</option>

        {vehicles.map((v) => (
          <option
            key={v._id}
            value={v._id}
          >
            {v.vehicleName}
          </option>
        ))}
      </select>

      <input
        type="number"
        placeholder="Liters"
        value={formData.liters}
        onChange={(e) =>
          setFormData({
            ...formData,
            liters: e.target.value,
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

      <button>Add</button>
    </form>
  );
}

export default FuelForm;