# Technology Stack

<cite>
**Referenced Files in This Document**
- [package.json](file://ate--ai-ver-1-main/frontend/package.json)
- [vite.config.js](file://ate--ai-ver-1-main/frontend/vite.config.js)
- [tailwind.config.js](file://ate--ai-ver-1-main/frontend/tailwind.config.js)
- [postcss.config.js](file://ate--ai-ver-1-main/frontend/postcss.config.js)
- [eslint.config.js](file://ate--ai-ver-1-main/frontend/eslint.config.js)
- [requirements_api.txt](file://ate--ai-ver-1-main/requirements_api.txt)
- [api.py](file://ate--ai-ver-1-main/api.py)
- [app.py](file://ate--ai-ver-1-main/app.py)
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
This document describes the technology stack powering the ATE AI Failure Intelligence Dashboard. It covers the frontend (React 19, Vite, Tailwind CSS, Recharts), the backend (FastAPI, Uvicorn, pandas), developer tools (ESLint, PostCSS, Git), and deployment architecture. It also explains technology choices tailored for semiconductor testing analytics, including performance optimization, real-time-like data visualization, and scalable API design. Version compatibility and dependency management strategies are included, along with development environment setup instructions.

## Project Structure
The project is organized into:
- Frontend: React 19 single-page application built with Vite, styled with Tailwind CSS, linted with ESLint, and transpiled via PostCSS.
- Backend: FastAPI REST service exposing CSV-backed endpoints, served by Uvicorn.
- Data: CSV datasets under a shared directory consumed by both the Streamlit prototype and the FastAPI backend.
- Development: Git for version control, with scripts for dev, build, and preview.

```mermaid
graph TB
subgraph "Frontend (React 19)"
Vite["Vite Dev Server<br/>Port 5173"]
React["React 19 Runtime"]
Tailwind["Tailwind CSS"]
ESLint["ESLint"]
end
subgraph "Backend (FastAPI)"
FastAPI["FastAPI App"]
Uvicorn["Uvicorn ASGI Server"]
Pandas["pandas CSV Processing"]
end
subgraph "Data"
CSV["CSV Files<br/>dashboard_data/"]
end
Browser["Browser"] --> Vite
Vite --> React
Vite --> Tailwind
Vite --> ESLint
Vite --> FastAPI
FastAPI --> Pandas
Pandas --> CSV
Uvicorn --> FastAPI
```

**Diagram sources**
- [vite.config.js:1-19](file://ate--ai-ver-1-main/frontend/vite.config.js#L1-L19)
- [package.json:12-34](file://ate--ai-ver-1-main/frontend/package.json#L12-L34)
- [tailwind.config.js:1-83](file://ate--ai-ver-1-main/frontend/tailwind.config.js#L1-L83)
- [eslint.config.js:1-22](file://ate--ai-ver-1-main/frontend/eslint.config.js#L1-L22)
- [requirements_api.txt:1-4](file://ate--ai-ver-1-main/requirements_api.txt#L1-L4)
- [api.py:10-32](file://ate--ai-ver-1-main/api.py#L10-L32)

**Section sources**
- [package.json:1-36](file://ate--ai-ver-1-main/frontend/package.json#L1-L36)
- [vite.config.js:1-19](file://ate--ai-ver-1-main/frontend/vite.config.js#L1-L19)
- [tailwind.config.js:1-83](file://ate--ai-ver-1-main/frontend/tailwind.config.js#L1-L83)
- [postcss.config.js:1-7](file://ate--ai-ver-1-main/frontend/postcss.config.js#L1-L7)
- [eslint.config.js:1-22](file://ate--ai-ver-1-main/frontend/eslint.config.js#L1-L22)
- [requirements_api.txt:1-4](file://ate--ai-ver-1-main/requirements_api.txt#L1-L4)
- [api.py:10-32](file://ate--ai-ver-1-main/api.py#L10-L32)

## Core Components
- Frontend framework and toolchain
  - React 19 with modern JavaScript features for component-driven UI.
  - Vite for fast development server and optimized production builds.
  - Tailwind CSS for utility-first styling and responsive design.
  - Recharts for declarative, interactive data visualizations.
  - ESLint for code quality and consistent style.
  - PostCSS with Tailwind and Autoprefixer for CSS processing.
- Backend runtime and libraries
  - FastAPI for high-performance REST API development with automatic OpenAPI docs.
  - Uvicorn ASGI server for production-grade serving.
  - pandas for robust CSV loading, cleaning, aggregation, and JSON-safe transformations.
- Data sources
  - CSV files under a shared directory consumed by both the Streamlit prototype and the FastAPI backend.
- Development and version control
  - Git for source control.
  - Scripts for development, building, and previewing the frontend.
  - Scripts for linting and running the backend.

**Section sources**
- [package.json:12-34](file://ate--ai-ver-1-main/frontend/package.json#L12-L34)
- [vite.config.js:1-19](file://ate--ai-ver-1-main/frontend/vite.config.js#L1-L19)
- [tailwind.config.js:1-83](file://ate--ai-ver-1-main/frontend/tailwind.config.js#L1-L83)
- [postcss.config.js:1-7](file://ate--ai-ver-1-main/frontend/postcss.config.js#L1-L7)
- [eslint.config.js:1-22](file://ate--ai-ver-1-main/frontend/eslint.config.js#L1-L22)
- [requirements_api.txt:1-4](file://ate--ai-ver-1-main/requirements_api.txt#L1-L4)
- [api.py:37-70](file://ate--ai-ver-1-main/api.py#L37-L70)

## Architecture Overview
The system follows a classic frontend-backend separation:
- The React SPA runs on Vite’s dev server and proxies API calls to the FastAPI backend during development.
- The backend exposes REST endpoints backed by CSV files processed by pandas.
- CORS is configured to allow the frontend origins.
- Static assets are served by the frontend build; the backend serves only APIs.

```mermaid
graph TB
Client["Browser (React SPA)"] --> Proxy["Vite Dev Server Proxy<br/>/api → http://localhost:8000"]
Proxy --> API["FastAPI App (/api/*)"]
API --> Pandas["pandas CSV Loader"]
Pandas --> Data["dashboard_data/*.csv"]
API --> Uvicorn["Uvicorn ASGI Server"]
Uvicorn --> API
```

**Diagram sources**
- [vite.config.js:7-16](file://ate--ai-ver-1-main/frontend/vite.config.js#L7-L16)
- [api.py:22-29](file://ate--ai-ver-1-main/api.py#L22-L29)
- [requirements_api.txt:1-4](file://ate--ai-ver-1-main/requirements_api.txt#L1-L4)

**Section sources**
- [vite.config.js:7-16](file://ate--ai-ver-1-main/frontend/vite.config.js#L7-L16)
- [api.py:22-29](file://ate--ai-ver-1-main/api.py#L22-L29)
- [requirements_api.txt:1-4](file://ate--ai-ver-1-main/requirements_api.txt#L1-L4)

## Detailed Component Analysis

### Frontend: React 19, Vite, Tailwind CSS, Recharts, ESLint, PostCSS
- React 19 powers the UI with modern hooks and concurrent features.
- Vite provides instant HMR and optimized production builds with a built-in dev server and proxy configuration for the backend.
- Tailwind CSS enables utility-first styling with a custom theme extending colors, fonts, shadows, animations, and gradients.
- Recharts is used for interactive charts and dashboards.
- ESLint enforces recommended rules for React and React Refresh.
- PostCSS integrates Tailwind and Autoprefixer for CSS processing.

```mermaid
graph LR
ViteCfg["vite.config.js"] --> DevServer["Dev Server Port 5173"]
ViteCfg --> ProxyRules["Proxy /api/* to Backend"]
Pkg["package.json"] --> ReactDeps["react, react-dom, react-router-dom"]
Pkg --> UI["recharts, lucide-react, framer-motion"]
Pkg --> Tooling["vite, tailwindcss, eslint, postcss"]
TailwindCfg["tailwind.config.js"] --> Styles["Custom Theme & Animations"]
PostCSSCfg["postcss.config.js"] --> Build["CSS Pipeline"]
ESLintCfg["eslint.config.js"] --> Lint["Code Quality"]
```

**Diagram sources**
- [vite.config.js:1-19](file://ate--ai-ver-1-main/frontend/vite.config.js#L1-L19)
- [package.json:12-34](file://ate--ai-ver-1-main/frontend/package.json#L12-L34)
- [tailwind.config.js:1-83](file://ate--ai-ver-1-main/frontend/tailwind.config.js#L1-L83)
- [postcss.config.js:1-7](file://ate--ai-ver-1-main/frontend/postcss.config.js#L1-L7)
- [eslint.config.js:1-22](file://ate--ai-ver-1-main/frontend/eslint.config.js#L1-L22)

**Section sources**
- [package.json:12-34](file://ate--ai-ver-1-main/frontend/package.json#L12-L34)
- [vite.config.js:1-19](file://ate--ai-ver-1-main/frontend/vite.config.js#L1-L19)
- [tailwind.config.js:1-83](file://ate--ai-ver-1-main/frontend/tailwind.config.js#L1-L83)
- [postcss.config.js:1-7](file://ate--ai-ver-1-main/frontend/postcss.config.js#L1-L7)
- [eslint.config.js:1-22](file://ate--ai-ver-1-main/frontend/eslint.config.js#L1-L22)

### Backend: FastAPI, Uvicorn, pandas
- FastAPI defines a clean, typed API with automatic OpenAPI documentation.
- Uvicorn serves the application in development and production.
- pandas loads CSVs, normalizes missing values, and aggregates data for charts and summaries.
- CORS is configured to allow the frontend origins.

```mermaid
sequenceDiagram
participant Client as "Browser"
participant Vite as "Vite Dev Server"
participant API as "FastAPI"
participant Pandas as "pandas"
participant FS as "dashboard_data/*.csv"
Client->>Vite : "GET /api/summary"
Vite->>API : "/api/summary"
API->>Pandas : "load_csv(...)"
Pandas->>FS : "read_csv()"
FS-->>Pandas : "DataFrame"
Pandas-->>API : "cleaned DataFrame"
API-->>Vite : "JSON response"
Vite-->>Client : "Rendered metrics"
```

**Diagram sources**
- [api.py:37-70](file://ate--ai-ver-1-main/api.py#L37-L70)
- [api.py:74-128](file://ate--ai-ver-1-main/api.py#L74-L128)

**Section sources**
- [requirements_api.txt:1-4](file://ate--ai-ver-1-main/requirements_api.txt#L1-L4)
- [api.py:10-32](file://ate--ai-ver-1-main/api.py#L10-L32)
- [api.py:37-70](file://ate--ai-ver-1-main/api.py#L37-L70)
- [api.py:74-128](file://ate--ai-ver-1-main/api.py#L74-L128)

### Data Layer: CSV-backed Analytics
- Both the Streamlit prototype and the FastAPI backend share the same CSV dataset directory.
- The backend normalizes data (NaN/Inf handling) and exposes paginated, aggregated views for charts and tables.

```mermaid
flowchart TD
Start(["Load CSV"]) --> CheckExists{"File exists?"}
CheckExists --> |No| EmptyDF["Return empty DataFrame"]
CheckExists --> |Yes| ReadCSV["pd.read_csv()"]
ReadCSV --> Clean["Replace inf/-inf and NaN with None"]
Clean --> Normalize["Ensure JSON-safe types"]
Normalize --> ReturnDF["Return DataFrame"]
```

**Diagram sources**
- [api.py:37-46](file://ate--ai-ver-1-main/api.py#L37-L46)

**Section sources**
- [app.py:21-26](file://ate--ai-ver-1-main/app.py#L21-L26)
- [api.py:37-46](file://ate--ai-ver-1-main/api.py#L37-L46)

## Dependency Analysis
- Frontend dependencies include React, routing, Recharts, icons, motion, and development tools.
- Backend dependencies include FastAPI, Uvicorn, and pandas.
- The frontend build pipeline integrates Tailwind and PostCSS; ESLint enforces style consistency.

```mermaid
graph TB
subgraph "Frontend Dependencies"
R["react, react-dom"]
RR["react-router-dom"]
RC["recharts"]
UX["lucide-react, framer-motion"]
V["vite"]
TW["tailwindcss"]
PC["postcss, autoprefixer"]
ES["eslint, globals"]
end
subgraph "Backend Dependencies"
FA["fastapi"]
UV["uvicorn[standard]"]
PD["pandas"]
end
V --> TW
V --> PC
ES --> R
FA --> PD
UV --> FA
```

**Diagram sources**
- [package.json:12-34](file://ate--ai-ver-1-main/frontend/package.json#L12-L34)
- [requirements_api.txt:1-4](file://ate--ai-ver-1-main/requirements_api.txt#L1-L4)

**Section sources**
- [package.json:12-34](file://ate--ai-ver-1-main/frontend/package.json#L12-L34)
- [requirements_api.txt:1-4](file://ate--ai-ver-1-main/requirements_api.txt#L1-L4)

## Performance Considerations
- Frontend
  - Vite’s dev server and HMR enable rapid iteration; production builds optimize bundle size and tree-shaking.
  - Tailwind’s JIT and purgeable content configuration reduce CSS payload.
  - Recharts renders only visible data; avoid rendering extremely large datasets client-side.
- Backend
  - CSV loading and aggregation are performed server-side; use pagination and limits in endpoints to control payload sizes.
  - Normalize and sanitize data to prevent serialization errors and reduce downstream processing overhead.
  - Keep CORS minimal and specific to trusted origins.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- CORS errors in development
  - Ensure the frontend dev server origin is allowed by the backend CORS middleware.
  - Verify the proxy target matches the backend port.
- CSV parsing issues
  - Confirm CSV files exist in the expected directory and are readable.
  - Validate column names and types; the backend replaces problematic values to keep JSON serialization safe.
- Build or lint errors
  - Run the linter to identify style issues.
  - Clear node_modules and reinstall dependencies if necessary.

**Section sources**
- [api.py:22-29](file://ate--ai-ver-1-main/api.py#L22-L29)
- [vite.config.js:7-16](file://ate--ai-ver-1-main/frontend/vite.config.js#L7-L16)
- [eslint.config.js:1-22](file://ate--ai-ver-1-main/frontend/eslint.config.js#L1-L22)

## Conclusion
The ATE AI Failure Intelligence Dashboard leverages a modern, efficient stack: React 19 with Vite for a responsive, developer-friendly frontend; Tailwind CSS and Recharts for polished, data-centric UI; and FastAPI with Uvicorn and pandas for a scalable, CSV-backed backend. The architecture emphasizes performance, maintainability, and clear separation of concerns, enabling real-time-like analytics for semiconductor testing workflows.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Setup Instructions
- Prerequisites
  - Python 3.x and pip for the backend.
  - Node.js and npm for the frontend.
- Backend setup
  - Install dependencies from the backend requirements file.
  - Run the FastAPI server with the ASGI server on the configured port.
- Frontend setup
  - Install dependencies from the frontend package manifest.
  - Start the Vite dev server; it proxies API calls to the backend.
  - Build for production using the provided script.
- Data preparation
  - Place CSV files in the shared data directory expected by both the Streamlit prototype and the FastAPI backend.

**Section sources**
- [requirements_api.txt:1-4](file://ate--ai-ver-1-main/requirements_api.txt#L1-L4)
- [package.json:6-11](file://ate--ai-ver-1-main/frontend/package.json#L6-L11)
- [vite.config.js:7-16](file://ate--ai-ver-1-main/frontend/vite.config.js#L7-L16)

### Version Compatibility and Dependency Management
- Frontend
  - React 19 and Vite 8.x are used for modern DX and performance.
  - Tailwind CSS and PostCSS versions are managed via devDependencies.
  - ESLint and related plugins enforce best practices.
- Backend
  - FastAPI and Uvicorn versions are constrained to ensure compatibility.
  - pandas is pinned to a version supporting modern DataFrame operations and CSV handling.
- Data sharing
  - Both the Streamlit prototype and the FastAPI backend rely on the same CSV directory for data consistency.

**Section sources**
- [package.json:12-34](file://ate--ai-ver-1-main/frontend/package.json#L12-L34)
- [requirements_api.txt:1-4](file://ate--ai-ver-1-main/requirements_api.txt#L1-L4)
- [app.py:16](file://ate--ai-ver-1-main/app.py#L16)
- [api.py:32](file://ate--ai-ver-1-main/api.py#L32)