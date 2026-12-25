const mongoose = require("mongoose");

const villageSchema = new mongoose.Schema({

  villageName: {
  type: String,
  required: true,
},

  district: String,

  population: Number,

  sanitationScore: Number,

  riskLevel: String,

  diseaseCases: Number,

  weather: String,

  temperature: Number

});

module.exports = mongoose.model(
  "Village",
  villageSchema
);