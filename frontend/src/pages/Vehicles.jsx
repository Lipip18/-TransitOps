import { useEffect, useState } from "react";
import API from "../services/api";

function Vehicles() {
  const [vehicles, setVehicles] =
    useState([]);

  useEffect(() => {
    fetchVehicles();
  }, []);

  const fetchVehicles =
    async () => {
      const { data } =
        await API.get("/vehicles");

      setVehicles(data);
    };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Vehicles</h1>

      <table border="1">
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
              <td>
                {
                  vehicle.registrationNumber
                }
              </td>

              <td>
                {vehicle.vehicleName}
              </td>

              <td>
                {vehicle.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Vehicles;