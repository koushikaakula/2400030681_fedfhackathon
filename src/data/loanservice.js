export function getLoans() {
  return JSON.parse(localStorage.getItem("loans")) || [];
}

export function saveLoans(loans) {
  localStorage.setItem("loans", JSON.stringify(loans));
}

export function addLoan(loan) {
  const loans = getLoans();
  loans.push(loan);
  saveLoans(loans);
}

// LENDER approves the loan for admin review
export function lenderApproveLoan(id) {
  const loans = getLoans().map((loan) =>
    loan.id === id ? { ...loan, status: "lender_approved" } : loan
  );
  saveLoans(loans);
}

// ADMIN final approval or rejection
export function adminUpdateLoan(id, status) {
  const loans = getLoans().map((loan) =>
    loan.id === id ? { ...loan, status } : loan
  );
  saveLoans(loans);
}
