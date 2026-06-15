function PrivacyPolicyPage() {
  return (
    <div
      style={{
        height: "100%",
        overflowY: "auto",
        padding: "20px",
      }}
    >
      {/* Header */}
      <div
        style={{
          background:
            "linear-gradient(135deg,#0F172A,#1E293B,#312E81)",
          color: "white",
          padding: "40px",
          borderRadius: "25px",
          textAlign: "center",
          marginBottom: "25px",
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: "40px",
          }}
        >
          Privacy Policy
        </h1>

        <p
          style={{
            color: "#CBD5E1",
            marginTop: "10px",
          }}
        >
          Your privacy and security are important to us.
        </p>
      </div>

      {/* Main Card */}
      <div
        style={{
          background: "white",
          borderRadius: "25px",
          padding: "30px",
          boxShadow:
            "0 8px 25px rgba(0,0,0,0.08)",
        }}
      >
        <p
          style={{
            color: "#64748B",
            marginBottom: "25px",
          }}
        >
          Last Updated: June 2026
        </p>

        <div
          style={{
            display: "grid",
            gap: "20px",
          }}
        >
          <div>
            <h3>1. Information We Collect</h3>

            <p>
              SLN Chit Fund collects customer
              information such as name,
              phone number, email address,
              Aadhaar details, nominee
              information and payment
              records required for chit
              management operations.
            </p>
          </div>

          <div>
            <h3>2. How We Use Your Information</h3>

            <p>
              The information collected is
              used to manage customer
              registrations, chit groups,
              monthly payments, auctions,
              reports and account
              verification.
            </p>
          </div>

          <div>
            <h3>3. Data Protection</h3>

            <p>
              We implement appropriate
              security measures to protect
              customer information from
              unauthorized access,
              disclosure or misuse.
            </p>
          </div>

          <div>
            <h3>4. Confidentiality</h3>

            <p>
              Customer information will not
              be sold, rented or shared with
              third parties except where
              required by law.
            </p>
          </div>

          <div>
            <h3>5. Payment Information</h3>

            <p>
              Payment records are securely
              maintained for accounting,
              reporting and compliance
              purposes.
            </p>
          </div>

          <div>
            <h3>6. Cookies & System Usage</h3>

            <p>
              The system may use local
              storage and session data to
              improve user experience and
              maintain secure login sessions.
            </p>
          </div>

          <div>
            <h3>7. User Rights</h3>

            <p>
              Customers may request updates
              or corrections to their
              personal information through
              authorized management staff.
            </p>
          </div>

          <div>
            <h3>8. Policy Updates</h3>

            <p>
              SLN Chit Fund reserves the
              right to update this Privacy
              Policy whenever necessary.
              Users are encouraged to review
              this page periodically.
            </p>
          </div>
        </div>
      </div>

      {/* Security Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
          marginTop: "25px",
        }}
      >
        <div
          style={{
            background: "white",
            borderRadius: "20px",
            padding: "25px",
            boxShadow:
              "0 5px 20px rgba(0,0,0,0.08)",
          }}
        >
          <h3>🔒 Secure Data</h3>

          <p>
            All customer information is
            stored securely and protected.
          </p>
        </div>

        <div
          style={{
            background: "white",
            borderRadius: "20px",
            padding: "25px",
            boxShadow:
              "0 5px 20px rgba(0,0,0,0.08)",
          }}
        >
          <h3>🛡 Privacy First</h3>

          <p>
            Your personal details remain
            confidential and protected.
          </p>
        </div>

        <div
          style={{
            background: "white",
            borderRadius: "20px",
            padding: "25px",
            boxShadow:
              "0 5px 20px rgba(0,0,0,0.08)",
          }}
        >
          <h3>✅ Trusted Platform</h3>

          <p>
            Built to ensure transparency,
            security and reliability.
          </p>
        </div>
      </div>
    </div>
  );
}

export default PrivacyPolicyPage;