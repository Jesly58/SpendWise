const express = require("express");
const router = express.Router();

const {protect} = require("../middleware/authMiddleware");

const {
  getDashboardSummary,
  getChartData,
} = require("../controllers/dashboardController");

router.get("/summary", protect, getDashboardSummary);

router.get("/charts", protect, getChartData);

module.exports = router;