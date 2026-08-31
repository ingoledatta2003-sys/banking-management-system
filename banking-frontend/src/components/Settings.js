
import React from "react";
import { useNavigate } from "react-router-dom";
import "./Settings.css";

function Settings() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("email");
    localStorage.removeItem("name");
    localStorage.removeItem("role");

    navigate("/");
  };

  return (
    <div className="settings-page">
      <div className="settings-container">

        <div className="settings-header">
          <div>
            <h1>Settings</h1>
            <p>
              Manage your banking services and account preferences.
            </p>
          </div>
        </div>

        <div className="settings-grid">

          {/* SERVICE */}
          <div className="settings-card">
            <div className="settings-icon">
              🛟
            </div>

            <div className="settings-content">
              <h2>Service</h2>

              <p>
                Access banking services and customer support.
              </p>

              <button
                onClick={() => navigate("/service")}
              >
                View Service →
              </button>
            </div>
          </div>

          {/* HELP */}
          <div className="settings-card">
            <div className="settings-icon">
              ❓
            </div>

            <div className="settings-content">
              <h2>Help</h2>

              <p>
                Get help with your banking operations and account.
              </p>

              <button
                onClick={() => navigate("/help")}
              >
                Get Help →
              </button>
            </div>
          </div>

          {/* LOGOUT */}
          <div className="settings-card logout-card">
            <div className="settings-icon logout-icon">
              🚪
            </div>

            <div className="settings-content">
              <h2>Logout</h2>

              <p>
                Sign out securely from National Trust Bank.
              </p>

              <button
                className="logout-setting-button"
                onClick={logout}
              >
                Logout →
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Settings;
