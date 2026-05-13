const {
  startScheduler,
  stopScheduler
} = require("../services/schedulerService");

exports.startActivity = (req, res) => {

  startScheduler();

  res.json({
    message: "Automation Started"
  });
};

exports.pauseActivity = (req, res) => {

  stopScheduler();

  res.json({
    message: "Automation Paused"
  });
};