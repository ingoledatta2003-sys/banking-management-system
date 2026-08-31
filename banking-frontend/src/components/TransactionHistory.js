import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./TransactionHistory.css";

function TransactionHistory() {
  const navigate = useNavigate();

  const [accounts, setAccounts] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    loadAccounts();
  }, []);

  const loadAccounts = () => {
    const savedAccounts =
      JSON.parse(localStorage.getItem("bankAccounts")) || [];

    setAccounts(savedAccounts);
  };

  /* SEARCH ACCOUNT */

  const filteredAccounts = accounts.filter((account) => {
    const value = search.toLowerCase().trim();

    if (!value) {
      return false;
    }

    return (
      String(account.accountNumber || "")
        .toLowerCase()
        .includes(value) ||

      String(account.name || "")
        .toLowerCase()
        .includes(value) ||

      String(account.mobile || "")
        .toLowerCase()
        .includes(value) ||

      String(account.email || "")
        .toLowerCase()
        .includes(value) ||

      String(account.pan || "")
        .toLowerCase()
        .includes(value)
    );
  });

  /* SHOW HISTORY FOR SELECTED ACCOUNT */

  const showHistory = (account) => {
    setSelectedAccount(account);

    const allTransactions =
      JSON.parse(
        localStorage.getItem("bankTransactions")
      ) || [];

    const accountTransactions =
      allTransactions.filter(
        (transaction) =>
          String(transaction.accountNumber) ===
          String(account.accountNumber)
      );

    setTransactions(
      [...accountTransactions].reverse()
    );
  };

  const formatMoney = (amount) => {
    return Number(amount || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  return (
    <div className="transaction-history-page">

      {/* HEADER */}

      <header className="transaction-page-header">

        <div>
          <button
            className="back-button"
            onClick={() => navigate("/dashboard")}
          >
            ← Dashboard
          </button>

          <h1>
            Transaction History
          </h1>

          <p>
            Search an account to view its complete
            transaction history.
          </p>
        </div>

        <div className="history-header-icon">
          📜
        </div>

      </header>


      {/* SEARCH ACCOUNT */}

      <section className="account-search-card">

        <div className="search-card-heading">

          <div className="search-icon">
            🔎
          </div>

          <div>
            <h2>
              Search Account
            </h2>

            <p>
              Search using account number,
              customer name, mobile or email.
            </p>
          </div>

        </div>


        <div className="history-search-box">

          <span>
            🔍
          </span>

          <input
            type="text"
            placeholder="Search account number, customer name, mobile or email..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setSelectedAccount(null);
              setTransactions([]);
            }}
          />

          {search && (
            <button
              className="clear-search"
              onClick={() => {
                setSearch("");
                setSelectedAccount(null);
                setTransactions([]);
              }}
            >
              ×
            </button>
          )}

        </div>

      </section>


      {/* SEARCH RESULTS */}

      {search && !selectedAccount && (

        <section className="search-results-card">

          <div className="results-header">

            <div>
              <h2>
                Search Results
              </h2>

              <p>
                {filteredAccounts.length} account(s)
                found
              </p>
            </div>

          </div>


          {filteredAccounts.length === 0 ? (

            <div className="no-results">

              <div className="no-results-icon">
                🔍
              </div>

              <h3>
                No Account Found
              </h3>

              <p>
                Try another account number or
                customer name.
              </p>

            </div>

          ) : (

            <div className="account-results">

              {filteredAccounts.map((account) => (

                <div
                  className="account-result"
                  key={account.accountNumber}
                >

                  <div className="result-avatar">

                    {account.name
                      ? account.name
                          .charAt(0)
                          .toUpperCase()
                      : "C"}

                  </div>


                  <div className="result-info">

                    <h3>
                      {account.name}
                    </h3>

                    <p>
                      Account No:{" "}
                      <strong>
                        {account.accountNumber}
                      </strong>
                    </p>

                    <span>
                      {account.email || "No email"}
                    </span>

                  </div>


                  <div className="result-balance">

                    <span>
                      Current Balance
                    </span>

                    <strong>
                      ₹
                      {formatMoney(
                        account.balance
                      )}
                    </strong>

                  </div>


                  <button
                    className="history-button"
                    onClick={() =>
                      showHistory(account)
                    }
                  >
                    View History
                    <span>→</span>
                  </button>

                </div>

              ))}

            </div>

          )}

        </section>

      )}


      {/* SELECTED ACCOUNT HISTORY */}

      {selectedAccount && (

        <section className="selected-history-card">

          {/* ACCOUNT HEADER */}

          <div className="selected-account-header">

            <div className="selected-account-info">

              <div className="selected-avatar">

                {selectedAccount.name
                  ? selectedAccount.name
                      .charAt(0)
                      .toUpperCase()
                  : "C"}

              </div>

              <div>

                <span>
                  CUSTOMER ACCOUNT
                </span>

                <h2>
                  {selectedAccount.name}
                </h2>

                <p>
                  Account Number:{" "}
                  <strong>
                    {selectedAccount.accountNumber}
                  </strong>
                </p>

              </div>

            </div>


            <div className="selected-balance">

              <span>
                CURRENT BALANCE
              </span>

              <strong>
                ₹
                {formatMoney(
                  selectedAccount.balance
                )}
              </strong>

            </div>

          </div>


          {/* HISTORY TITLE */}

          <div className="history-title">

            <div>

              <h2>
                {selectedAccount.name}'s
                Transaction History
              </h2>

              <p>
                Complete transaction history
                for account{" "}
                {selectedAccount.accountNumber}
              </p>

            </div>

            <button
              className="change-account-button"
              onClick={() => {
                setSelectedAccount(null);
                setTransactions([]);
              }}
            >
              ← Change Account
            </button>

          </div>


          {/* TRANSACTIONS */}

          {transactions.length === 0 ? (

            <div className="empty-history">

              <div className="empty-history-icon">
                📜
              </div>

              <h3>
                No Transactions Found
              </h3>

              <p>
                This account does not have any
                transactions yet.
              </p>

            </div>

          ) : (

            <div className="history-list">

              {transactions.map(
                (transaction, index) => {

                  const isDeposit =
                    transaction.type === "DEPOSIT";

                  const isWithdraw =
                    transaction.type === "WITHDRAW";

                  return (

                    <div
                      className="history-row"
                      key={
                        transaction.id || index
                      }
                    >

                      <div
                        className={
                          isDeposit
                            ? "history-type-icon deposit"
                            : isWithdraw
                            ? "history-type-icon withdraw"
                            : "history-type-icon transfer"
                        }
                      >
                        {isDeposit
                          ? "＋"
                          : isWithdraw
                          ? "−"
                          : "↔"}
                      </div>


                      <div className="history-details">

                        <strong>
                          {transaction.type}
                        </strong>

                        <span>
                          {transaction.description ||
                            "Bank transaction"}
                        </span>

                        <small>
                          {transaction.date}
                        </small>

                      </div>


                      <div
                        className={
                          isWithdraw
                            ? "history-amount negative"
                            : "history-amount positive"
                        }
                      >

                        {isWithdraw ? "-" : "+"}
                        ₹
                        {formatMoney(
                          transaction.amount
                        )}

                      </div>


                      <div className="history-balance">

                        <span>
                          Balance
                        </span>

                        <strong>
                          ₹
                          {formatMoney(
                            transaction.balanceAfter
                          )}
                        </strong>

                      </div>

                    </div>

                  );
                }
              )}

            </div>

          )}

        </section>

      )}

    </div>
  );
}

export default TransactionHistory;