import { getLoans, lenderApproveLoan } from "../data/loanservice";
import { useEffect, useState } from "react";

export default function LenderDashboard() {
  const [loans, setLoans] = useState([]);

  useEffect(() => {
    setLoans(getLoans());
  }, []);

  function handleLend(id) {
    lenderApproveLoan(id);
    alert("Loan forwarded to Admin for final approval.");
    setLoans(getLoans());
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Lender Dashboard</h1>

      <table style={{ width: "100%", marginTop: "20px" }}>
        <thead>
          <tr>
            <th>Borrower</th>
            <th>Amount</th>
            <th>Purpose</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {loans.map((loan) => (
            <tr key={loan.id}>
              <td>{loan.borrower}</td>
              <td>{loan.amount}</td>
              <td>{loan.purpose}</td>
              <td>{loan.status}</td>

              <td>
                {loan.status === "pending" ? (
                  <button
                    onClick={() => handleLend(loan.id)}
                    style={{
                      background: "#1976d2",
                      color: "white",
                      padding: "8px 12px",
                      border: "none",
                      borderRadius: "6px",
                    }}
                  >
                    Approve to Lend
                  </button>
                ) : (
                  <span>-</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
