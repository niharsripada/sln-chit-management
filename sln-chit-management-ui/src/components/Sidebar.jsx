import { NavLink, useNavigate } from "react-router-dom";
import {
  FaTachometerAlt,
  FaUsers,
  FaLayerGroup,
  FaMoneyBillWave,
  FaGavel,
  FaChartBar,
  FaFileContract,
  FaShieldAlt,
  FaHeadset,
} from "react-icons/fa";

function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    const confirmLogout = window.confirm(
      "Are you sure you want to logout from SLN Chit Management System?"
    );

    if (!confirmLogout) return;

    localStorage.removeItem("token");
    localStorage.removeItem("isLoggedIn");

    navigate("/login");
  };
  const logout = () => {

  localStorage.clear();

  window.location.href =
    "/login";
};

  const menuStyle = ({ isActive }) => ({
    display: "flex",
    alignItems: "center",
    gap: "14px",
    padding: "14px 18px",
    marginBottom: "8px",
    borderRadius: "14px",
    textDecoration: "none",
    color: "#ffffff",
    fontWeight: isActive ? "700" : "500",
    background: isActive
      ? "rgba(99,102,241,0.25)"
      : "transparent",
    borderLeft: isActive
      ? "4px solid #818CF8"
      : "4px solid transparent",
    transition: "all 0.3s ease",
  });

  return (
    <div
      style={{
        width: "280px",
        background: "linear-gradient(180deg,#0F172A,#1E293B)",
        color: "white",
        height: "100vh",
        overflowY: "auto",
        padding: "24px",
        boxSizing: "border-box",
        boxShadow: "8px 0 25px rgba(0,0,0,0.15)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Top Content */}
      <div>
        {/* Logo */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "30px",
          }}
        >
          <div
            style={{
              width: "75px",
              height: "75px",
              borderRadius: "18px",
              margin: "0 auto",
              background:
                "linear-gradient(135deg,#6366F1,#818CF8)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "30px",
              fontWeight: "bold",
              marginBottom: "12px",
            }}
          >
            S
          </div>

          <h2
            style={{
              margin: 0,
              fontWeight: "700",
            }}
          >
            SLN Chit
          </h2>

          <p
            style={{
              marginTop: "6px",
              fontSize: "13px",
              color: "#94A3B8",
            }}
          >
            Chit Management System
          </p>
        </div>

        {/* Main Menu */}
        <div
          style={{
            color: "#94A3B8",
            fontSize: "12px",
            textTransform: "uppercase",
            letterSpacing: "1px",
            marginBottom: "12px",
          }}
        >
          Main Menu
        </div>

        <NavLink to="/" style={menuStyle}>
          <FaTachometerAlt />
          Dashboard
        </NavLink>

        <NavLink to="/customers" style={menuStyle}>
          <FaUsers />
          Customers
        </NavLink>

        <NavLink to="/groups" style={menuStyle}>
          <FaLayerGroup />
          Chit Groups
        </NavLink>

        <NavLink to="/payments" style={menuStyle}>
          <FaMoneyBillWave />
          Payments
        </NavLink>

        <NavLink to="/auctions" style={menuStyle}>
          <FaGavel />
          Auctions
        </NavLink>

        <NavLink to="/reports" style={menuStyle}>
          <FaChartBar />
          Reports
        </NavLink>

        <hr
          style={{
            borderColor: "#334155",
            margin: "20px 0",
          }}
        />

        {/* Support & Legal */}
        <div
          style={{
            color: "#94A3B8",
            fontSize: "12px",
            textTransform: "uppercase",
            letterSpacing: "1px",
            marginBottom: "12px",
          }}
        >
          Support & Legal
        </div>

        <NavLink to="/privacy-policy" style={menuStyle}>
          <FaShieldAlt />
          Privacy Policy
        </NavLink>

        <NavLink to="/terms" style={menuStyle}>
          <FaFileContract />
          Terms & Conditions
        </NavLink>

        <NavLink to="/support" style={menuStyle}>
          <FaHeadset />
          Contact Us
        </NavLink>
      </div>

      {/* Fixed Bottom Section */}
      <div
        style={{
          marginTop: "auto",
          background: "rgba(255,255,255,0.05)",
          padding: "16px",
          borderRadius: "15px",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <h4
          style={{
            margin: 0,
            marginBottom: "6px",
          }}
        >
          SLN Chit Fund
        </h4>

        <p
          style={{
            fontSize: "12px",
            color: "#94A3B8",
            marginBottom: "12px",
          }}
        >
          Smart & Secure Chit Fund Management Platform
        </p>

        <button
          onClick={handleLogout}
          style={{
            width: "100%",
            padding: "10px",
            border: "none",
            borderRadius: "10px",
            background: "#EF4444",
            color: "white",
            fontWeight: "600",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Sidebar;