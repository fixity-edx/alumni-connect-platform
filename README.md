# Alumni Connect Platform

A premium, expanding MERN stack application connecting alumni and students with AI-powered features.

## 🚀 Features

- **Authentication**: Secure JWT Login/Register with Role-Based Access Control (Student, Alumni, Admin).
- **Interactive Feed**:
  - Share updates, events, and job opportunities (Alumni & Admin only).
  - **Like** posts (Instagram-style).
  - **Comment** on posts to engage with the community.
  - Students can view and interact but cannot create posts.
- **Admin Dashboard**:
  - Dedicated Admin Login (`admin@gmail.com`).
  - **Manage Users**: View, Verify Alumni, and Delete users.
  - **Post Approval**: Review and approve posts before they go live.
- **AI Assistant**: Built-in floating widget powered by **Groq API (Llama 3.3)** for networking tips and queries.
- **Premium UI**: 
  - Exclusive **Dark Theme** design.
  - Glassmorphism effects, smooth animations, and responsive layout.

## 🛠️ Tech Stack

- **Frontend**: React, ALL Tailwind CSS (Custom Dark Theme), Vite.
- **Backend**: Express.js, MongoDB, Mongoose.
- **Authentication**: JWT & Bcrypt.
- **AI Integration**: Groq API (Llama-3.3-70b-versatile).

## 📦 Setup Instructions

### 1. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. **Important**: Seed the Admin User (Run this once):
   ```bash
   node seedAdmin.js
   ```
   *Creates admin user: `admin@gmail.com` / `shaik@123`*

4. Start the server:
   ```bash
   npm start
   ```
   *Server runs on `http://localhost:5000`*

### 2. Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   *Open the link shown (e.g., `http://localhost:5173`) in your browser.*

## 🔑 User Roles & Credentials

- **Student**: Can register normally. View feed, Like, Comment, Edit own Profile.
- **Alumni**: Can register normally. Create Posts, View feed, Like, Comment, Edit Profile. (Verification managed by Admin).
- **Admin**:
  - **Email**: `admin@gmail.com`
  - **Password**: `shaik@123`
  - Full access to Dashboard, User Management, and Post Approvals.

## ✅ API Testing Results

All backend endpoints have been rigorously tested using **Postman** and confirmed to be fully functional.

| Module | Endpoint | Method | Status | Result |
| :--- | :--- | :--- | :--- | :--- |
| **Auth** | `/api/auth/register` | POST | **200 OK** | User Registered / Token Generated |
| **Auth** | `/api/auth/login` | POST | **200 OK** | Login Successful / Token Received |
| **Posts** | `/api/posts` | GET | **200 OK** | Fetched Approved Posts |
| **Posts** | `/api/posts` | POST | **200 OK** | Post Created Successfully |
| **Posts** | `/api/posts/like/:id` | PUT | **200 OK** | Post Liked/Unliked |
| **Comments**| `/api/posts/comment/:id` | POST | **200 OK** | Comment Added |
| **Admin** | `/api/posts/pending` | GET | **200 OK** | Pending Posts Retrieved |
| **Admin** | `/api/posts/approve/:id` | PUT | **200 OK** | Post Approved |
| **AI Chat** | `/api/ai/chat` | POST | **200 OK** | Groq AI Response Received |

*Testing Date: 2026-02-04*

## 📝 Notes

- Ensure your MongoDB URI is correctly set in `backend/.env`.
- The application enforces a Dark Theme by default for a modern aesthetic.
