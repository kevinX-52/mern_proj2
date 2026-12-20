# MERN To-Do List Application (Task 2)

A simple MERN stack (MongoDB, Express, React, Node.js) To-Do List app implementing **Create** and **Read** operations.

## Features

- **Frontend (React + Vite + Axios):**
  - Text input and **Add Task** button
  - Immediately displays newly added tasks
  - Fetches and displays all saved tasks from the backend on load
  - Inline validation, loading state, empty state, and error handling
- **Backend (Express + Mongoose):**
  - `POST /add` — saves a new task (`{ text }`) to MongoDB and returns the created document
  - `GET /tasks` — fetches all saved tasks from MongoDB (newest first)
  - Uses `dotenv` for the MongoDB Atlas connection string

## Project Structure

```
mern-task-2/
├── backend/
│   ├── .env.example
│   ├── package.json
│   └── server.js
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── App.css
        ├── App.jsx
        └── main.jsx
```

## Setup & Run

### 1. Backend

1. Open a terminal in `backend/`:
   ```bash
   cd backend
   npm install
   ```
2. Copy `.env.example` to `.env` and add your **MongoDB Atlas** connection string:
   ```env
   PORT=5000
   MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/mern_task2?retryWrites=true&w=majority
   ```
3. Start the server:
   ```bash
   npm start
   ```
   (or `npm run dev` for auto-reload with nodemon).

### 2. Frontend

1. Open a second terminal in `frontend/`:
   ```bash
   cd frontend
   npm install
   ```
2. Start the React app:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:3000` in your browser.
