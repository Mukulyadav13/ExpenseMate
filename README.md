# ExpenseMate

A complete full-stack Personal Expense Tracker built with **React + Vite + Tailwind CSS** on the frontend and **Node.js + Express + SQLite + JWT** on the backend.

## Features
- User registration & login with `bcryptjs` password hashing and `JWT` authentication
- Add, edit, and delete personal expenses with category, amount, date, and notes
- Filter expenses by category and month
- Real-time summary cards: Total Spent, Transaction Count, and Top Spending Category
- Zero-config SQLite database (`expensemate.db` created automatically on startup)

## Tech Stack
- **Frontend:** React 18, Vite, Tailwind CSS
- **Backend:** Node.js, Express.js, SQLite3, JWT, bcryptjs

## Run Locally

### 1. Start the Backend
```bash
cd server
npm install
cp .env.example .env
npm start
```
The API runs on `http://localhost:5000`.

### 2. Start the Frontend
```bash
cd client
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.
