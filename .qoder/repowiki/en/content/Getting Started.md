# Getting Started

<cite>
**Referenced Files in This Document**
- [api.py](file://api.py)
- [app.py](file://app.py)
- [requirements_api.txt](file://requirements_api.txt)
- [package.json](file://frontend/package.json)
- [vite.config.js](file://frontend/vite.config.js)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [App.jsx](file://frontend/src/App.jsx)
- [ExecutiveSummary.jsx](file://frontend/src/pages/ExecutiveSummary.jsx)
- [input_file_summary.csv](file://dashboard_data/input_file_summary.csv)
</cite>

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [System Requirements](#system-requirements)
4. [Python Virtual Environment Setup](#python-virtual-environment-setup)
5. [Backend Dependencies Installation](#backend-dependencies-installation)
6. [Frontend Dependencies Installation](#frontend-dependencies-installation)
7. [Development Server Startup](#development-server-startup)
8. [Accessing the Dashboard](#accessing-the-dashboard)
9. [Verifying Proper Installation](#verifying-proper-installation)
10. [Quick Start Examples](#quick-start-examples)
11. [Troubleshooting Guide](#troubleshooting-guide)
12. [Conclusion](#conclusion)

## Introduction
This guide helps you install and run the ATE AI Failure Intelligence Dashboard locally. It covers setting up a Python virtual environment, installing backend and frontend dependencies, starting both the FastAPI backend and the Vite frontend, and exploring the executive summary dashboard. It also includes troubleshooting tips for common setup issues.

## Project Structure
The project consists of:
- Backend: FastAPI application serving CSV datasets as JSON endpoints
- Frontend: React/Vite single-page application that consumes the backend APIs
- Data: CSV files under dashboard_data used by the backend

```mermaid
graph TB
subgraph "Backend (FastAPI)"
A["api.py<br/>REST endpoints"]
D["dashboard_data/<br/>CSV files"]
end
subgraph "Frontend (React/Vite)"
B["vite.config.js<br/>Dev server + proxy"]
C["src/api/endpoints.js<br/>API client"]
E["src/App.jsx<br/>Routing + pages"]
end
B --> |"HTTP /api/*"| A
A --> |"reads"| D
C --> |"calls"| A
E --> |"renders"| C
```

**Diagram sources**
- [api.py:1-375](file://api.py#L1-L375)
- [vite.config.js:1-19](file://frontend/vite.config.js#L1-L19)
- [endpoints.js:1-27](file://frontend/src/api/endpoints.js#L1-L27)
- [App.jsx:1-93](file://frontend/src/App.jsx#L1-L93)

**Section sources**
- [api.py:1-375](file://api.py#L1-L375)
- [vite.config.js:1-19](file://frontend/vite.config.js#L1-L19)

## System Requirements
- Python 3.8 or newer
- Node.js 18 or newer
- npm 8 or newer

## Python Virtual Environment Setup
1. Create a virtual environment:
   - On Windows: python -m venv .venv
2. Activate the virtual environment:
   - On Windows: .venv\Scripts\activate
3. Verify Python interpreter selection in your IDE or terminal matches the virtual environment.

**Section sources**
- [requirements_api.txt:1-4](file://requirements_api.txt#L1-L4)

## Backend Dependencies Installation
1. Install backend dependencies:
   - pip install -r requirements_api.txt
2. Confirm installation:
   - fastapi, uvicorn, pandas should be installed in the virtual environment.

Notes:
- The backend serves CSV files as JSON via REST endpoints.
- The backend expects CSV files under dashboard_data.

**Section sources**
- [requirements_api.txt:1-4](file://requirements_api.txt#L1-L4)
- [api.py:31-32](file://api.py#L31-L32)

## Frontend Dependencies Installation
1. Navigate to the frontend directory:
   - cd frontend
2. Install frontend dependencies:
   - npm install
3. Confirm installation:
   - React, Vite, Axios, Recharts, TailwindCSS, and related packages should be present.

**Section sources**
- [package.json:1-36](file://frontend/package.json#L1-L36)

## Development Server Startup
Start the backend and frontend servers in separate terminals.

Backend (FastAPI):
1. From the repository root, activate the Python virtual environment.
2. Run the backend:
   - uvicorn api:app --reload --port 8000
3. The backend serves:
   - REST API endpoints under /api/*
   - CORS configured for frontend origins

Frontend (Vite):
1. From the frontend directory, run:
   - npm run dev
2. Vite starts a dev server:
   - Port 5173 by default
   - Proxies /api/* requests to http://localhost:8000

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Vite as "Vite Dev Server (Port 5173)"
participant API as "FastAPI (Port 8000)"
Browser->>Vite : "GET /"
Vite-->>Browser : "Serve React app"
Browser->>Vite : "GET /api/summary"
Vite->>API : "Proxy /api/summary"
API-->>Vite : "JSON response"
Vite-->>Browser : "JSON response"
```

**Diagram sources**
- [vite.config.js:7-17](file://frontend/vite.config.js#L7-L17)
- [api.py:74-128](file://api.py#L74-L128)

**Section sources**
- [api.py:7-29](file://api.py#L7-L29)
- [vite.config.js:7-17](file://frontend/vite.config.js#L7-L17)

## Accessing the Dashboard
- Open your browser to http://localhost:5173
- The React app loads and calls backend endpoints via the Vite proxy
- The Executive Summary page is the default route

**Section sources**
- [App.jsx:64-72](file://frontend/src/App.jsx#L64-L72)

## Verifying Proper Installation
1. Health check:
   - Call http://localhost:8000/api/health
   - Expect a response indicating the data directory exists
2. Data availability:
   - Example endpoint: http://localhost:8000/api/summary
   - Should return aggregated metrics derived from CSV files
3. CSV presence:
   - Confirm dashboard_data contains expected CSV files (e.g., input_file_summary.csv)

**Section sources**
- [api.py:372-375](file://api.py#L372-L375)
- [input_file_summary.csv:1-8](file://dashboard_data/input_file_summary.csv#L1-L8)

## Quick Start Examples
Explore the Executive Summary dashboard:
- Visit http://localhost:5173
- Observe KPI cards, vector type distribution chart, and summary tables
- The page pulls data from:
  - Summary metrics: GET /api/summary
  - Input files: GET /api/input-files
  - Parser capabilities: GET /api/parser-capabilities
  - AI model summary: GET /api/ai/model-summary
  - STIL vectors (sample): GET /api/stil/vectors

Navigate to other analysis modules:
- SPF Structure: http://localhost:5173/spf
- STIL Analysis: http://localhost:5173/stil
- WGL Analysis: http://localhost:5173/wgl
- Failure Localization: http://localhost:5173/failures
- AI Anomaly Intelligence: http://localhost:5173/ai-anomaly
- Privacy & Learning: http://localhost:5173/privacy
- Optimized Test Recommendation: http://localhost:5173/recommendations
- Raw Data Explorer: http://localhost:5173/raw

**Section sources**
- [ExecutiveSummary.jsx:78-82](file://frontend/src/pages/ExecutiveSummary.jsx#L78-L82)
- [App.jsx:64-72](file://frontend/src/App.jsx#L64-L72)
- [endpoints.js:7-25](file://frontend/src/api/endpoints.js#L7-L25)

## Troubleshooting Guide
Common issues and resolutions:

- Port conflicts
  - Backend port 8000 in use:
    - Stop the conflicting process or change the port in the uvicorn command
  - Frontend port 5173 in use:
    - Change dev server port in vite.config.js or kill the conflicting process

- CORS errors in the browser console
  - Ensure the backend allows the frontend origin (http://localhost:5173)
  - The backend middleware configuration includes common dev origins

- Missing or empty data
  - Confirm CSV files exist under dashboard_data
  - Verify the backend can read the CSV files and replace NaN/Inf appropriately

- API proxy not working
  - Confirm Vite proxy targets http://localhost:8000
  - Ensure the backend is running before the frontend

- Dependency resolution problems
  - Backend:
    - Reinstall with: pip install -r requirements_api.txt
  - Frontend:
    - Clear node_modules and reinstall: rm -rf node_modules && npm install

- React app not loading routes
  - Ensure React Router routes match the actual paths defined in App.jsx

**Section sources**
- [api.py:23-29](file://api.py#L23-L29)
- [vite.config.js:7-17](file://frontend/vite.config.js#L7-L17)
- [requirements_api.txt:1-4](file://requirements_api.txt#L1-L4)
- [App.jsx:64-72](file://frontend/src/App.jsx#L64-L72)

## Conclusion
You now have the ATE AI Failure Intelligence Dashboard running locally. The backend exposes REST endpoints backed by CSV data, and the frontend consumes these endpoints through a Vite-managed development server with automatic proxying. Use the Executive Summary page as your starting point, then navigate to specialized analysis modules. If you encounter issues, refer to the troubleshooting section to resolve port conflicts, CORS, and dependency problems.