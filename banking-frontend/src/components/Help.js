
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Help.css";

function Help() {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    {
      question: "How can I deposit money?",
      answer:
        "Go to the Deposit page, enter your account number and amount, then submit the transaction.",
    },
    {
      question: "How can I withdraw money?",
      answer:
        "Open the Withdraw page, select your account, enter the amount and confirm the transaction.",
    },
    {
      question: "How can I transfer money?",
      answer:
        "Open Transfer, enter the destination account number and amount, then confirm the transfer.",
    },
    {
      question: "Where can I see my transactions?",
      answer:
        "Open Transaction History from the Dashboard or Banking Services page.",
    },
    {
      question: "How can I manage my accounts?",
      answer:
        "Use the Manage Accounts option to view, create and manage your banking accounts.",
    },
  ];

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="help-page">

      {/* Header */}
      <div className="help-header">
        <div>
          <span className="help-label">NATIONAL TRUST BANK</span>
          <h1>Help & Support</h1>
          <p>
            Find answers and get assistance with your banking activities.
          </p>
        </div>

        <button
          className="help-back-button"
          onClick={() => navigate("/settings")}
        >
          ← Back to Settings
        </button>
      </div>

      {/* Support Banner */}
      <div className="support-banner">
        <div className="support-icon">
          🎧
        </div>

        <div>
          <h2>Need assistance?</h2>
          <p>
            Our customer support team is here to help you with your banking
            questions.
          </p>
        </div>

        <button
          onClick={() =>
            alert("Customer support will be available soon.")
          }
        >
          Contact Support
        </button>
      </div>

      {/* FAQ */}
      <div className="faq-section">

        <div className="section-title">
          <h2>Frequently Asked Questions</h2>
          <p>Quick answers to common banking questions.</p>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div className="faq-card" key={index}>

              <button
                className="faq-question"
                onClick={() => toggleFaq(index)}
              >
                <span>
                  <span className="faq-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {faq.question}
                </span>

                <span className="faq-arrow">
                  {openFaq === index ? "−" : "+"}
                </span>
              </button>

              {openFaq === index && (
                <div className="faq-answer">
                  {faq.answer}
                </div>
              )}

            </div>
          ))}
        </div>
      </div>

      {/* Contact Cards */}
      <div className="contact-section">

        <div className="contact-card">
          <div className="contact-icon">📞</div>
          <h3>Phone Support</h3>
          <p>Speak with our support team.</p>
          <strong>1800-XXX-XXXX</strong>
        </div>

        <div className="contact-card">
          <div className="contact-icon">✉️</div>
          <h3>Email Support</h3>
          <p>Send us your questions.</p>
          <strong>support@nationaltrustbank.com</strong>
        </div>

        <div className="contact-card">
          <div className="contact-icon">🏦</div>
          <h3>Banking Services</h3>
          <p>Access your banking services.</p>

          <button onClick={() => navigate("/service")}>
            View Services →
          </button>
        </div>

      </div>

    </div>
  );
}

export default Help;
