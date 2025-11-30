import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { addLoan } from "../data/loanservice";

export default function NewLoan() {
  const location = useLocation();
  const navigate = useNavigate();

  const loanTypeFromPage = location.state?.loanType || "";
  const rateFromPage = location.state?.interest || 0;

  const [borrower, setBorrower] = useState("");
  const [amount, setAmount] = useState("");
  const [loanType, setLoanType] = useState(loanTypeFromPage);
  const [interestRate] = useState(rateFromPage);

  function calculateInterest() {
    if (!amount) return 0;
    return (amount * interestRate).toFixed(2);
  }

  function handleSubmit(e) {
    e.preventDefault();

    const newLoan = {
      borrower,
      amount,
      purpose: loanType,
      interest: calculateInterest(),
      status: "Pending",
    };

    addLoan(newLoan);

    navigate("/dashboard-borrower");
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Apply for a New Loan</h1>

      <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
        <label>Borrower Name:</label>
        <input
          type="text"
          value={borrower}
          onChange={(e) => setBorrower(e.target.value)}
          required
        />

        <label>Loan Amount:</label>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />

        <label>Loan Type:</label>
        <input type="text" value={loanType} readOnly />

        <label>Interest (per annum):</label>
        <input type="text" value={calculateInterest()} readOnly />

        <button type="submit">Submit Loan</button>
      </form>
    </div>
  );
}
