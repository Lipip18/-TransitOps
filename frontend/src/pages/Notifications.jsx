import { useEffect, useState } from "react";
import API from "../services/api";

function Notifications() {
  const [notifications, setNotifications] =
    useState([]);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications =
    async () => {
      const { data } =
        await API.get(
          "/notifications"
        );

      setNotifications(data);
    };

  const markRead = async (id) => {
    await API.put(
      `/notifications/${id}`
    );

    fetchNotifications();
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Notifications</h1>

      {notifications.map((n) => (
        <div
          key={n._id}
          style={{
            border: "1px solid #ddd",
            padding: 15,
            marginTop: 15,
            borderRadius: 8,
            background: n.isRead
              ? "#fff"
              : "#e0f2fe",
          }}
        >
          <h3>{n.title}</h3>

          <p>{n.message}</p>

          <small>
            {new Date(
              n.createdAt
            ).toLocaleString()}
          </small>

          {!n.isRead && (
            <button
              onClick={() =>
                markRead(n._id)
              }
            >
              Mark Read
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

export default Notifications;