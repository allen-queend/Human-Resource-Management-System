# Human Resources Management System (HRMS)

Full-stack HR Management System to manage 200+ employees across departments
(Administrator, Finance, IT, Marketing, Human Resources).

## Tech Stack

- **Frontend:** React (Vite) + React Router DOM + Axios + TailwindCSS
- **Backend:** Node.js + Express + JWT + bcrypt + cors + dotenv + Mongoose + Nodemailer
- **Database:** MongoDB

## Project Structure

```
hrms/
├── backend/      Express API + MongoDB
└── frontend/     React (Vite) app
```

## Prerequisites

- Node.js >= 18
- MongoDB running locally at `mongodb://127.0.0.1:27017` (or set `MONGO_URI`)

## Setup

### 1) Backend

```bash
cd backend
npm install
npm run seed       # creates default HR Manager: admin@hrms.com / admin123
npm run dev        # http://localhost:5000
```

`.env` (already provided) contains:
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/hrms
JWT_SECRET=supersecret_change_me
```

### 2) Frontend

```bash
cd frontend
npm install
npm run dev        # http://localhost:5173
```

## User Roles

- **HR Manager** – manage employees, departments, attendance, leaves, payroll, performance, reports
- **Administrator** – full system access
- **Employee** – view profile, mark attendance (check-in/out), apply for leave, view payslips & performance

## Features

- JWT auth (register / login / logout / reset password) with bcrypt password hashing
- Role-Based Access Control (RBAC) via Express middleware
- Employees CRUD + photo upload + search
- Departments CRUD + assign employees
- Attendance check-in/check-out + late tracking + reports
- Leave management (Annual / Sick / Maternity / Emergency) – apply / approve / reject
- Payroll: basic salary, overtime, tax, allowances, bonuses, deductions → payslips
- Performance evaluations + comments + reports
- Reports (employees, attendance, payroll, leave) downloadable as PDF

## Default Login

```
Email:    admin@hrms.com
Password: admin123
Role:     HR Manager
```
