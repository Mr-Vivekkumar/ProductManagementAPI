const express = require("express");
const router = express.Router();
const reportController = require("../controllers/reportController");

// Route to generate CSV report
router.get("/csv", reportController.generateCSVReport);

// Route to generate XLSX report
router.get("/xlsx", reportController.generateXLSXReport);

module.exports = router;
