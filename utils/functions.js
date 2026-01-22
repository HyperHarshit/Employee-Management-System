const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const saltRounds = 10;

const { department } = require("../models/department");
const { projects } = require("../models/projects");
const { employees } = require("../models/employees");
const { jwtSecretKey } = require("./constants");
const { where } = require("sequelize");

// const validateHeader = (header) => {
//     const headerSplit = header.split(" ");
//     jwt.verify(token,jwtSecretKey)
// }

const validateCredenials = async (credetials) => {
  const { userId, password } = credetials;
  // console.log(userId , password);

  const res = {
    success: true,
    error: {
      code: null,
      message: null,
      details: [],
    },
  };

  const userRecord = await employees.findOne({
    where: {
      emp_id: userId,
    },
  });
  if (userRecord === null) {
    res.success = false;
    res.error.message = "User does not exist";
    res.error.code = 404;
    return res;
  }
  const usernameStoredPasswordhash = userRecord.dataValues.password;
  //   console.log(usernameStoredPasswordhash, password);
  const result = await bcrypt.compare(password, usernameStoredPasswordhash);
  // console.log(result,res);
  if (result) {
    return res;
  }
  res.success = false;
  res.error.message = "Incorrect Password";
  res.error.code = 400;
  return res;
};
const validateHeader = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  // console.log(authHeader);

  const token = authHeader && authHeader.split(" ")[1];

  jwt.verify(token, jwtSecretKey, (err, decoded) => {
    if (err) {
      // console.log(err.name);
      if (err.name === "TokenExpiredError")
        sendError(res, "Token Expired", 401);
      else if (err.name === "JsonWebTokenError")
        sendError(res, "Invalid Token", 401);
    } else {
      next();
    }
  });
};

const sendSuccess = (res, message) => {
  res.status(200).send(message);
};

const sendError = (res, message, code) => {
  res.status(code).send(message);
};

// Department

const create_Department = async (values) => {
  const { dept_id, dept_name } = values;

  const res = {
    success: true,
    error: {
      code: null,
      message: null,
      details: [],
    },
  };

  await department
    .create({
      dept_id: dept_id,
      dept_name: dept_name,
      is_Active: "true",
      disabled_at: null,
    })
    .then(() => {
      console.log(res);
    })
    .catch((err) => {
      res.success = false;

      res.error.code = 400;
      if (err.name === "SequelizeUniqueConstraintError") {
        res.error.message = "Department ID already exists";
      }
      console.log(res);
    });
  return res;
};

const fetch_Department = async (filters) => {
  const { dept_id } = filters;

  const res = {
    success: true,
    data: undefined,
    error: {
      code: null,
      message: null,
      details: [],
    },
  };

  const dept = await department.findOne({
    where: {
      dept_id: dept_id,
      is_Active: 1,
    },
  });
  if (dept) {
    res.data = dept;
    return res;
  }
  // console.log(dept);
  res.success = false;
  res.error.code = 404;
  res.error.message = "Department not found";
  return res;
};

// fetch_Department();

const update_Department = async (filter, values) => {
  const { dept_id } = filter;
  const { dept_name } = values;

  const res = {
    success: true,
    error: {
      code: null,
      message: null,
      details: [],
    },
  };

  // console.log(dept_id,dept_name);

  await department
    .update(
      {
        dept_name: dept_name,
        updated_at: new Date().toDateString(),
      },
      {
        where: {
          dept_id: dept_id,
          is_Active: 1,
        },
      },
    )
    .then(console.log("Department updated!"))
    .catch(() => {
      res.success = false;
      res.error.code = 404;
      res.error.message = "Department not found";
    });
  return res;
};

// update_Department()

const disable_Department = async (filter) => {
  const { dept_id } = filter;

  const res = {
    success: true,
    error: {
      code: null,
      message: null,
      details: [],
    },
  };

  await department
    .update(
      {
        is_Active: false,
        disabled_at: new Date().toDateString(),
      },
      {
        where: {
          dept_id: dept_id,
          is_Active: 1,
        },
      },
    )
    .then(console.log("Department disabled!"))
    .catch(() => {
      res.success = false;
      res.error.code = 404;
      res.error.message = "Department not found";
    });
  return res;
};

// disable_Department()

// ========================
// Project

const add_Projeect = async (values) => {
  const { proj_id, proj_name, proj_brief, dept_id } = values;

  const res = {
    success: true,
    error: {
      code: null,
      message: null,
      details: [],
    },
  };

  await projects
    .create({
      proj_id: proj_id,
      proj_name: proj_name,
      proj_brief: proj_brief,
      dept_id: dept_id,
      is_Active: "true",
      disabled_at: null,
    })
    .then(console.log)
    .catch((err) => {
      res.success = false;

      res.error.code = 400;
      if (err.name === "SequelizeUniqueConstraintError") {
        res.error.message = "Project ID already exists";
      }
      console.log(res);
    });
  return res;
};

