const express = require("express");

const {
  createAccount,
  getAccounts,
  toggleAccount
} = require("../controllers/accountController");

const router = express.Router();

router.post("/", createAccount);

router.get("/", getAccounts);

router.patch("/:id/status", toggleAccount);

module.exports = router;