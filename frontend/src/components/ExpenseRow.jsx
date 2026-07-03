import { useState } from "react";
import API from "../api/axios";

export default function ExpenseRow({ expense, fetchExpenses }) {

  const [editing, setEditing] = useState(false);

  const [editedExpense, setEditedExpense] = useState({
    title: expense.title,
    amount: expense.amount,
    category: expense.category,
    date: expense.date.split("T")[0],
    description: expense.description,
  });

  const handleChange = (e) => {
    setEditedExpense({
      ...editedExpense,
      [e.target.name]: e.target.value,
    });
  };

  const saveExpense = async () => {
    try {
      const token = localStorage.getItem("token");

      await API.put(
        `/expenses/${expense._id}`,
        editedExpense,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setEditing(false);
      fetchExpenses();

    } catch (error) {
      console.log(error);
      alert("Unable to update expense");
    }
  };

  const deleteExpense = async () => {

    if (!window.confirm("Delete this expense?")) return;

    try {

      const token = localStorage.getItem("token");

      await API.delete(`/expenses/${expense._id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchExpenses();

    } catch (error) {
      console.log(error);
    }

  };

  if (editing) {

    return (

      <tr>

        <td>
          <input
            className="form-control"
            name="title"
            value={editedExpense.title}
            onChange={handleChange}
          />
        </td>

        <td>
          <input
            type="number"
            className="form-control"
            name="amount"
            value={editedExpense.amount}
            onChange={handleChange}
          />
        </td>

        <td>

          <select
            className="form-select"
            name="category"
            value={editedExpense.category}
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

        </td>

        <td>

          <input
            type="date"
            className="form-control"
            name="date"
            value={editedExpense.date}
            onChange={handleChange}
          />

        </td>

        <td>

          <input
            className="form-control"
            name="description"
            value={editedExpense.description}
            onChange={handleChange}
          />

        </td>

        <td>

          <button
            className="btn btn-success btn-sm me-2"
            onClick={saveExpense}
          >
            Save
          </button>

          <button
            className="btn btn-secondary btn-sm"
            onClick={() => setEditing(false)}
          >
            Cancel
          </button>

        </td>

      </tr>

    );

  }

  return (

    <tr>

      <td>{expense.title}</td>

      <td>₹ {expense.amount}</td>

      <td>{expense.category}</td>

      <td>{new Date(expense.date).toLocaleDateString()}</td>

      <td>{expense.description}</td>

      <td>

        <button
          className="btn btn-warning btn-sm me-2"
          onClick={() => setEditing(true)}
        >
          Edit
        </button>

        <button
          className="btn btn-danger btn-sm"
          onClick={deleteExpense}
        >
          Delete
        </button>

      </td>

    </tr>

  );

}