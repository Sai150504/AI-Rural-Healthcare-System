const express = require("express");

const router = express.Router();

const upload = require("../middleware/upload");

const HealthReport = require("../models/HealthReport");


// CREATE REPORT

router.post(

  "/",

  upload.single("image"),

  async (req, res) => {

    try {

      const newReport = new HealthReport({

        citizenName: req.body.name,

        village: req.body.village,

        symptoms: req.body.symptoms,

        sanitationIssue: req.body.sanitation,

        image: req.file
          ? req.file.filename
          : "",

        status: "Pending"

      });

      const savedReport =
        await newReport.save();

      res.status(201).json(savedReport);

    } catch (error) {

      res.status(500).json({

        message: error.message

      });

    }

  }

);


// GET REPORTS

router.get("/", async (req, res) => {

  try {

    const reports = await HealthReport.find();

    res.json(reports);

  } catch (error) {

    res.status(500).json({

      message: "Server Error"

    });

  }

});

module.exports = router;