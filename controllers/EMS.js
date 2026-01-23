const express = require('express');

const jwt = require('jsonwebtoken');

const {
    validateCredenials,
    validateHeader,
    
    sendSuccess,
    sendError,

    create_Department,
    fetch_Department,
    update_Department,
    disable_Department,
    add_Projeect,
    fetch_projects,
    update_project,
    disable_Project,
    add_Employee,
    fetch_employee,
    update_employee,
    disable_employee} = require("../utils/functions")

const router = express.Router();
const {jwtSecretKey} = require("../utils/constants")


router.post("/Log-in", async (req,res) => {
    const userId = req.headers.userid;
    const password = req.headers.password;
    
    const data = {
        userId : userId,
        password : password
    };
    

    const validationResult = await validateCredenials(data);

    if ((validationResult).success){
        const token = jwt.sign(data, jwtSecretKey , {expiresIn : "1h"})
        sendSuccess(res, `Login verified! the authorization token generated is : ${token} \n It will expire in 1 hour`);
    }
    else {
        sendError(res, validationResult.error.message, validationResult.error.code);
    }
    
})

// Department

router.post("/add-department", validateHeader, async (req,res) => { 
    const {dept_id,dept_name} = req.body;
    const value = {
        dept_id : dept_id,
        dept_name : dept_name
    }
    const result = await create_Department(value);
    if (result.success){
        sendSuccess(res,`Department ${dept_name} created`);
    }
    else{
        sendError(res,result.error.message,result.error.code);
    }
})

router.get("/fetch-department", validateHeader, async (req,res) => { 
    console.log(req.get("dept_id"));
    const dept_id = req.get("dept_id");
    const filter = {
        dept_id : dept_id,
    }
    const result = await fetch_Department(filter);
    if (result.success){
        sendSuccess(res,result.data);
    }
    else{
        sendError(res,result.error.message,result.error.code);
    }
})

router.post("/update-department", validateHeader, async (req,res) => { 
    const {dept_id , dept_name} = req.body;
    const filter = {
        dept_id : dept_id,
    }
    const value = {
        dept_name : dept_name,
    }
    
    const result = await update_Department(filter,value);

    if (result.success){
        sendSuccess(res,"Department updated");
    }
    else{
        sendError(res,result.error.message,result.error.code);
    }
})

router.post("/disable-department", validateHeader,  async (req,res) => { 
    const {dept_id} = req.body;
    const filter = {
        dept_id : dept_id,
    }
    
    await disable_Department(filter);
    res.send("department disabled");
})


// Projects

router.post("/add-project", validateHeader, async (req,res) => { 
    const {proj_id, proj_name, proj_brief, dept_id} = req.body;
    const value = {
        proj_id : proj_id,
        proj_name : proj_name,
        proj_brief : proj_brief,
        dept_id : dept_id,
    }
    const result = await add_Projeect(value);
    if (result.success){
        sendSuccess(res,`Project ${proj_name} created`);
    }
    else{
        sendError(res,result.error.message,result.error.code);
    }
})

router.get("/fetch-project", validateHeader, async (req,res) => { 
    const proj_id = req.get("proj_id");
    const filter = {
        proj_id : proj_id,
    }

    const result = await fetch_projects(filter);

    if (result.success){
        sendSuccess(res,result.data);
    }
    else{
        sendError(res,result.error.message,result.error.code);
    }

})

router.post("/update-project", validateHeader, async (req,res) => { 
    const {proj_id , proj_name} = req.body;
    const filter = {
        proj_id : proj_id,
    }
    const value = {
        proj_name : proj_name,
    }
    
    const result = await update_project(filter,value);

        if (result.success){
        sendSuccess(res,"Project updated");
    }
    else{
        sendError(res,result.error.message,result.error.code);
    }
})

router.post("/disable-project", validateHeader, async (req,res) => { 
    const {proj_id} = req.body;
    const filter = {
        proj_id : proj_id,
    }
    
    const result = await disable_Project(filter);

        if (result.success){
        sendSuccess(res,"Project Disabled");
    }
    else{
        sendError(res,result.error.message,result.error.code);
    }
})

// Employee

router.post("/add-employee", validateHeader, async (req,res) => { 
    // console.log(req.body);
    const {emp_id, emp_name, emp_age, dept_id, proj_id, password} = req.body;
    const value = {
        emp_id : emp_id,
        emp_name : emp_name,
        emp_age : emp_age,
        dept_id : dept_id,
        proj_id : proj_id,
        password : password
    }
    const result = await add_Employee(value);
    if (result.success){
        sendSuccess(res,`Employee ${emp_name} added`);
    }
    else{
        sendError(res,result.error.message,result.error.code);
    }
})

router.get("/fetch-employee", validateHeader, async (req,res) => { 
    const emp_id = req.get("emp_id");
    const filter = {
        emp_id : emp_id,
    }

    const result = await fetch_employee(filter);
    result.data.password = "";

    if (result.success){
        sendSuccess(res,result.data);
    }
    else{
        sendError(res,result.error.message,result.error.code);
    }

})

router.post("/update-employee", validateHeader, async (req,res) => { 
    const {emp_id , emp_name} = req.body;
    const filter = {
        emp_id : emp_id,
    }
    const value = {
        emp_name : emp_name,
    }
    
    const result = await update_employee(filter,value);
        if (result.success){
        sendSuccess(res,"Employee updated");
    }
    else{
        sendError(res,result.error.message,result.error.code);
    }
})

router.post("/disable-employee", validateHeader, async (req,res) => { 
    const {emp_id} = req.body;
    const filter = {
        emp_id : emp_id,
    }
    
    const result  = await disable_employee(filter);

        if (result.success){
        sendSuccess(res,"Employee Disabled");
    }
    else{
        sendError(res,result.error.message,result.error.code);
    }
})

module.exports = router;