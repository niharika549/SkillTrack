
# SkillTrack – Learning and Skill Development Platform

A full-stack learning platform designed to help users explore structured learning paths, study technical topics, take quizzes, and track their learning progress.

## Overview

SkillTrack provides an organized learning experience through multiple technical learning paths. Users can explore topics, complete quizzes, and monitor their progress.

## Key Features

- User registration and login
- Multiple technical learning paths
- Structured topics and lessons
- Interactive quizzes
- Topic completion tracking
- Personal learning progress
- Progress tracking across user accounts

## Technology Stack

### Frontend
- React
- Vite
- JavaScript
- CSS

### Backend
- Python
- Django
- Django REST Framework

### Database
- SQLite for local development
- PostgreSQL for deployment, if configured

## Project Structure

```text
SkillTrack/
├── frontend/
│   ├── src/
│   └── package.json
├── backend/
│   ├── config/
│   ├── accounts/
│   └── manage.py
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/niharika549/SkillTrack.git
cd SkillTrack
```

### 2. Start the Frontend

```bash
cd frontend
npm install
npm run dev
```

### 3. Start the Backend

Open another terminal:

```bash
cd backend
python -m venv venv
```

Activate the virtual environment and install the dependencies from the backend requirements file.

Run migrations:

```bash
python manage.py migrate
```

Start the Django server:

```bash
python manage.py runserver
```

## Project Purpose

To make technical learning more organized, interactive, and trackable through a simple full-stack application.

## Author

**Niharika Kuraku**

- GitHub: https://github.com/niharika549
- LinkedIn: https://linkedin.com/in/niharika-kuraku-6903b0386
