import Footer from "../components/Footer";
import { getLoans } from "../data/loanservice";
import Chart from "chart.js/auto";
import { useEffect } from "react";

export default function AnalystDashboard() {
  const loans = getLoans();

  useEffect(() => {
    const approved = loans.filter(l => l.status === "approved").length;
    const pending = loans.filter(l => l.status === "pending").length;
    const rejected = loans.filter(l => l.status === "rejected").length;

    new Chart(document.getElementById("statusChart"), {
      type: "bar",
      data: {
        labels: ["Approved", "Pending", "Rejected"],
        datasets: [{
          label: "Loan Status Count",
          data: [approved, pending, rejected],
          backgroundColor: ["#6a1b9a", "orange", "red"]
        }]
      }
    });
  }, []);

  return (
    <>
      {/* HEADER */}
      <div style={{
        background: "#4a148c",
        color: "white",
        padding: "18px",
        fontSize: "24px",
        fontWeight: "bold",
        boxShadow: "0 3px 12px #00000040"
      }}>
        Financial Analyst Dashboard
      </div>

      {/* CONTENT */}
      <div style={{
        padding: "30px",
        background: "linear-gradient(135deg,#ede7f6,#d1c4e9)",
        minHeight: "100vh",
        paddingBottom: "120px"
      }}>
        <h3 style={{ color: "#4a148c", fontWeight: "bold" }}>Loan Performance</h3>

        <canvas id="statusChart" width="350" height="200"></canvas>
      </div>

      <Footer />
    </>
  );
}
