const mongoose = require("mongoose");

const medicineSchema = new mongoose.Schema({

  medicineName: String,

  hospital: String,

  stock: Number,

  threshold: Number,

  predictedShortage: Boolean

});

module.exports = mongoose.model(
  "Medicine",
  medicineSchema
);