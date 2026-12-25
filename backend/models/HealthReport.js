const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema({

  citizenName: String,

  village: String,

  symptoms: String,

  sanitationIssue: String,

  image: String,

  status: {
    type: String,
    default: "Pending"
  }

});

module.exports = mongoose.model(
  "HealthReport",
  reportSchema
);