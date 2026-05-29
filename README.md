# 🎓 CampusCompass — College Discovery Platform

A full-stack MERN application that helps students discover, compare, and predict colleges based on ranks and preferences.

Inspired by platforms like Careers360 and CollegeDunia, this project provides a modern and responsive college discovery experience with authentication, protected routes, and MongoDB persistence.

---

# 🚀 Features

## 🔍 College Search & Filters

* Search colleges dynamically
* Filter by location and rating
* Responsive UI
* Pagination support

## 🏫 College Detail Page

* College overview
* Courses
* Placements
* Ratings and reviews
* Fees information

## ⚖️ Compare Colleges

* Compare multiple colleges side-by-side
* Compare:

  * Fees
  * Ratings
  * Placements
  * Location

## 🎯 Predictor Tool

* Predict colleges based on:

  * Exam
  * Rank
* Backend-powered recommendation logic

## 🔐 Authentication

* User Signup/Login
* JWT Authentication
* Protected Routes

## ❤️ Saved Colleges

* Save colleges to user account
* MongoDB persistence
* User-specific saved data

---

# 🛠️ Tech Stack

## Frontend

* React.js
* Tailwind CSS
* React Router DOM
* Axios
* Context API

## Backend

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* JWT Authentication
* bcryptjs

---

# 🏗️ Architecture

Frontend and backend are separated using REST APIs.

```txt
React Frontend
       ↓
REST APIs
       ↓
Express Backend
       ↓
MongoDB Atlas
```

---

# 📁 Folder Structure

```txt
college-platform/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── services/
│   │   ├── routes/
│   │   └── App.jsx
│
├── server/
│   ├── controllers/
│   ├── routes/
│   ├── models/
│   ├── middleware/
│   ├── utils/
│   └── server.js
```

---

# ⚙️ Installation

## 1️⃣ Clone Repository

```bash
git clone YOUR_GITHUB_REPO_LINK
```

---

## 2️⃣ Install Frontend Dependencies

```bash
cd client
npm install
```

---

## 3️⃣ Install Backend Dependencies

```bash
cd ../server
npm install
```

---

# 🔑 Environment Variables

Create `.env` inside `server/`

```env
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret_key
PORT=5000
```

---

# ▶️ Run Frontend

```bash
cd client
npm run dev
```

---

# ▶️ Run Backend

```bash
cd server
npm run dev
```

---

# 🌍 Deployment

## Frontend

Deployed using Vercel

## Backend

Deployed using Render

## Database

MongoDB Atlas

---

# 🔌 API Endpoints

## Authentication

| Method | Endpoint         |
| ------ | ---------------- |
| POST   | /api/auth/signup |
| POST   | /api/auth/login  |

---

## Colleges

| Method | Endpoint          |
| ------ | ----------------- |
| GET    | /api/colleges     |
| GET    | /api/colleges/:id |

---

## Predictor

| Method | Endpoint       |
| ------ | -------------- |
| POST   | /api/predictor |

---

## Saved Colleges

| Method | Endpoint             |
| ------ | -------------------- |
| GET    | /api/users/saved     |
| POST   | /api/users/save/:id  |
| DELETE | /api/users/saved/:id |

---

# 📱 Responsive Design

The application is fully responsive and optimized for:

* Mobile
* Tablet
* Desktop

---

# 🚀 Future Improvements

* Advanced predictor algorithm
* College reviews system
* Discussion forum
* Real-time chat support
* AI-based recommendations

---

# 👨‍💻 Author

Chandaka Venu

B.Tech CSE Student
Avanthi’s St. Theresa Institute of Engineering and Technology

---

# ⭐ Conclusion

CampusCompass is a production-oriented MERN stack application designed to simplify college discovery and decision-making for students through modern UI, scalable backend architecture, and real-world features.
