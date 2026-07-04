import { useState } from "react";

export default function GoalForm({ onSave }) {
  const [goal, setGoal] = useState({
    title: "",
    targetAmount: "",
    savedAmount: "",
    deadline: "",
  });

  const handleChange = (e) => {
    setGoal({
      ...goal,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSave(goal);

    setGoal({
      title: "",
      targetAmount: "",
      savedAmount: "",
      deadline: "",
    });
  };

  return (
    <div className="card shadow mb-4">
      <div className="card-body">

        <h4>Add Savings Goal</h4>

        <form onSubmit={handleSubmit}>

          <input
            className="form-control mb-2"
            name="title"
            placeholder="Goal Name"
            value={goal.title}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            className="form-control mb-2"
            name="targetAmount"
            placeholder="Target Amount"
            value={goal.targetAmount}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            className="form-control mb-2"
            name="savedAmount"
            placeholder="Current Savings"
            value={goal.savedAmount}
            onChange={handleChange}
            required
          />

          <input
            type="date"
            className="form-control mb-3"
            name="deadline"
            value={goal.deadline}
            onChange={handleChange}
            required
          />

          <button className="btn btn-primary w-100">
            Add Goal
          </button>

        </form>
      </div>
    </div>
  );
}