import { Link } from "react-router-dom";

function Sidebar() {
    return (
        <div
            style={{
                width: "250px",
                background: "#0f172a",
                color: "white",
                minHeight: "100vh",
                padding: "20px",
            }}
        >
            <h2>🚚 TransitOps</h2>

            <nav
                style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "15px",
                    marginTop: "30px",
                }}
            >
                <Link to="/">Dashboard</Link>
                <Link to="/vehicles">Vehicles</Link>
                <Link to="/drivers">Drivers</Link>
                <Link to="/trips">Trips</Link>
                <Link to="/maintenance">Maintenance</Link>
                <Link to="/reports">Reports</Link>
                <Link to="/fuel">Fuel Logs</Link>
                <Link to="/users">👥 Users</Link>
                <Link to="/profile">👤 Profile</Link>
                <Link to="/notifications">
  🔔 Notifications
</Link>
<Link to="/audit">
   📜 Audit Logs
</Link>
            </nav>
        </div>
    );
}

export default Sidebar;