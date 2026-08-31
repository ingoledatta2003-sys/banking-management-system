import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";
import "./AccountDetails.css";

function AccountDetails() {
  const navigate = useNavigate();
  const { accountNumber } = useParams();

  const [account, setAccount] = useState(null);
  const [amount, setAmount] = useState("");
  const [transferAccount, setTransferAccount] = useState("");
  const [activeAction, setActiveAction] = useState("deposit");

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const [transactions, setTransactions] = useState([]);

  const [loading, setLoading] = useState(true);
  const [transactionLoading, setTransactionLoading] =
    useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  // =========================================================
  // SAFE MESSAGE FUNCTION
  // =========================================================

  const showMessage = (msg, type = "error") => {
    if (typeof msg === "string") {
      setMessage(msg);
    } else {
      setMessage("Something went wrong.");
    }

    setMessageType(type);
  };

  // =========================================================
  // GET ERROR MESSAGE
  // =========================================================

  const getErrorMessage = (error, defaultMessage) => {
    if (error?.response?.data) {
      const data = error.response.data;

      if (typeof data === "string") {
        return data;
      }

      if (data.message) {
        return String(data.message);
      }

      if (data.error) {
        return String(data.error);
      }
    }

    if (error?.message) {
      return String(error.message);
    }

    return defaultMessage;
  };

  // =========================================================
  // LOAD ACCOUNT
  // =========================================================

  useEffect(() => {
    if (accountNumber) {
      loadAccount();
      loadTransactions();
    }
  }, [accountNumber]);

  const loadAccount = async () => {
    try {
      setLoading(true);

      console.log(
        "Loading account:",
        accountNumber
      );

      const response = await API.get(
        `/accounts/${accountNumber}`
      );

      console.log(
        "Account response:",
        response.data
      );

      if (response.data) {
        setAccount(response.data);
      } else {
        setAccount(null);
        showMessage(
          "Account not found.",
          "error"
        );
      }
    } catch (error) {
      console.error(
        "Error loading account:",
        error
      );

      setAccount(null);

      showMessage(
        getErrorMessage(
          error,
          "Unable to load account from Spring Boot."
        ),
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  // =========================================================
  // LOAD TRANSACTION HISTORY
  // =========================================================

  const loadTransactions = async () => {
    try {
      setTransactionLoading(true);

      console.log(
        "Loading transactions for:",
        accountNumber
      );

      const response = await API.get(
        `/transactions/${accountNumber}`
      );

      console.log(
        "Transaction response:",
        response.data
      );

      if (Array.isArray(response.data)) {
        setTransactions(response.data);
      } else {
        setTransactions([]);
      }
    } catch (error) {
      console.error(
        "Error loading transactions:",
        error
      );

      setTransactions([]);
    } finally {
      setTransactionLoading(false);
    }
  };

  // =========================================================
  // DEPOSIT
  // =========================================================

  const handleDeposit = async () => {
    const depositAmount = Number(amount);

    if (!depositAmount || depositAmount <= 0) {
      showMessage(
        "Please enter a valid amount.",
        "error"
      );
      return;
    }

    try {
      setActionLoading(true);
      setMessage("");

      console.log(
        "Depositing:",
        depositAmount,
        "to:",
        accountNumber
      );

      const response = await API.post(
        `/accounts/${accountNumber}/deposit`,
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

      setAccount(response.data);

      setAmount("");

      showMessage(
        "Deposit successful!",
        "success"
      );

      await loadTransactions();
    } catch (error) {
      console.error(
        "Deposit error:",
        error
      );

      showMessage(
        getErrorMessage(
          error,
          "Deposit failed."
        ),
        "error"
      );
    } finally {
      setActionLoading(false);
    }
  };

  // =========================================================
  // WITHDRAW
  // =========================================================

  const handleWithdraw = async () => {
    const withdrawAmount = Number(amount);

    if (!withdrawAmount || withdrawAmount <= 0) {
      showMessage(
        "Please enter a valid amount.",
        "error"
      );
      return;
    }

    try {
      setActionLoading(true);
      setMessage("");

      console.log(
        "Withdrawing:",
        withdrawAmount,
        "from:",
        accountNumber
      );

      const response = await API.post(
        `/accounts/${accountNumber}/withdraw`,
        null,
        {
          params: {
            amount: withdrawAmount,
          },
        }
      );

      console.log(
        "Withdraw response:",
        response.data
      );

      setAccount(response.data);

      setAmount("");

      showMessage(
        "Withdrawal successful!",
        "success"
      );

      await loadTransactions();
    } catch (error) {
      console.error(
        "Withdraw error:",
        error
      );

      showMessage(
        getErrorMessage(
          error,
          "Withdrawal failed."
        ),
        "error"
      );
    } finally {
      setActionLoading(false);
    }
  };

  // =========================================================
  // TRANSFER
  // =========================================================

  const handleTransfer = async () => {
    const transferAmount = Number(amount);
    const destinationAccount =
      transferAccount.trim();

    if (!transferAmount || transferAmount <= 0) {
      showMessage(
        "Please enter a valid amount.",
        "error"
      );
      return;
    }

    if (!destinationAccount) {
      showMessage(
        "Please enter destination account number.",
        "error"
      );
      return;
    }

    if (
      destinationAccount ===
      String(accountNumber).trim()
    ) {
      showMessage(
        "You cannot transfer to the same account.",
        "error"
      );
      return;
    }

    try {
      setActionLoading(true);
      setMessage("");

      console.log(
        "Transfer request:",
        {
          fromAccountNumber: accountNumber,
          toAccountNumber: destinationAccount,
          amount: transferAmount,
        }
      );

      /*
       * IMPORTANT:
       *
       * Your Spring Boot AccountService uses:
       *
       * fromAccountNumber
       * toAccountNumber
       * amount
       *
       * Therefore we use these exact parameter names.
       */

      const response = await API.post(
        "/accounts/transfer",
        null,
        {
          params: {
            fromAccount:
              String(accountNumber),

            toAccount:
              destinationAccount,

            amount: transferAmount,
          },
        }
      );

      console.log(
        "Transfer response:",
        response.data
      );

      setAmount("");
      setTransferAccount("");

      showMessage(
        "Transfer completed successfully!",
        "success"
      );

      /*
       * Reload account so the new balance
       * comes directly from Oracle database.
       */
      await loadAccount();

      /*
       * Reload transaction history.
       */
      await loadTransactions();
    } catch (error) {
      console.error(
        "Transfer error:",
        error
      );

      showMessage(
        getErrorMessage(
          error,
          "Transfer failed."
        ),
        "error"
      );
    } finally {
      setActionLoading(false);
    }
  };

  // =========================================================
  // ACTION
  // =========================================================

  const handleAction = async () => {
    setMessage("");

    if (activeAction === "deposit") {
      await handleDeposit();
      return;
    }

    if (activeAction === "withdraw") {
      await handleWithdraw();
      return;
    }

    if (activeAction === "transfer") {
      await handleTransfer();
      return;
    }
  };

  // =========================================================
  // LOADING PAGE
  // =========================================================

  if (loading) {
    return (
      <div className="account-details-page">
        <div className="account-not-found">
          <div className="not-found-icon">
            ⏳
          </div>

          <h2>
            Loading Account...
          </h2>

          <p>
            Connecting to Spring Boot server.
          </p>
        </div>
      </div>
    );
  }

  // =========================================================
  // ACCOUNT NOT FOUND
  // =========================================================

  if (!account) {
    return (
      <div className="account-details-page">
        <div className="account-not-found">
          <div className="not-found-icon">
            🏦
          </div>

          <h2>
            Account Not Found
          </h2>

          <p>
            The requested bank account could not
            be found.
          </p>

          {message && (
            <p className="action-message error">
              {message}
            </p>
          )}

          <button
            onClick={() =>
              navigate("/manage-accounts")
            }
          >
            ← Back to Accounts
          </button>
        </div>
      </div>
    );
  }

  // =========================================================
  // CUSTOMER DATA
  // =========================================================

  const customer = account.customer || {};

  const customerName =
    customer.name || "Customer";

  const customerPhone =
    customer.phone || "-";

  const customerEmail =
    customer.email || "-";

  const customerAddress =
    customer.address || "-";

  // =========================================================
  // MAIN PAGE
  // =========================================================

  return (
    <div className="account-details-page">

      {/* =================================================
          HEADER
      ================================================= */}

      <div className="account-details-header">

        <div>

          <button
            className="back-button"
            onClick={() =>
              navigate("/manage-accounts")
            }
          >
            ← Back to Accounts
          </button>

          <h1>
            Account Details
          </h1>

          <p>
            Manage customer account and banking
            transactions.
          </p>

        </div>

        <div className="account-status">
          <span></span>
          {account.status || "ACTIVE"}
        </div>

      </div>


      {/* =================================================
          ACCOUNT SUMMARY
      ================================================= */}

      <section className="account-summary">

        <div className="customer-profile">

          <div className="large-avatar">
            {customerName
              .charAt(0)
              .toUpperCase()}
          </div>

          <div>

            <span className="customer-label">
              CUSTOMER
            </span>

            <h2>
              {customerName}
            </h2>

            <p>
              Account No.{" "}
              <strong>
                {account.accountNumber}
              </strong>
            </p>

          </div>

        </div>


        <div className="balance-box">

          <span>
            AVAILABLE BALANCE
          </span>

          <h2>
            ₹
            {Number(
              account.balance || 0
            ).toLocaleString("en-IN", {
              minimumFractionDigits: 2,
            })}
          </h2>

        </div>

      </section>


      {/* =================================================
          CUSTOMER INFORMATION
      ================================================= */}

      <section className="details-card">

        <div className="details-card-header">

          <div>

            <h2>
              Customer Information
            </h2>

            <p>
              Registered account information
            </p>

          </div>

        </div>


        <div className="customer-details-grid">

          <div>
            <span>
              Full Name
            </span>

            <strong>
              {customerName}
            </strong>
          </div>


          <div>
            <span>
              Mobile
            </span>

            <strong>
              {customerPhone}
            </strong>
          </div>


          <div>
            <span>
              Email
            </span>

            <strong>
              {customerEmail}
            </strong>
          </div>


          <div>
            <span>
              Customer ID
            </span>

            <strong>
              {customer.id || "-"}
            </strong>
          </div>


          <div>
            <span>
              Account Number
            </span>

            <strong>
              {account.accountNumber}
            </strong>
          </div>


          <div>
            <span>
              Account Type
            </span>

            <strong>
              {account.accountType ===
              "SAVINGS"
                ? "Savings Account"
                : "Current Account"}
            </strong>
          </div>


          <div>
            <span>
              Status
            </span>

            <strong>
              {account.status || "ACTIVE"}
            </strong>
          </div>


          <div className="address-field">

            <span>
              Address
            </span>

            <strong>
              {customerAddress}
            </strong>

          </div>

        </div>

      </section>


      {/* =================================================
          BANKING ACTIONS
      ================================================= */}

      <section className="banking-actions-card">

        <div className="action-tabs">

          {/* DEPOSIT */}

          <button
            className={
              activeAction === "deposit"
                ? "action-tab active deposit"
                : "action-tab"
            }
            onClick={() => {
              setActiveAction("deposit");
              setMessage("");
              setMessageType("");
            }}
            disabled={actionLoading}
          >
            <span>＋</span>
            Deposit
          </button>


          {/* WITHDRAW */}

          <button
            className={
              activeAction === "withdraw"
                ? "action-tab active withdraw"
                : "action-tab"
            }
            onClick={() => {
              setActiveAction("withdraw");
              setMessage("");
              setMessageType("");
            }}
            disabled={actionLoading}
          >
            <span>−</span>
            Withdraw
          </button>


          {/* TRANSFER */}

          <button
            className={
              activeAction === "transfer"
                ? "action-tab active transfer"
                : "action-tab"
            }
            onClick={() => {
              setActiveAction("transfer");
              setMessage("");
              setMessageType("");
            }}
            disabled={actionLoading}
          >
            <span>↔</span>
            Transfer
          </button>


          {/* HISTORY */}

          <button
            className="action-tab"
            onClick={() =>
              document
                .getElementById(
                  "transaction-history"
                )
                ?.scrollIntoView({
                  behavior: "smooth",
                })
            }
          >
            <span>📜</span>
            History
          </button>

        </div>


        {/* =================================================
            TRANSACTION FORM
        ================================================= */}

        <div className="transaction-form">

          <div className="form-heading">

            <div className="form-icon">

              {activeAction === "deposit"
                ? "＋"
                : activeAction === "withdraw"
                ? "−"
                : "↔"}

            </div>

            <div>

              <h2>

                {activeAction === "deposit"
                  ? "Deposit Money"
                  : activeAction === "withdraw"
                  ? "Withdraw Money"
                  : "Transfer Money"}

              </h2>

              <p>

                {activeAction === "deposit"
                  ? "Add money to this account."
                  : activeAction === "withdraw"
                  ? "Withdraw money from this account."
                  : "Transfer money to another customer account."}

              </p>

            </div>

          </div>


          <div className="form-fields">

            {/* DESTINATION ACCOUNT */}

            {activeAction === "transfer" && (

              <div className="form-group">

                <label>
                  Destination Account
                </label>

                <input
                  type="text"
                  placeholder="Enter destination account number"
                  value={transferAccount}
                  onChange={(e) =>
                    setTransferAccount(
                      e.target.value
                    )
                  }
                  disabled={actionLoading}
                />

              </div>

            )}


            {/* AMOUNT */}

            <div className="form-group">

              <label>
                Amount
              </label>

              <div className="amount-input">

                <span>₹</span>

                <input
                  type="number"
                  min="1"
                  placeholder="Enter amount"
                  value={amount}
                  onChange={(e) =>
                    setAmount(e.target.value)
                  }
                  disabled={actionLoading}
                />

              </div>

            </div>


            {/* SUBMIT */}

            <button
              className={`submit-action ${activeAction}`}
              onClick={handleAction}
              disabled={actionLoading}
            >

              {actionLoading
                ? "Processing..."
                : activeAction === "deposit"
                ? "Deposit Money"
                : activeAction === "withdraw"
                ? "Withdraw Money"
                : "Transfer Money"}

            </button>

          </div>


          {/* MESSAGE */}

          {message && (

            <div
              className={
                messageType === "success"
                  ? "action-message success"
                  : "action-message error"
              }
            >
              {typeof message === "string"
                ? message
                : "Something went wrong."}
            </div>

          )}

        </div>

      </section>


      {/* =================================================
          TRANSACTION HISTORY
      ================================================= */}

      <section
        className="history-card"
        id="transaction-history"
      >

        <div className="history-header">

          <div>

            <h2>
              Transaction History
            </h2>

            <p>
              All transactions for this account.
            </p>

          </div>

          <div className="transaction-count">

            {transactionLoading
              ? "Loading..."
              : `${transactions.length} Transactions`}

          </div>

        </div>


        {/* LOADING */}

        {transactionLoading ? (

          <div className="empty-history">

            <div>
              ⏳
            </div>

            <h3>
              Loading Transactions...
            </h3>

            <p>
              Fetching transaction history
              from Spring Boot.
            </p>

          </div>

        ) : transactions.length === 0 ? (

          /* EMPTY */

          <div className="empty-history">

            <div>
              📜
            </div>

            <h3>
              No Transactions Yet
            </h3>

            <p>
              Deposit, withdraw or transfer money
              to create transaction history.
            </p>

          </div>

        ) : (

          /* TRANSACTIONS */

          <div className="transactions-list">

            {transactions.map(
              (transaction, index) => {

                const type =
                  transaction.transactionType ||
                  transaction.type ||
                  "";

                const amountValue =
                  Number(
                    transaction.amount || 0
                  );

                const balanceValue =
                  Number(
                    transaction.balanceAfterTransaction ??
                    transaction.balanceAfter ??
                    0
                  );

                const description =
                  transaction.description ||
                  "-";

                const date =
                  transaction.transactionDate
                    ? new Date(
                        transaction.transactionDate
                      ).toLocaleString(
                        "en-IN"
                      )
                    : transaction.date || "-";

                const isWithdraw =
                  type.includes("WITHDRAW");

                const isTransferDebit =
                  type === "TRANSFER_DEBIT" ||
                  type === "TRANSFER";

                const isDeposit =
                  type.includes("DEPOSIT");

                return (

                  <div
                    className="transaction-row"
                    key={
                      transaction.id ||
                      `${type}-${date}-${amountValue}-${index}`
                    }
                  >

                    <div className="transaction-left">

                      <div
                        className={`transaction-icon ${
                          isDeposit
                            ? "transaction-deposit"
                            : isWithdraw
                            ? "transaction-withdraw"
                            : "transaction-transfer"
                        }`}
                      >

                        {isDeposit
                          ? "＋"
                          : isWithdraw
                          ? "−"
                          : "↔"}

                      </div>


                      <div>

                        <strong>
                          {type || "TRANSACTION"}
                        </strong>

                        <span>
                          {description}
                        </span>

                        <small>
                          {date}
                        </small>

                      </div>

                    </div>


                    <div className="transaction-right">

                      <strong
                        className={
                          isWithdraw ||
                          isTransferDebit
                            ? "amount-negative"
                            : "amount-positive"
                        }
                      >

                        {isWithdraw ||
                        isTransferDebit
                          ? "-"
                          : "+"}

                        ₹

                        {amountValue.toLocaleString(
                          "en-IN",
                          {
                            minimumFractionDigits: 2,
                          }
                        )}

                      </strong>


                      <span>

                        Balance: ₹

                        {balanceValue.toLocaleString(
                          "en-IN",
                          {
                            minimumFractionDigits: 2,
                          }
                        )}

                      </span>

                    </div>

                  </div>

                );
              }
            )}

          </div>

        )}

      </section>


      {/* =================================================
          FOOTER
      ================================================= */}

      <footer className="account-details-footer">

        <strong>
          National Truest Bank
        </strong>

        <span>
          Secure Banking • Customer First •
          Digital Services
        </span>

      </footer>

    </div>
  );
}

export default AccountDetails;