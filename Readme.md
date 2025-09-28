# QR Attendance System 🎓

A smart QR-based attendance management system with **face recognition** and **time-based entry validation** to stop latecomers from disturbing classes.  

---

## 🚀 Features
- **Student Registration** with face recognition (stored in database).
- **QR Code Generator** for each class/session.
- **Time-Restricted Entry** (e.g., allowed only 9:10–9:20 AM).
- **Automatic Attendance Marking** on valid QR scan.
- **Teacher Dashboard** – track attendance, generate reports.
- **Student Dashboard** – view personal attendance.
- **Role-Based Access** (Teacher / Student).
- **Secure Authentication** with JWT.

---

## 📂 Project Structure
qr-attendance-system/
│
├── backend/                   # Node.js + Express + MongoDB
│   ├── server.js              # Main entry
│   ├── package.json
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── models/
│   │   ├── User.js
│   │   ├── Class.js
│   │   └── Attendance.js
│   ├── routes/
│   │   ├── auth.js            # Register/Login + Face registration
│   │   ├── class.js           # Class & QR generation
│   │   └── attendance.js      # Attendance marking
│   ├── middleware/
│   │   └── authMiddleware.js  # Protect routes
│   └── utils/
│       └── qrGenerator.js     # Generate QR codes
│
├── frontend/                  # React.js Dashboard
│   ├── package.json
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── index.js
│       ├── App.jsx
│       ├── pages/
│       │   ├── Login.jsx
│       │   ├── Register.jsx
│       │   ├── StudentDashboard.jsx
│       │   └── TeacherDashboard.jsx
│       ├── components/
│       │   ├── QRScanner.jsx
│       │   └── Navbar.jsx
│       └── utils/
│           └── api.js         # Axios instance
│
├── face_service/              # Python Face Recognition
│   ├── app.py                 # Flask API
│   ├── requirements.txt       # Flask, face_recognition, OpenCV
│   ├── faces/                 # Stored face encodings
│   └── utils.py               # Helper functions
│
└── README.md                  # Documentation

---

## 🛠️ Installation

### 1️⃣ Backend Setup
```bash
cd backend
npm install