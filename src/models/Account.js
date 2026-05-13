const mongoose = require("mongoose");

const accountSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true
    },

    enabled: {
      type: Boolean,
      default: true
    },

    dailyLimit: {
      type: Number,
      default: 2
    },

    currentActivity: {
      type: Number,
      default: 0
    },

    reputationScore: {
      type: Number,
      default: 0
    },

    sentCount: {
      type: Number,
      default: 0
    },

    receivedCount: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Account", accountSchema);