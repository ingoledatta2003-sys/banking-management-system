import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Login.css";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {

    e.preventDefault();

    setError("");

    if (!email || !password) {
      setError("Please enter email and password");
      return;
    }

    try {

      setLoading(true);

      console.log("Sending login request...");
      console.log("Email:", email);

      // IMPORTANT:
      // API already contains /api in baseURL
      const response = await API.post(
        "/auth/login",
        {
          email: email,
          password: password
        }
      );

      console.log("Login successful:");
      console.log(response.data);

      // Save login information
      localStorage.setItem(
        "token",
        response.data.token
      );

      localStorage.setItem(
        "email",
        response.data.email
      );

      localStorage.setItem(
        "name",
        response.data.name
      );

      localStorage.setItem(
        "role",
        response.data.role
      );

      // Go to dashboard
      navigate("/dashboard");

    } catch (error) {

      console.error("Login error:", error);

      if (error.response) {

        console.error(
          "Backend status:",
          error.response.status
        );

        console.error(
          "Backend response:",
          error.response.data
        );

        if (typeof error.response.data === "string") {

          setError(error.response.data);

        } else {

          setError(
            error.response.data?.message ||
            "Invalid email or password"
          );
        }

      } else if (error.request) {

        console.error(
          "No response received from backend:",
          error.request
        );

        setError(
          "Cannot connect to Spring Boot server at http://localhost:8084."
        );

      } else {

        console.error(
          "Request error:",
          error.message
        );

        setError(
          "Unable to send login request."
        );
      }

    } finally {

      setLoading(false);

    }
  };

  return (

    <div className="login-page">

      <div className="login-card">

        <div className="login-logo">
          🏦
        </div>

        <h1>
          National Truest Bank
        </h1>

        <p className="login-subtitle">
          Secure Banking Management System
        </p>

        {error && (

          <div className="login-error">
            ❌ {error}
          </div>

        )}

        <form onSubmit={handleLogin}>

          <div className="input-group">

            <label>
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />

          </div>

          <div className="input-group">

            <label>
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
            />

          </div>

          <button
            className="login-button"
            type="submit"
            disabled={loading}
          >

            {loading
              ? "Logging in..."
              : "Login"
            }

          </button>

        </form>

        <p className="switch-login">

          Don't have an account?

          <button
            type="button"
            onClick={() =>
              navigate("/register")
            }
          >
            Create Account
          </button>

        </p>

        <p className="login-footer">
          © 2026 National Truest Bank. All rights reserved.
        </p>

      </div>

    </div>
  );
}

export default Login;