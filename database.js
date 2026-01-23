const { Sequelize, BOOLEAN, DataTypes } = require("sequelize");
const mysql2 = require("mysql2");
const {DB, DB_HOST, DB_USERNAME, DB_PASSWORD} = require("./utils/constants")
sequelizeInstances = {};

const createSequalisedInstance = new Sequelize({
    dialect: "mysql",
    dialectModule: mysql2, 
    timezone: "+05:30",
    database: DB,
    define: {
        freezeTableName: true,
    },
    replication: {
      read: {
        host: DB_HOST,
        username: DB_USERNAME,
        password: DB_PASSWORD,
      },
      write: {
        host: DB_HOST,
        username: DB_USERNAME,
        password: DB_PASSWORD,
      },
    },
    pool: {
      max: 50,
      min: 0,
      acquire: 60000,
      idle: 30000,
    },
});

createSequalisedInstance.defineModel = (name,attrributes,options) => {
    let model = {};
    model = createSequalisedInstance.define(
        name,attrributes,options,
    );
    return model;
}

module.exports = {
    createSequalisedInstance
}
