const mongoose = require("mongoose");

const logSchema = new mongoose.Schema(
  {
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Account"
    },

    receiver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Account"
    },

    subject: {
      type: String
    },

    message: {
      type: String
    },

    type: {
      type: String,
      enum: ["sent", "reply"]
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Log", logSchema);