import { useEffect, useState } from "react";
import API from "../services/api";

function RecentTrips() {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTrips();
  }, []);

  const fetchTrips = async () => {
    try {
      setLoading(true);

      const { data } = await API.get("/trips");

      setTrips(data.slice(0, 5));
    } catch (error) {
      console.error("Error fetching trips:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div
        style={{
          marginTop: "30px",
          background: "#fff",
          padding: "20px",
          borderRadius: "10px",
        }}
      >
        <h2>Recent Trips</h2>
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div
      style={{
        marginTop: "30px",
        background: "#fff",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 2px 8px rgba(0,0,0,.08)",
      }}
    >
      <h2 style={{ marginBottom: "20px" }}>
        Recent Trips
      </h2>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
        }}
      >
        <thead
          style={{
            background: "#1e293b",
            color: "#fff",
          }}
        >
          <tr>
            <th style={{ padding: "10px" }}>
              Vehicle
            </th>

            <th style={{ padding: "10px" }}>
              Driver
            </th>

            <th style={{ padding: "10px" }}>
              Route
            </th>

            <th style={{ padding: "10px" }}>
              Status
            </th>

            <th style={{ padding: "10px" }}>
              Date
            </th>
          </tr>
        </thead>

        <tbody>
          {trips.length > 0 ? (
            trips.map((trip) => (
              <tr
                key={trip._id}
                style={{
                  borderBottom:
                    "1px solid #e5e7eb",
                }}
              >
                <td style={{ padding: "10px" }}>
                  {trip.vehicle?.vehicleName ||
                    "-"}
                </td>

                <td style={{ padding: "10px" }}>
                  {trip.driver?.name || "-"}
                </td>

                <td style={{ padding: "10px" }}>
                  {trip.source} →{" "}
                  {trip.destination}
                </td>

                <td style={{ padding: "10px" }}>
                  {trip.status}
                </td>

                <td style={{ padding: "10px" }}>
                  {new Date(
                    trip.createdAt
                  ).toLocaleDateString()}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="5"
                style={{
                  padding: "20px",
                  textAlign: "center",
                }}
              >
                No recent trips found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default RecentTrips;