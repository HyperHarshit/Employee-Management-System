const { Sequelize, BOOLEAN, DataTypes } = require("sequelize");

const {createSequalisedInstance} = require("../database");
const {department} = require("./department");
const {employees} = require("./employees");


// const sequelizeInstances = {};  
// const departments = sequelizeInstances.de


const projects = createSequalisedInstance.defineModel(
    "Projects",
    {proj_id: {
        type : DataTypes.STRING(2),
        primaryKey: true,
    },
    proj_name: {
        type : DataTypes.TEXT,
    },
    proj_brief: {
        type : DataTypes.INTEGER,
    },
    dept_id: {
        type : DataTypes.STRING(2),
    },
    created_at: {
        type : DataTypes.DATE,
    },
    updated_at: {
        type : DataTypes.DATE,
    },
    is_Active: {
        type : DataTypes.BOOLEAN,
    },
    disabled_at: {
        type : DataTypes.DATE,
    },
    },
    {
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
);
// await department.sync()
// await createSequalisedInstance.sync().then(() => console.log("DB created")).catch(console.error);


(async () => {
  try {
    await createSequalisedInstance.authenticate();
    await createSequalisedInstance.sync();
    console.log("DB synced");
    
  } catch (err) {
    console.error(err);
  }
})();


projects.hasMany(employees, {
  foreignKey: "proj_id",
});

employees.belongsTo(projects, {
  foreignKey: "proj_id",
});

module.exports = {projects}