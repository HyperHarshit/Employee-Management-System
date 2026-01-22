const cron = require("node-cron");
const { deleteDisabled } = require("./utils/functions");

console.log("Cron scheduler initialized");
// 2:30 AM
cron.schedule("30 2 * * *", () => {
  deleteDisabled();
});
