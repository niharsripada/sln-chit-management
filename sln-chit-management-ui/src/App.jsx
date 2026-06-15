import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

import Sidebar from "./components/Sidebar";

import DashboardPage from "./pages/DashboardPage";
import CustomersPage from "./pages/CustomersPage";
import GroupsPage from "./pages/GroupsPage";
import PaymentsPage from "./pages/PaymentsPage";
import AuctionsPage from "./pages/AuctionsPage";
import ReportsPage from "./pages/ReportsPage";

import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import TermsPage from "./pages/TermsPage";
import SupportPage from "./pages/SupportPage";

import LoginPage from "./pages/LoginPage";
import ProtectedRoute from "./components/ProtectedRoute";

function AppContent() {
  const location = useLocation();

  const isLoginPage =
    location.pathname === "/login";

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        overflow: "hidden",
        fontFamily: "Poppins, sans-serif",
        background: "#F8FAFC",
      }}
    >
      {!isLoginPage && <Sidebar />}

      <div
        style={{
          flex: 1,
          padding: isLoginPage ? "0px" : "10px",
          background:
            "linear-gradient(180deg,#F8FAFC,#EEF2FF)",
          overflow: "hidden",
          height: "100vh",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            height: "100%",
            overflow: "hidden",
          }}
        >
          <Routes>
            {/* Login */}
            <Route
              path="/login"
              element={<LoginPage />}
            />

            {/* Dashboard */}
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <DashboardPage />
                </ProtectedRoute>
              }
            />

            {/* Customers */}
            <Route
              path="/customers"
              element={
                <ProtectedRoute>
                  <CustomersPage />
                </ProtectedRoute>
              }
            />

            {/* Groups */}
            <Route
              path="/groups"
              element={
                <ProtectedRoute>
                  <GroupsPage />
                </ProtectedRoute>
              }
            />

            {/* Payments */}
            <Route
              path="/payments"
              element={
                <ProtectedRoute>
                  <PaymentsPage />
                </ProtectedRoute>
              }
            />

            {/* Auctions */}
            <Route
              path="/auctions"
              element={
                <ProtectedRoute>
                  <AuctionsPage />
                </ProtectedRoute>
              }
            />

            {/* Reports */}
            <Route
              path="/reports"
              element={
                <ProtectedRoute>
                  <ReportsPage />
                </ProtectedRoute>
              }
            />

            {/* Footer Pages */}
            <Route
              path="/privacy-policy"
              element={
                <ProtectedRoute>
                  <PrivacyPolicyPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/terms"
              element={
                <ProtectedRoute>
                  <TermsPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/support"
              element={
                <ProtectedRoute>
                  <SupportPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="*"
              element={
                <Navigate to="/login" />
              }
            />
          </Routes>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;