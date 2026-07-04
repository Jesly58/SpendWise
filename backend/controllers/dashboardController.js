const Expense = require("../models/Expense");
const Budget = require("../models/Budget");

const getDashboardSummary = async (req, res) => {
  try {
    const userId = req.user.id;

    // Fetch user's expenses
    const allExpenses = await Expense.find({ user: userId });

    // Month received from frontend
    // Format: 2026-07

    const selectedMonth = req.query.month;

    let currentMonth;
    let currentYear;

    if (selectedMonth) {

      const [year, month] = selectedMonth.split("-");

      currentYear = Number(year);

      currentMonth = Number(month) - 1;

    } else {

      const today = new Date();

      currentMonth = today.getMonth();

      currentYear = today.getFullYear();

    }

    // Filter only current month's expenses
    const expenses = allExpenses.filter((expense) => {
      const expenseDate = new Date(expense.date);

      return (
        expenseDate.getMonth() === currentMonth &&
        expenseDate.getFullYear() === currentYear
      );
    });

    // Fetch user's budget
    const budget = await Budget.findOne({ user: userId });

    // Total Spending
    const totalExpenses = expenses.reduce(
      (sum, expense) => sum + expense.amount,
      0
    );

    // Monthly Budget
    const monthlyBudget = budget ? budget.monthlyBudget : 0;

    // Remaining Budget
    const remainingBudget = monthlyBudget - totalExpenses;

    // Budget Usage %
    const budgetUsed =
      monthlyBudget > 0
        ? ((totalExpenses / monthlyBudget) * 100).toFixed(1)
        : 0;

    // Highest Expense
    const highestExpense =
      expenses.length > 0
        ? Math.max(...expenses.map((e) => e.amount))
        : 0;

    // Number of Transactions
    const transactionCount = expenses.length;

    // Category Totals
    const categoryTotals = {};

    expenses.forEach((expense) => {
      if (!categoryTotals[expense.category]) {
        categoryTotals[expense.category] = 0;
      }

      categoryTotals[expense.category] += expense.amount;
    });

    let topCategory = "None";
    let topCategoryAmount = 0;

    for (const category in categoryTotals) {
      if (categoryTotals[category] > topCategoryAmount) {
        topCategory = category;
        topCategoryAmount = categoryTotals[category];
      }
    }

    // Recommendations
    const recommendations = [];

    if (Number(budgetUsed) > 90) {
    recommendations.push("⚠️ You have used more than 90% of your monthly budget.");
    }

    if (remainingBudget < 1000 && monthlyBudget > 0) {
    recommendations.push("💰 Your remaining budget is getting low.");
    }

    if (transactionCount > 20) {
    recommendations.push("📝 You have many transactions this month. Review your spending.");
    }

    if (topCategory !== "None") {
    recommendations.push(
        `📊 Your highest spending category is ${topCategory}.`
    );
    }

    if (recommendations.length === 0) {
    recommendations.push("✅ Great job! Your spending is under control.");
    }

    res.json({
      totalExpenses,
      monthlyBudget,
      remainingBudget,
      budgetUsed,
      highestExpense,
      transactionCount,
      topCategory,
      topCategoryAmount,
      recommendations
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getChartData = async (req, res) => {
  try {
    const userId = req.user.id;

    const allExpenses = await Expense.find({ user: userId });

    // Month received from frontend
    const selectedMonth = req.query.month;

    let currentMonth;
    let currentYear;

    if (selectedMonth) {

      const [year, month] = selectedMonth.split("-");

      currentYear = Number(year);
      currentMonth = Number(month) - 1;

    } else {

      const today = new Date();

      currentMonth = today.getMonth();
      currentYear = today.getFullYear();

    }

    // Filter expenses for selected month
    const expenses = allExpenses.filter((expense) => {

      const expenseDate = new Date(expense.date);

      return (
        expenseDate.getMonth() === currentMonth &&
        expenseDate.getFullYear() === currentYear
      );

    });

    // Category Totals
    const categoryTotals = {};

    expenses.forEach((expense) => {
      if (!categoryTotals[expense.category]) {
        categoryTotals[expense.category] = 0;
      }

      categoryTotals[expense.category] += expense.amount;
    });

    const categoryData = Object.keys(categoryTotals).map((category) => ({
      category,
      amount: categoryTotals[category],
    }));

    // Historical Monthly Totals (All Months)

    const monthlyTotals = {};

    allExpenses.forEach((expense) => {

      const date = new Date(expense.date);

      const month = date.toLocaleString("default", {
        month: "short",
      });

      const year = date.getFullYear();

      const key = `${month} ${year}`;

      if (!monthlyTotals[key]) {
        monthlyTotals[key] = 0;
      }

      monthlyTotals[key] += expense.amount;

    });

    const monthlyData = Object.keys(monthlyTotals).map((month) => ({
      month: month,
      amount: monthlyTotals[month],
    }));

    res.json({
      categoryData,
      monthlyData,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getDashboardSummary,
  getChartData,
};