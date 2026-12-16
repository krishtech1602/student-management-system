# Student Management System

A full-stack Student Management System built using **Java, Spring Boot, React, and PostgreSQL**. This application provides a dashboard to manage student records with complete CRUD functionality, search, course filtering, and form validation.

## Project Overview

The Student Management System is designed to simplify student record management through a responsive web interface and a RESTful backend.

Users can add, view, update, delete, search, and filter student records.

## Tech Stack

### Backend
- Java 21
- Spring Boot 4.1.2
- Spring Data JPA
- Hibernate
- Spring Boot Validation
- Maven
- PostgreSQL

### Frontend
- React
- JavaScript
- HTML5
- CSS3
- Vite
- Fetch API

### Development Tools
- IntelliJ IDEA
- Visual Studio Code
- Postman
- Git and GitHub

## Features

- **Dashboard:** Overview of student records and course statistics.
- **Add Students:** Register students with name, email, and course details.
- **View Students:** Display student records in a structured table.
- **Update Students:** Edit existing student information.
- **Delete Students:** Remove student records.
- **Search:** Search students by name or email.
- **Course Filtering:** Filter students based on their course.
- **Form Validation:** Validate required fields and email format.
- **REST API Integration:** React frontend communicates with the Spring Boot backend.
- **Database Persistence:** Store student information in PostgreSQL.

## Project Architecture

The application follows a layered backend architecture.

```text
Student Management System
│
├── Backend (Spring Boot)
│   ├── controller
│   │   └── StudentController.java
│   ├── entity
│   │   └── Student.java
│   ├── exception
│   │   ├── GlobalExceptionHandler.java
│   │   └── ResourceNotFoundException.java
│   ├── repository
│   │   └── StudentRepository.java
│   ├── service
│   │   └── StudentService.java
│   ├── resources
│   │   └── application-example.properties
│   └── StudentmanagementApplication.java
│
├── Frontend (React)
│   └── student-management-frontend
│       ├── src
│       │   ├── components
│       │   │   ├── StudentCard.jsx
│       │   │   ├── StudentForm.jsx
│       │   │   └── StudentList.jsx
│       │   ├── App.jsx
│       │   ├── App.css
│       │   ├── index.css
│       │   └── main.jsx
│       ├── package.json
│       └── vite.config.js
│
├── pom.xml
└── README.md
```

## REST API Endpoints

Base URL: `http://localhost:8080/api/students`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Retrieve all students |
| GET | `/api/students/{id}` | Retrieve a student by ID |
| POST | `/api/students` | Add a new student |
| PUT | `/api/students/{id}` | Update student details |
| DELETE | `/api/students/{id}` | Delete a student |

## Database Configuration

The application uses PostgreSQL for persistent data storage.

1. Create a PostgreSQL database named `studentmanagement`.
2. Navigate to `src/main/resources/`.
3. Create a file named `application.properties` by copying the contents of `application-example.properties`.
4. Update the database username and password with your local PostgreSQL credentials.

Example configuration:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/studentmanagement
spring.datasource.username=YOUR_DB_USERNAME
spring.datasource.password=YOUR_DB_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true

server.port=8080
```

**Important:** Do not commit your actual `application.properties` file or database credentials to GitHub.

## How to Run the Project

### 1. Clone the Repository

```bash
git clone https://github.com/krishtech1602/student-management-system.git
cd student-management-system
```

### 2. Start the Spring Boot Backend

Configure your PostgreSQL database and `application.properties` first.

From the root project directory, run:

```bash
.\mvnw.cmd spring-boot:run
```

Backend URL:

```text
http://localhost:8080
```

### 3. Start the React Frontend

Open a new terminal:

```bash
cd student-management-frontend
npm install
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

Open the frontend URL in your browser to use the application.

## Application Workflow

1. The user interacts with the React dashboard.
2. React sends HTTP requests to the Spring Boot REST API.
3. The controller receives and processes incoming requests through the service layer.
4. The service layer communicates with the repository.
5. Spring Data JPA and Hibernate interact with PostgreSQL.
6. The backend returns the response to React.
7. React updates the dashboard with the latest student information.

## Learning Outcomes

Through this project, I gained practical experience with:

- Java and Spring Boot application development.
- REST API development and HTTP methods.
- Dependency Injection and layered architecture.
- Spring Data JPA and Hibernate.
- PostgreSQL database integration.
- React functional components and props.
- React Hooks (`useState` and `useEffect`).
- Fetch API and asynchronous JavaScript.
- Form handling and validation.
- Frontend and backend integration.
- Git version control and GitHub.


## Author

**Krish Kumar**

- GitHub: https://github.com/krishtech1602

---

If you find this project useful, feel free to explore the repository.
