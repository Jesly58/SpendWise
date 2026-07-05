import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
} from "recharts";

const COLORS = [
  "#3B82F6",
  "#10B981",
  "#F59E0B",
  "#EF4444",
  "#8B5CF6",
  "#06B6D4",
];

export default function Analytics() {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/expenses", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setExpenses(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // ==========================
  // Summary
  // ==========================

  const totalSpending = expenses.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  const totalTransactions = expenses.length;

  const averageExpense =
    totalTransactions === 0
      ? 0
      : (totalSpending / totalTransactions).toFixed(2);

  // ==========================
  // Category Data
  // ==========================

  const categoryMap = {};

  expenses.forEach((expense) => {
    categoryMap[expense.category] =
      (categoryMap[expense.category] || 0) +
      expense.amount;
  });

  const pieData = Object.keys(categoryMap).map((key) => ({
    name: key,
    value: categoryMap[key],
  }));

  const topCategory =
    pieData.length > 0
      ? pieData.reduce((a, b) =>
          a.value > b.value ? a : b
        ).name
      : "N/A";

  // ==========================
  // Monthly Data
  // ==========================

  const monthlyMap = {};

  expenses.forEach((expense) => {
    const date = new Date(expense.date);

    const monthKey = `${date.getFullYear()}-${date.getMonth()}`;
    const monthLabel = date.toLocaleString("default", {
      month: "short",
    });

    if (!monthlyMap[monthKey]) {
      monthlyMap[monthKey] = {
        month: monthLabel,
        amount: 0,
      };
    }

    monthlyMap[monthKey].amount += expense.amount;
  });

  const monthlyData = Object.keys(monthlyMap)
    .sort()
    .map((key) => monthlyMap[key]);

  // ==========================
  // Highest & Lowest
  // ==========================

  const highestExpense =
    expenses.length > 0
      ? expenses.reduce((a, b) =>
          a.amount > b.amount ? a : b
        )
      : null;

  const lowestExpense =
    expenses.length > 0
      ? expenses.reduce((a, b) =>
          a.amount < b.amount ? a : b
        )
      : null;
      return (
    <>
      <Navbar />

      <div className="container mt-4">

        <h2 className="text-center text-dark fw-bold mb-4">
          Analytics Dashboard
        </h2>

        {/* Summary Cards */}

        <div className="row mb-4">

          <div className="col-md-3 mb-3">
            <div className="card bg-primary text-white shadow">
              <div className="card-body text-center">
                <h6>Total Spending</h6>
                <h3>₹ {totalSpending}</h3>
              </div>
            </div>
          </div>

          <div className="col-md-3 mb-3">
            <div className="card bg-success text-white shadow">
              <div className="card-body text-center">
                <h6>Transactions</h6>
                <h3>{totalTransactions}</h3>
              </div>
            </div>
          </div>

          <div className="col-md-3 mb-3">
            <div className="card bg-warning shadow">
              <div className="card-body text-center">
                <h6>Average Expense</h6>
                <h3>₹ {averageExpense}</h3>
              </div>
            </div>
          </div>

          <div className="col-md-3 mb-3">
            <div className="card bg-info text-white shadow">
              <div className="card-body text-center">
                <h6>Top Category</h6>
                <h3>{topCategory}</h3>
              </div>
            </div>
          </div>

        </div>

        <div className="row">

          <div className="col-md-6 mb-4">
            <div className="card shadow p-3">
              <h5 className="text-center">Category Distribution</h5>

              <ResponsiveContainer width="100%" height={300}>
                <PieChart>

                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={100}
                    label
                  >
                    {pieData.map((entry, index) => (
                      <Cell
                        key={index}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>

                  <Tooltip />

                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="col-md-6 mb-4">
            <div className="card shadow p-3">

              <h5 className="text-center">Monthly Spending</h5>

              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyData}>

                  <CartesianGrid strokeDasharray="3 3" />

                  <XAxis dataKey="month" />

                  <YAxis />

                  <Tooltip />

                  <Line
                    type="monotone"
                    dataKey="amount"
                    stroke="#3B82F6"
                    strokeWidth={3}
                  />

                </LineChart>
              </ResponsiveContainer>

            </div>
          </div>

        </div>

        <div className="row">

          <div className="col-md-8 mb-4">

            <div className="card shadow p-3">

              <h5 className="text-center">
                Spending by Category
              </h5>

              <ResponsiveContainer width="100%" height={300}>

                <BarChart data={pieData}>

                  <CartesianGrid strokeDasharray="3 3" />

                  <XAxis dataKey="name" />

                  <YAxis />

                  <Tooltip />

                  <Bar dataKey="value" fill="#10B981" />

                </BarChart>

              </ResponsiveContainer>

            </div>

          </div>

          <div className="col-md-4 mb-4">

            <div className="card shadow p-3">

              <h5 className="text-center">
                Quick Insights
              </h5>

              <p>
                <strong>Highest Expense:</strong><br />
                {highestExpense
                  ? `₹ ${highestExpense.amount} (${highestExpense.category})`
                  : "-"}
              </p>

              <p>
                <strong>Lowest Expense:</strong><br />
                {lowestExpense
                  ? `₹ ${lowestExpense.amount} (${lowestExpense.category})`
                  : "-"}
              </p>

              <p>
                <strong>Top Category:</strong><br />
                {topCategory}
              </p>

              <p>
                <strong>Average Expense:</strong><br />
                ₹ {averageExpense}
              </p>

            </div>

          </div>

        </div>

      </div>

    </>
  );
}