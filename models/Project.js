const { Sequelize, BOOLEAN, DataTypes } = require("sequelize");

const {createSequalisedInstance} = require("../database");
const {department} = require("./Department");
const {employees} = require("./Employee");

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


projects.hasMany(employees, {
  foreignKey: "proj_id",
});

employees.belongsTo(projects, {
  foreignKey: "proj_id",
});

module.exports = {projects}