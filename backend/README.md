# LMS Backend - Spring Boot

A RESTful API for Learning Management System built with Spring Boot and MySQL.

## Prerequisites

- Java 17 or higher
- Maven 3.6+
- MySQL 8.0+

## Setup Instructions

### 1. MySQL Database Setup

Create a new MySQL database for the LMS:

```sql
CREATE DATABASE lms_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Update the following in `application.properties`:
- `spring.datasource.url` - Set to your MySQL server URL
- `spring.datasource.username` - Your MySQL username (default: root)
- `spring.datasource.password` - Your MySQL password (default: root)

### 2. Build the Project

```bash
mvn clean install
```

### 3. Run the Application

```bash
mvn spring-boot:run
```

The server will start on `http://localhost:8080`

## API Endpoints

### Authentication Endpoints

- **POST** `/api/auth/login` - Login user
- **POST** `/api/auth/register` - Register new user

### Course Endpoints

- **GET** `/api/courses` - Get all courses
- **GET** `/api/courses/{id}` - Get course by ID
- **POST** `/api/courses` - Create new course (Admin/Instructor)
- **PUT** `/api/courses/{id}` - Update course (Admin/Instructor)
- **DELETE** `/api/courses/{id}` - Delete course (Admin/Instructor)
- **GET** `/api/courses/instructor/{instructorId}` - Get courses by instructor
- **GET** `/api/courses/status/active` - Get all active courses

### Enrollment Endpoints

- **POST** `/api/enrollments/enroll` - Enroll student in course
- **GET** `/api/enrollments/{id}` - Get enrollment by ID
- **GET** `/api/enrollments/student/{studentId}` - Get student enrollments
- **GET** `/api/enrollments/course/{courseId}` - Get course enrollments (Admin/Instructor)
- **PUT** `/api/enrollments/{id}/grade` - Update grade (Admin/Instructor)
- **PUT** `/api/enrollments/{id}/complete` - Mark enrollment as complete
- **DELETE** `/api/enrollments/{id}` - Drop enrollment (Admin/Student)

### User Endpoints

- **GET** `/api/users/{id}` - Get user by ID
- **GET** `/api/users` - Get all users (Admin)
- **GET** `/api/users/role/{role}` - Get users by role (Admin)
- **PUT** `/api/users/{id}` - Update user
- **DELETE** `/api/users/{id}` - Delete user (Admin)

## Authentication

The API uses JWT (JSON Web Token) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <jwt_token>
```

## Default Configuration

- Server Port: 8080
- Database: MySQL (lms_db)
- JWT Expiration: 24 hours
- CORS Enabled for: http://localhost:5173, http://localhost:3000

## User Roles

- **ADMIN** - Full access to all endpoints
- **INSTRUCTOR** - Can create/manage courses and view enrollments
- **STUDENT** - Can enroll in courses and view their enrollments

## Architecture

```
src/main/java/com/lms/
├── LmsBackendApplication.java
├── config/
│   └── SecurityConfig.java
├── controller/
│   ├── AuthController.java
│   ├── CourseController.java
│   ├── EnrollmentController.java
│   └── UserController.java
├── entity/
│   ├── User.java
│   ├── Course.java
│   ├── Enrollment.java
│   ├── Module.java
│   └── Lesson.java
├── repository/
│   ├── UserRepository.java
│   ├── CourseRepository.java
│   ├── EnrollmentRepository.java
│   ├── ModuleRepository.java
│   └── LessonRepository.java
├── security/
│   ├── JwtTokenProvider.java
│   ├── JwtAuthenticationFilter.java
│   └── CustomUserDetailsService.java
└── service/
    ├── UserService.java
    ├── CourseService.java
    └── EnrollmentService.java
```

## Testing the API

### 1. Register a new user

```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email":"instructor@example.com",
    "password":"password123",
    "firstName":"John",
    "lastName":"Doe",
    "role":"INSTRUCTOR"
  }'
```

### 2. Login

```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email":"instructor@example.com",
    "password":"password123"
  }'
```

### 3. Create a course

```bash
curl -X POST http://localhost:8080/api/courses \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <jwt_token>" \
  -d '{
    "title":"Java Programming",
    "description":"Learn Java basics",
    "courseCode":"JAVA101",
    "instructorId":1,
    "maxStudents":50,
    "status":"ACTIVE"
  }'
```

## Security Notes

⚠️ Change the JWT secret key in `application.properties` before production deployment.

## Future Enhancements

- [ ] Add Module and Lesson endpoints
- [ ] Add Progress tracking
- [ ] Add Quiz/Assignment functionality
- [ ] Add File upload support
- [ ] Add Email notifications
- [ ] Add Pagination and filtering
- [ ] Add Caching with Redis
