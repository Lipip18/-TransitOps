import { Bell, ChevronRight, LogOut, Moon, Sun } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

import { useTheme } from "../context/ThemeContext";
import { roles } from "../data/roles";
import "../styles/navbar.css";

const titles = {
  "/": "Dashboard",
  "/vehicles": "Vehicles",
  "/drivers": "Drivers",
  "/trips": "Trips",
  "/maintenance": "Maintenance",
  "/fuel": "Fuel & Expenses",
  "/reports": "Reports & Analytics",
  "/notifications": "Notifications",
};

function Navbar() {
  const { darkMode, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  let user = {};
  try {
    user = JSON.parse(localStorage.getItem("user") || "{}");
  } catch {
    user = {};
  }

  const roleMeta = roles.find((r) => r.id === user.role);
  const roleColor = roleMeta?.color || "#2563EB";
  const initials = (user.name || "TO")
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  return (
    <nav className="navbar">
      <div className="navbar-breadcrumb">
        <span className="navbar-breadcrumb-root">TransitOps</span>
        <ChevronRight size={14} className="navbar-breadcrumb-sep" />
        <span className="navbar-breadcrumb-current">
          {titles[location.pathname] || "TransitOps"}
        </span>
      </div>

      <div className="nav-right">
        <button className="theme-btn" onClick={toggleTheme} title="Toggle theme">
          {darkMode ? <Sun size={17} /> : <Moon size={17} />}
        </button>

        <button
          className="theme-btn"
          onClick={() => navigate("/notifications")}
          title="Notifications"
        >
          <Bell size={17} />
        </button>

        <div className="nav-user">
          <span className="nav-avatar" style={{ background: roleColor }}>
            {initials}
          </span>
          <div className="nav-user-meta">
            <span className="nav-user-name">{user.name || "Guest"}</span>
            {roleMeta && (
              <span
                className="nav-user-role"
                style={{ color: roleColor, background: `${roleColor}18` }}
              >
                {roleMeta.label}
              </span>
            )}
          </div>
        </div>

        <button className="theme-btn logout-btn" onClick={logout} title="Sign out">
          <LogOut size={16} />
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
