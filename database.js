const { Sequelize, BOOLEAN, DataTypes } = require("sequelize");
const mysql2 = require("mysql2");
const {DB, DB_HOST, DB_USERNAME, DB_PASSWORD} = require("./utils/constants")
sequelizeInstances = {};


const con = mysql2.createConnection({
    host : DB_HOST,
    user : DB_USERNAME,
    password : DB_PASSWORD,
    database : DB
})

con.connect()

// console.log(con.query("CREATE DATABASE HypoFace;"));

// con.query(`CREATE TABLE Department (
//     dept_id CHAR(10) PRIMARY KEY,
//     dept_name VARCHAR(255) NOT NULL,
//     created_at DATETIME NOT NULL,
//     updated_at DATETIME NOT NULL,
//     is_Active BOOLEAN NOT NULL,
//     disabled_at DATETIME
//     );`, (err,row,fiels) => {
//     if (err) throw err;

//     console.log(row)

// })

// con.query(`CREATE TABLE Projects (
//     proj_id CHAR(10) PRIMARY KEY,
//     proj_name VARCHAR(255) NOT NULL,
//     proj_brief VARCHAR(512),
//     dept_id CHAR(10),
//     created_at DATETIME NOT NULL,
//     updated_at DATETIME NOT NULL,
//     is_Active BOOLEAN NOT NULL,
//     disabled_at DATETIME,
//     CONSTRAINT FOREIGN KEY (dept_id) REFERENCES Department(dept_id)
//     );`, (err,row,fiels) => {
//     if (err) throw err;

//     console.log(row)
// })

// con.query(`CREATE TABLE Employess (
//     emp_id CHAR(10) PRIMARY KEY,
//     emp_name VARCHAR(255) NOT NULL,
//     emp_age INT NOT NULL,
//     dept_id CHAR(10) NOT NULL,
//     proj_id CHAR(10),
//     created_at DATETIME NOT NULL,
//     updated_at DATETIME NOT NULL,
//     is_Active BOOLEAN NOT NULL,
//     disabled_at DATETIME,
//     CONSTRAINT FOREIGN KEY (dept_id) REFERENCES Department(dept_id), FOREIGN KEY (proj_id) REFERENCES Projects(proj_id)

//     );`, (err,row,fiels) => {
//     if (err) throw err;

//     console.log(row)
// })


const addDepartment = (values) => {
    const {dept_id,dept_name,created_at} = values;
    const updated_at = created_at;
    // const is_Active = true;
    const query = `INSERT INTO Department VALUES(?,?,?,?,?,?);`;
    const value = [dept_id,dept_name,created_at,updated_at,true,null]

    con.query(query,value, (err,row,fiels) => {
    if (err) throw err;
    console.log(row)
})
}

// addDepartment({
//     dept_id : 1234,
//     dept_name: "Founder Dept",
//     created_at : "2026-01-19"
// })

// con.query(`SHOW TABLES;`, (err,row,fiels) => {
//     if (err) throw err;
//     console.log(row)
// })

// con.query(`SELECT * from Department;`, (err,row,fiels) => {
//     if (err) throw err;
//     console.log(row)
// })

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



// const department = createSequalisedInstance.defineModel(
//     "Dept",
//     {id: {
//         type : DataTypes.TEXT,
//         primaryKey: true,
//     },
//     },
//     {
//     createdAt: "created_at",
//     updatedAt: "updated_at",
//   },
// )

con.end()

module.exports = {
    createSequalisedInstance
}
