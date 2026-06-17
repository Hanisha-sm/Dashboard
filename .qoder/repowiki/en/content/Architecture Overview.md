# Architecture Overview

<cite>
**Referenced Files in This Document**
- [api.py](file://api.py)
- [app.py](file://app.py)
- [requirements_api.txt](file://requirements_api.txt)
- [frontend/src/App.jsx](file://frontend/src/App.jsx)
- [frontend/src/main.jsx](file://frontend/src/main.jsx)
- [frontend/src/api/index.js](file://frontend/src/api/index.js)
- [frontend/src/api/endpoints.js](file://frontend/src/api/endpoints.js)
- [frontend/src/hooks/useApiData.js](file://frontend/src/hooks/useApiData.js)
- [frontend/package.json](file://frontend/package.json)
- [frontend/vite.config.js](file://frontend/vite.config.js)
- [dashboard_data/ai_enriched_failures.csv](file://dashboard_data/ai_enriched_failures.csv)
- [dashboard_data/final_recommendation_summary.csv](file://dashboard_data/final_recommendation_summary.csv)
- [dashboard_data/stil_ai_pattern_summary.csv](file://dashboard_data/stil_ai_pattern_summary.csv)
- [dashboard_data/wgl_ai_pattern_summary.csv](file://dashboard_data/wgl_ai_pattern_summary.csv)
- [dashboard_data/spf_flops.csv](file://dashboard_data/spf_flops.csv)
- [dashboard_data/spf_chains.csv](file://dashboard_data/spf_chains.csv)
- [dashboard_data/spf_localized_failures.csv](file://dashboard_data/spf_localized_failures.csv)
- [dashboard_data/stil_vectors.csv](file://dashboard_data/stil_vectors.csv)
- [dashboard_data/stil_scan_channels.csv](file://dashboard_data/stil_scan_channels.csv)
- [dashboard_data/stil_localized_failures.csv](file://dashboard_data/stil_localized_failures.csv)
- [dashboard_data/wgl_vectors.csv](file://dashboard_data/wgl_vectors.csv)
- [dashboard_data/input_file_summary.csv](file://dashboard_data/input_file_summary.csv)
- [dashboard_data/parser_capability_summary.csv](file://dashboard_data/parser_capability_summary.csv)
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

## Introduction
This document describes the ATE AI Failure Intelligence Dashboard architecture. The system consists of:
- A CSV data layer containing processed semiconductor test datasets
- A backend FastAPI service exposing REST endpoints for CSV-derived JSON APIs
- A frontend React application with lazy-loaded pages, routing, and reusable layout components

The system emphasizes clean separation of concerns, microservices-style endpoint organization, and a robust data transformation pipeline from CSV to JSON. It also enforces privacy boundaries during recommendation generation.

## Project Structure
The repository is organized into three primary areas:
- Backend: FastAPI application and CSV data directory
- Frontend: React application with routing, layout, pages, hooks, and API integration
- Legacy Streamlit app: Retained for compatibility and demonstration

```mermaid
graph TB
subgraph "Frontend (React)"
FE_App["App.jsx<br/>Routing + Layout"]
FE_Routes["Routes + Lazy Pages"]
FE_API["API Layer<br/>Axios + Endpoints"]
FE_Hooks["useApiData Hook"]
end
subgraph "Backend (FastAPI)"
BE_App["api.py<br/>FastAPI App"]
BE_CSV["dashboard_data/<CSV files>"]
end
subgraph "Data"
CSV["CSV Datasets"]
end
FE_App --> FE_Routes
FE_App --> FE_API
FE_API --> FE_Hooks
FE_Routes --> FE_Hooks
FE_API --> BE_App
BE_App --> BE_CSV
BE_CSV --> CSV
```

**Diagram sources**
- [frontend/src/App.jsx:1-93](file://frontend/src/App.jsx#L1-L93)
- [frontend/src/api/index.js:1-13](file://frontend/src/api/index.js#L1-L13)
- [frontend/src/api/endpoints.js:1-27](file://frontend/src/api/endpoints.js#L1-L27)
- [frontend/src/hooks/useApiData.js:1-47](file://frontend/src/hooks/useApiData.js#L1-L47)
- [api.py:1-375](file://api.py#L1-L375)
- [dashboard_data/ai_enriched_failures.csv](file://dashboard_data/ai_enriched_failures.csv)

**Section sources**
- [frontend/src/App.jsx:1-93](file://frontend/src/App.jsx#L1-L93)
- [frontend/src/main.jsx:1-15](file://frontend/src/main.jsx#L1-L15)
- [frontend/src/api/index.js:1-13](file://frontend/src/api/index.js#L1-L13)
- [frontend/src/api/endpoints.js:1-27](file://frontend/src/api/endpoints.js#L1-L27)
- [frontend/src/hooks/useApiData.js:1-47](file://frontend/src/hooks/useApiData.js#L1-L47)
- [frontend/vite.config.js:1-19](file://frontend/vite.config.js#L1-L19)
- [api.py:1-375](file://api.py#L1-L375)

## Core Components
- Backend FastAPI service
  - CORS-enabled REST API serving CSV-derived JSON
  - Microservices-style endpoints grouped by domain (SPF, STIL, WGL, AI, Input/Parser)
  - Generic raw dataset endpoint and dataset catalog
  - Health check endpoint
- Frontend React application
  - React Router-based routing with lazy-loaded pages
  - Shared layout components (AppShell, Sidebar, TopBar, PageHeader, MetricCard, etc.)
  - API integration via typed endpoint functions and a shared Axios instance
  - Reusable data-fetching hook with retry logic
- CSV data layer
  - Organized datasets under dashboard_data
  - Used by backend to serve normalized JSON to the frontend

Key implementation references:
- Backend endpoints and helpers: [api.py:37-375](file://api.py#L37-L375)
- Frontend routing and lazy loading: [frontend/src/App.jsx:12-74](file://frontend/src/App.jsx#L12-L74)
- API client and endpoints: [frontend/src/api/index.js:1-13](file://frontend/src/api/index.js#L1-L13), [frontend/src/api/endpoints.js:1-27](file://frontend/src/api/endpoints.js#L1-L27)
- Data-fetching hook: [frontend/src/hooks/useApiData.js:1-47](file://frontend/src/hooks/useApiData.js#L1-L47)
- CSV datasets: [dashboard_data/ai_enriched_failures.csv](file://dashboard_data/ai_enriched_failures.csv), [dashboard_data/final_recommendation_summary.csv](file://dashboard_data/final_recommendation_summary.csv), [dashboard_data/stil_ai_pattern_summary.csv](file://dashboard_data/stil_ai_pattern_summary.csv), [dashboard_data/wgl_ai_pattern_summary.csv](file://dashboard_data/wgl_ai_pattern_summary.csv), [dashboard_data/spf_flops.csv](file://dashboard_data/spf_flops.csv), [dashboard_data/spf_chains.csv](file://dashboard_data/spf_chains.csv), [dashboard_data/spf_localized_failures.csv](file://dashboard_data/spf_localized_failures.csv), [dashboard_data/stil_vectors.csv](file://dashboard_data/stil_vectors.csv), [dashboard_data/stil_scan_channels.csv](file://dashboard_data/stil_scan_channels.csv), [dashboard_data/stil_localized_failures.csv](file://dashboard_data/stil_localized_failures.csv), [dashboard_data/wgl_vectors.csv](file://dashboard_data/wgl_vectors.csv), [dashboard_data/input_file_summary.csv](file://dashboard_data/input_file_summary.csv), [dashboard_data/parser_capability_summary.csv](file://dashboard_data/parser_capability_summary.csv)

**Section sources**
- [api.py:37-375](file://api.py#L37-L375)
- [frontend/src/App.jsx:12-74](file://frontend/src/App.jsx#L12-L74)
- [frontend/src/api/index.js:1-13](file://frontend/src/api/index.js#L1-L13)
- [frontend/src/api/endpoints.js:1-27](file://frontend/src/api/endpoints.js#L1-L27)
- [frontend/src/hooks/useApiData.js:1-47](file://frontend/src/hooks/useApiData.js#L1-L47)
- [dashboard_data/ai_enriched_failures.csv](file://dashboard_data/ai_enriched_failures.csv)
- [dashboard_data/final_recommendation_summary.csv](file://dashboard_data/final_recommendation_summary.csv)
- [dashboard_data/stil_ai_pattern_summary.csv](file://dashboard_data/stil_ai_pattern_summary.csv)
- [dashboard_data/wgl_ai_pattern_summary.csv](file://dashboard_data/wgl_ai_pattern_summary.csv)
- [dashboard_data/spf_flops.csv](file://dashboard_data/spf_flops.csv)
- [dashboard_data/spf_chains.csv](file://dashboard_data/spf_chains.csv)
- [dashboard_data/spf_localized_failures.csv](file://dashboard_data/spf_localized_failures.csv)
- [dashboard_data/stil_vectors.csv](file://dashboard_data/stil_vectors.csv)
- [dashboard_data/stil_scan_channels.csv](file://dashboard_data/stil_scan_channels.csv)
- [dashboard_data/stil_localized_failures.csv](file://dashboard_data/stil_localized_failures.csv)
- [dashboard_data/wgl_vectors.csv](file://dashboard_data/wgl_vectors.csv)
- [dashboard_data/input_file_summary.csv](file://dashboard_data/input_file_summary.csv)
- [dashboard_data/parser_capability_summary.csv](file://dashboard_data/parser_capability_summary.csv)

## Architecture Overview
The system follows a layered architecture:
- Presentation layer: React SPA with routing and layout
- API integration layer: Axios client and typed endpoints
- Business/data access layer: FastAPI endpoints backed by CSV files
- Data layer: CSV files under dashboard_data

```mermaid
graph TB
Browser["Browser"]
Vite["Vite Dev Server (port 5173)<br/>Proxy /api -> http://localhost:8000"]
React["React App<br/>App.jsx + Pages"]
API["Axios Client<br/>/api base path"]
FastAPI["FastAPI App<br/>api.py"]
CSV["CSV Files<br/>dashboard_data/*.csv"]
Browser --> Vite
Vite --> React
React --> API
API --> FastAPI
FastAPI --> CSV
```

**Diagram sources**
- [frontend/vite.config.js:7-18](file://frontend/vite.config.js#L7-L18)
- [frontend/src/App.jsx:1-93](file://frontend/src/App.jsx#L1-L93)
- [frontend/src/api/index.js:1-13](file://frontend/src/api/index.js#L1-L13)
- [api.py:1-30](file://api.py#L1-L30)
- [dashboard_data/ai_enriched_failures.csv](file://dashboard_data/ai_enriched_failures.csv)

## Detailed Component Analysis

### Backend FastAPI Service
The backend is a single-file FastAPI application that:
- Enables CORS for development and production origins
- Loads CSV files from a dedicated directory
- Provides helper functions to sanitize data for JSON serialization
- Exposes domain-specific endpoints and a generic dataset endpoint
- Includes a health check

```mermaid
classDiagram
class FastAPIApp {
+CORS middleware
+DATA_DIR path
+load_csv(name) DataFrame
+df_to_records(df) list
+safe_int(val) int
+safe_float(val, decimals) float
+GET /api/summary
+GET /api/spf/*
+GET /api/stil/*
+GET /api/wgl/*
+GET /api/ai/*
+GET /api/input-files
+GET /api/parser-capabilities
+GET /api/raw/{dataset_key}
+GET /api/datasets
+GET /api/health
}
```

**Diagram sources**
- [api.py:16-375](file://api.py#L16-L375)

**Section sources**
- [api.py:16-375](file://api.py#L16-L375)

### Frontend React Application
The frontend is a modern React application with:
- Routing via React Router DOM with lazy-loaded pages
- Suspense-based fallback for page chunks
- Motion-based page transitions
- Global AI Insights panel trigger
- Shared layout shell and reusable components

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Vite as "Vite Dev Server"
participant React as "React App"
participant API as "Axios Client"
participant FastAPI as "FastAPI"
Browser->>Vite : "Navigate to route"
Vite-->>React : "Serve SPA"
React->>React : "Lazy-load page module"
React->>API : "fetchSummary()"
API->>FastAPI : "GET /api/summary"
FastAPI-->>API : "JSON payload"
API-->>React : "Response data"
React->>React : "Render components with data"
```

**Diagram sources**
- [frontend/src/App.jsx:12-74](file://frontend/src/App.jsx#L12-L74)
- [frontend/src/api/endpoints.js:7-7](file://frontend/src/api/endpoints.js#L7-L7)
- [frontend/src/api/index.js:6-10](file://frontend/src/api/index.js#L6-L10)
- [api.py:74-128](file://api.py#L74-L128)

**Section sources**
- [frontend/src/App.jsx:12-74](file://frontend/src/App.jsx#L12-L74)
- [frontend/src/main.jsx:1-15](file://frontend/src/main.jsx#L1-L15)

### API Integration Layer
The frontend integrates with the backend through:
- A shared Axios instance configured with a base URL of /api
- Typed endpoint functions that encapsulate HTTP calls
- A generic data-fetching hook that manages loading, error, and retry behavior

```mermaid
flowchart TD
Start(["Call useApiData(fetchFn)"]) --> Init["Initialize state<br/>loading=true, error=null"]
Init --> TryFetch["Invoke fetchFn()"]
TryFetch --> Success{"Success?"}
Success --> |Yes| SetData["Set data state"]
Success --> |No| Retry["Wait 1s and retry"]
Retry --> SecondTry{"Second try success?"}
SecondTry --> |Yes| SetData
SecondTry --> |No| SetError["Set error state"]
SetData --> Finish(["Return { data, loading, error, refetch }"])
SetError --> Finish
```

**Diagram sources**
- [frontend/src/hooks/useApiData.js:18-46](file://frontend/src/hooks/useApiData.js#L18-L46)
- [frontend/src/api/endpoints.js:7-27](file://frontend/src/api/endpoints.js#L7-L27)

**Section sources**
- [frontend/src/api/index.js:1-13](file://frontend/src/api/index.js#L1-L13)
- [frontend/src/api/endpoints.js:1-27](file://frontend/src/api/endpoints.js#L1-L27)
- [frontend/src/hooks/useApiData.js:1-47](file://frontend/src/hooks/useApiData.js#L1-L47)

### Data Transformation Pipeline (CSV → JSON)
The backend transforms CSV data into JSON for the frontend:
- CSV loading with existence checks
- NaN/Inf normalization to None for safe JSON serialization
- Domain-specific aggregations and pagination support
- Generic dataset endpoint for ad-hoc queries

```mermaid
flowchart TD
CSV["CSV File"] --> Load["load_csv(name)"]
Load --> Normalize["Replace NaN/Inf with None<br/>Null where null"]
Normalize --> ToRecords["to_dict(orient='records')"]
ToRecords --> Response["Return { data, count, ... }"]
```

**Diagram sources**
- [api.py:37-70](file://api.py#L37-L70)
- [api.py:341-357](file://api.py#L341-L357)

**Section sources**
- [api.py:37-70](file://api.py#L37-L70)
- [api.py:341-357](file://api.py#L341-L357)

### Privacy Enforcement Mechanisms
The system enforces privacy boundaries during recommendation generation:
- Same-design only learning mode
- Same-customer cross-design learning mode (opt-in)
- Explicit exclusion of other customers’ data

```mermaid
flowchart TD
Start(["Recommendation Request"]) --> Mode{"Learning Mode?"}
Mode --> |Same-design| UseSame["Use same-design historical data"]
Mode --> |Cross-design| Check{"Cross-design enabled?"}
Check --> |Yes| UseCross["Use same-customer cross-design data"]
Check --> |No| DenyCross["Deny cross-design data"]
UseSame --> Combine["Combine with current failure evidence"]
UseCross --> Combine
DenyCross --> Combine
Combine --> Score["Compute AI-enhanced priority score"]
Score --> End(["Return recommendations"])
```

**Diagram sources**
- [app.py:304-325](file://app.py#L304-L325)
- [api.py:269-302](file://api.py#L269-L302)

**Section sources**
- [app.py:304-325](file://app.py#L304-L325)
- [api.py:269-302](file://api.py#L269-L302)

## Dependency Analysis
Technology stack and external dependencies:
- Backend
  - FastAPI, Uvicorn, Pandas
- Frontend
  - React, React Router, Axios, Framer Motion, Recharts, TailwindCSS, Vite

```mermaid
graph LR
subgraph "Backend"
FA["FastAPI"]
UV["Uvicorn"]
PD["Pandas"]
end
subgraph "Frontend"
R["React"]
RR["React Router"]
AX["Axios"]
FM["Framer Motion"]
RC["Recharts"]
TW["TailwindCSS"]
VT["Vite"]
end
R --> RR
R --> AX
R --> FM
R --> RC
AX --> FA
FA --> PD
VT --> R
VT --> FA
```

**Diagram sources**
- [requirements_api.txt:1-4](file://requirements_api.txt#L1-L4)
- [frontend/package.json:12-34](file://frontend/package.json#L12-L34)

**Section sources**
- [requirements_api.txt:1-4](file://requirements_api.txt#L1-L4)
- [frontend/package.json:12-34](file://frontend/package.json#L12-L34)

## Performance Considerations
- Frontend
  - Lazy loading of routes reduces initial bundle size
  - Suspense fallback improves perceived performance during navigation
  - Motion animations are scoped to page transitions
- Backend
  - CSV-to-dict conversion is efficient for moderate-sized datasets
  - Pagination parameters (limit, offset) enable scalable data retrieval
  - Generic dataset endpoint supports flexible querying

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Backend health check
  - Endpoint: GET /api/health
  - Validates data directory existence and path
- CORS configuration
  - Origins allowed for development and production
- API client timeouts
  - Axios timeout configured at 15 seconds
- Data sanitization
  - NaN/Inf normalized to None to prevent JSON serialization errors

**Section sources**
- [api.py:372-375](file://api.py#L372-L375)
- [api.py:23-29](file://api.py#L23-L29)
- [frontend/src/api/index.js:6-10](file://frontend/src/api/index.js#L6-L10)

## Conclusion
The ATE AI Failure Intelligence Dashboard employs a clean, layered architecture:
- CSV data layer provides structured datasets
- FastAPI backend exposes domain-focused endpoints with robust data transformation
- React frontend delivers a responsive, navigable interface with lazy loading and strong API integration
- Privacy boundaries are enforced during recommendation generation
This design supports scalability, maintainability, and a smooth user experience across analytics, visualization, and recommendation tasks.