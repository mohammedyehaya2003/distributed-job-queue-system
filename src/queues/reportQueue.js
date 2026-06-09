const { Queue } = require("bullmq");

const reportQueue = new Queue("reportQueue", {
  connection: {
    host: "127.0.0.1",
    port: 6379,
  },
});

module.exports = reportQueue;