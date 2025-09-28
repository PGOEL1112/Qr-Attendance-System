-- Users
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    password VARCHAR(255),
    role ENUM('student','teacher'),
    roll_no VARCHAR(50)
);

-- Courses
CREATE TABLE courses (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100),
    code VARCHAR(50) UNIQUE,
    teacher_id INT,
    FOREIGN KEY (teacher_id) REFERENCES users(id)
);

-- Sessions
CREATE TABLE sessions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    course_id INT,
    date DATE,
    start_time TIME,
    end_time TIME,
    qr_code TEXT,
    FOREIGN KEY (course_id) REFERENCES courses(id)
);

-- Attendance
CREATE TABLE attendance (
    id INT PRIMARY KEY AUTO_INCREMENT,
    student_id INT,
    session_id INT,
    status ENUM('Present','Late','Absent','Too Early'),
    FOREIGN KEY (student_id) REFERENCES users(id),
    FOREIGN KEY (session_id) REFERENCES sessions(id)
);
