# Zorvyn Finance Data Processing Backend

A robust Backend REST API built using **Node.js, Express, and MongoDB** to process financial data, complete with structured Route-Based Access Control (RBAC), Data Aggregation (Dashboard APIs), and comprehensive input validation.

This repository is submitted as part of the **Zorvyn Assignment** for the Backend Developer Intern role.

## Features

- **Role-Based Access Control (RBAC):** Users are assigned roles (`Viewer`, `Analyst`, `Admin`). Access to API routes is strictly protected by JWT authentication and role validation.
- **Financial Records Management:** Supports CRUD operations tailored with MongoDB indexes. Allows advanced filtering by `category`, `type` (Income/Expense), and `date` boundaries.
- **Dashboard Summary Analytics:** Advanced Aggregation API endpoint leveraging native MongoDB Pipelines to reliably summarize `Total Income`, `Total Expenses`, `Net Balance`, `Category Breakdown`, and `Monthly Trends`.
- **Bulletproof Validation:** Request bodies and queries are sanitized and strongly validated using **Zod**.
- **Centralized Error Handling:** All errors are caught globally and cleanly formatted before reaching the end-user, differentiating between programming errors and operational failures.

## Technology Stack

- **Node.js** & **Express**
- **MongoDB** & **Mongoose** (Database & ODM)
- **Zod** (Validation)
- **JSON Web Tokens (JWT) & bcryptjs** (Authentication & Security)

## Installation & Setup

1. **Clone the repository** (if not already local)
2. Ensure you have **Node.js** installed.
   _Note: For simplified evaluator review, I have architected the backend to natively spin up an In-Memory Database (`mongodb-memory-server`). You **do not** need a local daemon running yourself!_
3. Install the dependencies:
   ```bash
   npm install
   ```
4. Start the Application:
   ```bash
   npm run dev
   ```
   *The server will start on `http://localhost:5000` connected smoothly to the shadow DB.*

## API Documentation Structure

_All endpoints are prefixed with `/api`_

### Auth (`/api/auth`)
- `POST /register`: Register a new user (Provide Name, Email, Password, Role).
- `POST /login`: Generate JWT.

### Users (`/api/users`) - **Admin Only**
- `GET /`: List all users.
- `GET /:id`: View a specific user.
- `PUT /:id`: Update User details (status, role).
- `DELETE /:id`: Remove user.

### Financial Records (`/api/records`)
- `GET /`: Retrieve all records. Supports filtering `?type=Income&category=Salary`. (Analyst, Admin)
- `POST /`: Create a new record (amount, type, category, date). (Admin)
- `GET /:id`: Get specific record. (Analyst, Admin)
- `PUT /:id`: Update record. (Admin)
- `DELETE /:id`: Delete record. (Admin)

### Dashboard Analytics (`/api/dashboard`) - **Analyst, Admin**
- `GET /summary`: Aggregates Total Income, Expense, and Net Balance.
- `GET /category-totals`: Computes the sums for every category independently in descending order.
- `GET /trends`: Aggregates monthly income vs expense history for the last 6 months.

## Design Decisions

- **Why Zod?** It allows complex schemas and strong typing checks resulting in completely reliable and readable code avoiding nested `if` statements.
- **Why native MongoDB Aggregations for the Dashboard?** Aggregating via node `Array.reduce` is sluggish on massive collections. Leveraging `$match`, `$group`, and `$sort` natively unloads computation to the database ensuring incredible API speed.
- **Mongoose Indexing:** Added indexes on `category`, `type` and `date` in the Record Schema so filtering queries runs seamlessly without full-collection scans.

Thank you for your review!
