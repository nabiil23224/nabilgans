const express = require("express");

const router = express.Router();

const report = require("../controllers/reportController");

router.get("/visit", report.visitReport);

module.exports = router;