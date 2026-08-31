
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Settings from "./components/Settings";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";
import Deposit from "./components/Deposit";
import Withdraw from "./components/Withdraw";
import Transfer from "./components/Transfer";
import TransactionHistory from "./components/TransactionHistory";
import CreateAccount from "./components/CreateAccount";
import ManageAccounts from "./components/ManageAccounts";
import AccountDetails from "./components/AccountDetails";
import Report from "./components/Reports";

import Service from "./components/Service";
import Help from "./components/Help";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Account Details */}
        <Route
          path="/account/:accountNumber"
          element={<AccountDetails />}
        />

        {/* Authentication */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Banking */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/deposit" element={<Deposit />} />
        <Route path="/withdraw" element={<Withdraw />} />
        <Route path="/transfer" element={<Transfer />} />
        <Route path="/transactions" element={<TransactionHistory />} />

		<Route path="/reports" element={<Report />} />

        {/* Settings */}
        <Route path="/settings" element={<Settings />} />

        {/* Service */}
        <Route path="/service" element={<Service />} />

        {/* Help */}
        <Route path="/help" element={<Help />} />

        {/* Account Management */}
        <Route
          path="/create-account"
          element={<CreateAccount />}
        />

        <Route
          path="/manage-accounts"
          element={<ManageAccounts />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
