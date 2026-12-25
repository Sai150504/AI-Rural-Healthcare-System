const mongoose = require("mongoose");

const alertSchema = new mongoose.Schema({

  title: String,

  message: String,

  village: String,

  severity: String,

  createdAt: {
    type: Date,
    default: Date.now
  }

});

module.exports = mongoose.model(
  "Alert",
  alertSchema
);