
import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Reports.css";

function Report() {
  const navigate = useNavigate();

  const [accountNumber, setAccountNumber] = useState("");
  const [transactions, setTransactions] = useState([]);

  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState("");

  const [reportType, setReportType] = useState("ALL");

  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const searchReport = async (e) => {
    e.preventDefault();

    if (!accountNumber.trim()) {
      setError("Please enter an account number.");
      return;
    }

    setLoading(true);
    setError("");
    setSearched(false);
    setTransactions([]);

    try {
      const response = await fetch(
        `http://localhost:8084/api/transactions/${encodeURIComponent(
          accountNumber.trim()
        )}`
      );

      if (!response.ok) {
        throw new Error("Account not found or server error.");
      }

      const data = await response.json();

      if (!Array.isArray(data)) {
        throw new Error("Invalid transaction data received.");
      }

      setTransactions(data);
      setSearched(true);
    } catch (err) {
      console.error("Report error:", err);

      setError(
        err.message ||
          "Unable to load report. Please check the backend server."
      );
    } finally {
      setLoading(false);
    }
  };

  const clearReport = () => {
    setAccountNumber("");
    setTransactions([]);
    setSearched(false);
    setError("");
    setReportType("ALL");
    setFromDate("");
    setToDate("");
  };

  /*
   * REAL DATABASE TRANSACTIONS
   * Filtering is done only on data received from Spring Boot.
   */
  const filteredTransactions = useMemo(() => {
    return transactions.filter((transaction) => {
      const type =
        transaction.transactionType?.toUpperCase() || "";

      // Report type
      if (reportType !== "ALL") {
        if (!type.includes(reportType)) {
          return false;
        }
      }

      // From date
      if (fromDate && transaction.transactionDate) {
        const transactionDate =
          transaction.transactionDate.substring(0, 10);

        if (transactionDate < fromDate) {
          return false;
        }
      }

      // To date
      if (toDate && transaction.transactionDate) {
        const transactionDate =
          transaction.transactionDate.substring(0, 10);

        if (transactionDate > toDate) {
          return false;
        }
      }

      return true;
    });
  }, [transactions, reportType, fromDate, toDate]);

  /*
   * REAL totals calculated from database transactions
   */
  const totalDeposits = filteredTransactions
    .filter((transaction) => {
      const type =
        transaction.transactionType?.toUpperCase() || "";

      return (
        type.includes("DEPOSIT") ||
        type.includes("CREDIT")
      );
    })
    .reduce(
      (total, transaction) =>
        total + Number(transaction.amount || 0),
      0
    );

  const totalWithdrawals = filteredTransactions
    .filter((transaction) => {
      const type =
        transaction.transactionType?.toUpperCase() || "";

      return (
        type.includes("WITHDRAW") ||
        type.includes("DEBIT")
      );
    })
    .reduce(
      (total, transaction) =>
        total + Number(transaction.amount || 0),
      0
    );

  const totalTransfers = filteredTransactions
    .filter((transaction) => {
      const type =
        transaction.transactionType?.toUpperCase() || "";

      return type.includes("TRANSFER");
    })
    .reduce(
      (total, transaction) =>
        total + Number(transaction.amount || 0),
      0
    );

  /*
   * The backend gives balanceAfterTransaction.
   *
   * Because transactions are returned in descending date order,
   * the first transaction is normally the latest transaction.
   */
  const currentBalance =
    filteredTransactions.length > 0
      ? Number(
          filteredTransactions[0].balanceAfterTransaction || 0
        )
      : 0;

  const formatMoney = (value) => {
    return Number(value || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  const formatDate = (date) => {
    if (!date) return "-";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getTypeClass = (type) => {
    const value = type?.toUpperCase() || "";

    if (value.includes("DEPOSIT") || value.includes("CREDIT")) {
      return "report-type deposit";
    }

    if (value.includes("WITHDRAW") || value.includes("DEBIT")) {
      return "report-type withdrawal";
    }

    if (value.includes("TRANSFER")) {
      return "report-type transfer";
    }

    return "report-type";
  };

  const isCredit = (type) => {
    const value = type?.toUpperCase() || "";

    return (
      value.includes("DEPOSIT") ||
      value.includes("CREDIT")
    );
  };

  return (
    <div className="report-page">

      {/* HEADER */}
      <div className="report-topbar">

        <div>
          <div className="report-brand">
            NATIONAL TRUST BANK
          </div>

          <h1>Reports & Analytics</h1>

          <p>
            Generate a real-time report from your banking transactions.
          </p>
        </div>

        <button
          className="report-back-btn"
          onClick={() => navigate("/service")}
        >
          ← Back to Services
        </button>

      </div>

      {/* SEARCH */}
      <section className="report-filter-card">

        <div className="filter-heading">

          <div className="filter-icon">
            📊
          </div>

          <div>
            <h2>Generate Account Report</h2>

            <p>
              Search your account to load transactions from the bank database.
            </p>
          </div>

        </div>

        <form
          className="report-form"
          onSubmit={searchReport}
        >

          <div className="report-field">
            <label>Account Number</label>

            <input
              type="text"
              value={accountNumber}
              onChange={(e) =>
                setAccountNumber(e.target.value)
              }
              placeholder="Enter account number"
            />
          </div>

          <div className="report-field">
            <label>Report Type</label>

            <select
              value={reportType}
              onChange={(e) =>
                setReportType(e.target.value)
              }
            >
              <option value="ALL">
                All Transactions
              </option>

              <option value="DEPOSIT">
                Deposits
              </option>

              <option value="WITHDRAW">
                Withdrawals
              </option>

              <option value="TRANSFER">
                Transfers
              </option>
            </select>
          </div>

          <div className="report-field">
            <label>From Date</label>

            <input
              type="date"
              value={fromDate}
              onChange={(e) =>
                setFromDate(e.target.value)
              }
            />
          </div>

          <div className="report-field">
            <label>To Date</label>

            <input
              type="date"
              value={toDate}
              onChange={(e) =>
                setToDate(e.target.value)
              }
            />
          </div>

          <div className="filter-buttons">

            <button
              type="submit"
              className="generate-btn"
              disabled={loading}
            >
              {loading
                ? "Loading..."
                : "Generate Report"}
            </button>

            <button
              type="button"
              className="clear-btn"
              onClick={clearReport}
            >
              Clear
            </button>

          </div>

        </form>

        {/* ERROR */}
        {error && (
          <div className="report-error">
            ⚠️ {error}
          </div>
        )}

      </section>

      {/* REPORT */}
      {searched && !error && (
        <>

          {/* ACCOUNT HEADER */}
          <section className="account-report-header">

            <div className="account-info">

              <div className="account-avatar">
                🏦
              </div>

              <div>

                <span>REAL ACCOUNT REPORT</span>

                <h2>
                  {accountNumber}
                </h2>

                <p>
                  Data loaded directly from bank transactions
                </p>

              </div>

            </div>

            <div className="report-actions">

              <button
                className="print-btn"
                onClick={() => window.print()}
              >
                🖨 Print Report
              </button>

            </div>

          </section>

          {/* SUMMARY */}
          <section className="summary-grid">

            <div className="summary-card balance-card">

              <div className="summary-top">
                <span>Current Balance</span>

                <div className="summary-icon">
                  ₹
                </div>
              </div>

              <h2>
                ₹{formatMoney(currentBalance)}
              </h2>

              <p>
                Latest balance from transaction record
              </p>

            </div>

            <div className="summary-card">

              <div className="summary-top">
                <span>Total Deposits</span>

                <div className="summary-icon green">
                  ↗
                </div>
              </div>

              <h2>
                ₹{formatMoney(totalDeposits)}
              </h2>

              <p className="positive-text">
                Real database transactions
              </p>

            </div>

            <div className="summary-card">

              <div className="summary-top">
                <span>Total Withdrawals</span>

                <div className="summary-icon red">
                  ↘
                </div>
              </div>

              <h2>
                ₹{formatMoney(totalWithdrawals)}
              </h2>

              <p className="negative-text">
                Real database transactions
              </p>

            </div>

            <div className="summary-card">

              <div className="summary-top">
                <span>Transactions</span>

                <div className="summary-icon blue">
                  #
                </div>
              </div>

              <h2>
                {filteredTransactions.length}
              </h2>

              <p>
                Real transaction records
              </p>

            </div>

          </section>

          {/* ACCOUNT INFORMATION */}
          <section className="analytics-grid">

            <div className="analytics-card">

              <div className="analytics-title">

                <div>
                  <h2>Transaction Summary</h2>

                  <p>
                    Calculated from real database records
                  </p>
                </div>

                <span className="overview-badge">
                  LIVE DATA
                </span>

              </div>

              <div className="report-summary-row">
                <span>Deposits</span>

                <strong className="green-text">
                  ₹{formatMoney(totalDeposits)}
                </strong>
              </div>

              <div className="report-summary-row">
                <span>Withdrawals</span>

                <strong className="red-text">
                  ₹{formatMoney(totalWithdrawals)}
                </strong>
              </div>

              <div className="report-summary-row">
                <span>Transfers</span>

                <strong className="blue-text">
                  ₹{formatMoney(totalTransfers)}
                </strong>
              </div>

              <div className="report-summary-row total-row">
                <span>Current Balance</span>

                <strong>
                  ₹{formatMoney(currentBalance)}
                </strong>
              </div>

            </div>

            <div className="analytics-card">

              <div className="analytics-title">

                <div>
                  <h2>Report Details</h2>

                  <p>
                    Selected report information
                  </p>
                </div>

              </div>

              <div className="info-row">
                <span>Account</span>
                <strong>{accountNumber}</strong>
              </div>

              <div className="info-row">
                <span>Report Type</span>
                <strong>
                  {reportType === "ALL"
                    ? "All Transactions"
                    : reportType}
                </strong>
              </div>

              <div className="info-row">
                <span>From</span>
                <strong>
                  {fromDate || "All Dates"}
                </strong>
              </div>

              <div className="info-row">
                <span>To</span>
                <strong>
                  {toDate || "All Dates"}
                </strong>
              </div>

              <div className="info-row">
                <span>Records</span>
                <strong>
                  {filteredTransactions.length}
                </strong>
              </div>

            </div>

          </section>

          {/* TRANSACTION TABLE */}
          <section className="transaction-section">

            <div className="transaction-header">

              <div>
                <h2>Transaction History</h2>

                <p>
                  Actual transactions retrieved from the banking database
                </p>
              </div>

              <span className="transaction-count">
                {filteredTransactions.length} Records
              </span>

            </div>

            {filteredTransactions.length > 0 ? (

              <div className="table-wrapper">

                <table>

                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Date & Time</th>
                      <th>Type</th>
                      <th>Description</th>
                      <th>Amount</th>
                      <th>Balance After</th>
                    </tr>
                  </thead>

                  <tbody>

                    {filteredTransactions.map(
                      (transaction) => {

                        const credit = isCredit(
                          transaction.transactionType
                        );

                        return (
                          <tr key={transaction.id}>

                            <td>
                              <strong className="transaction-id">
                                #{transaction.id}
                              </strong>
                            </td>

                            <td>
                              {formatDate(
                                transaction.transactionDate
                              )}
                            </td>

                            <td>
                              <span
                                className={getTypeClass(
                                  transaction.transactionType
                                )}
                              >
                                {transaction.transactionType}
                              </span>
                            </td>

                            <td>
                              {transaction.description ||
                                "—"}
                            </td>

                            <td>

                              <strong
                                className={
                                  credit
                                    ? "amount-positive"
                                    : "amount-negative"
                                }
                              >
                                {credit ? "+" : "-"}₹
                                {formatMoney(
                                  transaction.amount
                                )}
                              </strong>

                            </td>

                            <td>

                              <strong>
                                ₹
                                {formatMoney(
                                  transaction.balanceAfterTransaction
                                )}
                              </strong>

                            </td>

                          </tr>
                        );
                      }
                    )}

                  </tbody>

                </table>

              </div>

            ) : (

              <div className="empty-report">

                <div className="empty-icon">
                  🔎
                </div>

                <h3>
                  No Transactions Found
                </h3>

                <p>
                  No transactions match your selected filters.
                </p>

              </div>

            )}

          </section>

          {/* FOOTER */}
          <div className="report-footer">

            <span>
              National Trust Bank
            </span>

            <span>
              Report generated from live transaction data
            </span>

          </div>

        </>
      )}

      {!searched && !error && (
        <div className="report-empty-state">

          <div className="empty-state-icon">
            📊
          </div>

          <h2>
            Generate Account Report
          </h2>

          <p>
            Enter a valid account number above to retrieve
            real transaction information from the banking database.
          </p>

        </div>
      )}

    </div>
  );
}

export default Report;
