const express = require("express");
const router = express.Router();
const { getQueue, getQueueStats } = require("../controllers/queueController");

router.get("/", getQueue);
router.get("/stats", getQueueStats);

module.exports = router;
