# Library Management System

A full-stack Library Management System developed as a final course project. The application allows users to browse books, manage their accounts, borrow books, return books, and track their borrowing history.

Built with React, TypeScript, Express.js, PostgreSQL, Sequelize, and Firebase Authentication. Docker Compose is used to run the application and database services. GitHub Actions is used for automated CI/CD workflows.

**GitHub Repository:** [Full-Stack-Application](https://github.com/josephkhella2010/Full-Stack-Application)

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Features](#2-features)
3. [Technologies](#3-technologies)
4. [Project Structure](#4-project-structure)
5. [Requirements](#5-requirements)
6. [Installation](#6-installation)
7. [Environment Variables](#7-environment-variables)
8. [Running with Docker](#8-running-with-docker)
9. [Application URLs](#9-application-urls)
10. [Authentication](#10-authentication)
11. [Database](#11-database)
12. [Backend API](#12-backend-api)
13. [Testing](#13-testing)
14. [GitHub Collaboration and CI/CD](#14-github-collaboration-and-cicd)
15. [Team Members](#15-team-members)
16. [Future Improvements](#16-future-improvements)
17. [License](#17-license)

---

## 1. Project Overview

The Library Management System is a web application designed to simplify book management and borrowing.

Users can register, log in, browse available books, view book details, borrow books, return books, manage their personal libraries, and update their personal information.

The application consists of three main parts:

- **Frontend:** React application providing the user interface.
- **Backend:** Express REST API handling application logic and requests.
- **Database:** PostgreSQL database managed through Sequelize ORM.

The application uses Firebase Authentication for user authentication and Docker Compose to manage the development environment.

---

## 2. Features

### User Management

- User registration.
- User login.
- Google authentication.
- User information management.
- Protected application routes.
- Firebase authentication.

### Book Management

- Browse available books.
- View individual book details.
- Display book information.
- Search books by title.
- Filter books by category.
- Manage books through backend API operations.

### Book Pagination

- Paginated book listing.
- Navigate between pages.
- Select the number of books displayed per page.
- Display pagination information.
- Search and filter books.
- Sort books by title.
- Sort books by date.
- Navigate to the next and previous pages.

### Personal Library

- Add books to a personal library.
- View books in a personal library.
- Remove books from a personal library.
- Manage personal book collections.

### Borrowing Management

- Borrow books.
- View personal loans.
- Return borrowed books.
- View returned books.
- Track borrowing history.
- Display borrowing and return information.

### Technical Features

- REST API architecture.
- Zod request validation.
- Firebase authentication.
- PostgreSQL relational database.
- Sequelize models and relationships.
- Redux Toolkit state management.
- Redux Saga for asynchronous operations.
- Automated frontend and backend testing.
- Docker containerization.
- GitHub Actions CI/CD workflow.
- Error handling and HTTP status codes.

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
- Jest DOM
- User Event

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

### Development and DevOps Tools

- Docker
- Docker Compose
- pgAdmin
- Git
- GitHub
- GitHub Actions
- Visual Studio Code

---

## 4. Project Structure

```text
Full-Stack-Application/
│
├── .github/
│   └── workflows/
│       └── ci-cd-pipline.yml
│
├── backend/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── tests/
│   ├── utilities/
│   ├── zodValidation/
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
│       │   ├── redux/
│       │   └── tests/
│       ├── package.json
│       ├── vite.config.ts
│       └── Dockerfile
│
├── docker-compose.yml
├── .env.example
└── README.md
```

### GitHub Actions Workflow

The `.github/workflows/ci-cd-pipline.yml` file contains the GitHub Actions workflow configuration.

GitHub Actions can automatically execute development checks when changes are pushed to the repository or when pull requests are created, according to the workflow triggers.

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

Configure the environment variables before starting the application.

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

Protected API endpoints require a valid Firebase authentication token.

Requests without a valid authentication token receive an HTTP `401 Unauthorized` response.

---

## 11. Database

The application uses PostgreSQL as its relational database.

Sequelize ORM is used to define models, relationships, and database operations.

### Main Database Models

The application contains five main Sequelize models:

| Model        | Description                                       |
| ------------ | ------------------------------------------------- |
| User         | Stores user information.                          |
| Book         | Stores book information.                          |
| UserBook     | Connects users with their personal library books. |
| Loan         | Stores borrowing records.                         |
| ReturnedBook | Stores returned book records.                     |

### Database Relationships

The models use Sequelize associations to connect users, books, personal libraries, loans, and returned book records.

Main relationships include:

- User has many UserBook records.
- Book has many UserBook records.
- User has many Loan records.
- Book has many Loan records.
- User has many ReturnedBook records.
- Book has many ReturnedBook records.

pgAdmin is available for database administration and inspection.

---

## 12. Backend API

The backend provides a REST API built with Express.js and TypeScript.

### Main API Resources

| Resource         | Description                                              |
| ---------------- | -------------------------------------------------------- |
| Users            | User account management.                                 |
| Books            | Book information and management.                         |
| Personal Library | Manage books belonging to a user's library.              |
| Loans            | Borrowing and loan management.                           |
| Returned Books   | Returned book records.                                   |
| Paginated Books  | Retrieve books using pagination, filtering, and sorting. |

### API Functionality

The backend supports:

- Retrieving resources.
- Creating resources.
- Updating resources.
- Deleting resources.
- Adding and removing books from personal libraries.
- Borrowing and returning books.
- Retrieving paginated book lists.
- Searching and filtering books.
- Sorting books by title and date.
- Validating request bodies and parameters using Zod.
- Authentication middleware for protected routes.
- Appropriate HTTP status codes.
- Clear error responses.

### Book Pagination

The paginated books API supports:

- Page selection.
- Configurable page limits.
- Title filtering.
- Category filtering.
- Sorting by title.
- Sorting by creation date.
- Pagination metadata, including total items, total pages, current page, and next/previous page information.

### Example API Endpoint

| Method | Endpoint                  | Description                                               |
| ------ | ------------------------- | --------------------------------------------------------- |
| DELETE | `/api/my-library/:bookId` | Remove a book from the logged-in user's personal library. |

For exact endpoint paths, request formats, and authentication requirements, refer to the route files inside `backend/routes/`.

### HTTP Status Codes

| Status | Meaning               |
| ------ | --------------------- |
| 200    | OK                    |
| 201    | Created               |
| 400    | Bad Request           |
| 401    | Unauthorized          |
| 404    | Not Found             |
| 500    | Internal Server Error |

---

## 13. Testing

The project uses Vitest for automated tests and Supertest for backend API testing.

### Backend Tests

Run backend tests:

```bash
docker compose exec backend npm test
```

Backend tests cover API routes and server functionality.

**Latest backend test results:**

- Test files: 19 passed.
- Tests: 118 passed.

### Frontend Tests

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

**Latest frontend test results:**

- Test files: 10 passed.
- Tests: 85 passed.

### Overall Test Results

| Test suite | Test files passed | Tests passed |
| ---------- | ----------------: | -----------: |
| Backend    |                19 |          118 |
| Frontend   |                10 |           85 |
| **Total**  |            **29** |      **203** |

All tests passed successfully in the latest test runs.

---

## 14. GitHub Collaboration and CI/CD

GitHub was used throughout the development process for version control, task management, collaboration, and automated workflows.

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

- Todo
- In Progress
- Done

### Pull Requests

Pull Requests were used to review and merge code changes into the project.

### Commits

Git commits were used to record development progress and contributions.

### GitHub Actions and CI/CD

GitHub Actions is configured through the workflow file:

```text
.github/workflows/ci-cd-pipline.yml
```

The workflow provides automation for the project's development process.

Depending on the configured triggers and jobs, GitHub Actions can:

- Run automated checks when code is pushed.
- Run checks when pull requests are created.
- Execute project tests.
- Help identify problems before merging changes.

### Useful Project Links

- [GitHub Repository](https://github.com/josephkhella2010/Full-Stack-Application)
- [GitHub Issues](https://github.com/josephkhella2010/Full-Stack-Application/issues)
- [GitHub Pull Requests](https://github.com/josephkhella2010/Full-Stack-Application/pulls)
- [GitHub Project Board](https://github.com/users/josephkhella2010/projects/10/views/1)
- [GitHub Actions](https://github.com/josephkhella2010/Full-Stack-Application/actions)

---

## 15. Team Members

The project was developed collaboratively as a group course project (Group 5).

| Team Member           | Responsibilities                                                              |
| --------------------- | ---------------------------------------------------------------------------- |
| Joseph Khella         | Backend API, database and Sequelize models, Docker and Docker Compose, CI/CD |
| Bianca Wikberg Chaves | Frontend development                                                         |
| Isak Forsberg         | Frontend development, UI and design, documentation                          |

---

## 16. Future Improvements

Possible future improvements include:

- Advanced book search.
- More filtering options.
- Improved user experience.
- Additional book recommendations.
- Enhanced borrowing history.
- Additional automated tests.
- Improved application performance.

---

## 17. License

This project was developed for educational purposes as part of a full-stack development course.
