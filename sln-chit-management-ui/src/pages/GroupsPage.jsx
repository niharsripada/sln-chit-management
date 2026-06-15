import { useEffect, useState } from "react";
import axios from "axios";
import API_URL from "../config/api";

import {
  FaLayerGroup,
  FaUsers,
  FaMoneyBillWave,
  FaCheckCircle,
  FaPlus,
  FaEdit,
  FaTrash,
  FaSearch,
} from "react-icons/fa";

import { motion } from "framer-motion";

function GroupsPage() {
  const [groups, setGroups] =
    useState([]);

  const [filteredGroups,
    setFilteredGroups] =
    useState([]);

  const [search,
    setSearch] =
    useState("");

  const [showModal,
    setShowModal] =
    useState(false);

  const [editingId,
    setEditingId] =
    useState(null);

  const [newGroup,
    setNewGroup] =
    useState({
      groupName: "",
      chitAmount: "",
      totalMembers: "",
      durationMonths: "",
      monthlyInstallment: "",
      startDate: "",
      status: "ACTIVE",
    });

  useEffect(() => {
    fetchGroups();
  }, []);

  useEffect(() => {
    const filtered =
      groups.filter(
        (group) =>
          group.groupName
            ?.toLowerCase()
            .includes(
              search.toLowerCase()
            )
      );

    setFilteredGroups(
      filtered
    );
  }, [search, groups]);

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

        setFilteredGroups(
          response.data
        );
      } catch (error) {
        console.error(error);
      }
    };

  const saveGroup =
    async () => {
      try {
        await axios.post(
          `${API_URL}/groups`,
          newGroup
        );

        alert(
          "Group Added Successfully"
        );

        resetForm();

        fetchGroups();
      } catch (error) {
        console.error(error);

        alert(
          "Failed To Save Group"
        );
      }
    };

  const updateGroup =
    async () => {
      try {
        await axios.put(
          `${API_URL}/groups/${editingId}`,
          newGroup
        );

        alert(
          "Group Updated Successfully"
        );

        resetForm();

        fetchGroups();
      } catch (error) {
        console.error(error);

        alert(
          "Failed To Update Group"
        );
      }
    };

    const deleteGroup =
  async (id) => {

    try {

      await axios.delete(
        `${API_URL}/groups/${id}`
      );

      fetchGroups();

    } catch (error) {

      console.error(error);

    }
};
  const editGroup =
    (group) => {
      setEditingId(
        group.id
      );

      setNewGroup({
        groupName:
          group.groupName,
        chitAmount:
          group.chitAmount,
        totalMembers:
          group.totalMembers,
        durationMonths:
          group.durationMonths,
        monthlyInstallment:
          group.monthlyInstallment,
        startDate:
          group.startDate,
        status:
          group.status,
      });

      setShowModal(true);
    };

  const resetForm =
    () => {
      setEditingId(null);

      setNewGroup({
        groupName: "",
        chitAmount: "",
        totalMembers: "",
        durationMonths: "",
        monthlyInstallment: "",
        startDate: "",
        status: "ACTIVE",
      });

      setShowModal(false);
    };

  const totalGroups =
    groups.length;

  const activeGroups =
    groups.filter(
      (group) =>
        group.status ===
        "ACTIVE"
    ).length;

  const totalMembers =
    groups.reduce(
      (sum, group) =>
        sum +
        Number(
          group.totalMembers || 0
        ),
      0
    );

  const monthlyCollection =
    groups.reduce(
      (sum, group) =>
        sum +
        Number(
          group.monthlyInstallment ||
            0
        ),
      0
    );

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
            Groups Dashboard
          </h1>

          <p
            style={{
              margin: 0,
              color: "#64748B",
              fontSize: "13px",
            }}
          >
            Manage chit groups,
            installments and
            memberships.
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
          Add Group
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
          <FaLayerGroup
            size={22}
            color="#4F46E5"
          />

          <h4>
            Total Groups
          </h4>

          <h2>
            {totalGroups}
          </h2>
        </div>

        <div style={cardStyle}>
          <FaCheckCircle
            size={22}
            color="#22C55E"
          />

          <h4>
            Active Groups
          </h4>

          <h2>
            {activeGroups}
          </h2>
        </div>

        <div style={cardStyle}>
          <FaUsers
            size={22}
            color="#F59E0B"
          />

          <h4>
            Total Members
          </h4>

          <h2>
            {totalMembers}
          </h2>
        </div>

        <div style={cardStyle}>
          <FaMoneyBillWave
            size={22}
            color="#06B6D4"
          />

          <h4>
            Monthly Collection
          </h4>

          <h2>
            ₹
            {monthlyCollection.toLocaleString()}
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
          placeholder="Search Group Name..."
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
            Chit Groups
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
                  Group Name
                </th>

                <th style={tableHeader}>
                  Chit Amount
                </th>

                <th style={tableHeader}>
                  Members
                </th>

                <th style={tableHeader}>
                  Duration
                </th>

                <th style={tableHeader}>
                  Installment
                </th>

                <th style={tableHeader}>
                  Status
                </th>

                <th style={tableHeader}>
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredGroups.map(
                (group) => (
                  <tr
                    key={group.id}
                  >
                    <td
                      style={
                        tableCell
                      }
                    >
                      {group.id}
                    </td>

                    <td
                      style={
                        tableCell
                      }
                    >
                      {
                        group.groupName
                      }
                    </td>

                    <td
                      style={
                        tableCell
                      }
                    >
                      ₹
                      {Number(
                        group.chitAmount
                      ).toLocaleString()}
                    </td>

                    <td
                      style={
                        tableCell
                      }
                    >
                      {
                        group.totalMembers
                      }
                    </td>

                    <td
                      style={
                        tableCell
                      }
                    >
                      {
                        group.durationMonths
                      }{" "}
                      Months
                    </td>

                    <td
                      style={
                        tableCell
                      }
                    >
                      ₹
                      {Number(
                        group.monthlyInstallment
                      ).toLocaleString()}
                    </td>

                    <td
                      style={
                        tableCell
                      }
                    >
                      <span
                        style={{
                          padding:
                            "4px 10px",
                          borderRadius:
                            "20px",
                          fontSize:
                            "12px",
                          color:
                            "white",
                          background:
                            group.status ===
                            "ACTIVE"
                              ? "#22C55E"
                              : "#EF4444",
                        }}
                      >
                        {
                          group.status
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
                          gap: "8px",
                        }}
                      >
                        <button
                          onClick={() =>
                            editGroup(
                              group
                            )
                          }
                          style={{
                            border:
                              "none",
                            padding:
                              "8px 12px",
                            borderRadius:
                              "8px",
                            cursor:
                              "pointer",
                            color:
                              "white",
                            background:
                              "#2563EB",
                          }}
                        >
                          <FaEdit />
                        </button>

                        <button
                          onClick={() => {

  const confirmDelete =
    window.confirm(
      "Are you sure you want to delete this chit group?"
    );

  if (confirmDelete) {

    deleteGroup(
      group.id
    );

  }

}}
                          style={{
                            border:
                              "none",
                            padding:
                              "8px 12px",
                            borderRadius:
                              "8px",
                            cursor:
                              "pointer",
                            color:
                              "white",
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
      </div>      {/* ADD / EDIT GROUP MODAL */}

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
              {editingId
                ? "Update Group"
                : "Add New Group"}
            </h2>

            <input
              type="text"
              placeholder="Group Name"
              value={
                newGroup.groupName
              }
              onChange={(e) =>
                setNewGroup({
                  ...newGroup,
                  groupName:
                    e.target.value,
                })
              }
              style={inputStyle}
            />

            <input
              type="number"
              placeholder="Chit Amount"
              value={
                newGroup.chitAmount
              }
              onChange={(e) =>
                setNewGroup({
                  ...newGroup,
                  chitAmount:
                    e.target.value,
                })
              }
              style={inputStyle}
            />

            <input
              type="number"
              placeholder="Total Members"
              value={
                newGroup.totalMembers
              }
              onChange={(e) =>
                setNewGroup({
                  ...newGroup,
                  totalMembers:
                    e.target.value,
                })
              }
              style={inputStyle}
            />

            <input
              type="number"
              placeholder="Duration Months"
              value={
                newGroup.durationMonths
              }
              onChange={(e) =>
                setNewGroup({
                  ...newGroup,
                  durationMonths:
                    e.target.value,
                })
              }
              style={inputStyle}
            />

            <input
              type="number"
              placeholder="Monthly Installment"
              value={
                newGroup.monthlyInstallment
              }
              onChange={(e) =>
                setNewGroup({
                  ...newGroup,
                  monthlyInstallment:
                    e.target.value,
                })
              }
              style={inputStyle}
            />

            <input
              type="date"
              value={
                newGroup.startDate
              }
              onChange={(e) =>
                setNewGroup({
                  ...newGroup,
                  startDate:
                    e.target.value,
                })
              }
              style={inputStyle}
            />

            <select
              value={
                newGroup.status
              }
              onChange={(e) =>
                setNewGroup({
                  ...newGroup,
                  status:
                    e.target.value,
                })
              }
              style={inputStyle}
            >
              <option value="ACTIVE">
                ACTIVE
              </option>

              <option value="COMPLETED">
                COMPLETED
              </option>
            </select>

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
                  editingId
                    ? updateGroup
                    : saveGroup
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
                {editingId
                  ? "Update Group"
                  : "Save Group"}
              </button>

              <button
                onClick={
                  resetForm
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

export default GroupsPage;