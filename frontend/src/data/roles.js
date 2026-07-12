// Demo personas for the four TransitOps user roles described in the brief.
// In production these credentials live on the auth server; here they also
// power a local fallback sign-in so the UI is fully demoable even if the
// API isn't running yet.
export const roles = [
  {
    id: "fleet_manager",
    label: "Fleet Manager",
    subtitle: "Asset & Operations",
    ticket: "FM",
    summary: "Oversees fleet assets, maintenance, vehicle lifecycle, and operational efficiency.",
    landing: "/",
    email: "fleet.manager@transitops.io",
    password: "Fleet@123",
    accent: "blue",
    color: "#2563EB",
  },
  {
    id: "driver",
    label: "Driver",
    subtitle: "Trip Operations",
    ticket: "DR",
    summary: "Creates trips, assigns vehicles and drivers, and monitors active deliveries.",
    landing: "/trips",
    email: "driver@transitops.io",
    password: "Driver@123",
    accent: "cyan",
    color: "#0891B2",
  },
  {
    id: "safety_officer",
    label: "Safety Officer",
    subtitle: "Compliance & Safety",
    ticket: "SO",
    summary: "Ensures driver compliance, tracks license validity, and monitors safety scores.",
    landing: "/drivers",
    email: "safety.officer@transitops.io",
    password: "Safety@123",
    accent: "green",
    color: "#059669",
  },
  {
    id: "financial_analyst",
    label: "Financial Analyst",
    subtitle: "Finance & Analytics",
    ticket: "FA",
    summary: "Reviews operational expenses, fuel consumption, maintenance costs, and profitability.",
    landing: "/reports",
    email: "finance.analyst@transitops.io",
    password: "Finance@123",
    accent: "purple",
    color: "#7C3AED",
  },
];

export const findRoleByEmail = (email) =>
  roles.find((r) => r.email.toLowerCase() === String(email || "").toLowerCase());

// Which sidebar sections each role is permitted to see (RBAC per spec 3.1).
export const roleAccess = {
  fleet_manager: ["dashboard", "vehicles", "drivers", "trips", "maintenance", "fuel", "reports", "notifications"],
  driver: ["dashboard", "trips", "vehicles", "notifications"],
  safety_officer: ["dashboard", "drivers", "notifications", "reports"],
  financial_analyst: ["dashboard", "fuel", "reports", "notifications"],
};
