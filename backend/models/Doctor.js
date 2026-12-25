const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema({

  name: String,

  specialization: String,

  hospital: String,

  village: String,

  patientsPerDay: Number,

  available: Boolean

});

module.exports = mongoose.model(
  "Doctor",
  doctorSchema
);