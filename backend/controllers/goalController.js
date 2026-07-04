const Goal = require("../models/Goal");

// Create Goal
const createGoal = async (req, res) => {
  try {
    const { title, targetAmount, savedAmount, deadline } = req.body;

    const goal = await Goal.create({
      user: req.user._id,
      title,
      targetAmount,
      savedAmount,
      deadline,
    });

    res.status(201).json({
      message: "Goal Created Successfully",
      goal,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Goals
const getGoals = async (req, res) => {
  try {

    const goals = await Goal.find({
      user: req.user._id,
    }).sort({
      createdAt: -1,
    });

    res.status(200).json(goals);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

// Update Goal
const updateGoal = async (req, res) => {

  try {

    const goal = await Goal.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!goal) {
      return res.status(404).json({
        message: "Goal not found",
      });
    }

    const updatedGoal = await Goal.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    res.status(200).json({
      message: "Goal Updated Successfully",
      goal: updatedGoal,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

// Delete Goal
const deleteGoal = async (req, res) => {

  try {

    const goal = await Goal.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!goal) {
      return res.status(404).json({
        message: "Goal not found",
      });
    }

    await goal.deleteOne();

    res.status(200).json({
      message: "Goal Deleted Successfully",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

module.exports = {
  createGoal,
  getGoals,
  updateGoal,
  deleteGoal,
};