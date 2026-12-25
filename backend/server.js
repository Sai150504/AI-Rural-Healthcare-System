const express = require("express");

const cors = require("cors");

require("dotenv").config();

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");

const predictionRoutes = require("./routes/predictionRoutes");

const villageRoutes = require("./routes/villageRoutes");

const healthReportRoutes = require(
  "./routes/healthReportRoutes"
);

const app = express();

// DATABASE

connectDB();

// MIDDLEWARE

app.use(cors());

app.use(express.json());

app.use(
  "/uploads",
  express.static("uploads")
);

// ROUTES

app.use("/api/villages", villageRoutes);

app.use("/api/auth", authRoutes);

app.use("/api/predict", predictionRoutes);

app.use(
  "/api/healthreports",
  healthReportRoutes
);

// TEST ROUTE

app.get("/", (req, res) => {

  res.send(
    "AI Rural Healthcare Backend Running"
  );

});

// PORT

const PORT = process.env.PORT || 5000;

// SERVER

app.listen(PORT, () => {

  console.log(
    `Server running on port ${PORT}`
  );

});