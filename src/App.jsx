import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";

import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import LenderDashboard from "./pages/LenderDashboard";
import AnalystDashboard from "./pages/AnalystDashboard";
import NewLoan from "./pages/NewLoan";

export default function App() {
  return (
    <Routes>
      {/* AUTH PAGES */}
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* DASHBOARDS */}
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/admin-dashboard" element={<AdminDashboard />} />
      <Route path="/lender-dashboard" element={<LenderDashboard />} />
      <Route path="/analyst-dashboard" element={<AnalystDashboard />} />

      {/* BORROWER NEW LOAN */}
      <Route path="/new-loan" element={<NewLoan />} />
    </Routes>
  );
}
