import React, { useState } from "react";
import API from "../services/api";
import "./BankingForms.css";

function Transfer() {
  const [fromAccount, setFromAccount] = useState("");
  const [toAccount, setToAccount] = useState("");
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");

  const handleTransfer = async () => {
    setMessage("");

    if (!fromAccount || !toAccount || !amount) {
      setMessage("Please enter all details");
      return;
    }

    if (fromAccount === toAccount) {
      setMessage("Sender and receiver accounts cannot be same");
      return;
    }

    try {
      const response = await API.post(
        "/api/accounts/transfer",
        null,
        {
          params: {
            fromAccount: fromAccount,
            toAccount: toAccount,
            amount: amount
          }
        }
      );

      setMessage(
        response.data || "Transfer successful!"
      );

      setAmount("");

    } catch (error) {
      console.error("Transfer error:", error);

      setMessage(
        error.response?.data?.message ||
        error.response?.data ||
        "Transfer failed"
      );
    }
  };

  return (
    <div className="form-page">

      <div className="form-card">

        <div className="form-header">

          <div className="form-icon">
            🔄
          </div>

          <h2>Transfer Money</h2>

          <p>
            Send money securely to another account
          </p>

        </div>

        <div className="form-group">

          <label>From Account</label>

          <input
            type="text"
            placeholder="Enter sender account number"
            value={fromAccount}
            onChange={(e) =>
              setFromAccount(e.target.value)
            }
          />

        </div>

        <div className="form-group">

          <label>To Account</label>

          <input
            type="text"
            placeholder="Enter receiver account number"
            value={toAccount}
            onChange={(e) =>
              setToAccount(e.target.value)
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
          onClick={handleTransfer}
        >
          Transfer Money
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

export default Transfer;