import { useEffect, useState } from "react";
import API from "../services/api";

function Fuel() {
  const [fuelLogs, setFuelLogs] = useState([]);

  useEffect(() => {
    fetchFuelLogs();
  }, []);

  const fetchFuelLogs = async () => {
    const { data } = await API.get("/fuel");

    setFuelLogs(data);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Fuel Logs</h1>

      <table border="1">
        <thead>
          <tr>
            <th>Vehicle</th>
            <th>Liters</th>
            <th>Cost</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {fuelLogs.map((fuel) => (
            <tr key={fuel._id}>
              <td>{fuel.vehicle?.vehicleName}</td>

              <td>{fuel.liters}</td>

              <td>₹{fuel.cost}</td>

              <td>
                {new Date(
                  fuel.date
                ).toLocaleDateString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Fuel;