const Account = require("../models/Account");

exports.getStats = async (req, res) => {

  try {

    const accounts = await Account.find();

    const totalSent = accounts.reduce(
      (acc, item) => acc + item.sentCount,
      0
    );

    const totalReceived = accounts.reduce(
      (acc, item) => acc + item.receivedCount,
      0
    );

    const totalReputation = accounts.reduce(
      (acc, item) => acc + item.reputationScore,
      0
    );

    const averageReputation =
      totalReputation / accounts.length || 0;

    const topAccount = accounts.reduce((prev, current) => {

      return prev.sentCount > current.sentCount
        ? prev
        : current;

    });

    res.json({

      totalAccounts: accounts.length,

      totalSent,

      totalReceived,

      totalReputation,

      averageReputation,

      topActiveAccount: topAccount?.email
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });
  }
};