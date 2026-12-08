# Library Management System

A full-stack Library Management System developed as a final course project. The application allows users to browse books, manage their accounts, borrow books, return books, and track their borrowing history.

Built with React, TypeScript, Express.js, PostgreSQL, Sequelize, and Firebase Authentication. Docker Compose is used to run the application and database services.

**GitHub Repository:** [Full-Stack-Application](https://github.com/josephkhella2010/Full-Stack-Application)

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Features](#features)
3. [Technologies](#technologies)
4. [Project Structure](#project-structure)
5. [Requirements](#requirements)
6. [Installation](#installation)
7. [Environment Variables](#environment-variables)
8. [Running with Docker](#running-with-docker)
9. [Application URLs](#application-urls)
10. [Authentication](#authentication)
11. [Database](#database)
12. [Backend API](#backend-api)
13. [Testing](#testing)
14. [GitHub Collaboration](#github-collaboration)
15. [Team Members](#team-members)
16. [Future Improvements](#future-improvements)
17. [License](#license)

---

## 1. Project Overview

The Library Management System is a web application designed to simplify book management and borrowing.

Users can register, log in, browse available books, view book details, borrow books, return books, and manage their personal information.

The application consists of three main parts:

- **Frontend:** React application providing the user interface.
- **Backend:** Express REST API handling application logic and requests.
- **Database:** PostgreSQL database managed through Sequelize ORM.

---

## 2. Features

### User Management

- User registration.
- User login.
- Google authentication.
- User information management.
- Protected application routes.

### Book Management

- Browse available books.
- View individual book details.
- Display book information.
- Manage books through backend API operations.

### Borrowing Management

- Borrow books.
- View personal loans.
- Return borrowed books.
- View returned books.
- Track borrowing history.

### Technical Features

- REST API architecture.
- Zod request validation.
- Firebase authentication.
- PostgreSQL relational database.
- Sequelize models and relationships.
- Automated frontend and backend testing.
- Docker containerization.

---

## 3. Technologies

### Frontend

- React
- TypeScript
- Vite
- Axios
- Redux Toolkit
- Redux Saga
- React Router
- Firebase Authentication
- Vitest
- React Testing Library

### Backend

- Node.js
- Express.js
- TypeScript
- Sequelize ORM
- PostgreSQL
- Zod
- Firebase Admin SDK
- Vitest
- Supertest

### Development Tools

- Docker
- Docker Compose
- pgAdmin
- Git
- GitHub
- Visual Studio Code

---

## 4. Project Structure

```text
Full-Stack-Application/
│
├── backend/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   │   └── LoanRoutes/
│   ├── tests/
│   ├── server.ts
│   ├── package.json
│   ├── Dockerfile
│   └── .env.example
│
├── frontend/
│   └── project/
│       ├── src/
│       │   ├── components/
│       │   ├── pages/
│       │   ├── utilities/
│       │   ├── FirebaseConfig/
│       │   └── tests/
│       ├── package.json
│       ├── vite.config.ts
│       └── Dockerfile
│
├── docker-compose.yml
├── .env.example
└── README.md
```

---

## 5. Requirements

Before running the application, install:

- [Node.js](https://nodejs.org/)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- [Git](https://git-scm.com/)

You also need a Firebase project configured with the authentication providers used by the application.

Make sure Docker Desktop is running before starting the application.

---

## 6. Installation

Clone the repository:

```bash
git clone https://github.com/josephkhella2010/Full-Stack-Application.git
```

Navigate into the project directory:

```bash
cd Full-Stack-Application
```

Create the required environment files using the `.env.example` templates.

---

## 7. Environment Variables

The project uses environment variables to store configuration and sensitive information.

### Root `.env`

Create a `.env` file in the project root.

Example:

```env
POSTGRES_USER=user
POSTGRES_PASSWORD=your_password
POSTGRES_DB=project_db
POSTGRES_PORT=5435

PGADMIN_DEFAULT_EMAIL=your_email@example.com
PGADMIN_DEFAULT_PASSWORD=your_pgadmin_password
PGADMIN_PORT=5058

NODE_ENV=development
```

### Backend `.env`

Create `backend/.env` using `backend/.env.example`.

Configure the following values according to your backend implementation:

```env
NODE_ENV=development
PORT=5020

DB_HOST=db
DB_PORT=5432
DB_USER=user
DB_PASSWORD=your_password
DB_NAME=project_db

FIREBASE_PROJECT_ID=your_firebase_project_id
```

Add any additional Firebase Admin SDK credentials required by your backend.

### Frontend `.env`

Create the frontend environment file using the variables required by your Firebase configuration and API connection.

Example:

```env
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
VITE_FIREBASE_PROJECT_ID=your_firebase_project_id
VITE_API_URL=http://localhost:5020
```

Use the exact variable names expected by your source code.

**Security:**

- Never commit `.env` files.
- Never upload passwords or private keys to GitHub.
- Never expose Firebase service-account credentials or authentication tokens.
- Keep `.env.example` files free of real credentials.

---

## 8. Running with Docker

Docker Compose runs the frontend, backend, PostgreSQL database, and pgAdmin.

### Build and start all services

```bash
docker compose up --build
```

### Start services in the background

```bash
docker compose up -d --build
```

### Check running containers

```bash
docker compose ps
```

### View all logs

```bash
docker compose logs -f
```

### View backend logs

```bash
docker compose logs -f backend
```

### View frontend logs

```bash
docker compose logs -f frontend
```

### Stop all services

```bash
docker compose down
```

The PostgreSQL data is stored in a Docker volume to preserve database data when containers are restarted.

---

## 9. Application URLs

| Service    | URL                   |
| ---------- | --------------------- |
| Frontend   | http://localhost:3012 |
| Backend    | http://localhost:5020 |
| PostgreSQL | localhost:5435        |
| pgAdmin    | http://localhost:5058 |

For communication between Docker containers, the backend connects to PostgreSQL using hostname `db` and internal port `5432`.

---

## 10. Authentication

Firebase Authentication is used to authenticate application users.

Supported authentication methods include:

- Email and password.
- Google sign-in.

The frontend uses Firebase Authentication to sign in users and obtain Firebase ID tokens.

The backend uses Firebase Admin SDK to verify authentication tokens and protect authorized API routes.

---

## 11. Database

The application uses PostgreSQL as its relational database.

Sequelize ORM is used to define models, relationships, and database operations.

Main application resources include:

- Users
- Books
- Loans

The database relationships connect users, books, and borrowing records.

pgAdmin is available for database administration and inspection.

---

## 12. Backend API

The backend provides a REST API built with Express.js and TypeScript.

### Main API resources

| Resource       | Description                     |
| -------------- | ------------------------------- |
| Users          | User account management         |
| Books          | Book information and management |
| Loans          | Borrowing and loan management   |
| Returned Books | Returned book records           |

### API functionality

The backend supports:

- Retrieving resources.
- Creating resources.
- Updating resources.
- Deleting resources.
- Validating request bodies and parameters using Zod.
- Authentication middleware for protected routes.
- Appropriate HTTP status codes.
- Clear error responses.

### HTTP Status Codes

| Status | Meaning               |
| ------ | --------------------- |
| 200    | OK                    |
| 201    | Created               |
| 400    | Bad Request           |
| 401    | Unauthorized          |
| 404    | Not Found             |
| 500    | Internal Server Error |

For exact endpoint paths and request formats, refer to the route files inside `backend/routes/`.

---

## 13. Testing

The project uses Vitest for automated tests and Supertest for backend API testing.

### Backend tests

Run backend tests:

```bash
docker compose exec backend npm test
```

Backend tests cover API routes and server functionality.

### Frontend tests

Run frontend tests:

```bash
docker compose exec frontend npm test
```

Frontend tests use:

- Vitest
- React Testing Library
- Jest DOM
- User Event
- jsdom

Tests cover React components and user interactions.

---

## 14. GitHub Collaboration

GitHub was used throughout the development process for version control, task management, and collaboration.

### GitHub Issues

GitHub Issues were used to organize and track:

- New features.
- Bug fixes.
- Frontend development.
- Backend development.
- Testing tasks.
- Improvements.

### GitHub Projects

GitHub Projects was used to organize tasks and monitor development progress.

Tasks were managed through project stages such as:

- To do
- In progress
- Done

### Pull Requests

Pull Requests were used to review and merge code changes into the project.

### Commits

Git commits were used to record development progress and contributions.

Useful project links:

- [GitHub Repository](https://github.com/josephkhella2010/Full-Stack-Application)
- [GitHub Issues](https://github.com/josephkhella2010/Full-Stack-Application/issues)
- [GitHub Pull Requests](https://github.com/josephkhella2010/Full-Stack-Application/pulls)

---

## 15. Team Members

Add the actual team members and their responsibilities
