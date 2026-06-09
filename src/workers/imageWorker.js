const { Worker } = require("bullmq");
const pool = require("../config/db");

const imageWorker = new Worker(
  "imageQueue",
  async (job) => {
    console.log("Processing Image Job:", job.data);

    await pool.query(
      `UPDATE jobs
       SET status = $1,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $2`,
      ["COMPLETED", job.data.id]
    );

    console.log(`Image Job ${job.data.id} marked as COMPLETED`);
  },
  {
    connection: {
      host: "127.0.0.1",
      port: 6379,
    },
  }
);

module.exports = imageWorker;