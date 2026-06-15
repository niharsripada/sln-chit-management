import { useEffect, useState } from "react";
import axios from "axios";
import jsPDF from "jspdf";
import API_URL from "../config/api";

import {
  FaMoneyBillWave,
  FaCheckCircle,
  FaClock,
  FaPlus,
  FaTrash,
  FaTimes,
  FaEdit,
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

function PaymentsPage() {

  const [payments, setPayments] =
    useState([]);

  const [customers, setCustomers] =
    useState([]);

  const [paymentStatus,
    setPaymentStatus] =
    useState([]);

  const [monthlyCollection,
    setMonthlyCollection] =
    useState([]);

  const [showModal,
    setShowModal] =
    useState(false);

  const [showEditModal,
    setShowEditModal] =
    useState(false);

  const [editingPayment,
    setEditingPayment] =
    useState(null);

  const [customerPayments,
  setCustomerPayments] =
  useState([]);  

  const viewCustomer = async (
  customer
) => {

  try {

    const response =
      await axios.get(
        `${API_URL}/payments/customer/${customer.id}`
      );

    setCustomerPayments(
      response.data
    );

    setSelectedCustomer(
      customer
    );

    setShowViewModal(
      true
    );

  } catch (error) {

    console.error(error);

  }
};

  const [newPayment,
    setNewPayment] =
    useState({
      customer: {
        id: "",
      },
      amount: "",
      paymentMonth: "",
      paymentDate: "",
      status: "PAID",
    });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {

    try {

      const paymentsRes =
        await axios.get(
          `${API_URL}/payments`
        );

      const customersRes =
        await axios.get(
          `${API_URL}/customers`
        );

      const statusRes =
        await axios.get(
          `${API_URL}/reports/payment-status`
        );

      const monthlyRes =
        await axios.get(
          `${API_URL}/reports/monthly-collection`
        );

      setPayments(
        paymentsRes.data
      );

      setCustomers(
        customersRes.data
      );

      setMonthlyCollection(
        monthlyRes.data
      );

      setPaymentStatus([
        {
          name: "Paid",
          value:
            statusRes.data.paidPayments,
        },
        {
          name: "Pending",
          value:
            statusRes.data.pendingPayments,
        },
      ]);

    } catch (error) {

      console.error(error);

    }
  };

  const savePayment = async () => {

    try {

      await axios.post(
          `${API_URL}/payments`,
        newPayment
      );

      alert(
        "Payment Added Successfully"
      );

      setShowModal(false);

      setNewPayment({
        customer: {
          id: "",
        },
        amount: "",
        paymentMonth: "",
        paymentDate: "",
        status: "PAID",
      });

      loadData();

    } catch (error) {

      console.error(error);

      alert(
        "Failed To Save Payment"
      );
    }
  };

  const updatePayment =
    async () => {

      try {

        await axios.put(
          `${API_URL}/payments/${editingPayment.id}`,
          editingPayment
        );

        alert(
          "Payment Updated Successfully"
        );

        setShowEditModal(
          false
        );

        setEditingPayment(
          null
        );

        loadData();

      } catch (error) {

        console.error(error);

        alert(
          "Failed To Update Payment"
        );
      }
    };

  const deletePayment =
    async (id) => {

      try {

        await axios.delete(
          `${API_URL}/payments/${id}`
        );

        loadData();

      } catch (error) {

        console.error(error);

      }
    };

  const generateReceipt =
    (payment) => {

      const doc =
        new jsPDF();

      doc.setFontSize(18);

      doc.text(
        "SLN CHIT FUND",
        70,
        20
      );

      doc.setFontSize(14);

      doc.text(
        "Payment Receipt",
        75,
        30
      );

      doc.setFontSize(11);

      doc.text(
        `Receipt No: REC-${payment.id}`,
        20,
        50
      );

      doc.text(
        `Customer Name: ${
          payment.customer
            ?.customerName || "N/A"
        }`,
        20,
        65
      );

      doc.text(
        `Amount: ₹${payment.amount}`,
        20,
        80
      );

      doc.text(
        `Month: ${payment.paymentMonth}`,
        20,
        95
      );

      doc.text(
        `Status: ${payment.status}`,
        20,
        110
      );

      doc.text(
        `Date: ${payment.paymentDate}`,
        20,
        125
      );

      doc.text(
        "Thank You For Choosing SLN Chit Fund",
        20,
        155
      );

      doc.save(
        `Receipt_${payment.id}.pdf`
      );
    };

  const totalCollection =
    payments.reduce(
      (sum, payment) =>
        sum + payment.amount,
      0
    );

  const paidCount =
    paymentStatus[0]?.value || 0;

  const pendingCount =
    paymentStatus[1]?.value || 0;

  const cardStyle = {
    background: "#ffffff",
    borderRadius: "14px",
    padding: "12px",
    boxShadow:
      "0 4px 12px rgba(0,0,0,0.06)",
    border:
      "1px solid rgba(0,0,0,0.04)",
  };

  const COLORS = [
    "#22C55E",
    "#EF4444",
  ];  return (
    <div
      style={{
        height: "calc(100vh - 20px)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* HEADER */}

      <div
        style={{
          display: "flex",
          justifyContent:
            "space-between",
          alignItems: "center",
          marginBottom: "10px",
        }}
      >
        <div>
          <h1
            style={{
              margin: 0,
              fontSize: "28px",
              color: "#0F172A",
            }}
          >
            Payments Dashboard
          </h1>

          <p
            style={{
              margin: 0,
              color: "#64748B",
              fontSize: "13px",
            }}
          >
            Monitor collections and
            payment activity
          </p>
        </div>

        <button
          onClick={() =>
            setShowModal(true)
          }
          style={{
            border: "none",
            cursor: "pointer",
            borderRadius: "10px",
            padding:
              "10px 18px",
            color: "white",
            fontWeight: "600",
            background:
              "linear-gradient(135deg,#4F46E5,#6366F1)",
          }}
        >
          <FaPlus />
          {" "}
          Add Payment
        </button>
      </div>

      {/* KPI CARDS */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(4,1fr)",
          gap: "10px",
          marginBottom: "10px",
        }}
      >
        <div style={cardStyle}>
          <FaMoneyBillWave
            size={22}
            color="#4F46E5"
          />
          <h4>Total Collection</h4>
          <h2>
            ₹
            {totalCollection.toLocaleString()}
          </h2>
        </div>

        <div style={cardStyle}>
          <FaMoneyBillWave
            size={22}
            color="#0EA5E9"
          />
          <h4>Total Payments</h4>
          <h2>
            {payments.length}
          </h2>
        </div>

        <div style={cardStyle}>
          <FaCheckCircle
            size={22}
            color="#22C55E"
          />
          <h4>Paid</h4>
          <h2>
            {paidCount}
          </h2>
        </div>

        <div style={cardStyle}>
          <FaClock
            size={22}
            color="#EF4444"
          />
          <h4>Pending</h4>
          <h2>
            {pendingCount}
          </h2>
        </div>
      </div>

      {/* CHARTS */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "2fr 1fr",
          gap: "10px",
          marginBottom: "10px",
        }}
      >
        <div style={cardStyle}>
          <h3
            style={{
              marginTop: 0,
              marginBottom: "8px",
            }}
          >
            Monthly Collection
          </h3>

          <ResponsiveContainer
            width="100%"
            height={140}
          >
            <BarChart
              data={monthlyCollection}
            >
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />

              <Bar
                dataKey="amount"
                fill="#4F46E5"
                radius={[
                  8,
                  8,
                  0,
                  0,
                ]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={cardStyle}>
          <h3
            style={{
              marginTop: 0,
              marginBottom: "8px",
            }}
          >
            Payment Status
          </h3>

          <ResponsiveContainer
            width="100%"
            height={140}
          >
            <PieChart>
              <Pie
                data={paymentStatus}
                dataKey="value"
                outerRadius={50}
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
                          index %
                            COLORS.length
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

      {/* PAYMENTS TABLE */}

      <div
        style={{
          ...cardStyle,
          flex: 1,
          display: "flex",
          flexDirection:
            "column",
          overflow: "hidden",
        }}
      >
        <h3
          style={{
            marginTop: 0,
            marginBottom: "10px",
          }}
        >
          Recent Payments
        </h3>

        <div
          style={{
            flex: 1,
            overflowY: "auto",
          }}
        >
          <table
            style={{
              width: "100%",
              borderCollapse:
                "collapse",
            }}
          >
            <thead>
              <tr
                style={{
                  background:
                    "#EEF2FF",
                }}
              >
                <th style={tableHeader}>
                  ID
                </th>

                <th style={tableHeader}>
                  Customer
                </th>

                <th style={tableHeader}>
                  Amount
                </th>

                <th style={tableHeader}>
                  Month
                </th>

                <th style={tableHeader}>
                  Date
                </th>

                <th style={tableHeader}>
                  Status
                </th>

                <th style={tableHeader}>
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {payments.map(
  (payment) => (
    <tr
      key={
        payment.id
      }
    >

      <td
        style={
          tableCell
        }
      >
                      {
                        payment.id
                      }
                    </td>

                    <td
                      style={
                        tableCell
                      }
                    >
                      {payment
                        .customer
                        ?.customerName ||
                        "N/A"}
                    </td>

                    <td
                      style={
                        tableCell
                      }
                    >
                      ₹
                      {payment.amount?.toLocaleString()}
                    </td>

                    <td
                      style={
                        tableCell
                      }
                    >
                      {
                        payment.paymentMonth
                      }
                    </td>

                    <td
                      style={
                        tableCell
                      }
                    >
                      {
                        payment.paymentDate
                      }
                    </td>

                    <td
                      style={
                        tableCell
                      }
                    >
                      <span
                        style={{
                          padding:
                            "4px 8px",
                          borderRadius:
                            "8px",
                          color:
                            payment.status ===
                            "PAID"
                              ? "#166534"
                              : "#991B1B",
                          background:
                            payment.status ===
                            "PAID"
                              ? "#DCFCE7"
                              : "#FEE2E2",
                        }}
                      >
                        {
                          payment.status
                        }
                      </span>
                    </td>

                    <td
                      style={
                        tableCell
                      }
                    >
                      <div
                        style={{
                          display:
                            "flex",
                          gap: "6px",
                        }}
                      >

                        <button
                          onClick={() =>
                            generateReceipt(
                              payment
                            )
                          }
                          style={{
                            border:
                              "none",
                            cursor:
                              "pointer",
                            color:
                              "white",
                            borderRadius:
                              "8px",
                            padding:
                              "6px 10px",
                            background:
                              "#4F46E5",
                          }}
                        >
                          Receipt
                        </button>

                        <button
                          onClick={() => {

                            setEditingPayment(
                              payment
                            );

                            setShowEditModal(
                              true
                            );

                          }}
                          style={{
                            border:
                              "none",
                            cursor:
                              "pointer",
                            color:
                              "white",
                            background:
                              "#3B82F6",
                            borderRadius:
                              "8px",
                            padding:
                              "6px 10px",
                          }}
                        >
                          <FaEdit />
                        </button>

                        <button
                          onClick={() => {

  const confirmDelete =
    window.confirm(
      "Are you sure you want to delete this payment?"
    );

  if (confirmDelete) {

    deletePayment(
      payment.id
    );

  }

}}
                          style={{
                            border:
                              "none",
                            cursor:
                              "pointer",
                            color:
                              "white",
                            borderRadius:
                              "8px",
                            padding:
                              "6px 10px",
                            background:
                              "#EF4444",
                          }}
                        >
                          <FaTrash />
                        </button>

                      </div>
                    </td>

                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* EDIT PAYMENT MODAL */}

      {showEditModal &&
        editingPayment && (

        <div
          style={{
            position:
              "fixed",
            inset: 0,
            background:
              "rgba(0,0,0,0.45)",
            display:
              "flex",
            alignItems:
              "center",
            justifyContent:
              "center",
            zIndex: 999,
          }}
        >

          <motion.div
            initial={{
              scale: 0.9,
              opacity: 0,
            }}
            animate={{
              scale: 1,
              opacity: 1,
            }}
            style={{
              width:
                "420px",
              background:
                "#ffffff",
              borderRadius:
                "16px",
              padding:
                "20px",
            }}
          >

            <h2>
              Edit Payment
            </h2>

            <input
              type="number"
              value={
                editingPayment.amount
              }
              onChange={(e) =>
                setEditingPayment({
                  ...editingPayment,
                  amount:
                    e.target.value,
                })
              }
              style={
                inputStyle
              }
            />

            <input
              type="text"
              value={
                editingPayment.paymentMonth
              }
              onChange={(e) =>
                setEditingPayment({
                  ...editingPayment,
                  paymentMonth:
                    e.target.value,
                })
              }
              style={
                inputStyle
              }
            />

            <input
              type="date"
              value={
                editingPayment.paymentDate
              }
              onChange={(e) =>
                setEditingPayment({
                  ...editingPayment,
                  paymentDate:
                    e.target.value,
                })
              }
              style={
                inputStyle
              }
            />

            <select
              value={
                editingPayment.status
              }
              onChange={(e) =>
                setEditingPayment({
                  ...editingPayment,
                  status:
                    e.target.value,
                })
              }
              style={
                inputStyle
              }
            >
              <option value="PAID">
                PAID
              </option>

              <option value="PENDING">
                PENDING
              </option>
            </select>

            <div
              style={{
                display:
                  "flex",
                gap: "10px",
              }}
            >

              <button
                onClick={
                  updatePayment
                }
                style={{
                  flex: 1,
                  background:
                    "#4F46E5",
                  color:
                    "white",
                  border:
                    "none",
                  padding:
                    "12px",
                  borderRadius:
                    "10px",
                  cursor:
                    "pointer",
                }}
              >
                Save Changes
              </button>

              <button
                onClick={() => {
                  setShowEditModal(
                    false
                  );

                  setEditingPayment(
                    null
                  );
                }}
                style={{
                  flex: 1,
                  background:
                    "#E5E7EB",
                  border:
                    "none",
                  padding:
                    "12px",
                  borderRadius:
                    "10px",
                  cursor:
                    "pointer",
                }}
              >
                Cancel
              </button>

            </div>

          </motion.div>

        </div>
      )}      {/* ADD PAYMENT MODAL */}

      {showModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background:
              "rgba(0,0,0,0.45)",
            display: "flex",
            alignItems: "center",
            justifyContent:
              "center",
            zIndex: 999,
          }}
        >
          <motion.div
            initial={{
              scale: 0.9,
              opacity: 0,
            }}
            animate={{
              scale: 1,
              opacity: 1,
            }}
            style={{
              width: "420px",
              background:
                "#ffffff",
              borderRadius:
                "16px",
              padding: "20px",
              boxShadow:
                "0 15px 40px rgba(0,0,0,0.15)",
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
                  "15px",
              }}
            >
              <h2
                style={{
                  margin: 0,
                }}
              >
                Add Payment
              </h2>

              <button
                onClick={() =>
                  setShowModal(
                    false
                  )
                }
                style={{
                  border:
                    "none",
                  background:
                    "transparent",
                  cursor:
                    "pointer",
                  fontSize:
                    "18px",
                }}
              >
                <FaTimes />
              </button>
            </div>

            <select
              value={
                newPayment
                  .customer.id
              }
              onChange={(e) =>
                setNewPayment({
                  ...newPayment,
                  customer: {
                    id:
                      e.target
                        .value,
                  },
                })
              }
              style={
                inputStyle
              }
            >
              <option value="">
                Select Customer
              </option>

              {customers.map(
                (
                  customer
                ) => (
                  <option
                    key={
                      customer.id
                    }
                    value={
                      customer.id
                    }
                  >
                    {
                      customer.customerName
                    }
                  </option>
                )
              )}
            </select>

            <input
              type="number"
              placeholder="Amount"
              value={
                newPayment.amount
              }
              onChange={(e) =>
                setNewPayment({
                  ...newPayment,
                  amount:
                    e.target
                      .value,
                })
              }
              style={
                inputStyle
              }
            />

            <input
              type="text"
              placeholder="Payment Month"
              value={
                newPayment.paymentMonth
              }
              onChange={(e) =>
                setNewPayment({
                  ...newPayment,
                  paymentMonth:
                    e.target
                      .value,
                })
              }
              style={
                inputStyle
              }
            />

            <input
              type="date"
              value={
                newPayment.paymentDate
              }
              onChange={(e) =>
                setNewPayment({
                  ...newPayment,
                  paymentDate:
                    e.target
                      .value,
                })
              }
              style={
                inputStyle
              }
            />

            <select
              value={
                newPayment.status
              }
              onChange={(e) =>
                setNewPayment({
                  ...newPayment,
                  status:
                    e.target
                      .value,
                })
              }
              style={
                inputStyle
              }
            >
              <option value="PAID">
                PAID
              </option>

              <option value="PENDING">
                PENDING
              </option>
            </select>

            <div
              style={{
                display:
                  "flex",
                gap: "10px",
                marginTop:
                  "10px",
              }}
            >
              <button
                onClick={
                  savePayment
                }
                style={{
                  flex: 1,
                  background:
                    "#4F46E5",
                  color:
                    "white",
                  border:
                    "none",
                  padding:
                    "12px",
                  borderRadius:
                    "10px",
                  cursor:
                    "pointer",
                  fontWeight:
                    "600",
                }}
              >
                Save Payment
              </button>

              <button
                onClick={() =>
                  setShowModal(
                    false
                  )
                }
                style={{
                  flex: 1,
                  background:
                    "#E5E7EB",
                  border:
                    "none",
                  padding:
                    "12px",
                  borderRadius:
                    "10px",
                  cursor:
                    "pointer",
                  fontWeight:
                    "600",
                }}
              >
                Cancel
              </button>
            </div>

          </motion.div>
        </div>
      )}

    </div>
  );
}

const tableHeader = {
  padding: "10px",
  textAlign: "left",
  fontSize: "13px",
};

const tableCell = {
  padding: "10px",
  borderBottom:
    "1px solid #E5E7EB",
  fontSize: "13px",
};

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "10px",
  borderRadius: "10px",
  border:
    "1px solid #D1D5DB",
  outline: "none",
  boxSizing:
    "border-box",
};

export default PaymentsPage;