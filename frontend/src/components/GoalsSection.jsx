import { useEffect, useState } from "react";
import API from "../api/axios";
import GoalForm from "./GoalForm";
import GoalCard from "./GoalCard";

export default function GoalsSection() {
  const [goals, setGoals] = useState([]);

  const token = localStorage.getItem("token");

  const fetchGoals = async () => {
    try {
      const res = await API.get("/goals", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setGoals(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  const addGoal = async (goal) => {
    try {
      await API.post("/goals", goal, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchGoals();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteGoal = async (id) => {
    try {
      await API.delete(`/goals/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchGoals();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <GoalForm onSave={addGoal} />

      <div className="row">
        {goals.map((goal) => (
          <div className="col-md-6" key={goal._id}>
            <GoalCard
              goal={goal}
              onDelete={deleteGoal}
            />
          </div>
        ))}
      </div>
    </>
  );
}