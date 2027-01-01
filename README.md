# Ink & Ideas – Full-Stack Blog Platform ✍️

### A Creative Space to Write, Share and Explore Stories

## 📌 Project Overview

Ink & Ideas is a full-stack blogging platform where users can register, log in, create blog posts, edit their content, delete posts, and explore blogs published by others.

The application provides a simple and user-friendly interface with secure authentication and database integration.

## ✨ Features

- User Registration and Login
- Secure Password Hashing
- JWT-Based Authentication
- Create and Publish Blog Posts
- Edit Existing Blog Posts
- Delete Blog Posts
- View Published Blogs
- Search Blogs by Title, Content and Category
- Blog Categories
- Responsive User Interface
- MongoDB Database Integration

## 🛠️ Technologies Used

**Frontend:**
- React.js
- Vite
- CSS
- Axios
- React Router DOM
- Lucide React

**Backend:**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- Bcrypt.js

## 📂 Project Structure

```text
Ink-And-Ideas/
├── backend/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/SarwathRoshan/Ink-And-Ideas.git
cd Ink-And-Ideas
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and configure:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_private_secret_key
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite in your browser.

## 🎯 Project Objective

The objective of this project is to develop a full-stack blogging application that demonstrates frontend development, backend API integration, database management, user authentication, and CRUD operations.

## 👩‍💻 Developed By

**Sarwath Roshan**

**Internship Organization:** CODTECH IT Solutions

**Internship Domain:** Full Stack Web Development

Intern ID:CIS1199

---

### Thank You! ❤️

Thank you for visiting Ink & Ideas!
