function SupportPage() {
  return (
    <div
      style={{
        height: "100%",
        overflowY: "auto",
        padding: "20px",
      }}
    >
      {/* Hero Section */}
      <div
        style={{
          background:
            "linear-gradient(135deg,#0F172A,#1E293B,#312E81)",
          color: "white",
          borderRadius: "25px",
          padding: "50px",
          textAlign: "center",
          marginBottom: "25px",
        }}
      >
        <h1
          style={{
            fontSize: "42px",
            marginBottom: "10px",
          }}
        >
          Contact Us
        </h1>

        <p
          style={{
            color: "#CBD5E1",
            fontSize: "16px",
          }}
        >
          Need assistance with your Chit Fund?
          Our team is available to help you.
        </p>
      </div>

      {/* Contact Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(280px,1fr))",
          gap: "20px",
          marginBottom: "30px",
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
          <h3>📞 Phone Support</h3>
          <p>+91 98765 43210</p>
          <p>Available 24/7</p>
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
          <h3>📧 Email Support</h3>
          <p>support@slnchit.com</p>
          <p>Quick response guaranteed</p>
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
          <h3>📍 Office Address</h3>
          <p>Hyderabad, Telangana</p>
          <p>SLN Chit Fund Office</p>
        </div>
      </div>

      {/* Contact Form + Map */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "25px",
          marginBottom: "30px",
        }}
      >
        {/* Form */}
        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "20px",
            boxShadow:
              "0 5px 20px rgba(0,0,0,0.08)",
          }}
        >
          <h2>Send Us a Message</h2>

          <input
            placeholder="Your Name"
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "15px",
              marginBottom: "15px",
              borderRadius: "10px",
              border: "1px solid #CBD5E1",
            }}
          />

          <input
            placeholder="Email Address"
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "15px",
              borderRadius: "10px",
              border: "1px solid #CBD5E1",
            }}
          />

          <input
            placeholder="Subject"
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "15px",
              borderRadius: "10px",
              border: "1px solid #CBD5E1",
            }}
          />

          <textarea
            rows="6"
            placeholder="Message"
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "10px",
              border: "1px solid #CBD5E1",
              marginBottom: "15px",
            }}
          />

          <button
            style={{
              width: "100%",
              padding: "14px",
              border: "none",
              borderRadius: "12px",
              background:
                "linear-gradient(135deg,#6366F1,#818CF8)",
              color: "white",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            Send Message
          </button>
        </div>

        {/* Map */}
        <div
          style={{
            background: "white",
            borderRadius: "20px",
            overflow: "hidden",
            boxShadow:
              "0 5px 20px rgba(0,0,0,0.08)",
          }}
        >
          <iframe
            title="Google Map"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            src="https://maps.google.com/maps?q=Hyderabad&t=&z=13&ie=UTF8&iwloc=&output=embed"
          />
        </div>
      </div>

      {/* Footer Information */}
      <div
        style={{
          background:
            "linear-gradient(135deg,#0F172A,#1E293B)",
          color: "white",
          borderRadius: "25px",
          padding: "30px",
        }}
      >
        <h2>SLN Chit Fund</h2>

        <p
          style={{
            color: "#CBD5E1",
            lineHeight: "1.8",
          }}
        >
          Smart & Secure Chit Fund Management
          Platform helping customers manage
          groups, payments, collections and
          auctions efficiently.
        </p>

        <div
          style={{
            marginTop: "15px",
            color: "#94A3B8",
          }}
        >
          <p>📧 support@slnchit.com</p>
          <p>📞 +91 98765 43210</p>
          <p>📍 Hyderabad, Telangana</p>
        </div>
      </div>
    </div>
  );
}

export default SupportPage;