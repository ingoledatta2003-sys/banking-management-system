import React, { useState } from "react";
import API from "../services/api";
import "./BankingForms.css";

function Deposit() {
  const [accountNumber, setAccountNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");

  const handleDeposit = async () => {
    setMessage("");

    if (!accountNumber || !amount) {
      setMessage("Please enter account number and amount");
      return;
    }

    try {
      const response = await API.post(
        `/api/accounts/${accountNumber}/deposit`,
        null,
        {
          params: {
            amount: amount
          }
        }
      );

      setMessage(
        `Deposit successful! New balance: ₹${Number(
          response.data.balance
        ).toLocaleString("en-IN")}`
      );

      setAmount("");
    } catch (error) {
      console.error("Deposit error:", error);

      setMessage(
        error.response?.data?.message ||
        error.response?.data ||
        "Deposit failed"
      );
    }
  };

  return (
    <div className="form-page">
      <div className="form-card">

        <div className="form-header">
          <div className="form-icon">💰</div>

          <h2>Deposit Money</h2>

          <p>
            Add money securely to your bank account
          </p>
        </div>

        <div className="form-group">
          <label>Account Number</label>

          <input
            type="text"
            placeholder="Enter account number"
            value={accountNumber}
            onChange={(e) =>
              setAccountNumber(e.target.value)
            }
          />
        </div>

        <div className="form-group">
          <label>Amount</label>

          <input
            type="number"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) =>
              setAmount(e.target.value)
            }
          />
        </div>

        <button
          className="form-button"
          onClick={handleDeposit}
        >
          Deposit Money
        </button>

        {message && (
          <div className="message">
            {message}
          </div>
        )}

      </div>
    </div>
  );
}

export default Deposit;