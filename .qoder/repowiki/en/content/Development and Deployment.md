# Development and Deployment

<cite>
**Referenced Files in This Document**
- [api.py](file://api.py)
- [app.py](file://app.py)
- [requirements_api.txt](file://requirements_api.txt)
- [package.json](file://frontend/package.json)
- [vite.config.js](file://frontend/vite.config.js)
- [src/api/index.js](file://frontend/src/api/index.js)
- [tailwind.config.js](file://frontend/tailwind.config.js)
- [eslint.config.js](file://frontend/eslint.config.js)
- [postcss.config.js](file://frontend/postcss.config.js)
- [src/App.jsx](file://frontend/src/App.jsx)
- [src/pages/ExecutiveSummary.jsx](file://frontend/src/pages/ExecutiveSummary.jsx)
- [src/pages/AIAnomalyIntelligence.jsx](file://frontend/src/pages/AIAnomalyIntelligence.jsx)
</cite>

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Detailed Component Analysis](#detailed-component-analysis)
6. [Dependency Analysis](#dependency-analysis)
7. [Performance Considerations](#performance-considerations)
8. [Troubleshooting Guide](#troubleshooting-guide)
9. [Conclusion](#conclusion)
10. [Appendices](#appendices)

## Introduction
This document provides end-to-end development and deployment guidance for the ATE AI Failure Intelligence Dashboard. It covers setting up the development environment, building and running the frontend and backend, configuring hot reloading and debugging, deploying to production with static asset serving and reverse proxy, managing environment variables, and establishing CI/CD, testing, and release practices. It also includes scalability, monitoring, logging, maintenance, troubleshooting, performance tuning, and operational best practices.

## Project Structure
The project consists of:
- A FastAPI backend that serves CSV datasets as JSON endpoints and exposes health checks.
- A React-based frontend built with Vite, TailwindCSS, and Recharts, communicating with the backend via a proxied API client.
- A Streamlit app that remains functional and untouched alongside the FastAPI backend.

```mermaid
graph TB
subgraph "Frontend (React/Vite)"
FE_App["App.jsx"]
FE_Routes["Routes + Lazy Pages"]
FE_API["Axios Instance (/api)"]
FE_Config["Vite Config<br/>Proxy /api → http://localhost:8000"]
end
subgraph "Backend (FastAPI)"
BE_API["api.py<br/>Endpoints + Health"]
BE_Data["dashboard_data/<CSV>"]
end
Browser["Browser"] --> FE_App
FE_App --> FE_Routes
FE_Routes --> FE_API
FE_API --> FE_Config
FE_Config --> BE_API
BE_API --> BE_Data
```

**Diagram sources**
- [src/App.jsx:56-92](file://frontend/src/App.jsx#L56-L92)
- [src/api/index.js:1-13](file://frontend/src/api/index.js#L1-L13)
- [vite.config.js:1-19](file://frontend/vite.config.js#L1-L19)
- [api.py:16-375](file://api.py#L16-L375)

**Section sources**
- [api.py:16-375](file://api.py#L16-L375)
- [app.py:1-377](file://app.py#L1-L377)
- [package.json:1-36](file://frontend/package.json#L1-L36)
- [vite.config.js:1-19](file://frontend/vite.config.js#L1-L19)
- [src/api/index.js:1-13](file://frontend/src/api/index.js#L1-L13)

## Core Components
- Backend API (FastAPI): Provides REST endpoints for datasets, aggregated summaries, and health checks. It loads CSV files from a dedicated data directory, sanitizes data for JSON serialization, and applies CORS for local development and production builds.
- Frontend (React/Vite): A single-page application with route-based lazy loading, a global API client configured to proxy all /api requests to the backend, and a responsive UI styled with TailwindCSS and animations powered by Framer Motion.
- Streamlit App: A separate standalone dashboard that reads the same CSV data and remains runnable independently.

Key runtime behaviors:
- Backend runs on port 8000 by default and exposes a /api/health endpoint for readiness checks.
- Frontend runs on port 5173 with a proxy that forwards /api/* to the backend.
- The API client base URL is set to "/api" to leverage the Vite proxy during development.

**Section sources**
- [api.py:16-375](file://api.py#L16-L375)
- [src/api/index.js:1-13](file://frontend/src/api/index.js#L1-L13)
- [vite.config.js:7-18](file://frontend/vite.config.js#L7-L18)
- [app.py:1-377](file://app.py#L1-L377)

## Architecture Overview
The system follows a classic frontend-backend split:
- The frontend is a static site built by Vite and served by Vite’s dev server during development.
- In production, the built frontend is served statically by a reverse proxy or web server.
- The backend is a FastAPI application that serves CSV-backed JSON APIs and health checks.

```mermaid
graph TB
Client["Browser"] --> Proxy["Reverse Proxy / Web Server"]
Proxy --> FE_Build["Static Frontend Build"]
Proxy --> BE_Uvicorn["Uvicorn (FastAPI)"]
subgraph "Frontend Build"
FE_Build
end
subgraph "Backend"
BE_Uvicorn
end
```

**Diagram sources**
- [vite.config.js:7-18](file://frontend/vite.config.js#L7-L18)
- [api.py:372-375](file://api.py#L372-L375)

## Detailed Component Analysis

### Backend API (FastAPI)
Responsibilities:
- Serve CSV-backed datasets as paginated JSON.
- Aggregate KPI metrics for the executive summary.
- Provide generic raw dataset access and dataset metadata listing.
- Expose a health endpoint indicating data directory availability.

Implementation highlights:
- CORS allows the React dev server and production origins.
- CSV loading with robust NaN/Inf replacement for JSON safety.
- Pagination helpers and aggregation utilities for charts and summaries.
- Centralized dataset mapping for raw dataset access.

```mermaid
sequenceDiagram
participant FE as "Frontend"
participant API as "FastAPI"
participant FS as "dashboard_data"
FE->>API : GET /api/summary
API->>FS : load CSVs
FS-->>API : DataFrames
API->>API : compute aggregates
API-->>FE : JSON {kpi metrics}
FE->>API : GET /api/raw/{dataset_key}?limit&offset
API->>FS : load CSV by key
FS-->>API : DataFrame
API-->>FE : JSON {columns,total,data}
```

**Diagram sources**
- [api.py:74-128](file://api.py#L74-L128)
- [api.py:341-357](file://api.py#L341-L357)

**Section sources**
- [api.py:16-375](file://api.py#L16-L375)

### Frontend Application (React/Vite)
Responsibilities:
- Provide a responsive dashboard with route-based lazy-loaded pages.
- Fetch data from the backend via a centralized Axios instance.
- Render charts and tables using Recharts and custom components.
- Use TailwindCSS for styling and animations.

Key configurations:
- Vite dev server on port 5173 with proxy for /api to backend.
- Axios base URL set to "/api" to leverage proxy.
- Tailwind content scanning and theme customization.
- ESLint flat config and PostCSS pipeline.

```mermaid
flowchart TD
Start(["User opens /"]) --> LoadHome["Lazy load ExecutiveSummary"]
LoadHome --> FetchKPI["useApiData(fetchSummary)"]
FetchKPI --> ProxyCall["Axios baseURL='/api'"]
ProxyCall --> ViteProxy["Vite proxy /api → http://localhost:8000"]
ViteProxy --> FastAPI["FastAPI /api/summary"]
FastAPI --> Render["Render metrics + charts"]
```

**Diagram sources**
- [src/App.jsx:56-92](file://frontend/src/App.jsx#L56-L92)
- [src/pages/ExecutiveSummary.jsx:77-227](file://frontend/src/pages/ExecutiveSummary.jsx#L77-L227)
- [src/api/index.js:6-10](file://frontend/src/api/index.js#L6-L10)
- [vite.config.js:7-18](file://frontend/vite.config.js#L7-L18)
- [api.py:74-128](file://api.py#L74-L128)

**Section sources**
- [src/App.jsx:1-93](file://frontend/src/App.jsx#L1-L93)
- [src/pages/ExecutiveSummary.jsx:1-228](file://frontend/src/pages/ExecutiveSummary.jsx#L1-L228)
- [src/pages/AIAnomalyIntelligence.jsx:1-199](file://frontend/src/pages/AIAnomalyIntelligence.jsx#L1-L199)
- [src/api/index.js:1-13](file://frontend/src/api/index.js#L1-L13)
- [vite.config.js:1-19](file://frontend/vite.config.js#L1-L19)
- [tailwind.config.js:1-83](file://frontend/tailwind.config.js#L1-L83)
- [eslint.config.js:1-22](file://frontend/eslint.config.js#L1-L22)
- [postcss.config.js:1-7](file://frontend/postcss.config.js#L1-L7)

### Streamlit App (Separate)
The Streamlit app remains fully functional and independent of the FastAPI backend. It loads the same CSV files and renders a traditional dashboard with interactive widgets.

**Section sources**
- [app.py:1-377](file://app.py#L1-L377)

## Dependency Analysis
External dependencies and their roles:
- Backend: FastAPI, Uvicorn, Pandas.
- Frontend: React, React Router, Axios, Recharts, TailwindCSS, PostCSS, ESLint, Vite.

```mermaid
graph LR
subgraph "Backend"
FastAPI["fastapi"]
Uvicorn["uvicorn[standard]"]
Pandas["pandas"]
end
subgraph "Frontend"
React["react"]
Router["react-router-dom"]
Axios["axios"]
Charts["recharts"]
Tailwind["tailwindcss"]
Vite["vite"]
ESLint["eslint"]
end
```

**Diagram sources**
- [requirements_api.txt:1-4](file://requirements_api.txt#L1-L4)
- [package.json:12-34](file://frontend/package.json#L12-L34)

**Section sources**
- [requirements_api.txt:1-4](file://requirements_api.txt#L1-L4)
- [package.json:1-36](file://frontend/package.json#L1-L36)

## Performance Considerations
- Backend pagination: Use limit and offset parameters on endpoints that support them to avoid large payloads.
- Frontend lazy loading: Keep initial bundle sizes small by lazy-loading routes.
- Chart rendering: Prefer streaming data and capped chart samples (as seen in pages) to reduce DOM and reflow costs.
- Data sanitization: Backend replaces NaN/Inf to prevent serialization errors and reduce client-side handling overhead.
- Static build: Build the frontend once and serve via a reverse proxy for production to minimize CPU overhead.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common development issues:
- Backend not reachable from frontend:
  - Verify Vite proxy target matches the backend port.
  - Confirm CORS origins include localhost:5173.
- Missing data directory:
  - Health endpoint indicates data directory existence; ensure dashboard_data exists and is readable.
- CSV parsing errors:
  - Backend replaces invalid numeric values; confirm CSV integrity and column names align with expectations.

Common deployment issues:
- Reverse proxy not forwarding /api:
  - Ensure the proxy forwards /api/* to the backend service.
- Static assets not loading:
  - Build the frontend and serve the dist directory via the reverse proxy.
- Port conflicts:
  - Adjust Vite dev server port or backend port as needed.

Operational best practices:
- Enable health checks in production and monitor uptime.
- Log slow endpoints and large response sizes.
- Set timeouts and limits on the reverse proxy to protect the backend.

**Section sources**
- [vite.config.js:7-18](file://frontend/vite.config.js#L7-L18)
- [api.py:22-29](file://api.py#L22-L29)
- [api.py:372-375](file://api.py#L372-L375)

## Conclusion
The ATE AI Failure Intelligence Dashboard combines a FastAPI backend and a modern React frontend. By following the development and deployment steps outlined here—setting up environments, building and running both parts, configuring proxies and CORS, and preparing for production—you can reliably develop, test, and operate the system at scale.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Development Environment Setup
- Python virtual environment:
  - Create and activate a virtual environment appropriate for your platform.
  - Install backend dependencies from the requirements file.
- Node.js environment:
  - Install Node.js and npm.
  - Install frontend dependencies using the package manager.
- IDE recommendations:
  - Use a modern IDE with Python and JavaScript/TypeScript support.
  - Configure ESLint and Prettier integrations for frontend code quality.

**Section sources**
- [requirements_api.txt:1-4](file://requirements_api.txt#L1-L4)
- [package.json:1-36](file://frontend/package.json#L1-L36)

### Build and Run
- Backend:
  - Start the backend with the documented command to enable hot reload on port 8000.
- Frontend:
  - Start the Vite dev server; it listens on port 5173 and proxies /api to the backend.
- Combined workflow:
  - Keep both servers running during development; the frontend will automatically proxy API calls.

**Section sources**
- [api.py:7-8](file://api.py#L7-L8)
- [vite.config.js:7-18](file://frontend/vite.config.js#L7-L18)
- [src/api/index.js:6-10](file://frontend/src/api/index.js#L6-L10)

### Debugging Strategies
- Backend:
  - Use the health endpoint to verify readiness.
  - Add logging around CSV loading and aggregation for visibility.
- Frontend:
  - Inspect network tab for /api requests and proxy behavior.
  - Use React DevTools and browser console for component-level debugging.

**Section sources**
- [api.py:372-375](file://api.py#L372-L375)
- [vite.config.js:7-18](file://frontend/vite.config.js#L7-L18)

### Production Deployment
- Static asset serving:
  - Build the frontend and serve the dist directory via a reverse proxy or web server.
- API deployment:
  - Run the backend behind Uvicorn with appropriate workers and timeouts.
- Reverse proxy configuration:
  - Forward /api/* to the backend service and serve static assets from the dist directory.
- Environment variables:
  - Externalize configuration such as data directory path and CORS origins via environment variables.

**Section sources**
- [vite.config.js:7-18](file://frontend/vite.config.js#L7-L18)
- [api.py:16-375](file://api.py#L16-L375)

### CI/CD Pipeline, Testing, and Releases
- CI/CD:
  - Automate linting, building, and testing in pipelines.
  - Build and push container images for backend and frontend.
- Automated testing:
  - Add unit tests for frontend data fetching and backend CSV processing.
- Release management:
  - Tag releases and maintain a changelog; automate artifact publication.

[No sources needed since this section provides general guidance]

### Scalability, Monitoring, Logging, and Maintenance
- Scalability:
  - Scale Uvicorn workers horizontally behind a reverse proxy.
  - Cache frequently accessed datasets or add caching layers.
- Monitoring:
  - Expose metrics and health endpoints; integrate with monitoring systems.
- Logging:
  - Configure structured logs for both backend and reverse proxy.
- Maintenance:
  - Regularly update dependencies and validate CSV schema compatibility.

[No sources needed since this section provides general guidance]