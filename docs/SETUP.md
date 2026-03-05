# Setup Guide

## Prerequisites

- Node.js 18+ (frontend)
- Python 3.10+ (backend)
- npm or yarn (frontend dependencies)
- pip (backend dependencies)

## Quick Start (Docker)

1. Build and start:
```bash
docker-compose up --build
```

2. Access:
- Frontend: http://localhost:3000
- Backend: http://localhost:8000
- API Docs: http://localhost:8000/docs

## Local Setup (No Docker)

### Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Project Structure

```
scientific-calculator/
├── backend/
│   ├── main.py          # FastAPI app
│   ├── models.py        # Data models
│   ├── calculator.py    # Operations logic
│   └── requirements.txt
├── frontend/
│   ├── pages/
│   ├── components/
│   └── package.json
├── docs/
│   ├── API.md           # API documentation
│   └── SETUP.md         # Setup guide
├── Dockerfile
├── docker-compose.yml
└── README.md
```