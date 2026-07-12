import { useEffect, useState } from "react";
import TripForm from "../components/TripForm";
import API from "../services/api";

function Trips() {
  const [trips, setTrips] =
    useState([]);

  useEffect(() => {
    fetchTrips();
  }, []);

  const fetchTrips =
    async () => {
      const { data } =
        await API.get("/trips");

      setTrips(data);
    };

  const dispatchTrip =
    async (id) => {
      await API.put(
        `/trips/${id}/dispatch`
      );

      fetchTrips();
    };

  const completeTrip =
    async (id) => {
      await API.put(
        `/trips/${id}/complete`
      );

      fetchTrips();
    };

  return (
    <div style={{ padding: 20 }}>
      <h1>Trips</h1>

      <TripForm
        onTripAdded={fetchTrips}
      />

      <table border="1">
        <thead>
          <tr>
            <th>Source</th>
            <th>Destination</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {trips.map((trip) => (
            <tr key={trip._id}>
              <td>{trip.source}</td>

              <td>
                {trip.destination}
              </td>

              <td>{trip.status}</td>

              <td>
                {trip.status ===
                  "Draft" && (
                  <button
                    onClick={() =>
                      dispatchTrip(
                        trip._id
                      )
                    }
                  >
                    Dispatch
                  </button>
                )}

                {trip.status ===
                  "Dispatched" && (
                  <button
                    onClick={() =>
                      completeTrip(
                        trip._id
                      )
                    }
                  >
                    Complete
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Trips;