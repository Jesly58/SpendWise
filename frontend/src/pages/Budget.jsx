import Navbar from "../components/Navbar";
import BudgetCard from "../components/BudgetCard";

export default function Budget() {
  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <h2 className="mb-4">Monthly Budget</h2>

        <BudgetCard />
      </div>
    </>
  );
}