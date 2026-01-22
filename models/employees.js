const { Sequelize, BOOLEAN, DataTypes } = require("sequelize");

const {createSequalisedInstance} = require("../database");
const {department} = require("./department");

// const sequelizeInstances = {};  
// const departments = sequelizeInstances.de


const employees = createSequalisedInstance.defineModel(
    "Employees",
    {emp_id: {
        type : DataTypes.STRING(2),
        primaryKey: true,
    },
    emp_name: {
        type : DataTypes.TEXT,
    },
    emp_age: {
        type : DataTypes.INTEGER,
    },
    dept_id: {
        type : DataTypes.STRING(2),
    },
    proj_id: {
        type : DataTypes.STRING(2),
    },
    password : {
        type : DataTypes.CHAR(255),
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


department.hasMany(employees, {
  foreignKey: "dept_id",
});

employees.belongsTo(department, {
  foreignKey: "dept_id",
});

// (async () => {
//   try {
//     await createSequalisedInstance.authenticate();
//     await createSequalisedInstance.sync();
//     console.log("DB synced");
    
//   } catch (err) {
//     console.error(err);
//   }
// })();



module.exports = {employees}