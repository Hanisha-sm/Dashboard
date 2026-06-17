# ATE AI Dashboard

This repository contains the ATE AI semiconductor analytics dashboard.

## Project Structure

- `api.py` — FastAPI backend serving dashboard data
- `app.py` — Streamlit dashboard (optional)
- `dashboard_data/` — data CSV files used by the application
- `frontend/` — React + Vite frontend application
- `requirements_api.txt` — Python backend dependencies

## Run Backend

```bash
python -m venv .venv
.\.venv\Scripts\activate
pip install -r requirements_api.txt
python -m uvicorn api:app --reload --port 8000
```

## Run Frontend

```bash
cd frontend
npm install
npm run dev -- --host --port 5174
```

## Notes

- `frontend/node_modules/` and `frontend/dist/` are excluded by `.gitignore`
- `__pycache__/`, `.ipynb_checkpoints/`, and temporary session files are removed
- The frontend is configured to proxy `/api` requests to `http://localhost:8000`

## GitHub Push

This environment does not have a working Git client installed,
so I prepared the repo and `.gitignore`, but the final push must be done
from a machine with Git installed.

```bash
git init
git add .
git commit -m "Initial dashboard project"
git remote add origin https://github.com/Hanisha-sm/Dashboard.git
git branch -M main
git push -u origin main
```
