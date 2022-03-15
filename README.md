# Task Management App

A full stack task management application built with React, TypeScript, Node.js, and PostgreSQL.

## Tech Stack
- **Frontend:** React, TypeScript, Tailwind CSS
- **Backend:** Node.js, Express.js, REST API
- **Database:** PostgreSQL
- **DevOps:** Docker, Docker Compose

## Features
- Create, update, and delete tasks
- Filter tasks by status and priority
- Full CRUD REST API
- Containerized with Docker

## Quick Start
```bash
docker-compose up --build
# App runs at http://localhost:3000
```

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/tasks | Get all tasks |
| POST | /api/tasks | Create task |
| PUT | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |
