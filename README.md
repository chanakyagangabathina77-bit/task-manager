# 📝 MERN Task Manager

A full-stack Task Manager web application built with the **MERN stack** (MongoDB, Express.js, React, Node.js). It features JWT-based authentication, full CRUD operations for tasks, and a clean responsive UI.

---

## 🚀 Features

- 🔐 **User Authentication** — Register & Login with JWT tokens
- ✅ **Task Management** — Create, Read, Update, Delete tasks
- 🛡️ **Protected Routes** — Only authenticated users can access tasks
- 🌐 **REST API** — Clean API endpoints with Express.js
- 💾 **MongoDB Atlas** — Cloud-hosted database with Mongoose ODM
- ⚡ **React + Vite** — Fast and modern frontend

---

## 🛠️ Tech Stack

### Frontend
| Technology | Version |
|------------|---------|
| React | ^18.3.1 |
| Vite | ^5.4.1 |

### Backend
| Technology | Version |
|------------|---------|
| Node.js | Latest LTS |
| Express.js | ^5.2.1 |
| Mongoose | ^8.24.0 |
| MongoDB | ^7.2.0 |
| JSON Web Token | ^9.0.3 |
| bcrypt | ^6.0.0 |
| dotenv | ^17.4.2 |
| cors | ^2.8.6 |
| nodemon (dev) | ^3.0.1 |

---

## 📁 Project Structure

```
mern-task-manager/
├── backend/
│   ├── controllers/         # Route handler logic
│   ├── middleware/
│   │   └── authMiddleware.js  # JWT verification
│   ├── models/              # Mongoose schemas
│   ├── routes/
│   │   ├── auth.js          # /api/auth routes
│   │   └── tasks.js         # /api/tasks routes
│   ├── .env                 # Environment variables
│   ├── server.js            # Entry point
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── App.jsx          # Root component
│   │   ├── api.js           # API call functions
│   │   ├── constants.js     # App constants
│   │   ├── styles.css       # Global styles
│   │   └── main.jsx         # React entry point
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## ⚙️ Getting Started

### Prerequisites

Make sure you have these installed:
- [Node.js](https://nodejs.org/) (v18 or higher)
- [npm](https://www.npmjs.com/)
- A [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account (or local MongoDB)

---

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/mern-task-manager.git
cd mern-task-manager
```

---

### 2. Setup the Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend/` folder:

```env
MONGO_URL=your_mongodb_connection_string
PORT=5000
JWT_SECRET=your_secret_key
```

> ⚠️ **Never commit your `.env` file.** It is already in `.gitignore`.

Start the backend server:

```bash
# Development (with auto-restart)
npm run dev

# Production
npm start
```

The backend will run on: `http://localhost:5000`

---

### 3. Setup the Frontend

```bash
cd ../frontend
npm install
npm run dev
```

The frontend will run on: `http://localhost:5173`

---

## 🔌 API Endpoints

### Auth Routes — `/api/auth`

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and receive JWT token |

### Task Routes — `/api/tasks` *(Protected)*

> All task routes require a valid JWT token in the `Authorization` header:
> `Authorization: Bearer <token>`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks for the logged-in user |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update a task by ID |
| DELETE | `/api/tasks/:id` | Delete a task by ID |

---

## 🔒 Authentication Flow

1. User registers or logs in via `/api/auth`
2. Server validates credentials and returns a **JWT token**
3. Frontend stores the token and sends it with every request
4. `authMiddleware` verifies the token on protected routes

---

## 🌍 Environment Variables

### Backend (`backend/.env`)

| Variable | Description | Example |
|----------|-------------|---------|
| `MONGO_URL` | MongoDB connection string | `mongodb+srv://...` |
| `PORT` | Port for the server | `5000` |
| `JWT_SECRET` | Secret key for JWT signing | `your_secret_key` |

---

## 📦 Available Scripts

### Backend

```bash
npm run dev     # Start with nodemon (auto-restart on changes)
npm start       # Start with node
```

### Frontend

```bash
npm run dev     # Start Vite dev server
npm run build   # Build for production
npm run preview # Preview production build
```

---

## 🐛 Troubleshooting

**Backend won't start?**
- Check that your `.env` file exists inside `backend/` folder
- Make sure `MONGO_URL` and `JWT_SECRET` are set correctly
- Confirm MongoDB Atlas allows connections from your IP address

**Frontend can't connect to backend?**
- Ensure the backend is running on port `5000`
- Check `vite.config.js` for proxy settings

**MongoDB connection error?**
- Verify your `MONGO_URL` is correct
- Go to MongoDB Atlas → Network Access → Add your current IP

---

## 👤 Author

**Gangabathina Chanakya**
- 🌐 Portfolio: [your-portfolio-link]
- 📧 Email: chanakyagangabathina77@gmail.com

---

## 📄 License

This project is licensed under the **ISC License**.
