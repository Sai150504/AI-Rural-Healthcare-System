const express = require("express");

const router = express.Router();

router.post("/", async (req, res) => {

  const { temperature, humidity, rainfall } = req.body;

  let disease = "Low Risk";

  let risk = "Low";

  let confidence = 65;

  if (
    temperature > 30 &&
    humidity > 70 &&
    rainfall > 50
  ) {

    disease = "Dengue Outbreak";

    risk = "High";

    confidence = 95;
  }

  res.json({
    disease,
    risk,
    confidence
  });

});

module.exports = router;