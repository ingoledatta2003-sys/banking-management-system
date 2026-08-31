
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {

  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("email");
    localStorage.removeItem("name");
    localStorage.removeItem("role");

    navigate("/");
  };

  const userName =
    localStorage.getItem("name") || "Customer";

  /* =========================
     SLIDER DATA
  ========================= */

  const slides = [
    {
      badge: "FEATURED SERVICE",
      title: "Smart Banking",
      description:
        "Manage your accounts, customers and banking services from one secure platform.",
      button: "Manage Accounts",
      route: "/manage-accounts",
      icon: "🏦",
      className: "slide-blue"
    },
    {
      badge: "NEW SERVICE",
      title: "Create New Account",
      description:
        "Create customer accounts quickly with our simple and secure banking system.",
      button: "Create Account",
      route: "/create-account",
      icon: "💳",
      className: "slide-purple"
    },
    {
      badge: "SECURE BANKING",
      title: "Your Security Matters",
      description:
        "Protect customer information with secure banking management and reliable services.",
      button: "Security Settings",
      route: "/settings",
      icon: "🔐",
      className: "slide-green"
    },
    {
      badge: "BANKING MANAGEMENT",
      title: "Easy Account Management",
      description:
        "View, update and manage customer banking accounts from a single dashboard.",
      button: "View Accounts",
      route: "/manage-accounts",
      icon: "👥",
      className: "slide-orange"
    },
    {
      badge: "DIGITAL BANKING",
      title: "Professional Banking System",
      description:
        "A modern digital banking management experience designed for speed and simplicity.",
      button: "Get Started",
      route: "/create-account",
      icon: "📱",
      className: "slide-dark"
    }
  ];

  /* =========================
     AUTOMATIC SLIDER
  ========================= */

  useEffect(() => {

    if (isPaused) return;

    const timer = setInterval(() => {

      setCurrentSlide(
        (previous) =>
          (previous + 1) % slides.length
      );

    }, 4000);

    return () => clearInterval(timer);

  }, [isPaused, slides.length]);

  const nextSlide = () => {
    setCurrentSlide(
      (currentSlide + 1) % slides.length
    );
  };

  const previousSlide = () => {
    setCurrentSlide(
      (currentSlide - 1 + slides.length) %
        slides.length
    );
  };

  return (

	<div
	  className={`bank-container ${
	    sidebarOpen ? "" : "sidebar-closed"
	  }`}
	>

      {/* =====================================================
          SIDEBAR
      ===================================================== */}

      <aside className="sidebar">

        {/* LOGO */}

        <div className="bank-logo">

          <div className="logo-icon">
            🏦
          </div>

          <div className="logo-text">
            <h2>National Truest</h2>
            <span>Bank</span>
          </div>

        </div>

        {/* MENU */}

        <nav className="menu">

          <button
            className="menu-item active"
            onClick={() => navigate("/dashboard")}
          >
            <span>⌂</span>
            <span className="menu-text">
              Home
            </span>
          </button>

          <button
            className="menu-item"
            onClick={() =>
              navigate("/create-account")
            }
          >
            <span>＋</span>
            <span className="menu-text">
              Create Account
            </span>
          </button>

          <button
            className="menu-item"
            onClick={() =>
              navigate("/manage-accounts")
            }
          >
            <span>👥</span>
            <span className="menu-text">
              Manage Accounts
            </span>
          </button>
		  
		  <button
		    className="menu-item"
		    onClick={() => navigate("/service")}
		  >
		    <span>🛎️</span>
		    <span className="menu-text">
		      Services
		    </span>
		  </button>

          <button
            className="menu-item"
            onClick={() =>
              navigate("/transactions")
            }
          >
            <span>↔</span>
            <span className="menu-text">
              Transactions
            </span>
          </button>



          <button
            className="menu-item"
            onClick={() =>
              navigate("/settings")
            }
          >
            <span>⚙️</span>
            <span className="menu-text">
              Settings
            </span>
          </button>

        </nav>

        {/* LOGOUT */}

        <button
          className="logout-button"
          onClick={logout}
        >
          <span>↪</span>

          <span className="menu-text">
            Logout
          </span>
        </button>

      </aside>

      {/* =====================================================
          MAIN
      ===================================================== */}

      <main className="main-content">

        {/* HEADER */}

        <header className="top-header">

          <div className="header-left">

            <button
              className="menu-toggle"
              onClick={() =>
                setSidebarOpen(!sidebarOpen)
              }
            >
              ☰
            </button>

            <div>

              <h1>Dashboard</h1>

              <p>
                Welcome to National Truest Bank
              </p>

            </div>

          </div>

          <div className="user-profile">

            <div className="notification">
              🔔
              <span className="notification-dot"></span>
            </div>

            <div className="avatar">
              {userName.charAt(0).toUpperCase()}
            </div>

            <div className="user-info">

              <strong>
                {userName}
              </strong>

              <span>
                Administrator
              </span>

            </div>

          </div>

        </header>


        {/* =====================================================
            WELCOME
        ===================================================== */}

        <section className="welcome-section">

          <div className="welcome-content">

            <span className="welcome-label">
              NATIONAL TRUEST BANK
            </span>

            <h2>
              Welcome back, {userName} 👋
            </h2>

            <p>
              Manage customers, accounts and
              banking services from your
              professional banking dashboard.
            </p>

            <div className="welcome-buttons">

              <button
                onClick={() =>
                  navigate("/create-account")
                }
              >
                Create Account
              </button>

              <button
                className="welcome-outline"
                onClick={() =>
                  navigate("/manage-accounts")
                }
              >
                View Accounts
              </button>

            </div>

          </div>

          <div className="welcome-visual">

            <div className="visual-circle">
              🏦
            </div>

            <div className="floating-card card-one">
              🔐 Secure
            </div>

            <div className="floating-card card-two">
              ✓ Reliable
            </div>

          </div>

        </section>


        {/* =====================================================
            AUTOMATIC SLIDER
        ===================================================== */}

        <section
          className="modern-slider"

          onMouseEnter={() =>
            setIsPaused(true)
          }

          onMouseLeave={() =>
            setIsPaused(false)
          }
        >

          <div
            className={`slider-main ${
              slides[currentSlide].className
            }`}
          >

            <div className="slider-text">

              <span className="slider-badge">
                {slides[currentSlide].badge}
              </span>

              <h2>
                {slides[currentSlide].title}
              </h2>

              <p>
                {slides[currentSlide].description}
              </p>

              <button
                onClick={() =>
                  navigate(
                    slides[currentSlide].route
                  )
                }
              >
                {slides[currentSlide].button}
                <span> →</span>
              </button>

            </div>

            <div className="slider-visual">

              <div className="slider-icon-big">
                {slides[currentSlide].icon}
              </div>

            </div>

            {/* PREVIOUS */}

            <button
              className="slider-arrow slider-prev"
              onClick={previousSlide}
            >
              ‹
            </button>

            {/* NEXT */}

            <button
              className="slider-arrow slider-next"
              onClick={nextSlide}
            >
              ›
            </button>

          </div>

          {/* DOTS */}

          <div className="slider-controls">

            <div className="slider-dots">

              {slides.map((slide, index) => (

                <button
                  key={index}
                  className={
                    index === currentSlide
                      ? "slider-dot active"
                      : "slider-dot"
                  }
                  onClick={() =>
                    setCurrentSlide(index)
                  }
                />

              ))}

            </div>

            <span className="slide-counter">
              {currentSlide + 1} / {slides.length}
            </span>

          </div>

        </section>


		{/* =====================================================
		    BANKING CENTER
		===================================================== */}
		<section className="dashboard-section banking-center">

		  <div className="section-title">
		    <div>
		      <span className="section-label">NATIONAL TRUST BANK</span>
		      <h2>Banking Center</h2>
		      <p>
		        Important information for your daily banking operations.
		      </p>
		    </div>
		  </div>

		  <div className="banking-center-grid">

		    {/* SECURITY STATUS */}
		    <div className="center-card security-card">

		      <div className="center-card-header">
		        <div className="center-icon">
		          🔐
		        </div>

		        <span className="status-badge">
		          SECURE
		        </span>
		      </div>

		      <h3>
		        Security Status
		      </h3>

		      <p>
		        Your banking session is protected with
		        secure authentication.
		      </p>

		      <div className="security-line">
		        <span>
		          Authentication
		        </span>

		        <strong>
		          Active
		        </strong>
		      </div>

		      <div className="security-line">
		        <span>
		          Session Protection
		        </span>

		        <strong>
		          Enabled
		        </strong>
		      </div>

		    </div>


		    {/* TODAY'S GUIDE */}
		    <div className="center-card guide-card">

		      <div className="center-card-header">
		        <div className="center-icon">
		          💡
		        </div>

		        <span className="info-badge">
		          TODAY
		        </span>
		      </div>

		      <h3>
		        Banking Guide
		      </h3>

		      <p>
		        Keep customer information accurate and
		        verify account details before processing
		        financial transactions.
		      </p>

		      <div className="guide-tip">
		        <span>✓</span>
		        <span>
		          Verify account number before transfer
		        </span>
		      </div>

		      <div className="guide-tip">
		        <span>✓</span>
		        <span>
		          Review transaction details carefully
		        </span>
		      </div>

		    </div>


		    {/* OPERATING HOURS */}
		    <div className="center-card hours-card">

		      <div className="center-card-header">
		        <div className="center-icon">
		          🕒
		        </div>

		        <span className="open-badge">
		          ONLINE
		        </span>
		      </div>

		      <h3>
		        Banking Hours
		      </h3>

		      <p>
		        Digital banking services are available
		        throughout the day.
		      </p>

		      <div className="hours-row">
		        <span>
		          Digital Services
		        </span>

		        <strong>
		          24 × 7
		        </strong>
		      </div>

		      <div className="hours-row">
		        <span>
		          System Access
		        </span>

		        <strong>
		          Available
		        </strong>
		      </div>

		    </div>


		    {/* IMPORTANT NOTICE */}
		    <div className="center-card notice-card">

		      <div className="center-card-header">
		        <div className="center-icon">
		          📢
		        </div>

		        <span className="notice-badge">
		          NOTICE
		        </span>
		      </div>

		      <h3>
		        Important Notice
		      </h3>

		      <p>
		        Always confirm the destination account
		        number before completing a transfer.
		      </p>

		      <div className="notice-warning">
		        <span>
		          !
		        </span>

		        <strong>
		          Transfers cannot be reversed automatically.
		        </strong>
		      </div>

		    </div>


		    {/* SUPPORT */}
		    <div
		      className="center-card support-card"
		      onClick={() => navigate("/help")}
		    >

		      <div className="center-card-header">
		        <div className="center-icon">
		          🎧
		        </div>

		        <span className="support-arrow">
		          →
		        </span>
		      </div>

		      <h3>
		        Support Center
		      </h3>

		      <p>
		        Need assistance? Find answers and
		        guidance for using the banking system.
		      </p>

		      <div className="support-link">
		        Open Help Center →
		      </div>

		    </div>


		    {/* SYSTEM STATUS */}
		    <div className="center-card system-card">

		      <div className="center-card-header">
		        <div className="center-icon">
		          ⚡
		        </div>

		        <span className="system-badge">
		          OPERATIONAL
		        </span>
		      </div>

		      <h3>
		        System Status
		      </h3>

		      <p>
		        Banking management services are ready
		        for normal operations.
		      </p>

		      <div className="system-status">

		        <div className="status-row">
		          <span className="status-dot"></span>

		          <span>
		            Account Services
		          </span>

		          <strong>
		            Operational
		          </strong>
		        </div>

		        <div className="status-row">
		          <span className="status-dot"></span>

		          <span>
		            Transaction Services
		          </span>

		          <strong>
		            Operational
		          </strong>
		        </div>

		      </div>

		    </div>

		  </div>

		</section>


        {/* =====================================================
            BANKING SERVICES
        ===================================================== */}

        <section className="dashboard-section">

          <div className="section-title">

            <div>
              <h2>Banking Services</h2>

              <p>
                Manage all important banking operations.
              </p>
            </div>

          </div>

          <div className="service-grid">

            <div
              className="service-card"
              onClick={() =>
                navigate("/create-account")
              }
            >
              <div className="service-icon blue">
                🏦
              </div>

              <h3>
                Create Account
              </h3>

              <p>
                Create a new customer
                banking account.
              </p>

              <span>
                Open Service →
              </span>
            </div>


            <div
              className="service-card"
              onClick={() =>
                navigate("/manage-accounts")
              }
            >
              <div className="service-icon green">
                👥
              </div>

              <h3>
                Manage Accounts
              </h3>

              <p>
                View and manage customer
                accounts.
              </p>

              <span>
                Open Service →
              </span>
            </div>


            <div
              className="service-card"
              onClick={() =>
                navigate("/transactions")
              }
            >
              <div className="service-icon purple">
                💳
              </div>

              <h3>
                Transactions
              </h3>

              <p>
                Monitor banking transactions
                and activities.
              </p>

              <span>
                View Transactions →
              </span>
            </div>


            <div
              className="service-card"
              onClick={() =>
                navigate("/reports")
              }
            >
              <div className="service-icon orange">
                📊
              </div>

              <h3>
                Reports
              </h3>

              <p>
                View banking reports and
                account statistics.
              </p>

              <span>
                View Reports →
              </span>
            </div>

          </div>

        </section>


        {/* =====================================================
            QUICK ACCESS
        ===================================================== */}

        <section className="dashboard-section">

          <div className="section-title">

            <div>

              <h2>
                Quick Access
              </h2>

              <p>
                Frequently used banking features.
              </p>

            </div>

          </div>

          <div className="quick-grid">

            <button
              className="quick-card"
              onClick={() =>
                navigate("/create-account")
              }
            >
              <div className="quick-icon blue">
                ＋
              </div>

              <div>
                <h3>
                  New Account
                </h3>

                <p>
                  Create customer account
                </p>
              </div>

              <span>→</span>
            </button>


            <button
              className="quick-card"
              onClick={() =>
                navigate("/manage-accounts")
              }
            >
              <div className="quick-icon green">
                👥
              </div>

              <div>
                <h3>
                  Customers
                </h3>

                <p>
                  Manage all customers
                </p>
              </div>

              <span>→</span>
            </button>


            <button
              className="quick-card"
              onClick={() =>
                navigate("/transactions")
              }
            >
              <div className="quick-icon purple">
                ↔
              </div>

              <div>
                <h3>
                  Transactions
                </h3>

                <p>
                  Check transactions
                </p>
              </div>

              <span>→</span>
            </button>


            <button
              className="quick-card"
              onClick={() =>
                navigate("/settings")
              }
            >
              <div className="quick-icon orange">
                ⚙️
              </div>

              <div>
                <h3>
                  Settings
                </h3>

                <p>
                  System configuration
                </p>
              </div>

              <span>→</span>
            </button>

          </div>

        </section>


        {/* =====================================================
            SECURITY BANNER
        ===================================================== */}

        <section className="security-banner">

          <div className="security-icon-large">
            🔐
          </div>

          <div className="security-content">

            <span>
              BANKING SECURITY
            </span>

            <h2>
              Your security is our priority
            </h2>

            <p>
              Customer information and banking
              data are handled through secure
              banking management services.
            </p>

          </div>

          <button
            onClick={() =>
              navigate("/settings")
            }
          >
            Security Settings →
          </button>

        </section>


        {/* =====================================================
            RECENT ACTIVITY
        ===================================================== */}

        <section className="dashboard-section">

          <div className="section-title">

            <div>

              <h2>
                Recent Activity
              </h2>

              <p>
                Latest banking management activities.
              </p>

            </div>

            <button
              className="view-all"
              onClick={() =>
                navigate("/transactions")
              }
            >
              View All →
            </button>

          </div>


          <div className="activity-card">

            <div className="activity-row">

              <div className="activity-left">

                <div className="activity-icon green">
                  ✓
                </div>

                <div>

                  <strong>
                    Account Created
                  </strong>

                  <span>
                    New customer account created
                  </span>

                </div>

              </div>

              <div className="activity-time">
                Today
              </div>

            </div>


            <div className="activity-row">

              <div className="activity-left">

                <div className="activity-icon blue">
                  ↔
                </div>

                <div>

                  <strong>
                    Transaction Completed
                  </strong>

                  <span>
                    Banking transaction processed
                  </span>

                </div>

              </div>

              <div className="activity-time">
                Today
              </div>

            </div>


            <div className="activity-row">

              <div className="activity-left">

                <div className="activity-icon purple">
                  👤
                </div>

                <div>

                  <strong>
                    Customer Updated
                  </strong>

                  <span>
                    Customer information updated
                  </span>

                </div>

              </div>

              <div className="activity-time">
                Yesterday
              </div>

            </div>

          </div>

        </section>


        {/* =====================================================
            FOOTER
        ===================================================== */}

        <footer className="dashboard-footer">

          <div>

            <strong>
              National Truest Bank
            </strong>

            <span>
              Secure Banking Management System
            </span>

          </div>

          <span>
            © 2026 All Rights Reserved
          </span>

        </footer>

      </main>

    </div>
  );
}

export default Dashboard;

