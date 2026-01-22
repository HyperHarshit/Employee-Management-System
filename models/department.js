const { Sequelize, BOOLEAN, DataTypes } = require("sequelize");

const { createSequalisedInstance } = require("../database");

// const sequelizeInstances = {};
// const departments = sequelizeInstances.de

const department = createSequalisedInstance.defineModel(
  "Department",
  {
    dept_id: {
      type: DataTypes.STRING(2),
      primaryKey: true,
    },
    dept_name: {
      type: DataTypes.TEXT,
    },
    created_at: {
      type: DataTypes.DATE,
    },
    updated_at: {
      type: DataTypes.DATE,
    },
    is_Active: {
      type: DataTypes.BOOLEAN,
    },
    disabled_at: {
      type: DataTypes.DATE,
    },
  },
  {
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
);
// await department.sync()
// await createSequalisedInstance.sync().then(() => console.log("DB created")).catch(console.error);

// (async () => {
//   try {
//     await createSequalisedInstance.authenticate();
//     await createSequalisedInstance.sync();
//     console.log("DB synced");

//   } catch (err) {
//     console.error(err);
//   }
// })();

module.exports = { department };
