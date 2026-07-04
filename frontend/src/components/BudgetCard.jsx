import { useEffect, useState } from "react";
import API from "../api/axios";

export default function BudgetCard() {

  const [budget, setBudget] = useState("");

  const loadBudget = async () => {

    const token = localStorage.getItem("token");

    const res = await API.get("/budget", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    setBudget(res.data.monthlyBudget || "");
  };

  useEffect(() => {
    loadBudget();
  }, []);

  const saveBudget = async () => {

    const token = localStorage.getItem("token");

    await API.post(
      "/budget",
      {
        monthlyBudget: Number(budget),
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    alert("Budget Saved");
  };

  return (

    <div className="card shadow mb-4">

      <div className="card-body">

        <h3>Monthly Budget</h3>

        <input
          type="number"
          className="form-control mt-3"
          value={budget}
          onChange={(e) =>
            setBudget(e.target.value)
          }
        />

        <button
          className="btn btn-success mt-3"
          onClick={saveBudget}
        >
          Save Budget
        </button>

      </div>

    </div>

  );

}