const express = require("express");
const app = express();

require("./utils/DataBaseSync")
require("./utils/cronScheduler");

const EMS = require("./controllers/EMS")
const { PORT } = require("./utils/constants");

app.use(express.json());
app.use("/ems",EMS);

app.listen(PORT, () =>{
    console.log(`Server is running on localhost: ${PORT}`)
})
