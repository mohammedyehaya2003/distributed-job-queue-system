require("dotenv").config();

const express = require("express");
const pool = require("./src/config/db");
const jobRoutes = require("./src/routes/jobRoutes");
const jobQueue = require("./src/queues/jobQueue");
const limiter = require("./src/middleware/rateLimiter");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());
app.use(limiter);

app.use("/", jobRoutes);

const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.send("Distributed Job Queue Backend Running");
});

pool.connect()
  .then(() => {
    console.log("PostgreSQL Connected Successfully");
    console.log("BullMQ Connected Successfully");

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Database Connection Failed:", error.message);
  });