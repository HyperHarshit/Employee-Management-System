const { Sequelize, BOOLEAN, DataTypes } = require("sequelize");

const { createSequalisedInstance } = require("../database");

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

module.exports = { department };
