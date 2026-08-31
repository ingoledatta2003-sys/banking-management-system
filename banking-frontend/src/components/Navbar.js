
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const [profileOpen, setProfileOpen] = useState(false);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("email");
    localStorage.removeItem("name");
    localStorage.removeItem("role");

    navigate("/");
  };

  const name = localStorage.getItem("name") || "Customer";
  const role = localStorage.getItem("role") || "Customer";

  return (
    <header className="navbar">

      {/* LOGO */}
      <div
        className="navbar-logo"
        onClick={() => navigate("/dashboard")}
      >
        <div className="navbar-logo-icon">🏦</div>

        <div className="navbar-brand">
          <h2>National Truest</h2>
          <span>Bank</span>
        </div>
      </div>

      {/* NAVIGATION */}
      <nav className="navbar-menu">

        <button
          className="navbar-item active"
          onClick={() => navigate("/dashboard")}
        >
          <span>⌂</span>
          Home
        </button>

        <button
          className="navbar-item"
          onClick={() => navigate("/deposit")}
        >
          <span>＋</span>
          Deposit
        </button>

        <button
          className="navbar-item"
          onClick={() => navigate("/withdraw")}
        >
          <span>−</span>
          Withdraw
        </button>

        <button
          className="navbar-item"
          onClick={() => navigate("/transfer")}
        >
          <span>⇄</span>
          Transfer
        </button>

        <button
          className="navbar-item"
          onClick={() => navigate("/transactions")}
        >
          <span>▤</span>
          Transactions
        </button>

      </nav>

      {/* RIGHT SIDE */}
      <div className="navbar-right">

        {/* Notification */}
        <button className="navbar-notification">
          🔔
          <span className="notification-dot"></span>
        </button>

        {/* Profile */}
        <div className="profile-container">

          <button
            className="navbar-profile"
            onClick={() => setProfileOpen(!profileOpen)}
          >
            <div className="profile-avatar">
              {name.charAt(0).toUpperCase()}
            </div>

            <div className="profile-details">
              <strong>{name}</strong>
              <span>{role}</span>
            </div>

            <span className="profile-arrow">
              {profileOpen ? "▲" : "▼"}
            </span>
          </button>

          {/* PROFILE DROPDOWN */}
          {profileOpen && (
            <div className="profile-dropdown">

              <div className="dropdown-header">
                <div className="dropdown-avatar">
                  {name.charAt(0).toUpperCase()}
                </div>

                <div>
                  <strong>{name}</strong>
                  <span>{role}</span>
                </div>
              </div>

              <div className="dropdown-divider"></div>

              <button
                onClick={() => navigate("/profile")}
              >
                👤
                <span>My Profile</span>
              </button>

              <button
                onClick={() => navigate("/settings")}
              >
                ⚙️
                <span>Settings</span>
              </button>

              <button
                onClick={() => alert("Help & Support coming soon")}
              >
                ❓
                <span>Help & Support</span>
              </button>

              <div className="dropdown-divider"></div>

              <button
                className="logout-button"
                onClick={logout}
              >
                🚪
                <span>Logout</span>
              </button>

            </div>
          )}

        </div>

      </div>

    </header>
  );
}

export default Navbar;