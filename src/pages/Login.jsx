import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin(e) {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const foundUser = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!foundUser) {
      alert("Invalid credentials!");
      return;
    }

    localStorage.setItem("auth", JSON.stringify(foundUser));

    if (foundUser.role === "admin") navigate("/admin-dashboard");
    else if (foundUser.role === "lender") navigate("/lender-dashboard");
    else if (foundUser.role === "analyst") navigate("/analyst-dashboard");
    else navigate("/dashboard"); 
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-logo">💰</div>

        <h2>LoanTrack Pro</h2>
        <p className="subtitle">Loan Management System</p>

        <div className="switch-tabs">
          <button className="active-tab">Login</button>
          <button onClick={() => navigate("/signup")}>Sign Up</button>
        </div>

        <form onSubmit={handleLogin}>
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

          <button className="login-btn">Login</button>
        </form>
      </div>
    </div>
  );
}
