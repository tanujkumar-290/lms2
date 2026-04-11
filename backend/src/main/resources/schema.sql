-- LMS Database Schema

-- Create Database
CREATE DATABASE IF NOT EXISTS lms_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE lms_db;

-- Users Table
CREATE TABLE IF NOT EXISTS users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    role ENUM('ADMIN', 'INSTRUCTOR', 'STUDENT') NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_role (role)
);

-- Courses Table
CREATE TABLE IF NOT EXISTS courses (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    description LONGTEXT,
    course_code VARCHAR(50),
    instructor_id BIGINT NOT NULL,
    max_students INT DEFAULT 100,
    status ENUM('ACTIVE', 'INACTIVE', 'ARCHIVED') DEFAULT 'ACTIVE',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (instructor_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_instructor_id (instructor_id),
    INDEX idx_status (status)
);

-- Modules Table
CREATE TABLE IF NOT EXISTS modules (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    description LONGTEXT,
    order_number INT NOT NULL,
    course_id BIGINT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
    INDEX idx_course_id (course_id)
);

-- Lessons Table
CREATE TABLE IF NOT EXISTS lessons (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    content LONGTEXT,
    video_url VARCHAR(500),
    order_number INT NOT NULL,
    module_id BIGINT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (module_id) REFERENCES modules(id) ON DELETE CASCADE,
    INDEX idx_module_id (module_id)
);

-- Enrollments Table
CREATE TABLE IF NOT EXISTS enrollments (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    student_id BIGINT NOT NULL,
    course_id BIGINT NOT NULL,
    grade DOUBLE DEFAULT 0.0,
    status ENUM('ACTIVE', 'COMPLETED', 'DROPPED') DEFAULT 'ACTIVE',
    enrolled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
    UNIQUE KEY unique_student_course (student_id, course_id),
    INDEX idx_student_id (student_id),
    INDEX idx_course_id (course_id),
    INDEX idx_status (status)
);

-- Create Views for Easy Queries

-- View: Course with Enrollment Count
CREATE OR REPLACE VIEW vw_course_stats AS
SELECT 
    c.id,
    c.title,
    c.course_code,
    CONCAT(u.first_name, ' ', u.last_name) AS instructor_name,
    COUNT(e.id) AS total_enrollments,
    c.status
FROM courses c
LEFT JOIN users u ON c.instructor_id = u.id
LEFT JOIN enrollments e ON c.id = e.course_id AND e.status = 'ACTIVE'
GROUP BY c.id;

-- View: Student Course Progress
CREATE OR REPLACE VIEW vw_student_progress AS
SELECT 
    CONCAT(u.first_name, ' ', u.last_name) AS student_name,
    c.title AS course_name,
    e.grade,
    e.status,
    e.enrolled_at,
    e.completed_at
FROM enrollments e
JOIN users u ON e.student_id = u.id
JOIN courses c ON e.course_id = c.id
ORDER BY u.id, c.id;

-- Insert Sample Data (Optional)

-- Sample Users
INSERT INTO users (email, password, first_name, last_name, role) VALUES
('admin@lms.com', '$2a$10$slYQmyNdGzin7olVwQWqOONy0BaErYM2N4z3xwVb9sNJGiOPfpqS.', 'Admin', 'User', 'ADMIN'),
('instructor@lms.com', '$2a$10$slYQmyNdGzin7olVwQWqOONy0BaErYM2N4z3xwVb9sNJGiOPfpqS.', 'John', 'Instructor', 'INSTRUCTOR'),
('student@lms.com', '$2a$10$slYQmyNdGzin7olVwQWqOONy0BaErYM2N4z3xwVb9sNJGiOPfpqS.', 'Jane', 'Student', 'STUDENT');

-- Sample Course
INSERT INTO courses (title, description, course_code, instructor_id, max_students, status) VALUES
('Java Programming Basics', 'Learn the fundamentals of Java programming', 'JAVA101', 2, 50, 'ACTIVE');

-- Sample Module
INSERT INTO modules (title, description, order_number, course_id) VALUES
('Introduction to Java', 'Getting started with Java', 1, 1);

-- Sample Lesson
INSERT INTO lessons (title, content, order_number, module_id) VALUES
('What is Java', 'Java is a programming language...', 1, 1);

-- Sample Enrollment
INSERT INTO enrollments (student_id, course_id, grade, status) VALUES
(3, 1, 85.5, 'ACTIVE');
