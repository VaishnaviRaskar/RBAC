#  Full Stack Authentication & RBAC System

##  Project Overview

This project is a full-stack web application implementing:

* User Authentication (Register/Login)
* JWT-based Authentication
* Role-Based Access Control (RBAC)
* Secure APIs using Spring Boot
* Frontend built using React + TypeScript

---

##  Tech Stack

### Backend:

* Java
* Spring Boot
* Spring Security
* JWT (JSON Web Token)
* H2 Database

### Frontend:

* React
* TypeScript
* Axios
* React Router

---

##  Features

* User Registration with Role (USER / ADMIN)
* Secure Login with JWT Token
* Role-based API access
* Protected frontend routes
* Token-based authentication
* Persistent database (H2 file-based)

---

## ⚙️ Setup Instructions

### 🔧 Backend Setup

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

Backend runs on:

```
http://localhost:8080
```

---

###  Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

## 🔑 API Endpoints

### Authentication

* POST `/api/auth/register`
* POST `/api/auth/login`

### Protected APIs

* GET `/api/user` (USER, ADMIN)
* GET `/api/admin` (ADMIN only)
* GET `/api/public` (Public)

---

##  Database

H2 Database is used.

Access console:

```
http://localhost:8080/h2-console
```

JDBC URL:

```
jdbc:h2:file:./data/rbac_db
```

---

##  Testing

Use Postman or frontend UI to:

1. Register a user
2. Login to get JWT token
3. Access protected endpoints

---



##  Author

Vaishnavi Raskar
