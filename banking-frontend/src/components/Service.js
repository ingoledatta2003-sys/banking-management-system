import React from "react";
import { useNavigate } from "react-router-dom";
import "./Service.css";

function Service() {
  const navigate = useNavigate();

  const goTo = (path) => {
    navigate(path);
  };

  return (
    <div className="service-page">

      {/* Header */}
      <div className="service-header">
        <div>
          <span className="service-label">
            NATIONAL TRUST BANK
          </span>

          <h1>Banking Services</h1>

          <p>
            Manage your banking activities quickly and securely.
          </p>
        </div>

        <button
          className="back-button"
          onClick={() => goTo("/settings")}
        >
          ← Back to Settings
        </button>
      </div>

      {/* Services */}
      <div className="service-grid">

        {/* Deposit */}
        <div className="service-card">
          <div className="service-icon deposit-icon">
            💰
          </div>

          <div>
            <h2>Deposit</h2>
            <p>
              Add money securely to your bank account.
            </p>
          </div>

          <button onClick={() => goTo("/deposit")}>
            Deposit Money →
          </button>
        </div>

        {/* Withdraw */}
        <div className="service-card">
          <div className="service-icon withdraw-icon">
            💸
          </div>

          <div>
            <h2>Withdraw</h2>
            <p>
              Withdraw money from your account securely.
            </p>
          </div>

          <button onClick={() => goTo("/withdraw")}>
            Withdraw Money →
          </button>
        </div>

        {/* Transfer */}
        <div className="service-card">
          <div className="service-icon transfer-icon">
            🔄
          </div>

          <div>
            <h2>Transfer</h2>
            <p>
              Transfer money quickly to another account.
            </p>
          </div>

          <button onClick={() => goTo("/transfer")}>
            Transfer Money →
          </button>
        </div>

        {/* Transactions */}
        <div className="service-card">
          <div className="service-icon transaction-icon">
            📋
          </div>

          <div>
            <h2>Transactions</h2>
            <p>
              View your complete transaction history.
            </p>
          </div>

          <button onClick={() => goTo("/transactions")}>
            View Transactions →
          </button>
        </div>

        {/* Manage Accounts */}
        <div className="service-card">
          <div className="service-icon account-icon">
            🏦
          </div>

          <div>
            <h2>Manage Accounts</h2>
            <p>
              Create and manage your banking accounts.
            </p>
          </div>

          <button onClick={() => goTo("/manage-accounts")}>
            Manage Accounts →
          </button>
        </div>

        {/* Reports */}
        <div className="service-card">
          <div className="service-icon report-icon">
            📊
          </div>

          <div>
            <h2>Reports</h2>
            <p>
              Check account and banking reports.
            </p>
          </div>

          <button onClick={() => goTo("/reports")}>
            View Reports →
          </button>
        </div>

      </div>
    </div>
  );
}

export default Service;