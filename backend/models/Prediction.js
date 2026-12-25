const mongoose = require("mongoose");

const predictionSchema = new mongoose.Schema({

  village: String,

  disease: String,

  probability: Number,

  confidence: Number,

  weather: String,

  rainfall: Number,

  createdAt: {
    type: Date,
    default: Date.now
  }

});

module.exports = mongoose.model(
  "Prediction",
  predictionSchema
);