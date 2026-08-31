
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CreateAccount.css";
import API from "../services/api";

function CreateAccount() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    pan: "",
    aadhaar: "",
    address: "",
    accountType: "SAVINGS",
    initialDeposit: ""
  });

  const [accountNumber, setAccountNumber] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  // ==========================================
  // HANDLE INPUT CHANGE
  // ==========================================

  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // ==========================================
  // CREATE ACCOUNT
  // ==========================================

  const handleCreateAccount = async (e) => {

    e.preventDefault();

    setError("");
    setSuccess("");
    setAccountNumber("");

    // ==========================================
    // VALIDATION
    // ==========================================

    if (
      !formData.name.trim() ||
      !formData.mobile.trim() ||
      !formData.email.trim() ||
      !formData.pan.trim() ||
      !formData.aadhaar.trim() ||
      !formData.address.trim()
    ) {

      setError("Please fill all required KYC details.");
      return;
    }

    // Mobile validation
    if (!/^[0-9]{10}$/.test(formData.mobile)) {

      setError(
        "Mobile number must contain exactly 10 digits."
      );

      return;
    }

    // PAN validation
    const pan = formData.pan.toUpperCase().trim();

    if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(pan)) {

      setError(
        "Invalid PAN number. Example: ABCDE1234F"
      );

      return;
    }

    // Aadhaar validation
    if (!/^[0-9]{12}$/.test(formData.aadhaar)) {

      setError(
        "Aadhaar number must contain exactly 12 digits."
      );

      return;
    }

    // Initial deposit
    const initialDeposit =
      Number(formData.initialDeposit || 0);

    if (
      Number.isNaN(initialDeposit) ||
      initialDeposit < 0
    ) {

      setError(
        "Initial deposit cannot be negative."
      );

      return;
    }

    try {

      setLoading(true);

      // ==========================================
      // STEP 1: CREATE CUSTOMER
      // ==========================================

      console.log("=================================");
      console.log("STEP 1: CREATE CUSTOMER");
      console.log("=================================");

      const customerResponse = await API.post(
        "/customers",
        {
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.mobile.trim(),
          address: formData.address.trim()
        }
      );

      console.log(
        "Customer created:",
        customerResponse.data
      );

      const customerId =
        customerResponse.data.id;

      if (!customerId) {

        throw new Error(
          "Customer ID was not returned by server."
        );
      }

      // ==========================================
      // STEP 2: CREATE ACCOUNT
      // ==========================================

      console.log("=================================");
      console.log("STEP 2: CREATE BANK ACCOUNT");
      console.log("=================================");

      console.log("Customer ID:", customerId);
      console.log(
        "Account Type:",
        formData.accountType
      );
      console.log(
        "Initial Deposit:",
        initialDeposit
      );

      const accountResponse = await API.post(
        "/accounts",
        null,
        {
          params: {
            customerId: customerId,
            accountType: formData.accountType,
            initialDeposit: initialDeposit
          }
        }
      );

      console.log(
        "Account created:",
        accountResponse.data
      );

      // ==========================================
      // GET ACCOUNT DATA
      // ==========================================

      const generatedNumber =
        accountResponse.data.accountNumber;

      const savedBalance =
        accountResponse.data.balance;

      console.log(
        "Generated Account Number:",
        generatedNumber
      );

      console.log(
        "Saved Balance:",
        savedBalance
      );

      // ==========================================
      // VERIFY RESPONSE
      // ==========================================

      if (!generatedNumber) {

        throw new Error(
          "Account number was not returned by server."
        );
      }

      // ==========================================
      // SUCCESS
      // ==========================================

      setAccountNumber(generatedNumber);

      setSuccess(
        `Account created successfully! Initial deposit: ₹${initialDeposit.toLocaleString(
          "en-IN"
        )}`
      );

      // ==========================================
      // CLEAR FORM
      // ==========================================

      setFormData({
        name: "",
        mobile: "",
        email: "",
        pan: "",
        aadhaar: "",
        address: "",
        accountType: "SAVINGS",
        initialDeposit: ""
      });

    } catch (error) {

      console.error(
        "================================="
      );

      console.error(
        "ACCOUNT CREATION ERROR"
      );

      console.error(
        "================================="
      );

      console.error(error);

      if (error.response) {

        console.error(
          "HTTP STATUS:",
          error.response.status
        );

        console.error(
          "BACKEND RESPONSE:",
          error.response.data
        );

        setError(
          error.response.data?.message ||
          "Unable to create account."
        );

      } else if (error.request) {

        console.error(
          "No response received from Spring Boot."
        );

        setError(
          "Cannot connect to Spring Boot server. Make sure the backend is running on port 8084."
        );

      } else {

        setError(
          error.message ||
          "Unable to create account."
        );
      }

    } finally {

      setLoading(false);
    }
  };

  // ==========================================
  // UI
  // ==========================================

  return (

    <div className="create-account-page">

      <div className="create-account-container">

        {/* HEADER */}

        <div className="create-account-header">

          <h1>
            Create New Account
          </h1>

          <p>
            Create a new customer bank account
            with complete KYC details.
          </p>

        </div>

        {/* CARD */}

        <div className="create-account-card">

          <form onSubmit={handleCreateAccount}>

            {/* ================================= */}
            {/* PERSONAL DETAILS */}
            {/* ================================= */}

            <div className="form-section">

              <div className="form-section-title">

                <div className="icon">
                  👤
                </div>

                <h2>
                  Personal Details
                </h2>

              </div>

              <div className="form-grid">

                {/* NAME */}

                <div className="form-group">

                  <label>
                    Full Name *
                  </label>

                  <input
                    type="text"
                    name="name"
                    placeholder="Enter full name"
                    value={formData.name}
                    onChange={handleChange}
                  />

                </div>

                {/* MOBILE */}

                <div className="form-group">

                  <label>
                    Mobile Number *
                  </label>

                  <input
                    type="text"
                    name="mobile"
                    maxLength="10"
                    placeholder="Enter 10 digit mobile number"
                    value={formData.mobile}
                    onChange={handleChange}
                  />

                </div>

                {/* EMAIL */}

                <div className="form-group full-width">

                  <label>
                    Email Address *
                  </label>

                  <input
                    type="email"
                    name="email"
                    placeholder="Enter email address"
                    value={formData.email}
                    onChange={handleChange}
                  />

                </div>

              </div>

            </div>

            {/* ================================= */}
            {/* KYC DETAILS */}
            {/* ================================= */}

            <div className="form-section">

              <div className="form-section-title">

                <div className="icon">
                  🪪
                </div>

                <h2>
                  KYC Details
                </h2>

              </div>

              <div className="kyc-note">

                Please enter valid KYC information
                for account creation.

              </div>

              <div className="form-grid">

                {/* PAN */}

                <div className="form-group">

                  <label>
                    PAN Card Number *
                  </label>

                  <input
                    type="text"
                    name="pan"
                    maxLength="10"
                    placeholder="ABCDE1234F"
                    value={formData.pan}
                    onChange={handleChange}
                  />

                </div>

                {/* AADHAAR */}

                <div className="form-group">

                  <label>
                    Aadhaar Number *
                  </label>

                  <input
                    type="text"
                    name="aadhaar"
                    maxLength="12"
                    placeholder="12 digit Aadhaar number"
                    value={formData.aadhaar}
                    onChange={handleChange}
                  />

                </div>

                {/* ADDRESS */}

                <div className="form-group full-width">

                  <label>
                    Address *
                  </label>

                  <input
                    type="text"
                    name="address"
                    placeholder="Enter complete address"
                    value={formData.address}
                    onChange={handleChange}
                  />

                </div>

              </div>

            </div>

            {/* ================================= */}
            {/* ACCOUNT DETAILS */}
            {/* ================================= */}

            <div className="form-section">

              <div className="form-section-title">

                <div className="icon">
                  🏦
                </div>

                <h2>
                  Account Details
                </h2>

              </div>

              <div className="form-grid">

                {/* ACCOUNT TYPE */}

                <div className="form-group">

                  <label>
                    Account Type
                  </label>

                  <select
                    name="accountType"
                    value={formData.accountType}
                    onChange={handleChange}
                  >

                    <option value="SAVINGS">
                      Savings Account
                    </option>

                    <option value="CURRENT">
                      Current Account
                    </option>

                  </select>

                </div>

                {/* INITIAL DEPOSIT */}

                <div className="form-group">

                  <label>
                    Initial Deposit
                  </label>

                  <input
                    type="number"
                    name="initialDeposit"
                    min="0"
                    step="0.01"
                    placeholder="₹ Enter amount"
                    value={formData.initialDeposit}
                    onChange={handleChange}
                  />

                </div>

              </div>

            </div>

            {/* ================================= */}
            {/* ERROR */}
            {/* ================================= */}

            {error && (

              <div className="account-error">

                ❌ {error}

              </div>

            )}

            {/* ================================= */}
            {/* SUCCESS */}
            {/* ================================= */}

            {success && (

              <div className="account-success">

                <div>
                  ✅ {success}
                </div>

                <div className="generated-account">

                  <span>
                    Generated Account Number
                  </span>

                  <strong>
                    {accountNumber}
                  </strong>

                </div>

                <p>
                  Your account number has been
                  generated by the bank system and
                  saved in the database.
                </p>

              </div>

            )}

            {/* ================================= */}
            {/* BUTTONS */}
            {/* ================================= */}

            <div className="form-actions">

              <button
                type="button"
                className="cancel-button"
                onClick={() => navigate("/dashboard")}
                disabled={loading}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="create-button"
                disabled={loading}
              >

                {loading
                  ? "Creating Account..."
                  : "🏦 Create Account"
                }

              </button>

            </div>
	
			
          </form><br/>
		  {/* BACK TO DASHBOARD */}
		  			     <div className="page-top-bar">
		  			       <button
		  			         className="back-dashboard-button"
		  			         onClick={() => navigate("/dashboard")}
		  			       >
		  			         ← Back to Dashboard
		  			       </button>
		  			     </div>

        </div>

      </div>

    </div>
  );
}

export default CreateAccount;
