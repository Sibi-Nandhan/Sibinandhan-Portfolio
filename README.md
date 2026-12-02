# Sibinandhan Rajkumar — Personal Portfolio

A full-stack personal portfolio website built to showcase my background, technical interests, projects and experience.

## Overview

This portfolio combines a modern React frontend with a Node.js and Express backend, supported by a PostgreSQL database.

Visitors can explore my profile, view projects retrieved from the database and contact me through a functional contact form.

## Tech Stack

**Frontend**
- React
- Vite
- HTML
- CSS
- JavaScript

**Backend**
- Node.js
- Express.js
- REST API

**Database**
- PostgreSQL

## Features

- Responsive design for desktop, tablet and mobile.
- Personal introduction and profile sections.
- Projects dynamically retrieved from PostgreSQL.
- Functional contact form.
- Contact messages stored in PostgreSQL.
- REST API integration between frontend and backend.
- Modern dark navy and gold visual theme.

## Project Structure

```text
Portfolio-ThiranEx/
│
├── backend/
│   ├── db.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── index.html
│
├── docs/
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- PostgreSQL
- A code editor such as Visual Studio Code

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd Portfolio-ThiranEx
```

### 2. Set up the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=portfolio_db
DB_USER=postgres
DB_PASSWORD=YOUR_POSTGRES_PASSWORD
```

Create the PostgreSQL database and required tables before starting the backend.

Start the backend:

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 3. Set up the frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local frontend URL displayed in your terminal, usually:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Backend health check |
| GET | `/api/test-db` | Test database connection |
| GET | `/api/projects` | Retrieve portfolio projects |
| POST | `/api/contact` | Save contact form messages |

## Database

The application uses PostgreSQL with two main tables:

- `projects` — Stores portfolio project information.
- `contact_messages` — Stores messages submitted through the contact form.

## Future Improvements

- Deploy the frontend and backend.
- Connect a hosted PostgreSQL database.
- Add further projects and portfolio updates.
- Improve contact form security and validation.

## Author

**Sibinandhan Rajkumar**

B.Tech — Information Technology

India

---

*Built with curiosity, creativity and a passion for technology.*