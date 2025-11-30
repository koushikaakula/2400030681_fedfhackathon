import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("borrower");

  function handleSignup(e) {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    if (users.some(u => u.email === email)) {
      alert("Email already registered!");
      return;
    }

    const newUser = { email, password, role };
    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    alert("Account created successfully!");
    navigate("/login");
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-logo">💰</div>

        <h2>LoanTrack Pro</h2>
        <p className="subtitle">Loan Management System</p>

        <div className="switch-tabs">
          <button onClick={() => navigate("/login")}>Login</button>
          <button className="active-tab">Sign Up</button>
        </div>

        <form onSubmit={handleSignup}>
          <label>Email</label>
          <input 
            required
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
          />

          <label>Password</label>
          <input 
            required
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
          />

          <label>Select Role</label>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="borrower">Borrower</option>
            <option value="lender">Lender</option>
            <option value="admin">Admin</option>
            <option value="analyst">Analyst</option>
          </select>

          <button className="login-btn">Create Account</button>
        </form>
      </div>
    </div>
  );
}
