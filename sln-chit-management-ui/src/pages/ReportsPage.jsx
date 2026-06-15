import { useEffect, useState } from "react";
import axios from "axios";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import API_URL from "../config/api";

import {
  FaChartLine,
  FaUsers,
  FaLayerGroup,
  FaMoneyBillWave,
  FaExclamationCircle,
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

function ReportsPage() {
  const exportExcel = (data, fileName) => {
    const worksheet =
      XLSX.utils.json_to_sheet(data);

    const workbook =
      XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Report"
    );

    const excelBuffer =
      XLSX.write(workbook, {
        bookType: "xlsx",
        type: "array",
      });

    const fileData = new Blob(
      [excelBuffer],
      {
        type:
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      }
    );

    saveAs(
      fileData,
      `${fileName}.xlsx`
    );
  };

  const [summary, setSummary] = useState({
    totalCustomers: 0,
    totalGroups: 0,
    totalPayments: 0,
    pendingPayments: 0,
    totalAuctions: 0,
    totalCollection: 0,
    activeGroups: 0,
  });

  const [paymentStatus, setPaymentStatus] =
    useState([]);

  const [monthlyCollection, setMonthlyCollection] =
    useState([]);

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    try {
      const summaryRes =
        await axios.get(
          `${API_URL}/reports/dashboard/summary`
        );

      const paymentRes =
        await axios.get(
          `${API_URL}/reports/payment-status`
        );

      const monthlyRes =
        await axios.get(
          `${API_URL}/reports/monthly-collection`
        );

      setSummary(summaryRes.data);

      setPaymentStatus([
        {
          name: "Paid",
          value:
            paymentRes.data.paidPayments,
        },
        {
          name: "Pending",
          value:
            paymentRes.data.pendingPayments,
        },
      ]);

      setMonthlyCollection(
        monthlyRes.data
      );
    } catch (error) {
      console.error(error);
    }
  };

  const COLORS = [
    "#10B981",
    "#EF4444",
  ];

  const cardStyle = {
    background: "#ffffff",
    borderRadius: "18px",
    padding: "18px",
    boxShadow:
      "0 8px 20px rgba(0,0,0,0.06)",
    border:
      "1px solid rgba(226,232,240,0.8)",
  };  return (
    <div
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        gap: "15px",
      }}
    >
      {/* HEADER */}

      <div
        style={{
          display: "flex",
          justifyContent:
            "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <h1
            style={{
              margin: 0,
              fontSize: "34px",
              color: "#0F172A",
            }}
          >
            Reports Dashboard
          </h1>

          <p
            style={{
              marginTop: "6px",
              color: "#64748B",
            }}
          >
            Monitor collections,
            payments, customers,
            groups and performance.
          </p>
        </div>

        <button
          onClick={() =>
            exportExcel(
              [summary],
              "ReportsSummary"
            )
          }
          style={{
            padding: "12px 20px",
            border: "none",
            borderRadius: "12px",
            background:
              "#10B981",
            color: "white",
            fontWeight: "600",
            cursor: "pointer",
          }}
        >
          Export Report
        </button>
      </div>

      {/* TOP KPI CARDS */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(4,1fr)",
          gap: "15px",
        }}
      >
        <motion.div
          whileHover={{
            y: -5,
          }}
          style={{
            ...cardStyle,
            background:
              "#EEF2FF",
          }}
        >
          <FaUsers
            size={26}
            color="#4F46E5"
          />

          <h4>
            Total Customers
          </h4>

          <h2>
            {
              summary.totalCustomers
            }
          </h2>
        </motion.div>

        <motion.div
          whileHover={{
            y: -5,
          }}
          style={{
            ...cardStyle,
            background:
              "#ECFDF5",
          }}
        >
          <FaLayerGroup
            size={26}
            color="#10B981"
          />

          <h4>
            Total Groups
          </h4>

          <h2>
            {
              summary.totalGroups
            }
          </h2>
        </motion.div>

        <motion.div
          whileHover={{
            y: -5,
          }}
          style={{
            ...cardStyle,
            background:
              "#FFF7ED",
          }}
        >
          <FaMoneyBillWave
            size={26}
            color="#F59E0B"
          />

          <h4>
            Total Collection
          </h4>

          <h2>
            ₹
            {summary.totalCollection?.toLocaleString()}
          </h2>
        </motion.div>

        <motion.div
          whileHover={{
            y: -5,
          }}
          style={{
            ...cardStyle,
            background:
              "#FEF2F2",
          }}
        >
          <FaExclamationCircle
            size={26}
            color="#EF4444"
          />

          <h4>
            Pending Payments
          </h4>

          <h2>
            {
              summary.pendingPayments
            }
          </h2>
        </motion.div>
      </div>      {/* CHART SECTION */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "2fr 1fr",
          gap: "15px",
          flex: 1,
        }}
      >
        {/* MONTHLY COLLECTION */}

        <div
          style={{
            ...cardStyle,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent:
                "space-between",
              alignItems:
                "center",
              marginBottom:
                "10px",
            }}
          >
            <h3
              style={{
                margin: 0,
              }}
            >
              Monthly Collection
            </h3>

            <FaChartLine
              color="#4F46E5"
            />
          </div>

          <ResponsiveContainer
            width="100%"
            height={280}
          >
            <BarChart
              data={
                monthlyCollection
              }
            >
              <XAxis
                dataKey="month"
              />

              <YAxis />

              <Tooltip />

              <Bar
                dataKey="amount"
                fill="#4F46E5"
                radius={[
                  8, 8, 0, 0,
                ]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* PAYMENT STATUS */}

        <div
          style={{
            ...cardStyle,
          }}
        >
          <h3
            style={{
              textAlign:
                "center",
            }}
          >
            Payment Status
          </h3>

          <ResponsiveContainer
            width="100%"
            height={280}
          >
            <PieChart>
              <Pie
                data={
                  paymentStatus
                }
                dataKey="value"
                outerRadius={
                  95
                }
                label
              >
                {paymentStatus.map(
                  (
                    entry,
                    index
                  ) => (
                    <Cell
                      key={index}
                      fill={
                        COLORS[
                          index
                        ]
                      }
                    />
                  )
                )}
              </Pie>

              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* BUSINESS INSIGHTS */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "2fr 1fr",
          gap: "15px",
        }}
      >
        <div style={cardStyle}>
          <h3>
            Business Insights
          </h3>

          <p
            style={{
              color:
                "#64748B",
              lineHeight:
                "1.8",
            }}
          >
            The SLN Chit
            Management System
            provides a
            centralized platform
            to manage customers,
            groups, payments,
            auctions and reports.
          </p>

          <p
            style={{
              color:
                "#64748B",
              lineHeight:
                "1.8",
            }}
          >
            Current analytics
            show ₹
            {summary.totalCollection?.toLocaleString()}
            {" "}collection from
            {" "}
            {
              summary.totalPayments
            }
            {" "}
            payments.
          </p>
        </div>

        <div style={cardStyle}>
          <h3>
            Quick Statistics
          </h3>

          <div
            style={{
              display:
                "flex",
              justifyContent:
                "space-between",
              marginBottom:
                "10px",
            }}
          >
            <span>
              Customers
            </span>

            <strong>
              {
                summary.totalCustomers
              }
            </strong>
          </div>

          <div
            style={{
              display:
                "flex",
              justifyContent:
                "space-between",
              marginBottom:
                "10px",
            }}
          >
            <span>
              Groups
            </span>

            <strong>
              {
                summary.totalGroups
              }
            </strong>
          </div>

          <div
            style={{
              display:
                "flex",
              justifyContent:
                "space-between",
              marginBottom:
                "10px",
            }}
          >
            <span>
              Auctions
            </span>

            <strong>
              {
                summary.totalAuctions
              }
            </strong>
          </div>

          <div
            style={{
              display:
                "flex",
              justifyContent:
                "space-between",
            }}
          >
            <span>
              Pending
            </span>

            <strong
              style={{
                color:
                  "#EF4444",
              }}
            >
              {
                summary.pendingPayments
              }
            </strong>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReportsPage;