import { useState } from "react";
import API from "../api/axios";

export default function ExpenseForm({ fetchExpenses }) {
  const [expense, setExpense] = useState({
    title: "",
    amount: "",
    category: "Food",
    date: "",
    description: "",
  });

  const handleChange = (e) => {
    setExpense({
      ...expense,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await API.post("/expenses", expense, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Expense Added Successfully!");

      setExpense({
        title: "",
        amount: "",
        category: "Food",
        date: "",
        description: "",
      });

      fetchExpenses();

    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message || "Unable to add expense"
      );
    }
  };

  return (
    <div className="card shadow">
      <div className="card-header bg-primary text-white">
        <h4 className="mb-0">Add Expense</h4>
      </div>

      <div className="card-body">
        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label className="form-label">Title</label>

            <input
              type="text"
              className="form-control"
              name="title"
              value={expense.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Amount</label>

            <input
              type="number"
              className="form-control"
              name="amount"
              value={expense.amount}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Category</label>

            <select
              className="form-select"
              name="category"
              value={expense.category}
              onChange={handleChange}
            >
              <option>Food</option>
              <option>Transport</option>
              <option>Shopping</option>
              <option>Entertainment</option>
              <option>Education</option>
              <option>Health</option>
              <option>Bills</option>
              <option>Others</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">Date</label>

            <input
              type="date"
              className="form-control"
              name="date"
              value={expense.date}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Description</label>

            <textarea
              className="form-control"
              rows="3"
              name="description"
              value={expense.description}
              onChange={handleChange}
            />
          </div>

          <button className="btn btn-primary w-100">
            Add Expense
          </button>

        </form>
      </div>
    </div>
  );
}