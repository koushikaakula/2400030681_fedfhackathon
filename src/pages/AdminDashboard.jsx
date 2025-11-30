import { getLoans, adminUpdateLoan } from "../data/loanservice";
import { useEffect, useState } from "react";

export default function AdminDashboard() {
  const [loans, setLoans] = useState([]);

  useEffect(() => {
    setLoans(getLoans());
  }, []);

  function handleAdminDecision(id, status) {
    adminUpdateLoan(id, status);
    setLoans(getLoans());
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Admin Dashboard</h1>

      <table style={{ width: "100%", marginTop: "20px" }}>
        <thead>
          <tr>
            <th>Borrower</th>
            <th>Amount</th>
            <th>Purpose</th>
            <th>Status</th>
            <th>Admin Action</th>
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
                {loan.status === "lender_approved" ? (
                  <>
                    <button
                      onClick={() => handleAdminDecision(loan.id, "sanctioned")}
                      style={{
                        background: "green",
                        color: "white",
                        padding: "6px 10px",
                        marginRight: "8px",
                        border: "none",
                        borderRadius: "6px",
                      }}
                    >
                      Approve
                    </button>

                    <button
                      onClick={() => handleAdminDecision(loan.id, "rejected")}
                      style={{
                        background: "red",
                        color: "white",
                        padding: "6px 10px",
                        border: "none",
                        borderRadius: "6px",
                      }}
                    >
                      Reject
                    </button>
                  </>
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