const fetch_projects = async (filters) => {
  const { proj_id } = filters;

  const res = {
    success: true,
    data: undefined,
    error: {
      code: null,
      message: null,
      details: [],
    },
  };

  const proj = await projects.findOne({
    where: {
      proj_id: proj_id,
      is_Active: 1,
    },
  });

  console.log(proj);
  if (proj) {
    res.data = proj;
    return res;
  }
  res.success = false;
  res.error.code = 404;
  res.error.message = "Project not found";
  return res;
};

const update_project = async (filter, values) => {
  const { proj_id } = filter;
  const { proj_name } = values;

  const res = {
    success: true,
    error: {
      code: null,
      message: null,
      details: [],
    },
  };

  await projects
    .update(
      {
        proj_name: proj_name,
        updated_at: new Date().toDateString(),
      },
      {
        where: {
          proj_id: proj_id,
          is_Active: 1,
        },
      },
    )
    .then(console.log)
    .catch(() => {
      res.success = false;
      res.error.code = 404;
      res.error.message = "Project not found";
    });
  return res;
};

const disable_Project = async (filter) => {
  const { proj_id } = filter;

  const res = {
    success: true,
    error: {
      code: null,
      message: null,
      details: [],
    },
  };

  await projects
    .update(
      {
        is_Active: false,
        disabled_at: new Date().toDateString(),
      },
      {
        where: {
          proj_id: proj_id,
          is_Active: 1,
        },
      },
    )
    .then(console.log)
    .catch(() => {
      res.success = false;
      res.error.code = 404;
      res.error.message = "Project not found";
    });
  return res;
};

//=============================
// Employees

const add_Employee = async (values) => {
  const { emp_id, emp_name, emp_age, dept_id, proj_id, password } = values;

  const res = {
    success: true,
    error: {
      code: null,
      message: null,
      details: [],
    },
  };

  try {
  const hash = await bcrypt.hash(password, saltRounds);

  await employees.create({
    emp_id,
    emp_name,
    emp_age,
    dept_id,
    proj_id,
    password: hash,
    is_Active: true,
    disabled_at: null,
  });

  console.log("Employee created");

  return res
} catch (err) {
  console.log(err.name);

  res.success=false
  res.error.code = 400;
  res.error.message = err.name === "SequelizeUniqueConstraintError"
  ? "Employee ID already exists"
  : ("SequelizeForeignKeyConstraintError" ? "Department or Project ID does not exist" : "Something went wrong");
  return res;
  };
}

const fetch_employee = async (filters) => {
  const { emp_id } = filters;

  const res = {
    success: true,
    error: {
      code: null,
      message: null,
      details: [],
    },
  };
  
  const employee = await employees.findOne({
    where: {
      emp_id: emp_id,
      is_Active: 1,
    },
  });

  if (employee) {
    res.data = employee;
    return res;
  }
  res.success = false;
  res.error.code = 404;
  res.error.message = "Employee not found";
  return res;
};

const update_employee = async (filter, values) => {
  const { emp_id } = filter;
  const { emp_name } = values;

  const res = {
    success: true,
    error: {
      code: null,
      message: null,
      details: [],
    },
  };

  await employees
    .update(
      {
        emp_name: emp_name,
        updated_at: new Date().toDateString(),
      },
      {
        where: {
          emp_id: emp_id,
          is_Active: 1,
        },
      },
    )
    .then(console.log)
    .catch(() => {
      res.success = false;
      res.error.code = 404;
      res.error.message = "Employee not found";
    });
  return res;
};

const disable_employee = async (filter) => {
  const { emp_id } = filter;
  const res = {
    success: true,
    error: {
      code: null,
      message: null,
      details: [],
    },
  };

  await employees
    .update(
      {
        is_Active: false,
        disabled_at: new Date().toDateString(),
      },
      {
        where: {
          emp_id: emp_id,
          is_Active: 1,
        },
      },
    )
    .then(console.log("Employee disabled"))
    .catch(() => {
      res.success = false;
      res.error.code = 404;
      res.error.message = "Employee not found";
    });
  return res;
};

const deleteDisabled = async () => {
  await department.destroy({
    where: {
      is_Active: 0,
    },
  });

  await projects.destroy({
    where: {
      is_Active: 0,
    },
  });

  await employees.destroy({
    where: {
      is_Active: 0,
    },
  });
};

module.exports = {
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
  disable_employee,

  deleteDisabled,
};
