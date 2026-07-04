import Navbar from "../components/Navbar";
import GoalsSection from "../components/GoalsSection";

export default function Goals() {
  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <h2 className="mb-4">Savings Goals</h2>

        <GoalsSection />
      </div>
    </>
  );
}