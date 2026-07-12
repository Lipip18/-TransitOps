import { useState } from "react";
import API from "../services/api";

function Login() {
  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const handleSubmit = async (
    e
  ) => {
    e.preventDefault();

    try {
      const { data } =
        await API.post(
          "/auth/login",
          {
            email,
            password,
          }
        );

      localStorage.setItem(
        "token",
        data.token
      );

      window.location.href = "/";
    } catch (error) {
      alert("Login Failed");
    }
  };

  return (
    <div style={{ padding: "50px" }}>
      <h1>TransitOps Login</h1>

      <form
        onSubmit={handleSubmit}
      >
        <input
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(
              e.target.value
            )
          }
        />

        <br />
        <br />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(
              e.target.value
            )
          }
        />

        <br />
        <br />

        <button>
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;