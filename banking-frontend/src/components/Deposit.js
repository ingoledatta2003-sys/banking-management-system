import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./BankingForms.css";

function Deposit() {
  const navigate = useNavigate();

  const [accountNumber, setAccountNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // =========================================
  // DEPOSIT MONEY
  // =========================================
  const handleDeposit = async () => {
    setMessage("");

    // Validate account number
    if (!accountNumber.trim()) {
      setMessage("Please enter account number.");
      return;
    }

    // Validate amount
    const depositAmount = Number(amount);

    if (!depositAmount || depositAmount <= 0) {
      setMessage("Please enter a valid amount.");
      return;
    }

    try {
      setLoading(true);

      console.log(
        "Deposit request:",
        accountNumber,
        depositAmount
      );

      const response = await API.post(
        `/accounts/${accountNumber.trim()}/deposit`,
        null,
        {
          params: {
            amount: depositAmount,
          },
        }
      );

      console.log(
        "Deposit response:",
        response.data
      );

      // Clear amount after successful deposit
      setAmount("");

      setMessage(
        `Deposit of ₹${depositAmount.toLocaleString(
          "en-IN"
        )} successful!`
      );

    } catch (error) {
      console.error("Deposit error:", error);

      let errorMessage = "Deposit failed.";

      if (error.response) {
        console.error(
          "Status:",
          error.response.status
        );

        console.error(
          "Data:",
          error.response.data
        );

        if (
          typeof error.response.data ===
          "string"
        ) {
          errorMessage =
            error.response.data;
        } else if (
          error.response.data?.message
        ) {
          errorMessage =
            error.response.data.message;
        } else if (
          error.response.data?.error
        ) {
          errorMessage =
            error.response.data.error;
        }
      } else if (error.request) {
        errorMessage =
          "Cannot connect to Spring Boot server at http://localhost:8084.";
      } else {
        errorMessage =
          "Unable to process deposit.";
      }

      setMessage(errorMessage);

    } finally {
      setLoading(false);
    }
  };

  // =========================================
  // ENTER KEY SUPPORT
  // =========================================
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !loading) {
      handleDeposit();
    }
  };

  return (
    <div className="form-page">

      <div className="form-card">

        {/* =====================================
            HEADER
        ===================================== */}
        <div className="form-header">

          <div className="form-icon">
            💰
          </div>

          <h2>
            Deposit Money
          </h2>

          <p>
            Add money securely to your bank account.
          </p>

        </div>

        {/* =====================================
            ACCOUNT NUMBER
        ===================================== */}
        <div className="form-group">

          <label>
            Account Number
          </label>

          <input
            type="text"
            placeholder="Enter account number"
            value={accountNumber}
            onChange={(e) =>
              setAccountNumber(
                e.target.value
              )
            }
            onKeyDown={handleKeyDown}
          />

        </div>

        {/* =====================================
            AMOUNT
        ===================================== */}
        <div className="form-group">

          <label>
            Deposit Amount
          </label>

          <input
            type="number"
            min="1"
            step="0.01"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) =>
              setAmount(e.target.value)
            }
            onKeyDown={handleKeyDown}
          />

        </div>

        {/* =====================================
            DEPOSIT BUTTON
        ===================================== */}
        <button
          className="form-button"
          onClick={handleDeposit}
          disabled={loading}
        >
          {loading
            ? "Processing..."
            : "Deposit Money"}
        </button>

        {/* =====================================
            MESSAGE
        ===================================== */}
        {message && (
          <div
            className={
              message
                .toLowerCase()
                .includes("successful")
                ? "message success"
                : "message error"
            }
          >
            {message}
          </div>
        )}

        {/* =====================================
            BACK BUTTON
        ===================================== */}
        <button
          type="button"
          className="back-button"
          onClick={() =>
            navigate("/service")
          }
          style={{
            marginTop: "15px",
          }}
        >
          ← Back to Services
        </button>

      </div>

    </div>
  );
}

export default Deposit;