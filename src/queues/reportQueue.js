const { Queue } = require("bullmq");

const reportQueue = new Queue("reportQueue", {
  connection: {
  host: process.env.REDIS_HOST,
  port: Number(process.env.REDIS_PORT),
  password: process.env.REDIS_PASSWORD,
  tls: {},
},
});

module.exports = reportQueue;