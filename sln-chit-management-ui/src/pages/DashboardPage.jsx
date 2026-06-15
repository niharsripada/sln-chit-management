import { useEffect, useState } from "react";
import axios from "axios";
import API_URL from "../config/api";

import {
  FaUsers,
  FaLayerGroup,
  FaMoneyBillWave,
  FaGavel,
  FaCheckCircle,
  FaExclamationTriangle,
} from "react-icons/fa";

import { motion } from "framer-motion";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

function DashboardPage() {
  const [summary, setSummary] = useState({
    totalCustomers: 0,
    totalGroups: 0,
    totalPayments: 0,
    pendingPayments: 0,
    totalAuctions: 0,
    totalCollection: 0,
    activeGroups: 0,
    completedGroups: 0,
  });

  const [paymentStatus, setPaymentStatus] = useState([]);
  const [monthlyCollection, setMonthlyCollection] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const summaryRes = await axios.get(
        `${API_URL}/dashboard/summary`
      );

      const paymentRes = await axios.get(
        `${API_URL}/reports/payment-status`
      );

      const monthlyRes = await axios.get(
        `${API_URL}/reports/monthly-collection`
      );

      setSummary(summaryRes.data);

      setPaymentStatus([
        {
          name: "Paid",
          value: paymentRes.data.paidPayments || 0,
        },
        {
          name: "Pending",
          value: paymentRes.data.pendingPayments || 0,
        },
      ]);

      setMonthlyCollection(monthlyRes.data || []);
    } catch (error) {
      console.error("Dashboard Error:", error);
    }
  };

  const COLORS = ["#10B981", "#EF4444"];

  const cardStyle = {
    borderRadius: "16px",
    padding: "14px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
    border: "1px solid #E5E7EB",
  };

  return (
    <div>
      {/* Header */}

      <div style={{ marginBottom: "12px" }}>
        <h1
          style={{
            margin: 0,
            fontSize: "28px",
            color: "#111827",
            fontWeight: "700",
          }}
        >
          Business Analytics Dashboard
        </h1>

        <p
          style={{
            marginTop: "4px",
            color: "#64748B",
          }}
        >
          Real-time overview of your chit fund business.
        </p>
      </div>

      {/* Welcome Banner */}

      <motion.div
        whileHover={{ scale: 1.01 }}
        style={{
          background:
            "linear-gradient(135deg,#4F46E5,#6366F1)",
          color: "white",
          borderRadius: "18px",
          padding: "14px",
          marginBottom: "12px",
        }}
      >
        <h2 style={{ margin: 0 }}>
          Welcome Back 👋
        </h2>

        <p style={{ marginTop: "6px" }}>
          Monitor collections, payments and groups from one place.
        </p>
      </motion.div>

      {/* KPI Cards */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: "12px",
          marginBottom: "12px",
        }}
      >
        <div
          style={{
            ...cardStyle,
            background: "#EEF2FF",
          }}
        >
          <FaUsers size={28} color="#4F46E5" />
          <h4>Total Customers</h4>
          <h2>{summary.totalCustomers}</h2>
        </div>

        <div
          style={{
            ...cardStyle,
            background: "#ECFDF5",
          }}
        >
          <FaLayerGroup size={28} color="#10B981" />
          <h4>Active Groups</h4>
          <h2>{summary.activeGroups}</h2>
        </div>

        <div
          style={{
            ...cardStyle,
            background: "#FFF7ED",
          }}
        >
          <FaMoneyBillWave size={28} color="#F59E0B" />
          <h4>Collection</h4>
          <h2>
            ₹
            {summary.totalCollection?.toLocaleString()}
          </h2>
        </div>

        <div
          style={{
            ...cardStyle,
            background: "#F5F3FF",
          }}
        >
          <FaGavel size={28} color="#8B5CF6" />
          <h4>Auctions</h4>
          <h2>{summary.totalAuctions}</h2>
        </div>
      </div>

      {/* Quick Stats */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: "12px",
          marginBottom: "12px",
        }}
      >
        <div style={cardStyle}>
          <h4>Total Payments</h4>
          <h2>{summary.totalPayments}</h2>
        </div>

        <div style={cardStyle}>
          <h4>Pending Payments</h4>
          <h2 style={{ color: "#EF4444" }}>
            {summary.pendingPayments}
          </h2>
        </div>

        <div style={cardStyle}>
          <h4>Completed Groups</h4>
          <h2>{summary.completedGroups}</h2>
        </div>

        <div style={cardStyle}>
          <h4>Achievement</h4>
          <h2 style={{ color: "#10B981" }}>
            52%
          </h2>
        </div>
      </div>

      {/* Charts */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: "12px",
          marginBottom: "12px",
        }}
      >
        <div style={cardStyle}>
          <h4>Monthly Collection</h4>

          <ResponsiveContainer
            width="100%"
            height={170}
          >
            <BarChart data={monthlyCollection}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />

              <Bar
                dataKey="amount"
                fill="#4F46E5"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={cardStyle}>
          <h4>Payment Status</h4>

          <ResponsiveContainer
            width="100%"
            height={170}
          >
            <PieChart>
              <Pie
                data={paymentStatus}
                dataKey="value"
                outerRadius={60}
                label
              >
                {paymentStatus.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index]}
                  />
                ))}
              </Pie>

              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Row */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: "12px",
        }}
      >
        <div style={cardStyle}>
          <h4>Business Overview</h4>

          <p>
            Monitor customers, collections,
            payments and auctions from one
            centralized dashboard.
          </p>
        </div>

        <div style={cardStyle}>
          <h4>Recent Activity</h4>

          <p>
            <FaCheckCircle color="green" /> New customer added
          </p>

          <p>
            <FaCheckCircle color="green" /> Payment received
          </p>

          <p>
            <FaExclamationTriangle color="orange" /> Pending payment reminder
          </p>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;