const { Queue } = require("bullmq");

const jobQueue = new Queue("jobQueue", {
  connection: {
  host: process.env.REDIS_HOST,
  port: Number(process.env.REDIS_PORT),
  password: process.env.REDIS_PASSWORD,
  tls: {},
}
});

module.exports = jobQueue;