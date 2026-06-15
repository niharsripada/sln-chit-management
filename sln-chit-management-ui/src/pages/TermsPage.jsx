import { useState } from "react";

function TermsPage() {
  const [accepted, setAccepted] = useState(false);

  const handleAccept = () => {
    if (!accepted) {
      alert(
        "Please accept the Terms & Conditions first."
      );
      return;
    }

    alert(
      "Terms Accepted Successfully"
    );
  };

  const handleDecline = () => {
    alert(
      "Terms & Conditions Declined"
    );
  };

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
          Terms & Conditions
        </h1>

        <p
          style={{
            color: "#CBD5E1",
            marginTop: "10px",
          }}
        >
          Please read and accept our
          Terms & Conditions before
          using the SLN Chit Management
          System.
        </p>
      </div>

      {/* Terms Card */}
      <div
        style={{
          background: "white",
          borderRadius: "25px",
          padding: "30px",
          boxShadow:
            "0 8px 25px rgba(0,0,0,0.08)",
        }}
      >
        <h2>Terms of Service</h2>

        <p
          style={{
            color: "#64748B",
            marginBottom: "20px",
          }}
        >
          Last Updated: June 2026
        </p>

        {/* Scrollable Terms */}
        <div
          style={{
            border: "1px solid #E2E8F0",
            borderRadius: "15px",
            padding: "20px",
            maxHeight: "350px",
            overflowY: "auto",
            background: "#F8FAFC",
          }}
        >
          <h4>Section 1 - User Account</h4>

          <p>
            All chit members must
            provide valid personal
            information during
            registration.
          </p>

          <h4>Section 2 - Monthly Payments</h4>

          <p>
            Members are responsible for
            paying monthly installments
            on time according to the
            selected chit group.
          </p>

          <h4>Section 3 - Auction Rules</h4>

          <p>
            Auction winners must follow
            the group policies and
            payment obligations defined
            by management.
          </p>

          <h4>Section 4 - Privacy</h4>

          <p>
            Customer information is
            securely stored and used
            only for chit management
            purposes.
          </p>

          <h4>Section 5 - Account Suspension</h4>

          <p>
            Management reserves the
            right to suspend or
            terminate accounts involved
            in fraud, misuse or policy
            violations.
          </p>

          <h4>Section 6 - System Usage</h4>

          <p>
            Users must not attempt to
            modify, damage or misuse
            the SLN Chit Management
            System.
          </p>

          <h4>Section 7 - Liability</h4>

          <p>
            SLN Chit Fund is not
            responsible for losses
            caused by incorrect
            information submitted by
            users.
          </p>

          <h4>Section 8 - Agreement</h4>

          <p>
            By accepting these terms,
            you agree to comply with
            all rules and regulations
            of SLN Chit Fund.
          </p>
        </div>

        {/* Checkbox */}
        <div
          style={{
            marginTop: "25px",
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <input
            type="checkbox"
            checked={accepted}
            onChange={() =>
              setAccepted(!accepted)
            }
          />

          <span>
            I have read and agree to
            the Terms & Conditions.
          </span>
        </div>

        {/* Buttons */}
        <div
          style={{
            display: "flex",
            gap: "15px",
            marginTop: "25px",
          }}
        >
          <button
            onClick={handleAccept}
            style={{
              padding:
                "12px 30px",
              border: "none",
              borderRadius: "10px",
              background:
                "#22C55E",
              color: "white",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            Accept
          </button>

          <button
            onClick={handleDecline}
            style={{
              padding:
                "12px 30px",
              border: "none",
              borderRadius: "10px",
              background:
                "#EF4444",
              color: "white",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            Decline
          </button>
        </div>
      </div>
    </div>
  );
}

export default TermsPage;