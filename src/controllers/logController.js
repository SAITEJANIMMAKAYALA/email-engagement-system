const Log = require("../models/Log");

exports.getLogs = async (req, res) => {

  try {

    const logs = await Log.find()
      .populate("sender")
      .populate("receiver");

    res.json(logs);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });
  }
};