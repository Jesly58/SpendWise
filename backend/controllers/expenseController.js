const Expense = require("../models/Expense");

// Add Expense
const addExpense = async (req, res) => {
  try {
    const { title, amount, category, date, description } = req.body;

    if (!title || !amount || !category || !date) {
      return res.status(400).json({
        message: "Please fill all required fields",
      });
    }

    const expense = await Expense.create({
      user: req.user._id,
      title,
      amount,
      category,
      date,
      description,
    });

    res.status(201).json({
      message: "Expense Added Successfully",
      expense,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
// Get All Expenses
const getExpenses = async (req, res) => {
  try {
    const { category, month } = req.query;

    const filter = {
      user: req.user._id,
    };

    // Filter by category
    if (category) {
      filter.category = category;
    }

    // Filter by month
    if (month) {
      const year = new Date().getFullYear();

      const startDate = new Date(year, month - 1, 1);
      const endDate = new Date(year, month, 1);

      filter.date = {
        $gte: startDate,
        $lt: endDate,
      };
    }

    const expenses = await Expense.find(filter).sort({
      date: -1,
    });

    res.status(200).json(expenses);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};
// Update Expense
const updateExpense = async (req, res) => {

  try {

    const expense = await Expense.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!expense) {

      return res.status(404).json({
        message: "Expense not found"
      });

    }

    const updatedExpense = await Expense.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    res.status(200).json({
      message: "Expense Updated",
      expense: updatedExpense
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};
// Delete Expense
const deleteExpense = async (req, res) => {

  try {

    const expense = await Expense.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!expense) {

      return res.status(404).json({
        message: "Expense not found"
      });

    }

    await expense.deleteOne();

    res.status(200).json({
      message: "Expense Deleted Successfully"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};
module.exports = {
  addExpense,
  getExpenses,
  updateExpense,
  deleteExpense,
};