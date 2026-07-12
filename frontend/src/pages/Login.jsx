import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  ArrowRight,
  CheckCircle2,
  Fuel,
  Lock,
  Mail,
  ShieldCheck,
  Truck,
} from "lucide-react";

import API from "../services/api";
import { roles, findRoleByEmail } from "../data/roles";
import "./Login.css";

const roleIcon = {
  fleet_manager: Truck,
  driver: ArrowRight,
  safety_officer: ShieldCheck,
  financial_analyst: Fuel,
};

function Login() {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState(null);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [submitting, setSubmitting] = useState(false);

  const activeRole = roles.find((role) => role.id === selectedRole);

  const pickRole = (role) => {
    setSelectedRole(role.id);
    setFormData({ email: role.email, password: role.password });
  };

  const handleChange = (e) => {
    setSelectedRole(null);
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const completeLogin = (user, token) => {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));
    const matchedRole = roles.find((r) => r.id === user.role);
    navigate(matchedRole ? matchedRole.landing : "/");
  };

  const login = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const { data } = await API.post("/auth/login", formData);
      completeLogin(data.user, data.token);
      return;
    } catch (err) {
      const role = findRoleByEmail(formData.email);

      if (role && role.password === formData.password) {
        const demoUser = {
          name: role.label,
          email: role.email,
          role: role.id,
        };
        toast.info(`Signed in as ${role.label} (demo mode — API unreachable)`);
        completeLogin(demoUser, `demo-token-${role.id}`);
      } else {
        toast.error("Invalid credentials. Try one of the demo roles below.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="login-screen">
      <div className="login-glow-blue" aria-hidden="true" />
      <div className="login-glow-purple" aria-hidden="true" />

      <div className="login-shell">
        <div className="login-brand-block">
          <div className="login-logo">
            <Truck size={26} />
          </div>
          <h1>TransitOps</h1>
          <p className="login-tagline">Smart Transport Operations Platform</p>
        </div>

        <div className="login-card">
          <div className="login-card-head">
            <h2>Sign in to your workspace</h2>
            <p>Select your role to access your platform</p>
          </div>

          <div className="login-card-body">
            <p className="section-label">Select your role</p>
            <div className="role-grid">
              {roles.map((role) => {
                const Icon = roleIcon[role.id];
                const active = selectedRole === role.id;
                return (
                  <button
                    type="button"
                    key={role.id}
                    className={`role-card ${active ? "role-card-active" : ""}`}
                    onClick={() => pickRole(role)}
                    style={
                      active
                        ? {
                            background: `linear-gradient(135deg, ${role.color}22, ${role.color}10)`,
                            borderColor: `${role.color}80`,
                          }
                        : undefined
                    }
                  >
                    {active && (
                      <span
                        className="role-card-check"
                        style={{ background: role.color }}
                      >
                        <CheckCircle2 size={12} />
                      </span>
                    )}
                    <span className="role-card-row">
                      <span
                        className="role-card-icon"
                        style={{ background: active ? role.color : "#334155" }}
                      >
                        <Icon size={18} />
                      </span>
                      <span>
                        <span
                          className="role-card-label"
                          style={active ? { color: "#fff" } : undefined}
                        >
                          {role.label}
                        </span>
                        <span className="role-card-summary">{role.summary}</span>
                      </span>
                    </span>
                    {active && (
                      <span className="role-card-meta">
                        <p>
                          Signing in as <strong>{role.label}</strong>
                        </p>
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <form onSubmit={login} className="credentials-form">
            <label>
              Work email
              <span className="input-wrap">
                <Mail size={14} />
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="you@transitops.io"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="username"
                />
              </span>
            </label>

            <label>
              Password
              <span className="input-wrap">
                <Lock size={14} />
                <input
                  type="password"
                  name="password"
                  required
                  placeholder="Enter any password to demo"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="current-password"
                />
              </span>
            </label>

            <button
              type="submit"
              className="login-submit"
              disabled={submitting}
              style={
                activeRole
                  ? {
                      background: `linear-gradient(135deg, ${activeRole.color}, ${activeRole.color}cc)`,
                      boxShadow: `0 4px 20px ${activeRole.color}40`,
                    }
                  : undefined
              }
            >
              {submitting ? "Signing in…" : activeRole ? `Sign in as ${activeRole.label}` : "Sign In"}
              {!submitting && <ArrowRight size={16} />}
            </button>
          </form>

          <p className="login-hint">
            Demo mode — selecting a role above fills in a working demo account, so you can sign in even without a live backend.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
