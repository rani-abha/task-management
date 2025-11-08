# 🧩 Task Manager App

A simple full-stack task management application built with **Node.js (Express, TypeScript)** on the backend and **React (Vite, TypeScript)** on the frontend.

---
## 🚀 Project Overview

This project is designed for **small sized applications** with a clean, maintainable architecture.

### 🧱 Architecture

**Backend (Express, TypeScript)**  
- **Tech Stack:** Node.js, Express, TypeScript, MongoDB (Mongoose)
- **Documentation:** Swagger UI available at [`http://localhost:8070/docs/`](http://localhost:8070/docs/)
- **Logger:** All major events (requests, errors, database operations) are logged for better debugging and traceability.
- **Architecture Includes:**
  - `models/` → Database schemas using Mongoose and interface
  - `routes/` → API route definitions and business logic handlers
  - `middlewares/` → Validation, authentication


**Frontend (React, Vite, TypeScript)**  
- Uses `react-hook-form` for form handling and validation  
- Centralized API calls inside `services/api.ts` using `axios` and `async/await`  
- Organized custom hooks (`useCreateTask`, `useGetTasks`, etc.) for managing data logic cleanly  

---

## ⚙️ Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/rani-abha/task-management.git
cd task-management
```

### 🧠 2. Setup Backend

#### Step 1: Navigate to Backend Directory
```bash
cd backend
```
#### Step 2: Install Dependencies
```bash
npm install
```
#### Step 3: Configure Environment Variables
Create a .env file inside the backend directory and add the following:
```bash
PORT=8070
MONGO_URI=mongodb://localhost:27017/task-management
JWT_SECRET=your_jwt_secret
NODE_ENV=development
```
#### Step 4: Run Development Server
```bash
npm run dev
```
#### Step 5: Test API in Browser or Swagger
Access full API documentation at: 
[`http://localhost:8070/docs/`](http://localhost:8070/docs/)

### 🧠 3. Setup Frontend

#### Step 1: Navigate to Frontend Directory
```bash
cd ../frontend
```
#### Step 2: Install Dependencies
```bash
npm install
```
#### Step 3: Run Development Server
```bash
npm run dev
```
Frontend will start at: [`http://localhost:5173`](http://localhost:5173)

### Notes
I used AI tools mainly for writing documentation and generating Swagger API docs.
I also referred to documentation for libraries like Logger, CORS, and Mongoose, as well as some examples from Stack Overflow and an older repository I had worked on before.
Most of the issues I ran into were related to TypeScript, and I realized I still need to practice and get more comfortable with it.
