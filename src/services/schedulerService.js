const cron = require("node-cron");

const runDistribution = require("./distributionEngine");

let task;

const startScheduler = () => {

  if (task) {

    console.log("Scheduler already running");

    return;
  }

  task = cron.schedule("*/1 * * * *", async () => {

    console.log("Running automation");

    await runDistribution();

  });

  task.start();

  console.log("Scheduler started");
};

const stopScheduler = () => {

  if (task) {

    task.stop();

    task = null;

    console.log("Scheduler stopped");
  }
};

module.exports = {
  startScheduler,
  stopScheduler
};