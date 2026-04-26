# Task Manager with Role-Based Access (React Native + Node.js)

A full-stack Task Manager application built using **Node.js (Express) + MongoDB** for backend and **React Native (Expo)** for mobile frontend.

This application demonstrates authentication, role-based access control, API integration, and mobile UI development.

---

## 🚀 Features

### 🔐 Authentication & Authorization

* JWT-based authentication (Login / Signup)
* Token stored in mobile using AsyncStorage (persistent login)
* Protected routes using middleware
* Role-based access control implemented in backend

---

## 👥 Roles & Permissions

### Admin

* View all tasks
* Create tasks
* Assign tasks to users
* Update task (title, description, status)
* Delete tasks
* Fetch all users for assignment

### User

* View only assigned tasks
* Update task status (pending → completed)
* Cannot edit title/description
* Cannot delete tasks

---

## 📦 Backend (Node.js + Express)

### Architecture

```
routes → controllers → services → models
```

* Controllers → handle request/response
* Services → business logic
* Models → MongoDB schema
* Middleware → authentication (JWT)

---

### 📌 APIs Implemented

#### Auth APIs

```
POST /api/auth/signup
POST /api/auth/login
```

#### Task APIs

```
GET /api/tasks
POST /api/tasks
PUT /api/tasks/:id
DELETE /api/tasks/:id
```

**Behavior:**

* Admin → full access
* User → restricted access

#### User API

```
GET /api/users
```

Used for:

* Fetching users
* Showing dropdown in UI for task assignment

---

## 🗄 Database (MongoDB)

### User Schema

* name
* email
* password (hashed)
* role (admin / user)

### Task Schema

* title
* description
* status (pending / completed)
* assignedTo (User reference)

---

## 🔒 Security

* Password hashing using bcrypt
* JWT token authentication
* Role-based validation in service layer

---

## 📱 Mobile App (React Native - Expo)

### Features

* Login & Signup screens
* Persistent login using AsyncStorage
* Task list with role-based rendering
* Pull-to-refresh
* Task filtering (All / Pending / Completed)

**Admin:**

* Create task
* Assign user (dropdown)
* Edit & delete tasks

**User:**

* Update task status

---

### 🎨 UI Features

* Clean card-based layout
* Reusable components (TaskItem)
* Status badges (pending / completed)
* Proper spacing and hierarchy
* Loading & empty states

---

## 📱 App Flow

```
Login ↔ Signup → Task List
                 ↓
        Admin → Create / Edit / Delete
        User  → Update Status
```

---

## ⚙️ Setup Instructions

### 1️⃣ Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start backend:

```bash
node server.js
```

---

### 2️⃣ Mobile App Setup

```bash
cd mobile
npm install
```

Install dependencies:

```bash
npm install axios
npm install @react-navigation/native
npm install @react-navigation/native-stack
npx expo install react-native-screens react-native-safe-area-context
npx expo install @react-native-async-storage/async-storage
```

Run app:

```bash
npx expo start
```

---

## 🌐 API Connection (IMPORTANT)

React Native cannot use `localhost`.

### Option 1 — Local IP

```
http://192.168.X.X:5000/api
```

### Option 2 — ngrok (recommended)

```bash
npx ngrok http 5000
```

Update API:

```
baseURL: "https://your-ngrok-url/api"
```

---

## 🧪 Testing

* Use Postman to test backend APIs
* Test with both Admin and User accounts
* Verify role-based access (permissions working correctly)

---

## ✅ Summary

* Full-stack application (backend + mobile)
* Role-based access control implemented
* Clean backend architecture
* Mobile app integrated with APIs


* check all the app images in app-images folder