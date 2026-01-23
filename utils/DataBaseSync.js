const { createSequalisedInstance } = require("../database");
require("../models/Department");
require("../models/Employee");
require("../models/Project");

(async () => {
  try {
    await createSequalisedInstance.authenticate();
    await createSequalisedInstance.sync({ alter: true });
    console.log("DB synced correctly");
  } catch (err) {
    console.error(err);
  }
})();
