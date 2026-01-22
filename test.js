const jwt = require("jsonwebtoken");

const secretKey = "abc";

let data = {
  userId: "123",
  role: "user",
  signInTime: Date.now(),
};

const token = jwt.sign(data, secretKey, { expiresIn: "1h" });

console.log(token);

console.log(jwt.verify(token, secretKey));

console.log(jwt.decode(token));

const {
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
} = require("./utils/functions");

// fetch_Department({
//     dept_id : "1"
// })

// const dept_id  = "1";
// const filter = {
//         dept_id : dept_id
//     }
// const departments = fetch_Department(filter);
