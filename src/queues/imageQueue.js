const { Queue } = require("bullmq");

const imageQueue = new Queue("imageQueue", {
  connection: {
    host: "127.0.0.1",
    port: 6379,
  },
});

module.exports = imageQueue;