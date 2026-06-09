const { Worker } = require("bullmq");
const pool = require("../config/db");

const emailWorker = new Worker(
  "emailQueue",
  async (job) => {
    try {
      console.log("Processing Job:", job.data);
      console.log(`Attempt Number: ${job.attemptsMade + 1}`);
      
      
      

      await pool.query(
        `UPDATE jobs
         SET status = $1,
             updated_at = CURRENT_TIMESTAMP
         WHERE id = $2`,
        ["COMPLETED", job.data.id]
      );

      console.log(`Job ${job.data.id} marked as COMPLETED`);

    } catch (error) {
  console.error("Worker Error:", error.message);

  await pool.query(
    `UPDATE jobs
     SET status = $1,
         error_message = $2,
         updated_at = CURRENT_TIMESTAMP
     WHERE id = $3`,
    [
      "FAILED",
      error.message,
      job.data.id,
    ]
  );

  throw error;
}
  },
  {
   connection: {
  host: process.env.REDIS_HOST,
  port: Number(process.env.REDIS_PORT),
  password: process.env.REDIS_PASSWORD,
  tls: {},
},
  }
);



module.exports = emailWorker;

