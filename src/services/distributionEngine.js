const Account = require("../models/Account");
const Log = require("../models/Log");

const subjects = [
  "Project Update",
  "Meeting Reminder",
  "Quick Follow-up",
  "Discussion Point"
];

const messages = [
  "Hope you're doing well.",
  "Let's connect soon.",
  "Please review this update.",
  "Thank you for your response."
];

const recentPairs = [];

const runDistribution = async () => {

  const accounts = await Account.find({
    enabled: true
  });

  if (accounts.length < 2) return;

  const sender =
    accounts[Math.floor(Math.random() * accounts.length)];

  let receiver;

  do {

    receiver =
      accounts[Math.floor(Math.random() * accounts.length)];

  } while (
    sender._id.toString() === receiver._id.toString()
  );

  const pair =
    `${sender._id}-${receiver._id}`;

  if (recentPairs.includes(pair)) {
    return;
  }

  recentPairs.push(pair);

  if (recentPairs.length > 10) {
    recentPairs.shift();
  }

  const log = await Log.create({

    sender: sender._id,

    receiver: receiver._id,

    subject:
      subjects[Math.floor(Math.random() * subjects.length)],

    message:
      messages[Math.floor(Math.random() * messages.length)],

    type: "sent"
  });

  sender.sentCount += 1;

  receiver.receivedCount += 1;

  sender.dailyLimit += Math.floor(Math.random() * 3);

  sender.reputationScore += 5;

  await receiver.save();

const shouldReply = Math.random() > 0.3;

if (shouldReply) {

  await Log.create({

    sender: receiver._id,

    receiver: sender._id,

    subject: "Re: " + log.subject,

    message: "Thank you for the update.",

    type: "reply"
  });

  receiver.sentCount += 1;

  sender.receivedCount += 1;

  receiver.reputationScore += 3;

  await receiver.save();

  await sender.save();

  console.log("Positive reply generated");
}

console.log("Email simulated");

return log;
};

module.exports = runDistribution;