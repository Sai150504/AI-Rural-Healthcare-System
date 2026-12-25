const express = require("express");

const router = express.Router();

const Village = require("../models/Village");


// GET ALL VILLAGES

router.get("/", async (req, res) => {

  try {

    const villages = await Village.find();

    res.json(villages);

  }

  catch (error) {

    res.status(500).json({

      message: error.message

    });

  }

});


// ADD NEW VILLAGE

router.post("/", async (req, res) => {

  try {

    const village = new Village(req.body);

    await village.save();

    res.status(201).json(village);

  }

  catch (error) {

    res.status(500).json({

      message: error.message

    });

  }

});

module.exports = router;