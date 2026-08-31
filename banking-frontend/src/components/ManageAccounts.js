
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./ManageAccounts.css";

function ManageAccounts() {
  const navigate = useNavigate();

  const [accounts, setAccounts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadAccounts();
  }, []);

  // =========================================================
  // LOAD ALL ACCOUNTS
  // =========================================================
  const loadAccounts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/accounts");

      console.log("Accounts received from backend:", response.data);

      setAccounts(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      console.error("Error loading accounts:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load accounts from backend."
      );
    } finally {
      setLoading(false);
    }
  };

  // =========================================================
  // SEARCH
  // =========================================================
  const filteredAccounts = accounts.filter((account) => {
    const searchText = search.toLowerCase().trim();

    return (
      String(account.accountNumber || "")
        .toLowerCase()
        .includes(searchText) ||

      String(account.customer?.name || "")
        .toLowerCase()
        .includes(searchText) ||

      // IMPORTANT:
      // Backend field is "phone", NOT "mobile"
      String(account.customer?.phone || "")
        .toLowerCase()
        .includes(searchText) ||

      String(account.customer?.email || "")
        .toLowerCase()
        .includes(searchText)
    );
  });
  const deleteAccount = async (accountNumber) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete account ${accountNumber}?\n\n` +
      `This will permanently delete the account and its transaction history.`
    );

    if (!confirmed) {
      return;
    }

    try {
      setError("");

      await API.delete(`/accounts/${accountNumber}`);

      alert("Account deleted successfully.");

      // Reload accounts after deletion
      await loadAccounts();

    } catch (err) {
      console.error("Delete account error:", err);

      setError(
        err.response?.data?.message ||
        err.response?.data ||
        "Unable to delete account."
      );
    }
  };
  // =========================================================
  // VIEW ACCOUNT
  // =========================================================
  const viewAccount = (accountNumber) => {
    navigate(`/account/${accountNumber}`);
  };

  return (
    <div className="manage-page">

      {/* =====================================================
          HEADER
      ===================================================== */}
      <div className="manage-header">
        <div>
          <h1>Manage Accounts</h1>
          <p>
            Search, view and manage all customer accounts.
          </p>
        </div>

        <button
          className="back-button"
          onClick={() => navigate("/dashboard")}
        >
          ← Dashboard
        </button>
      </div>

      {/* =====================================================
          SEARCH
      ===================================================== */}
      <div className="find-account-card">

        <div className="find-title">

          <div className="find-icon">
            🔍
          </div>

          <div>
            <h2>Find Account</h2>

            <p>
              Search using account number, customer name,
              mobile or email.
            </p>
          </div>

        </div>

        <input
          type="text"
          placeholder="Search account number, customer name, mobile or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      {/* =====================================================
          ACCOUNTS CARD
      ===================================================== */}
      <div className="accounts-card">

        <div className="accounts-card-header">

          <div>
            <h2>Customer Accounts</h2>

            <p>
              All accounts from National Truest Bank
            </p>
          </div>

          <button
            className="refresh-btn"
            onClick={loadAccounts}
            disabled={loading}
          >
            🔄 {loading ? "Loading..." : "Refresh"}
          </button>

        </div>

        {/* ===================================================
            LOADING
        =================================================== */}
        {loading && (
          <div className="no-accounts">

            <div className="no-account-icon">
              ⏳
            </div>

            <h3>
              Loading accounts...
            </h3>

            <p>
              Connecting to banking server.
            </p>

          </div>
        )}

        {/* ===================================================
            ERROR
        =================================================== */}
        {!loading && error && (
          <div className="no-accounts">

            <div className="no-account-icon">
              ⚠️
            </div>

            <h3>
              Unable to load accounts
            </h3>

            <p>
              {error}
            </p>

            <button
              className="refresh-btn"
              onClick={loadAccounts}
            >
              Try Again
            </button>

          </div>
        )}

        {/* ===================================================
            NO ACCOUNTS
        =================================================== */}
        {!loading &&
          !error &&
          filteredAccounts.length === 0 && (
            <div className="no-accounts">

              <div className="no-account-icon">
                👤
              </div>

              <h3>
                No accounts found
              </h3>

              <p>
                {accounts.length === 0
                  ? "No accounts are available in the database."
                  : "Try another search."}
              </p>

            </div>
          )}

        {/* ===================================================
            ACCOUNT TABLE
        =================================================== */}
        {!loading &&
          !error &&
          filteredAccounts.length > 0 && (

            <div className="accounts-table-container">

              <table className="accounts-table">

                <thead>
                  <tr>
                    <th>Account Number</th>
                    <th>Customer</th>
                    <th>Mobile</th>
                    <th>Account Type</th>
                    <th>Balance</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>

                  {filteredAccounts.map((account) => (

                    <tr key={account.id}>

                      {/* ACCOUNT NUMBER */}
                      <td>
                        <strong>
                          {account.accountNumber}
                        </strong>
                      </td>

                      {/* CUSTOMER */}
                      <td>

                        <div className="customer-cell">

                          <div className="customer-avatar">

                            {account.customer?.name
                              ? account.customer.name
                                  .charAt(0)
                                  .toUpperCase()
                              : "C"}

                          </div>

                          <div>

                            <strong>
                              {account.customer?.name ||
                                "Customer"}
                            </strong>

                            <small>
                              {account.customer?.email ||
                                "-"}
                            </small>

                          </div>

                        </div>

                      </td>

                      {/* =================================================
                          MOBILE

                          BACKEND RETURNS:
                          customer.phone

                          NOT:
                          customer.mobile
                      ================================================= */}
                      <td>
                        {account.customer?.phone || "-"}
                      </td>

                      {/* ACCOUNT TYPE */}
                      <td>
                        {account.accountType === "SAVINGS"
                          ? "Savings"
                          : "Current"}
                      </td>

                      {/* BALANCE */}
                      <td>
                        <strong>
                          ₹
                          {Number(
                            account.balance ?? 0
                          ).toLocaleString("en-IN")}
                        </strong>
                      </td>

                      {/* STATUS */}
                      <td>

                        <span className="status-active">
                          {account.status || "ACTIVE"}
                        </span>

                      </td>

                      {/* ACTION */}
					  <td>
					    <div className="action-buttons">

					      <button
					        className="view-btn"
					        onClick={() =>
					          viewAccount(account.accountNumber)
					        }
					      >
					        👁 View
					      </button>

					      <button
					        className="delete-btn"
					        onClick={() =>
					          deleteAccount(account.accountNumber)
					        }
					      >
					        🗑 Delete
					      </button>

					    </div>
					  </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>
          )}

      </div>

    </div>
  );
}

export default ManageAccounts;
