import {
  BrowserRouter,
  Outlet,
  Route,
  Routes,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Sidebar from "./components/Sidebar";

import AuditLogs from "./pages/AuditLogs";
import Dashboard from "./pages/Dashboard";
import Drivers from "./pages/Drivers";
import Fuel from "./pages/Fuel";
import Login from "./pages/Login";
import Maintenance from "./pages/Maintenance";
import Notifications from "./pages/Notifications";
import Profile from "./pages/Profile";
import Reports from "./pages/Reports";
import Trips from "./pages/Trips";
import Users from "./pages/Users";
import Vehicles from "./pages/Vehicles";
// Layout for all protected pages
function Layout() {
  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
      }}
    >
      <Sidebar />

      <div
        style={{
          flex: 1,
          background: "#f8fafc",
        }}
      >
        <Navbar />

        <Outlet />
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Route */}
        <Route
          path="/login"
          element={<Login />}
        />

        {/* Protected Routes */}
        <Route
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route
            path="/"
            element={<Dashboard />}
          />

          <Route
            path="/vehicles"
            element={<Vehicles />}
          />

          <Route
            path="/drivers"
            element={<Drivers />}
          />

          <Route
            path="/trips"
            element={<Trips />}
          />

          <Route
            path="/maintenance"
            element={<Maintenance />}
          />

          <Route
            path="/fuel"
            element={<Fuel />}
          />

          <Route
            path="/reports"
            element={<Reports />}
          />

          <Route
            path="/profile"
            element={<Profile />}
          />

          <Route
            path="/users"
            element={<Users />}
          />
        </Route>
        <Route
  path="/notifications"
  element={<Notifications />}
/>
<Route
  path="/audit"
  element={<AuditLogs />}
/>

        {/* Optional 404 Page */}
        <Route
          path="*"
          element={
            <h2 style={{ padding: "40px" }}>
              404 - Page Not Found
            </h2>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;