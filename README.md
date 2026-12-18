# LLM-RAG-HRMS

Human Resource Management System powered by LLM and Retrieval-Augmented Generation (RAG).

## Architecture

- `backend/` — FastAPI + SQLAlchemy backend
  - `app/main.py` — FastAPI app, CORS middleware, router registration
  - `app/core/config.py` — environment-based settings (`.env`)
  - `app/db/session.py` — database engine, session, declarative base
  - `app/api/routes/` — API endpoints (`/api/health`)
- `frontend/` — Vite + React (JavaScript) frontend
  - `src/App.jsx` — calls `/api/health` and displays backend status

## Backend setup

```powershell
cd backend
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
uvicorn app.main:app --reload
```

- API: http://localhost:8000
- Swagger docs: http://localhost:8000/docs
- Health: http://localhost:8000/api/health

## Frontend setup

```powershell
cd frontend
npm install
Copy-Item .env.example .env
npm run dev
```

- App: http://localhost:5173

## Environment variables

- `backend/.env` — `DATABASE_URL`, `BACKEND_CORS_ORIGINS`, `SECRET_KEY`, `OPENAI_API_KEY`, `LLM_MODEL`, `EMBEDDING_MODEL`, `VECTOR_STORE_URL`
- `frontend/.env` — `VITE_API_URL` (defaults to `http://localhost:8000/api`)

Real `.env` files are gitignored; update `.env.example` when adding new variables.

## Phase 1 checklist

- [x] React and FastAPI projects
- [x] Python virtual environment (`backend/.venv`)
- [x] Dependencies installed
- [x] CORS configured
- [x] `.env` for API keys and database credentials
- [x] Frontend-backend communication tested (`/api/health`)
