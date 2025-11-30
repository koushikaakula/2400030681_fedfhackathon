export default function LoanTable({ loans }) {
  return (
    <table
      style={{
        width: "100%",
        borderCollapse: "collapse",
        background: "#ffffff",
      }}
    >
      <thead>
        <tr style={{ background: "#e9edf3", color: "#222", textAlign: "left" }}>
          <th style={{ padding: "12px", fontWeight: "bold" }}>Borrower</th>
          <th style={{ padding: "12px", fontWeight: "bold" }}>Amount</th>
          <th style={{ padding: "12px", fontWeight: "bold" }}>Purpose</th>
          <th style={{ padding: "12px", fontWeight: "bold" }}>Status</th>
        </tr>
      </thead>

      <tbody>
        {loans.length === 0 ? (
          <tr>
            <td
              colSpan="4"
              style={{
                padding: "20px",
                textAlign: "center",
                background: "#f7f9fc",
                color: "#555",
              }}
            >
              No loan applications found.
            </td>
          </tr>
        ) : (
          loans.map((loan, index) => (
            <tr
              key={index}
              style={{
                background: index % 2 === 0 ? "#ffffff" : "#f2f4f7",
                color: "#333",
              }}
            >
              <td style={{ padding: "12px" }}>{loan.borrower}</td>
              <td style={{ padding: "12px" }}>{loan.amount}</td>
              <td style={{ padding: "12px" }}>{loan.purpose}</td>
              <td style={{ padding: "12px" }}>{loan.status}</td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}
