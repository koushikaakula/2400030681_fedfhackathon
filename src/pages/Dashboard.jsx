import { loanTypes } from "../data/loanTypes";
import { useNavigate } from "react-router-dom";
import LoanTable from "../components/LoanTable";

export default function BorrowerDashboard() {
  const navigate = useNavigate();

  const loans = JSON.parse(localStorage.getItem("loans")) || [];
  const user = JSON.parse(localStorage.getItem("auth"));

  function getStatusText(status) {
    if (status === "pending") return "Not yet reviewed";
    if (status === "lender_approved") return "Waiting for Admin Approval";
    if (status === "sanctioned") return "Sanctioned ✔";
    if (status === "rejected") return "Rejected ✖";
    return status;
  }

  function handleApply(loan) {
    navigate("/new-loan", {
      state: {
        loanType: loan.name,
        interest: loan.interentRate,
      },
    });
  }

  const pageStyle = {
    background: "#e8fff1",
    minHeight: "100vh",
    padding: "20px",
    color: "#0a3d2f",
  };

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
    marginTop: "20px",
  };

  const cardStyle = {
    background: "#ffffff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    textAlign: "center",
  };

  const applyBtn = {
    background: "#00a86b",
    color: "#fff",
    padding: "10px 20px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    marginTop: "10px",
    fontWeight: "bold",
  };

  return (
    <div style={pageStyle}>
      <h1 style={{ fontSize: "32px", fontWeight: "700" }}>
        Welcome, {user?.email}
      </h1>

      {/* Loan Types Section */}
      <h2 style={{ marginTop: "30px" }}>Available Loan Options</h2>

      <div style={gridStyle}>
        {loanTypes.map((loan, index) => (
          <div key={index} style={cardStyle}>
            <img
              src={loan.img}
              alt={loan.name}
              width="80"
              height="80"
              style={{ marginBottom: "10px" }}
            />

            <h3>{loan.name}</h3>

            <p style={{ margin: "5px 0", color: "#0a3d2f" }}>
              Interest: <strong>{loan.interest}</strong>
            </p>

            <button style={applyBtn} onClick={() => handleApply(loan)}>
              Apply Now
            </button>
          </div>
        ))}
      </div>

      {/* Applications Section */}
      <h2 style={{ marginTop: "40px" }}>Your Loan Applications</h2>

      <table style={{ width: "100%", marginTop: "20px", background: "#fff" }}>
        <thead>
          <tr style={{ background: "#dff5ea", textAlign: "left" }}>
            <th style={{ padding: "10px" }}>Amount</th>
            <th style={{ padding: "10px" }}>Loan Type</th>
            <th style={{ padding: "10px" }}>Interest (per annum)</th>
            <th style={{ padding: "10px" }}>Status</th>
          </tr>
        </thead>

        <tbody>
          {loans
            .filter((l) => l.borrower === user.email)
            .map((loan) => (
              <tr key={loan.id}>
                <td style={{ padding: "10px" }}>{loan.amount}</td>
                <td style={{ padding: "10px" }}>{loan.purpose}</td>
                <td style={{ padding: "10px" }}>{loan.interest}</td>
                <td style={{ padding: "10px" }}>{getStatusText(loan.status)}</td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}
