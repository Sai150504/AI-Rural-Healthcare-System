const mongoose = require("mongoose");

const hospitalSchema = new mongoose.Schema({

  name: String,

  village: String,

  bedsAvailable: Number,

  doctorsCount: Number,

  emergencySupport: Boolean

});

module.exports = mongoose.model(
  "Hospital",
  hospitalSchema
);