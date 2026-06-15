import { useEffect, useState } from "react";
import axios from "axios";
import API_URL from "../config/api";

import {
  FaUsers,
  FaUserCheck,
  FaUserFriends,
  FaPlus,
  FaTrash,
  FaSearch,
  FaTimes,
  FaWhatsapp,
} from "react-icons/fa";

import { motion } from "framer-motion";

function CustomersPage() {
  const [customers, setCustomers] =
    useState([]);

  const [filteredCustomers,
    setFilteredCustomers] =
    useState([]);

  const [search,
    setSearch] = useState("");

  const [showModal,
    setShowModal] =
    useState(false);


  const [selectedCustomer, setSelectedCustomer] =
  useState(null);

  const [showViewModal, setShowViewModal] =
  useState(false);

  const [customerPayments,
  setCustomerPayments] =
  useState([]);

  const [newCustomer,
    setNewCustomer] =
    useState({
      customerName: "",
      phone: "",
      email: "",
      aadhaar: "",
      nominee: "",
      address: "",
      profilePhoto: "",
    });

  useEffect(() => {
    fetchCustomers();
  }, []);

  useEffect(() => {
    const filtered =
      customers.filter(
        (customer) =>
          customer.customerName
            ?.toLowerCase()
            .includes(
              search.toLowerCase()
            ) ||
          customer.phone
            ?.includes(search) ||
          customer.email
            ?.toLowerCase()
            .includes(
              search.toLowerCase()
            )
      );

    setFilteredCustomers(
      filtered
    );
  }, [search, customers]);

  const fetchCustomers =
    async () => {
      try {
        const response =
          await axios.get(
           `${API_URL}/customers`
          );

        setCustomers(
          response.data
        );

        setFilteredCustomers(
          response.data
        );
      } catch (error) {
        console.error(
          "Error fetching customers",
          error
        );
      }
    };

  const saveCustomer =
    async () => {
      try {
        await axios.post(
          `${API_URL}/customers`,
          newCustomer
        );

        alert(
          "Customer Registered Successfully"
        );

        setNewCustomer({
          customerName: "",
          phone: "",
          email: "",
          aadhaar: "",
          nominee: "",
          address: "",
          profilePhoto: "",
        });

        setShowModal(false);

        fetchCustomers();
      } catch (error) {
        console.error(error);

        alert(
          "Failed To Register Customer"
        );
      }
    };

  const deleteCustomer =
    async (id) => {
      try {
        await axios.delete(
          `${API_URL}/customers/${id}`
        );

        fetchCustomers();
      } catch (error) {
        console.error(error);

        alert(
          "Failed To Delete Customer"
        );
      }
    };

  const sendWhatsappReminder =
  async (customerId) => {

    try {

      const response =
        await axios.get(
          `${API_URL}/reminders/whatsapp/${customerId}`
        );

      window.open(
        response.data,
        "_blank"
      );

    } catch (error) {

      console.error(error);

      alert(
        "Failed To Open WhatsApp Reminder"
      );
    }
  };

  const totalCustomers =
    customers.length;

  const totalNominees =
    customers.filter(
      (customer) =>
        customer.nominee
    ).length;

  const verifiedCustomers =
    customers.length;

  const activeCustomers =
    customers.length;

  const cardStyle = {
    background: "#ffffff",
    borderRadius: "14px",
    padding: "14px",
    boxShadow:
      "0 4px 12px rgba(0,0,0,0.06)",
    border:
      "1px solid rgba(0,0,0,0.05)",
  };

  const viewCustomer = (
  customer
) => {

  setSelectedCustomer(
    customer
  );

  setShowViewModal(
    true
  );
};
  return (
    <div
      style={{
        height:
          "calc(100vh - 20px)",
        display: "flex",
        flexDirection:
          "column",
        overflow: "hidden",
      }}
    >
      {/* HEADER */}

      <div
        style={{
          display: "flex",
          justifyContent:
            "space-between",
          alignItems:
            "center",
          marginBottom: "12px",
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
            Customers Dashboard
          </h1>

          <p
            style={{
              margin: 0,
              color: "#64748B",
              fontSize: "13px",
            }}
          >
            Manage customer
            registrations and
            records.
          </p>
        </div>

        <button
          onClick={() =>
            setShowModal(true)
          }
          style={{
            border: "none",
            cursor: "pointer",
            borderRadius:
              "10px",
            padding:
              "10px 18px",
            color: "white",
            fontWeight:
              "600",
            background:
              "linear-gradient(135deg,#4F46E5,#6366F1)",
          }}
        >
          <FaPlus />
          {" "}
          Add Customer
        </button>
      </div>

      {/* KPI CARDS */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(4,1fr)",
          gap: "10px",
          marginBottom:
            "12px",
        }}
      >
        <div style={cardStyle}>
          <FaUsers
            size={22}
            color="#4F46E5"
          />

          <h4>
            Total Customers
          </h4>

          <h2>
            {totalCustomers}
          </h2>
        </div>

        <div style={cardStyle}>
          <FaUserCheck
            size={22}
            color="#22C55E"
          />

          <h4>
            Verified
          </h4>

          <h2>
            {verifiedCustomers}
          </h2>
        </div>

        <div style={cardStyle}>
          <FaUserFriends
            size={22}
            color="#F59E0B"
          />

          <h4>
            Nominees
          </h4>

          <h2>
            {totalNominees}
          </h2>
        </div>

        <div style={cardStyle}>
          <FaUsers
            size={22}
            color="#06B6D4"
          />

          <h4>
            Active Customers
          </h4>

          <h2>
            {activeCustomers}
          </h2>
        </div>
      </div>      {/* SEARCH BAR */}

      <div
        style={{
          ...cardStyle,
          display: "flex",
          alignItems: "center",
          gap: "10px",
          marginBottom: "12px",
        }}
      >
        <FaSearch
          color="#64748B"
        />

        <input
          type="text"
          placeholder="Search by Name, Phone or Email..."
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
          style={{
            border: "none",
            outline: "none",
            width: "100%",
            fontSize: "14px",
            background:
              "transparent",
          }}
        />
      </div>

      {/* CUSTOMERS TABLE */}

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
            marginBottom:
              "10px",
          }}
        >
          Customer Records
        </h3>

        <div
          style={{
            flex: 1,
            overflowY:
              "auto",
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
                  Phone
                </th>

                <th style={tableHeader}>
                  Email
                </th>

                <th style={tableHeader}>
                  Aadhaar
                </th>

                <th style={tableHeader}>
                  Nominee
                </th>

                <th style={tableHeader}>
                  Address
                </th>

                <th style={tableHeader}>
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredCustomers.map(
                (customer) => (
                  <tr
                    key={
                      customer.id
                    }
                  >
                    <td
                      style={
                        tableCell
                      }
                    >
                      {
                        customer.id
                      }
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
                          alignItems:
                            "center",
                          gap: "10px",
                        }}
                      >
                        <div
                          style={{
                            width:
                              "34px",
                            height:
                              "34px",
                            borderRadius:
                              "50%",
                            background:
                              "#4F46E5",
                            color:
                              "white",
                            display:
                              "flex",
                            alignItems:
                              "center",
                            justifyContent:
                              "center",
                            fontWeight:
                              "bold",
                          }}
                        >
                          {customer.customerName
                            ?.charAt(
                              0
                            )
                            .toUpperCase()}
                        </div>

                        <span>
                          {
                            customer.customerName
                          }
                        </span>
                      </div>
                    </td>

                    <td
                      style={
                        tableCell
                      }
                    >
                      {
                        customer.phone
                      }
                    </td>

                    <td
                      style={
                        tableCell
                      }
                    >
                      {
                        customer.email
                      }
                    </td>

                    <td
                      style={
                        tableCell
                      }
                    >
                      {
                        customer.aadhaar
                      }
                    </td>

                    <td
                      style={
                        tableCell
                      }
                    >
                      {
                        customer.nominee
                      }
                    </td>

                    <td
                      style={
                        tableCell
                      }
                    >
                      {
                        customer.address
                      }
                    </td>

                    <td style={tableCell}>
  <div
    style={{
      display: "flex",
      gap: "8px",
      alignItems: "center",
    }}
  >

    <button
      onClick={() =>
        sendWhatsappReminder(
          customer.id
        )
      }
      style={{
        border: "none",
        cursor: "pointer",
        color: "white",
        background: "#25D366",
        borderRadius: "8px",
        padding: "6px 10px",
      }}
      title="WhatsApp Reminder"
    >
      <FaWhatsapp />
    </button>

    <button
      onClick={() => {

  const confirmDelete =
    window.confirm(
      "Are you sure you want to delete this customer?"
    );

  if (confirmDelete) {

    deleteCustomer(
      customer.id
    );

  }

}}
      style={{
        border: "none",
        cursor: "pointer",
        color: "white",
        background: "#EF4444",
        borderRadius: "8px",
        padding: "6px 10px",
      }}
      title="Delete Customer"
    >
      <FaTrash />
    </button>

    <button
  onClick={() => viewCustomer(customer)}
  style={{
    border: "none",
    cursor: "pointer",
    color: "white",
    background: "#3B82F6",
    borderRadius: "8px",
    padding: "6px 10px",
    marginRight: "5px",
  }}
>
  View
</button>

  </div>
</td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      </div>      {/* ADD CUSTOMER MODAL */}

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
              width: "500px",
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
                Add Customer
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

            <input
              type="text"
              placeholder="Customer Name"
              value={
                newCustomer.customerName
              }
              onChange={(e) =>
                setNewCustomer({
                  ...newCustomer,
                  customerName:
                    e.target.value,
                })
              }
              style={
                inputStyle
              }
            />

            <input
              type="text"
              placeholder="Phone Number"
              value={
                newCustomer.phone
              }
              onChange={(e) =>
                setNewCustomer({
                  ...newCustomer,
                  phone:
                    e.target.value,
                })
              }
              style={
                inputStyle
              }
            />

            <input
              type="email"
              placeholder="Email Address"
              value={
                newCustomer.email
              }
              onChange={(e) =>
                setNewCustomer({
                  ...newCustomer,
                  email:
                    e.target.value,
                })
              }
              style={
                inputStyle
              }
            />

            <input
              type="text"
              placeholder="Aadhaar Number"
              value={
                newCustomer.aadhaar
              }
              onChange={(e) =>
                setNewCustomer({
                  ...newCustomer,
                  aadhaar:
                    e.target.value,
                })
              }
              style={
                inputStyle
              }
            />

            <input
              type="text"
              placeholder="Nominee Name"
              value={
                newCustomer.nominee
              }
              onChange={(e) =>
                setNewCustomer({
                  ...newCustomer,
                  nominee:
                    e.target.value,
                })
              }
              style={
                inputStyle
              }
            />

            <input
              type="text"
              placeholder="Address"
              value={
                newCustomer.address
              }
              onChange={(e) =>
                setNewCustomer({
                  ...newCustomer,
                  address:
                    e.target.value,
                })
              }
              style={
                inputStyle
              }
            />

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
                  saveCustomer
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
                Save Customer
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
      {showViewModal && selectedCustomer && (
  <div
    style={{
      position: "fixed",
      inset: 0,
      background: "rgba(0,0,0,0.5)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 999,
    }}
  >
    <div
      style={{
        background: "white",
        width: "600px",
        borderRadius: "12px",
        padding: "20px",
      }}
    >
      <h2>Customer Details</h2>

      <p>
        <strong>Name:</strong>{" "}
        {selectedCustomer.customerName}
      </p>

      <p>
        <strong>Phone:</strong>{" "}
        {selectedCustomer.phone}
      </p>

      <p>
        <strong>Email:</strong>{" "}
        {selectedCustomer.email}
      </p>

      <p>
        <strong>Aadhaar:</strong>{" "}
        {selectedCustomer.aadhaar}
      </p>

      <p>
        <strong>Nominee:</strong>{" "}
        {selectedCustomer.nominee}
      </p>

      <p>
        <strong>Address:</strong>{" "}
        {selectedCustomer.address}
      </p>

      <hr
  style={{
    margin: "20px 0",
  }}
/>

<h3>
  Payment History
</h3>

<table
  style={{
    width: "100%",
    borderCollapse:
      "collapse",
  }}
>
  <thead>
    <tr>
      <th
        style={{
          textAlign: "left",
          padding: "8px",
        }}
      >
        Month
      </th>

      <th
        style={{
          textAlign: "left",
          padding: "8px",
        }}
      >
        Amount
      </th>

      <th
        style={{
          textAlign: "left",
          padding: "8px",
        }}
      >
        Status
      </th>
    </tr>
  </thead>

  <tbody>

    {customerPayments.map(
      (payment) => (
        <tr
          key={payment.id}
        >
          <td
            style={{
              padding: "8px",
            }}
          >
            {
              payment.paymentMonth
            }
          </td>

          <td
            style={{
              padding: "8px",
            }}
          >
            ₹
            {
              payment.amount
            }
          </td>

          <td
            style={{
              padding: "8px",
            }}
          >
            <span
              style={{
                color:
                  payment.status ===
                  "PAID"
                    ? "green"
                    : "red",
                fontWeight:
                  "bold",
              }}
            >
              {
                payment.status
              }
            </span>
          </td>
        </tr>
      )
    )}

  </tbody>
</table>

      <button
        onClick={() =>
          setShowViewModal(false)
        }
        style={{
          background: "#EF4444",
          color: "white",
          border: "none",
          padding: "10px 15px",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Close
      </button>
    </div>
  </div>
)}
    </div>
  );
}

const tableHeader = {
  padding: "10px",
  textAlign: "left",
  fontSize: "13px",
  fontWeight: "600",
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
  border: "1px solid #D1D5DB",
  outline: "none",
  boxSizing: "border-box",
};

export default CustomersPage;