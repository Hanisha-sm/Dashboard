# Getting Started

<cite>
**Referenced Files in This Document**
- [requirements_api.txt](file://requirements_api.txt)
- [api.py](file://api.py)
- [vite.config.js](file://frontend/vite.config.js)
- [package.json](file://frontend/package.json)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [App.jsx](file://frontend/src/App.jsx)
- [ExecutiveSummary.jsx](file://frontend/src/pages/ExecutiveSummary.jsx)
- [ai_enriched_failures.csv](file://dashboard_data/ai_enriched_failures.csv)
</cite>

## Table of Contents
1. [Introduction](#introduction)
2. [System Requirements](#system-requirements)
3. [Installation](#installation)
4. [Development Setup](#development-setup)
5. [Initial Configuration](#initial-configuration)
6. [Basic Usage](#basic-usage)
7. [Quick Start Examples](#quick-start-examples)
8. [Architecture Overview](#architecture-overview)
9. [Troubleshooting](#troubleshooting)
10. [Conclusion](#conclusion)

## Introduction
This guide helps you install, configure, and run the ATE AI Failure Intelligence Dashboard locally. It covers:
- Setting up the Python backend with FastAPI
- Installing frontend dependencies with Node.js and npm
- Starting the development servers for both backend and frontend
- Verifying API endpoints and validating data loading
- Navigating the executive summary and analysis modules
- Troubleshooting common setup issues

## System Requirements
- Python 3.8+ for the backend
- Node.js 18+ and npm for the frontend
- At least 4 GB RAM recommended for smooth operation during data loading
- Port availability: 8000 (backend), 5173 (frontend)

## Installation

### Backend: Python Environment and Dependencies
1. Create a virtual environment:
   - Windows: python -m venv .venv
   - Activate it: .venv\Scripts\Activate.ps1 (PowerShell) or .venv\Scripts\activate.bat (Command Prompt)
2. Install backend dependencies:
   - pip install -r requirements_api.txt

**Section sources**
- [requirements_api.txt:1-4](file://requirements_api.txt#L1-L4)

### Frontend: Node.js and npm Packages
1. Navigate to the frontend directory:
   - cd frontend
2. Install dependencies:
   - npm install

**Section sources**
- [package.json:1-36](file://frontend/package.json#L1-L36)

## Development Setup

### Start the Backend (FastAPI)
- Run the server with hot reload:
  - uvicorn api:app --reload --port 8000
- The server serves:
  - REST API endpoints under /api
  - CORS configured for the frontend development server

**Section sources**
- [api.py:6-8](file://api.py#L6-L8)
- [api.py:22-29](file://api.py#L22-L29)

### Start the Frontend (Vite)
- From the frontend directory, run:
  - npm run dev
- The development server starts at http://localhost:5173
- Vite proxies API calls from /api to the backend at http://localhost:8000

**Section sources**
- [package.json:6-11](file://frontend/package.json#L6-L11)
- [vite.config.js:7-18](file://frontend/vite.config.js#L7-L18)

## Initial Configuration

### Verify API Endpoints
- Confirm the backend is reachable:
  - GET http://localhost:8000/api/health
  - Expected response includes a status field and data directory existence
- List available datasets:
  - GET http://localhost:8000/api/datasets

**Section sources**
- [api.py:372-375](file://api.py#L372-L375)
- [api.py:360-367](file://api.py#L360-L367)

### Validate Data Loading
- Access the executive summary endpoint:
  - GET http://localhost:8000/api/summary
- Confirm the frontend can fetch summary data:
  - The frontend calls /api/summary via the proxy at http://localhost:5173

**Section sources**
- [api.py:74-128](file://api.py#L74-L128)
- [endpoints.js:7](file://frontend/src/api/endpoints.js#L7)

### CORS Configuration
- The backend allows origins for:
  - http://localhost:5173
  - http://localhost:4173
  - http://localhost:3000
- If you use a different frontend port, add it to the allow_origins list in the backend middleware.

**Section sources**
- [api.py:22-29](file://api.py#L22-L29)

## Basic Usage

### Access the Executive Summary Dashboard
- Open http://localhost:5173 in your browser
- The homepage displays aggregated metrics and charts derived from the backend API

**Section sources**
- [App.jsx:64](file://frontend/src/App.jsx#L64)
- [ExecutiveSummary.jsx:77-84](file://frontend/src/pages/ExecutiveSummary.jsx#L77-L84)

### Navigate to Analysis Modules
- Use the sidebar navigation in the frontend to switch between:
  - SPF Structure
  - STIL Analysis
  - WGL Analysis
  - Failure Localization
  - AI Anomaly Intelligence
  - Privacy & Learning
  - Optimized Test Recommendation
  - Raw Data Explorer

**Section sources**
- [App.jsx:65-72](file://frontend/src/App.jsx#L65-L72)

### Data Loading Behavior
- The frontend uses a generic hook to fetch data:
  - Automatic retry-on-failure
  - Loading and error states are handled centrally

**Section sources**
- [useApiData.js:18-46](file://frontend/src/hooks/useApiData.js#L18-L46)

## Quick Start Examples

### Example 1: Executive Summary Metrics
- Steps:
  - Start backend and frontend
  - Visit http://localhost:5173
  - Observe KPI cards and charts powered by /api/summary
- Expected outcome:
  - Displays counts for STIL vectors, WGL vectors, SPF flops, and AI recommendations

**Section sources**
- [api.py:74-128](file://api.py#L74-L128)
- [ExecutiveSummary.jsx:86-95](file://frontend/src/pages/ExecutiveSummary.jsx#L86-L95)

### Example 2: Failure Localization
- Steps:
  - Navigate to the Failure Localization module
  - Review SPF-based flop localization and STIL channel-level localization
- Expected outcome:
  - Tables and charts showing failure hotspots and estimated locations

**Section sources**
- [App.jsx:68](file://frontend/src/App.jsx#L68)
- [api.py:157-161](file://api.py#L157-L161)
- [api.py:200-214](file://api.py#L200-L214)

### Example 3: Recommendation Analysis
- Steps:
  - Go to Optimized Test Recommendation
  - View final recommendations and their priority scores
- Expected outcome:
  - Bar chart of AI-enhanced priority scores by pattern

**Section sources**
- [App.jsx:71](file://frontend/src/App.jsx#L71)
- [api.py:287-302](file://api.py#L287-L302)

## Architecture Overview

```mermaid
graph TB
Browser["Browser<br/>http://localhost:5173"] --> Vite["Vite Dev Server<br/>Proxy /api → http://localhost:8000"]
Vite --> FastAPI["FastAPI Backend<br/>/api/* endpoints"]
FastAPI --> CSV["CSV Data Files<br/>dashboard_data/*.csv"]
FastAPI --> Pandas["Pandas<br/>DataFrame processing"]
```

**Diagram sources**
- [vite.config.js:9-16](file://frontend/vite.config.js#L9-L16)
- [api.py:32](file://api.py#L32)
- [ai_enriched_failures.csv:1-5](file://dashboard_data/ai_enriched_failures.csv#L1-L5)

## Troubleshooting

### Port Conflicts
- Backend port 8000:
  - Stop any process using port 8000 or start with a different port
  - Update the backend startup command accordingly
- Frontend port 5173:
  - Change the port in vite.config.js if needed

**Section sources**
- [vite.config.js:8](file://frontend/vite.config.js#L8)
- [api.py:7](file://api.py#L7)

### Missing Dependencies
- Backend:
  - Reinstall dependencies from requirements_api.txt
- Frontend:
  - Run npm install again in the frontend directory

**Section sources**
- [requirements_api.txt:1-4](file://requirements_api.txt#L1-L4)
- [package.json:12-34](file://frontend/package.json#L12-L34)

### CORS Errors
- Symptom:
  - Frontend requests to /api fail with CORS errors
- Fix:
  - Add your frontend origin to allow_origins in the backend middleware

**Section sources**
- [api.py:22-29](file://api.py#L22-L29)

### Data Not Loading
- Verify:
  - Backend health endpoint responds
  - CSV files exist in dashboard_data
  - Frontend proxy targets the correct backend URL
- Retry:
  - Refresh the browser tab
  - Check network tab for failed requests

**Section sources**
- [api.py:372-375](file://api.py#L372-L375)
- [vite.config.js:11-12](file://frontend/vite.config.js#L11-L12)

## Conclusion
You now have the ATE AI Failure Intelligence Dashboard running locally. Use the executive summary as your starting point, explore analysis modules, and leverage the recommendation engine for actionable insights. If issues arise, refer to the troubleshooting section to resolve environment-specific problems.