const Account = require("../models/Account");

exports.createAccount = async (req, res) => {

  try {

    const { email } = req.body;

    const existing = await Account.findOne({ email });

    if (existing) {
      return res.status(400).json({
        message: "Email already exists"
      });
    }

    const account = await Account.create({
      email
    });

    res.status(201).json(account);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });
  }
};

exports.getAccounts = async (req, res) => {

  try {

    const accounts = await Account.find();

    res.json(accounts);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });
  }
};

exports.toggleAccount = async (req, res) => {

  try {

    const account = await Account.findById(req.params.id);

    account.enabled = !account.enabled;

    await account.save();

    res.json(account);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });
  }
};