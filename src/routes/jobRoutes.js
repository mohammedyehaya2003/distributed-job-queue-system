const express = require("express");
const router = express.Router();
const validateJob = require("../middleware/jobValidation");

const {
  createJob,
  getAllJobs,
  getJobById,
  getStats,
} = require("../controllers/jobController");

router.post("/jobs", validateJob, createJob);
router.get("/jobs", getAllJobs);
router.get("/jobs/:id", getJobById);
router.get("/stats", getStats);

module.exports = router;