import {
  BarChart3,
  Car,
  ClipboardList,
  Fuel,
  Home,
  Truck,
  Users,
  Wrench,
} from "lucide-react";

import { NavLink } from "react-router-dom";

import { roleAccess, roles } from "../data/roles";
import "../styles/sidebar.css";

const menus = [
  { key: "dashboard", title: "Dashboard", icon: <Home size={16} />, path: "/" },
  { key: "vehicles", title: "Vehicles", icon: <Truck size={16} />, path: "/vehicles" },
  { key: "drivers", title: "Drivers", icon: <Users size={16} />, path: "/drivers" },
  { key: "trips", title: "Trips", icon: <Car size={16} />, path: "/trips" },
  { key: "maintenance", title: "Maintenance", icon: <Wrench size={16} />, path: "/maintenance" },
  { key: "fuel", title: "Fuel & Expenses", icon: <Fuel size={16} />, path: "/fuel" },
  { key: "reports", title: "Reports & Analytics", icon: <BarChart3 size={16} />, path: "/reports" },
  { key: "notifications", title: "Notifications", icon: <ClipboardList size={16} />, path: "/notifications" },
];

function initialsFrom(name = "TO") {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function Sidebar() {
  let user = {};
  try {
    user = JSON.parse(localStorage.getItem("user") || "{}");
  } catch {
    user = {};
  }

  const roleMeta = roles.find((r) => r.id === user.role);
  const allowed = roleAccess[user.role] || menus.map((m) => m.key);
  const visibleMenus = menus.filter((m) => allowed.includes(m.key));
  const roleColor = roleMeta?.color || "#2563EB";

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="sidebar-brand-icon" style={{ background: roleColor }}>
          <Truck size={15} />
        </span>
        <span className="sidebar-brand-text-wrap">
          <span className="sidebar-brand-text">TransitOps</span>
          {roleMeta && (
            <span className="sidebar-brand-sub">{roleMeta.subtitle}</span>
          )}
        </span>
      </div>

      {roleMeta && (
        <div className="sidebar-user">
          <div
            className="sidebar-user-card"
            style={{ background: `${roleColor}20` }}
          >
            <span
              className="sidebar-user-avatar"
              style={{ background: roleColor }}
            >
              {initialsFrom(user.name || roleMeta.label)}
            </span>
            <div>
              <p className="sidebar-user-name">{user.name || roleMeta.label}</p>
              <p className="sidebar-user-role" style={{ color: roleColor }}>
                {roleMeta.label}
              </p>
            </div>
          </div>
        </div>
      )}

      <nav className="sidebar-nav">
        {visibleMenus.map((menu) => (
          <NavLink
            key={menu.path}
            to={menu.path}
            end={menu.path === "/"}
            className={({ isActive }) => (isActive ? "menu active" : "menu")}
            style={({ isActive }) =>
              isActive ? { background: roleColor } : undefined
            }
          >
            {menu.icon}
            <span>{menu.title}</span>
          </NavLink>
        ))}
      </nav>

      {roleMeta && (
        <div className="sidebar-role">
          <span className="sidebar-role-tag">{roleMeta.ticket}</span>
          <div>
            <p className="sidebar-role-label">{roleMeta.label}</p>
            <p className="sidebar-role-scope">Role-based access</p>
          </div>
        </div>
      )}
    </aside>
  );
}

export default Sidebar;
