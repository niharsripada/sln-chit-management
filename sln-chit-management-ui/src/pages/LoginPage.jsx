import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import logo from "../assets/sln-logo.jpeg";
import API_URL from "../config/api";

function LoginPage() {
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    username: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await axios.post(
        `${API_URL}/auth/login`,
        loginData
      );

      localStorage.setItem(
        "token",
        response.data.token
      );

      localStorage.setItem(
        "isLoggedIn",
        "true"
      );

      alert("Login Successful");

      navigate("/");
    } catch (error) {
      alert("Invalid Username or Password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(135deg,#eef2ff,#dbeafe)",
        fontFamily: "Poppins, sans-serif",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "1050px",
          maxWidth: "100%",
          minHeight: "600px",
          background: "#fff",
          borderRadius: "25px",
          overflow: "hidden",
          display: "flex",
          boxShadow:
            "0 20px 60px rgba(0,0,0,0.15)",
        }}
      >
        {/* Left Side */}

        <div
          style={{
            flex: 1,
            padding: "60px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <h1
            style={{
              fontSize: "38px",
              marginBottom: "10px",
              color: "#111827",
            }}
          >
            Login
          </h1>

          <p
            style={{
              color: "#6b7280",
              marginBottom: "30px",
            }}
          >
            Sign in to access SLN Chit
            Management System
          </p>

          <form onSubmit={handleLogin}>
            <input
              type="text"
              placeholder="Username"
              value={loginData.username}
              onChange={(e) =>
                setLoginData({
                  ...loginData,
                  username: e.target.value,
                })
              }
              required
              style={{
                width: "100%",
                padding: "15px",
                marginBottom: "15px",
                borderRadius: "10px",
                border: "1px solid #d1d5db",
                fontSize: "15px",
              }}
            />

            <input
              type="password"
              placeholder="Password"
              value={loginData.password}
              onChange={(e) =>
                setLoginData({
                  ...loginData,
                  password: e.target.value,
                })
              }
              required
              style={{
                width: "100%",
                padding: "15px",
                marginBottom: "25px",
                borderRadius: "10px",
                border: "1px solid #d1d5db",
                fontSize: "15px",
              }}
            />

            <button
              type="submit"
              disabled={loading}
              style={{
                width: "100%",
                padding: "15px",
                border: "none",
                borderRadius: "10px",
                background:
                  "linear-gradient(135deg,#2563eb,#4f46e5)",
                color: "white",
                fontSize: "16px",
                fontWeight: "600",
                cursor: "pointer",
              }}
            >
              {loading
                ? "Logging In..."
                : "LOGIN"}
            </button>
          </form>
        </div>

        {/* Right Side */}

        <div
          style={{
            flex: 1,
            background:
              "linear-gradient(135deg,#2563eb,#4f46e5,#7c3aed)",
            color: "white",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            padding: "40px",
            position: "relative",
          }}
        >
          <img
            src={logo}
            alt="SLN Logo"
            style={{
              width: "180px",
              borderRadius: "20px",
              marginBottom: "30px",
            }}
          />

          <h1
            style={{
              fontSize: "42px",
              fontWeight: "800",
              marginBottom: "15px",
            }}
          >
            Welcome
          </h1>

          <p
            style={{
              textAlign: "center",
              maxWidth: "350px",
              lineHeight: "1.8",
            }}
          >
            Secure Chit Fund Management
            System for Customers,
            Groups, Payments,
            Auctions and Reports.
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;