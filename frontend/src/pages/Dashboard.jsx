import { useState, useEffect } from "react";
import API from "../api/axios";

import Navbar from "../components/Navbar";
import SummaryCards from "../components/SummaryCards";
import BudgetCard from "../components/BudgetCard";
import GoalsSection from "../components/GoalsSection";
import BudgetProgress from "../components/BudgetProgress";
import PieChartComponent from "../components/PieChart";
import BarChartComponent from "../components/BarChart";
import LineChartComponent from "../components/LineChart";
import RecommendationPanel from "../components/RecommendationPanel";

export default function Dashboard() {

  const today = new Date();

  const currentMonth =
    `${today.getFullYear()}-${String(
      today.getMonth() + 1
    ).padStart(2, "0")}`;

  const [selectedMonth, setSelectedMonth] =
    useState(currentMonth);
  
  const [summary, setSummary] = useState(null);
  const [chartData, setChartData] = useState(null);
  
  useEffect(() => {

    fetchDashboard();

  }, [selectedMonth]);
  const fetchDashboard = async () => {

    try {

      const token = localStorage.getItem("token");

      const summaryRes = await API.get(
        `/dashboard/summary?month=${selectedMonth}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const chartRes = await API.get(
        `/dashboard/charts?month=${selectedMonth}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setSummary(summaryRes.data);

      setChartData(chartRes.data);

    } catch (error) {

      console.log(error);

    }

  };

  if (!summary || !chartData) {

    return (
      <>
        <Navbar />

        <div className="container mt-5">

          <h3>Loading Dashboard...</h3>

        </div>
      </>
    );

  }

  return (
    <>
      <Navbar />

      <div className="container mt-4">

        <h2 className="text-center text-black">
          Financial Dashboard
        </h2>

        <div className="row mb-4">

          <div className="col-md-4">

            <label className="form-label">
              Select Month
            </label>

            <input
              type="month"
              className="form-control"
              value={selectedMonth}
              onChange={(e) =>
                setSelectedMonth(e.target.value)
              }
            />

          </div>

        </div>

        <SummaryCards summary={summary} />

        <BudgetCard />

        <BudgetProgress summary={summary} />

        <GoalsSection />

        <div className="row mt-4">

          <div className="col-lg-6">
            <PieChartComponent chartData={chartData} />
          </div>

          <div className="col-lg-6">
            <BarChartComponent chartData={chartData} />
          </div>

        </div>

        <div className="mt-4">
          <LineChartComponent chartData={chartData} />
        </div>

        <RecommendationPanel summary={summary} />

      </div>
    </>
  );
}