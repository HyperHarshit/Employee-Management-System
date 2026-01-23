# 🏢 Employee Management System (EMS) API

A Node.js + Express based **Employee Management System** that provides REST APIs to manage **Departments**, **Projects**, and **Employees**, with **JWT-based authentication** and **cron jobs**.

---

## 🚀 Tech Stack

- Node.js
- Express.js
- jsonwebtoken (JWT)
- Cron Scheduler
- Custom Utility Functions

---

## 📁 Project Structure

```
.
├── app.js                  # Application entry point
├── EMS.js                  # EMS Router (all routes)
├── cronScheduler.js        # Cron jobs
├── utils
│   ├── functions.js        # Core business logic
│   └── constants.js        # PORT, JWT secret, etc.
```

---

## ⚙️ Setup & Run

```bash
npm install
node app.js
```

Server will start on the port defined in `utils/constants.js`.

---

## 🔐 Authentication

- Login API generates a JWT token valid for **1 hour**
- All protected routes require authentication via `validateHeader` middleware

---

## 🔑 Login API

### Login
**POST** `/ems/Log-in`

**Headers**
```
userid: <user-id>
password: <password>
```

---

## 🏬 Department APIs

### ➕ Add Department
**POST** `/ems/add-department`

**Headers**
```
Authorization: Bearer <token>
```

**Body**
```json
{
  "dept_id": "D01",
  "dept_name": "Engineering"
}
```

---

### 📥 Fetch Department
**GET** `/ems/fetch-department`

**Headers**
```
Authorization: Bearer <token>
dept_id: D01
```

---

### ✏️ Update Department
**POST** `/ems/update-department`

**Body**
```json
{
  "dept_id": "D01",
  "dept_name": "Technology"
}
```

---

### 🚫 Disable Department
**POST** `/ems/disable-department`

**Body**
```json
{
  "dept_id": "D01"
}
```

---

## 📦 Project APIs

### ➕ Add Project
**POST** `/ems/add-project`

**Body**
```json
{
  "proj_id": "P01",
  "proj_name": "Payroll System",
  "proj_brief": "Salary processing",
  "dept_id": "D01"
}
```

---

### 📥 Fetch Project
**GET** `/ems/fetch-project`

**Headers**
```
proj_id: P01
```

---

### ✏️ Update Project
**POST** `/ems/update-project`

**Body**
```json
{
  "proj_id": "P01",
  "proj_name": "HR Payroll System"
}
```

---

### 🚫 Disable Project
**POST** `/ems/disable-project`

**Body**
```json
{
  "proj_id": "P01"
}
```

---

## 👨‍💼 Employee APIs

### ➕ Add Employee
**POST** `/ems/add-employee`

**Body**
```json
{
  "emp_id": "E01",
  "emp_name": "John Doe",
  "emp_age": 28,
  "dept_id": "D01",
  "proj_id": "P01",
  "password": "secret123"
}
```

---

### 📥 Fetch Employee
**GET** `/ems/fetch-employee`

**Headers**
```
emp_id: E01
```

> Password is masked in the response.

---

### ✏️ Update Employee
**POST** `/ems/update-employee`

**Body**
```json
{
  "emp_id": "E01",
  "emp_name": "John Smith"
}
```

---

### 🚫 Disable Employee
**POST** `/ems/disable-employee`

**Body**
```json
{
  "emp_id": "E01"
}
```

---

## ⏱️ Cron Jobs

- Cron jobs are initialized from `cronScheduler.js`
- Executed automatically on application start

---

## ✅ Notes

- Standardized success/error response format
- JWT validation required for protected routes
- Modular and scalable design

---

## 📌 Author

Employee Management System (EMS)  
Built using Node.js & Express
