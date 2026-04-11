# LMS Backend - Quick Start Guide

## 🚀 Getting Started

### Step 1: Prerequisites
- Java 17+ installed
- Maven installed
- MySQL Server running

### Step 2: Clone/Extract Backend

Navigate to the backend directory:
```bash
cd lms/backend
```

### Step 3: Configure Database

1. Open MySQL and create database:
```sql
CREATE DATABASE lms_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

2. Update `src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/lms_db
spring.datasource.username=root
spring.datasource.password=your_password
```

### Step 4: Build & Run

```bash
# Build the project
mvn clean install

# Run the application
mvn spring-boot:run
```

Server will start at: `http://localhost:8080`

### Step 5: Test API

#### Register Admin User
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email":"admin@example.com",
    "password":"admin123",
    "firstName":"Admin",
    "lastName":"User",
    "role":"ADMIN"
  }'
```

#### Login
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email":"admin@example.com",
    "password":"admin123"
  }'
```

Copy the `token` from response.

#### Create Course (Use token from login)
```bash
curl -X POST http://localhost:8080/api/courses \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "title":"Java Programming",
    "description":"Learn Java",
    "courseCode":"JAVA101",
    "instructorId":1,
    "maxStudents":50,
    "status":"ACTIVE"
  }'
```

## 📊 Database Schema

```
users ─┬─→ courses ─→ modules ─→ lessons
       └─→ enrollments ─→ courses
```

## 🔐 Security Features

- JWT Authentication
- Role-based Access Control (RBAC)
- Password Encryption (BCrypt)
- CORS Support
- Method-level Security

## 📁 Project Structure

```
backend/
├── src/main/java/com/lms/
│   ├── LmsBackendApplication.java      # Main app class
│   ├── config/                         # Spring configurations
│   ├── controller/                     # REST Controllers
│   ├── entity/                         # JPA Entities
│   ├── repository/                     # Data Access Layer
│   ├── security/                       # JWT & Security
│   ├── service/                        # Business Logic
│   └── dto/                            # Data Transfer Objects
├── src/main/resources/
│   ├── application.properties          # App configuration
│   └── schema.sql                      # Database schema
├── pom.xml                             # Maven dependencies
├── README.md                           # Full documentation
└── .gitignore                          # Git ignore rules
```

## 🔄 API Endpoints Summary

### Auth
- `POST /api/auth/login` - Login
- `POST /api/auth/register` - Register

### Courses
- `GET /api/courses` - All courses
- `POST /api/courses` - Create course
- `GET /api/courses/{id}` - Get course
- `PUT /api/courses/{id}` - Update course
- `DELETE /api/courses/{id}` - Delete course

### Enrollments
- `POST /api/enrollments/enroll` - Enroll in course
- `GET /api/enrollments/student/{id}` - Student enrollments
- `GET /api/enrollments/course/{id}` - Course enrollments
- `PUT /api/enrollments/{id}/grade` - Update grade

### Users
- `GET /api/users/{id}` - Get user
- `PUT /api/users/{id}` - Update user

### Modules & Lessons
- `GET /api/modules/course/{id}` - Course modules
- `POST /api/modules/course/{id}` - Create module
- `GET /api/lessons/module/{id}` - Module lessons
- `POST /api/lessons/module/{id}` - Create lesson

## ⚙️ Configuration Notes

| Setting | Default | Change |
|---------|---------|--------|
| Server Port | 8080 | `server.port` in application.properties |
| Database | lms_db | `spring.datasource.url` |
| JWT Secret | See warning | **MUST change for production** |
| JWT Expiration | 24 hours | `jwt.expiration` |

## ⚠️ Production Checklist

- [ ] Change JWT secret to a strong random string
- [ ] Set `spring.jpa.hibernate.ddl-auto=validate` (not update/create)
- [ ] Use environment variables for sensitive data
- [ ] Enable HTTPS
- [ ] Set up proper CORS origins
- [ ] Configure logging appropriately
- [ ] Use connection pooling
- [ ] Set up database backups

## 🐛 Troubleshooting

**Connection refused to database?**
- Ensure MySQL is running
- Check connection URL and credentials

**JWT token invalid?**
- Check if token is expired
- Ensure correct JWT secret is used
- Verify Authorization header format: `Bearer <token>`

**Permission denied error?**
- Check user role
- Verify endpoint requires that role
- Admin > Instructor > Student privilege levels

## 📚 Additional Resources

- [Spring Boot Docs](https://spring.io/projects/spring-boot)
- [Spring Security](https://spring.io/projects/spring-security)
- [JWT Guide](https://jwt.io)
- [Spring Data JPA](https://spring.io/projects/spring-data-jpa)

## Need Help?

Check logs in console for detailed error messages. Enable debug logging if needed:
```properties
logging.level.com.lms=DEBUG
```
