const { createSequalisedInstance } = require("./database");
require("./models/department");
require("./models/employees");
require("./models/projects");

(async () => {
  try {
    await createSequalisedInstance.authenticate();
    await createSequalisedInstance.sync({ alter: true });
    console.log("DB synced correctly");
  } catch (err) {
    console.error(err);
  }
})();
