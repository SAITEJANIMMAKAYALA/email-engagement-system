const express = require("express");

const {
  startActivity,
  pauseActivity
} = require("../controllers/activityController");

const router = express.Router();

router.post("/start", startActivity);

router.post("/pause", pauseActivity);

module.exports = router;