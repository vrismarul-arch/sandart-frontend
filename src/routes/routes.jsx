import { Routes, Route, Navigate } from "react-router-dom";
import FormPage from "../pages/FormPage";
import LoginPage from "../pages/login/LoginPage";
import DashboardPage from "../pages/Dashboard/DashboardPage";
import ProtectedRoute from "./ProtectedRoute";
import Home from "../pages/home/Home";
import SandArtBookingForm from "../pages/booking/SandArtBookingForm";

export default function AppRoutes({ loggedIn, onLogin, onLogout }) {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Home />} />
      <Route path="/home" element={<Home />} />
      <Route path="/booking-form" element={<SandArtBookingForm />} /> {/* ✅ fixed path */}

      {/* Admin routes */}
      <Route path="/admin/login" element={<LoginPage onLogin={onLogin} />} />
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute loggedIn={loggedIn}>
            <DashboardPage onLogout={onLogout} />
          </ProtectedRoute>
        }
      />

      {/* Catch-all route */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
