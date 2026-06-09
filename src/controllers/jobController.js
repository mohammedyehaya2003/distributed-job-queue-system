const pool = require("../config/db");
const emailQueue = require("../queues/emailQueue");
const reportQueue = require("../queues/reportQueue");
const imageQueue = require("../queues/imageQueue");


const createJob = async (req, res) => {
  try {
    const { type, payload } = req.body;

    const result = await pool.query(
      `INSERT INTO jobs (type, payload)
       VALUES ($1, $2)
       RETURNING *`,
      [type, payload]
    );

    if (type === "EMAIL") {
           const addedJob = await emailQueue.add(
  "job",
  {
    id: result.rows[0].id,
    type,
    payload,
  },
  {
    attempts: 3,
  }
);

console.log("Job Attempts:", addedJob.opts.attempts);

    } else if (type === "REPORT") {
          await reportQueue.add(
               "job",
          {
             id: result.rows[0].id,
             type,
             payload,
          },
        {
      attempts: 3,
    }
);
    } else if (type === "IMAGE") {
          await imageQueue.add(
                "job",
            {
               id: result.rows[0].id,
               type,
               payload,
            },
          {
    attempts: 3,
  }
);
    }

    res.status(201).json({
      message: "Job created successfully",
      job: result.rows[0],
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to create job",
    });
  }
};


const getAllJobs = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT * FROM jobs
       ORDER BY id DESC`
    );

    res.status(200).json({
      count: result.rows.length,
      jobs: result.rows,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to fetch jobs",
    });
  }
};


const getJobById = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `SELECT * FROM jobs
       WHERE id = $1`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    res.status(200).json(result.rows[0]);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to fetch job",
    });
  }
};

const getStats = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        COUNT(*) FILTER (WHERE status = 'PENDING') AS pending,
        COUNT(*) FILTER (WHERE status = 'PROCESSING') AS processing,
        COUNT(*) FILTER (WHERE status = 'COMPLETED') AS completed,
        COUNT(*) FILTER (WHERE status = 'FAILED') AS failed,
        COUNT(*) AS total
      FROM jobs
    `);

    const stats = result.rows[0];

    const total = Number(stats.total);
    const completed = Number(stats.completed);
    const failed = Number(stats.failed);

    const successRate =
      total > 0 ? ((completed / total) * 100).toFixed(1) : 0;

    const failureRate =
      total > 0 ? ((failed / total) * 100).toFixed(1) : 0;

    res.status(200).json({
       ...stats,
       successRate,
       failureRate,
});

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to fetch stats",
    });
  }
};

module.exports = {
  createJob,
  getAllJobs,
  getJobById,
  getStats,
};