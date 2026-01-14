const cron = require("node-cron");
const axios = require("axios");

const BACKEND_URL = process.env.BACKEND_URL;

const startKeepAliveCron = () => {
  // Runs every 10 minutes
  cron.schedule("*/10 * * * *", async () => {
    try {
      const res = await axios.get(`${BACKEND_URL}/api/health`);
      console.log("Cron ping success:", res.data.message);
    } catch (error) {
      console.error("Cron ping failed");
    }
  });
};

module.exports = startKeepAliveCron;
