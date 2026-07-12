import { useEffect, useState } from "react";
import TripForm from "../components/TripForm";
import API from "../services/api";

function Trips() {
  const [trips, setTrips] = useState([]);

  useEffect(() => {
    fetchTrips();
  }, []);

  const fetchTrips = async () => {
    try {
      const { data } = await API.get("/trips");
      setTrips(data);
    } catch (error) {
      console.error(error);
      alert("Failed to fetch trips");
    }
  };

  const dispatchTrip = async (id) => {
    try {
      await API.put(`/trips/${id}/dispatch`);

      alert("Trip dispatched successfully");

      fetchTrips();
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Unable to dispatch trip"
      );
    }
  };

  const completeTrip = async (id) => {
    try {
      const actualDistance = prompt(
        "Actual Distance (km)"
      );

      if (actualDistance === null) return;

      const fuelConsumed = prompt(
        "Fuel Consumed (Litres)"
      );

      if (fuelConsumed === null) return;

      const fuelCost = prompt(
        "Fuel Cost"
      );

      if (fuelCost === null) return;

      const revenue = prompt(
        "Revenue Earned"
      );

      if (revenue === null) return;

      const remarks = prompt(
        "Remarks (optional)"
      );

      await API.put(`/trips/${id}/complete`, {
        actualDistance: Number(actualDistance),
        fuelConsumed: Number(fuelConsumed),
        fuelCost: Number(fuelCost),
        revenue: Number(revenue),
        remarks,
      });

      alert("Trip completed successfully");

      fetchTrips();
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Unable to complete trip"
      );
    }
  };

  const cancelTrip = async (id) => {
    try {
      if (
        !window.confirm(
          "Cancel this trip?"
        )
      )
        return;

      await API.put(`/trips/${id}/cancel`);

      alert("Trip cancelled");

      fetchTrips();
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Unable to cancel trip"
      );
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Trip Management</h1>

      <TripForm onTripAdded={fetchTrips} />

      <br />

      <table
        border="1"
        cellPadding="10"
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
            <th>Source</th>
            <th>Destination</th>
            <th>Vehicle</th>
            <th>Driver</th>
            <th>Status</th>
            <th width="280">Actions</th>
          </tr>
        </thead>

        <tbody>
          {trips.length > 0 ? (
            trips.map((trip) => (
              <tr key={trip._id}>
                <td>{trip.source}</td>

                <td>{trip.destination}</td>

                <td>
                  {trip.vehicle?.vehicleName ||
                    "-"}
                </td>

                <td>
                  {trip.driver?.name || "-"}
                </td>

                <td>{trip.status}</td>

                <td>
                  {trip.status === "Draft" && (
                    <button
                      onClick={() =>
                        dispatchTrip(trip._id)
                      }
                    >
                      Dispatch
                    </button>
                  )}

                  {trip.status ===
                    "Dispatched" && (
                    <>
                      <button
                        onClick={() =>
                          completeTrip(
                            trip._id
                          )
                        }
                      >
                        Complete
                      </button>

                      <button
                        style={{
                          marginLeft: 10,
                        }}
                        onClick={() =>
                          cancelTrip(trip._id)
                        }
                      >
                        Cancel
                      </button>
                    </>
                  )}

                  {(trip.status ===
                    "Completed" ||
                    trip.status ===
                      "Cancelled") && (
                    <span>✔ Finished</span>
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="6"
                style={{
                  textAlign: "center",
                  padding: 20,
                }}
              >
                No trips found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Trips;