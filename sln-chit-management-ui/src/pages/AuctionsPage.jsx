import { useEffect, useState } from "react";
import axios from "axios";
import API_URL from "../config/api";
import {
  FaGavel,
  FaMoneyBillWave,
  FaUsers,
  FaSearch,
  FaPlus,
  FaTrash,
} from "react-icons/fa";

import { motion } from "framer-motion";

function AuctionsPage() {
  const [auctions, setAuctions] =
    useState([]);

  const [filteredAuctions,
    setFilteredAuctions] =
    useState([]);

  const [customers,
    setCustomers] =
    useState([]);

  const [groups,
    setGroups] =
    useState([]);

  const [search,
    setSearch] =
    useState("");

  const [showModal,
    setShowModal] =
    useState(false);

  const [newAuction,
    setNewAuction] =
    useState({
      winner: {
        id: "",
      },
      chitGroup: {
        id: "",
      },
      auctionMonth: "",
      bidAmount: "",
      auctionDate: "",
    });

  useEffect(() => {
    fetchAuctions();
    fetchCustomers();
    fetchGroups();
  }, []);

  useEffect(() => {
    const filtered =
      auctions.filter(
        (auction) =>
          auction.winner?.customerName
            ?.toLowerCase()
            .includes(
              search.toLowerCase()
            ) ||
          auction.chitGroup?.groupName
            ?.toLowerCase()
            .includes(
              search.toLowerCase()
            )
      );

    setFilteredAuctions(
      filtered
    );
  }, [search, auctions]);

  const fetchAuctions =
    async () => {
      try {
        const response =
          await axios.get(
            `${API_URL}/auctions`
          );

        setAuctions(
          response.data
        );

        setFilteredAuctions(
          response.data
        );
      } catch (error) {
        console.error(error);
      }
    };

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
      } catch (error) {
        console.error(error);
      }
    };

  const fetchGroups =
    async () => {
      try {
        const response =
          await axios.get(
            `${API_URL}/groups`
          );

        setGroups(
          response.data
        );
      } catch (error) {
        console.error(error);
      }
    };

  const saveAuction =
    async () => {
      try {
        await axios.post(
          `${API_URL}/auctions`,
          newAuction
        );

        alert(
          "Auction Added Successfully"
        );

        setShowModal(false);

        setNewAuction({
          winner: {
            id: "",
          },
          chitGroup: {
            id: "",
          },
          auctionMonth: "",
          bidAmount: "",
          auctionDate: "",
        });

        fetchAuctions();
      } catch (error) {
        console.error(error);

        alert(
          "Failed To Save Auction"
        );
      }
    };

  const deleteAuction =
    async (id) => {
      try {
        await axios.delete(
          `${API_URL}/auctions/${id}`
        );

        fetchAuctions();
      } catch (error) {
        console.error(error);

        alert(
          "Failed To Delete Auction"
        );
      }
    };

  const totalAuctions =
    auctions.length;

  const totalBidAmount =
    auctions.reduce(
      (sum, auction) =>
        sum +
        Number(
          auction.bidAmount || 0
        ),
      0
    );

  const totalWinners =
    new Set(
      auctions.map(
        (a) =>
          a.winner?.id
      )
    ).size;

  const averageBid =
    totalAuctions > 0
      ? Math.round(
          totalBidAmount /
            totalAuctions
        )
      : 0;

  const cardStyle = {
    background: "#ffffff",
    borderRadius: "14px",
    padding: "14px",
    boxShadow:
      "0 4px 12px rgba(0,0,0,0.06)",
    border:
      "1px solid rgba(0,0,0,0.05)",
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
            Auctions Dashboard
          </h1>

          <p
            style={{
              margin: 0,
              color: "#64748B",
              fontSize: "13px",
            }}
          >
            Manage auction winners,
            bids and group auctions.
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
          <FaPlus /> Add Auction
        </button>
      </div>

      {/* KPI CARDS */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(4,1fr)",
          gap: "10px",
          marginBottom: "12px",
        }}
      >
        <div style={cardStyle}>
          <FaGavel
            size={22}
            color="#4F46E5"
          />
          <h4>Total Auctions</h4>
          <h2>{totalAuctions}</h2>
        </div>

        <div style={cardStyle}>
          <FaMoneyBillWave
            size={22}
            color="#22C55E"
          />
          <h4>Total Bid Amount</h4>
          <h2>
            ₹
            {totalBidAmount.toLocaleString()}
          </h2>
        </div>

        <div style={cardStyle}>
          <FaUsers
            size={22}
            color="#F59E0B"
          />
          <h4>Winners</h4>
          <h2>{totalWinners}</h2>
        </div>

        <div style={cardStyle}>
          <FaMoneyBillWave
            size={22}
            color="#06B6D4"
          />
          <h4>Average Bid</h4>
          <h2>
            ₹
            {averageBid.toLocaleString()}
          </h2>
        </div>
      </div>      {/* SEARCH BAR */}

      <div
        style={{
          background: "#ffffff",
          padding: "12px",
          borderRadius: "14px",
          marginBottom: "12px",
          display: "flex",
          alignItems: "center",
          gap: "10px",
          boxShadow:
            "0 4px 12px rgba(0,0,0,0.06)",
        }}
      >
        <FaSearch color="#64748B" />

        <input
          type="text"
          placeholder="Search Winner or Group..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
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

      {/* TABLE SECTION */}

      <div
        style={{
          flex: 1,
          background: "#ffffff",
          borderRadius: "16px",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          boxShadow:
            "0 6px 18px rgba(0,0,0,0.06)",
        }}
      >
        <div
          style={{
            padding: "15px",
            borderBottom:
              "1px solid #E5E7EB",
          }}
        >
          <h3
            style={{
              margin: 0,
              color: "#0F172A",
            }}
          >
            Auction Records
          </h3>
        </div>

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
                    "linear-gradient(135deg,#4F46E5,#6366F1)",
                  color: "white",
                }}
              >
                <th style={tableHeader}>
                  ID
                </th>

                <th style={tableHeader}>
                  Winner
                </th>

                <th style={tableHeader}>
                  Chit Group
                </th>

                <th style={tableHeader}>
                  Month
                </th>

                <th style={tableHeader}>
                  Bid Amount
                </th>

                <th style={tableHeader}>
                  Date
                </th>

                <th style={tableHeader}>
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredAuctions.map(
                (auction) => (
                  <tr
                    key={auction.id}
                  >
                    <td
                      style={
                        tableCell
                      }
                    >
                      {auction.id}
                    </td>

                    <td
                      style={
                        tableCell
                      }
                    >
                      <span
                        style={{
                          background:
                            "#DBEAFE",
                          color:
                            "#2563EB",
                          padding:
                            "6px 12px",
                          borderRadius:
                            "20px",
                          fontSize:
                            "12px",
                          fontWeight:
                            "600",
                        }}
                      >
                        {
                          auction
                            .winner
                            ?.customerName
                        }
                      </span>
                    </td>

                    <td
                      style={
                        tableCell
                      }
                    >
                      <span
                        style={{
                          background:
                            "#EDE9FE",
                          color:
                            "#7C3AED",
                          padding:
                            "6px 12px",
                          borderRadius:
                            "20px",
                          fontSize:
                            "12px",
                          fontWeight:
                            "600",
                        }}
                      >
                        {
                          auction
                            .chitGroup
                            ?.groupName
                        }
                      </span>
                    </td>

                    <td
                      style={
                        tableCell
                      }
                    >
                      {
                        auction.auctionMonth
                      }
                    </td>

                    <td
                      style={
                        tableCell
                      }
                    >
                      ₹
                      {Number(
                        auction.bidAmount
                      ).toLocaleString()}
                    </td>

                    <td
                      style={
                        tableCell
                      }
                    >
                      {
                        auction.auctionDate
                      }
                    </td>

                    <td
                      style={
                        tableCell
                      }
                    >
                      <button
                        onClick={() =>
                          deleteAuction(
                            auction.id
                          )
                        }
                        style={{
                          border:
                            "none",
                          background:
                            "#EF4444",
                          color:
                            "white",
                          padding:
                            "8px 12px",
                          borderRadius:
                            "8px",
                          cursor:
                            "pointer",
                        }}
                      >
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      </div>      {/* ADD AUCTION MODAL */}

      {showModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background:
              "rgba(0,0,0,0.45)",
            display: "flex",
            justifyContent:
              "center",
            alignItems:
              "center",
            zIndex: 999,
          }}
        >
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.9,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            style={{
              width: "550px",
              background:
                "#ffffff",
              borderRadius:
                "18px",
              padding: "25px",
              boxShadow:
                "0 15px 40px rgba(0,0,0,0.15)",
            }}
          >
            <h2
              style={{
                marginTop: 0,
                marginBottom:
                  "20px",
                color: "#0F172A",
              }}
            >
              Add New Auction
            </h2>

            <select
              value={
                newAuction.winner.id
              }
              onChange={(e) =>
                setNewAuction({
                  ...newAuction,
                  winner: {
                    id: e.target.value,
                  },
                })
              }
              style={inputStyle}
            >
              <option value="">
                Select Winner
              </option>

              {customers.map(
                (customer) => (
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

            <select
              value={
                newAuction.chitGroup.id
              }
              onChange={(e) =>
                setNewAuction({
                  ...newAuction,
                  chitGroup: {
                    id: e.target.value,
                  },
                })
              }
              style={inputStyle}
            >
              <option value="">
                Select Chit Group
              </option>

              {groups.map(
                (group) => (
                  <option
                    key={group.id}
                    value={group.id}
                  >
                    {
                      group.groupName
                    }
                  </option>
                )
              )}
            </select>

            <input
              type="text"
              placeholder="Auction Month"
              value={
                newAuction.auctionMonth
              }
              onChange={(e) =>
                setNewAuction({
                  ...newAuction,
                  auctionMonth:
                    e.target.value,
                })
              }
              style={inputStyle}
            />

            <input
              type="number"
              placeholder="Bid Amount"
              value={
                newAuction.bidAmount
              }
              onChange={(e) =>
                setNewAuction({
                  ...newAuction,
                  bidAmount:
                    e.target.value,
                })
              }
              style={inputStyle}
            />

            <input
              type="date"
              value={
                newAuction.auctionDate
              }
              onChange={(e) =>
                setNewAuction({
                  ...newAuction,
                  auctionDate:
                    e.target.value,
                })
              }
              style={inputStyle}
            />

            <div
              style={{
                display:
                  "flex",
                gap: "10px",
                marginTop:
                  "15px",
              }}
            >
              <button
                onClick={
                  saveAuction
                }
                style={{
                  flex: 1,
                  border: "none",
                  padding:
                    "12px",
                  borderRadius:
                    "10px",
                  cursor:
                    "pointer",
                  color:
                    "white",
                  fontWeight:
                    "600",
                  background:
                    "linear-gradient(135deg,#4F46E5,#6366F1)",
                }}
              >
                Save Auction
              </button>

              <button
                onClick={() =>
                  setShowModal(
                    false
                  )
                }
                style={{
                  flex: 1,
                  border: "none",
                  padding:
                    "12px",
                  borderRadius:
                    "10px",
                  cursor:
                    "pointer",
                  background:
                    "#E5E7EB",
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
  padding: "14px",
  textAlign: "left",
  fontWeight: "600",
  fontSize: "14px",
};

const tableCell = {
  padding: "14px",
  borderBottom:
    "1px solid #E5E7EB",
  fontSize: "14px",
};

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "12px",
  borderRadius: "10px",
  border:
    "1px solid #CBD5E1",
  outline: "none",
  boxSizing:
    "border-box",
};

export default AuctionsPage;