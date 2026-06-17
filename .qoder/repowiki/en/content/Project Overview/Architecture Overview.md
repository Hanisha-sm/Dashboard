# Architecture Overview

<cite>
**Referenced Files in This Document**
- [App.jsx](file://frontend/src/App.jsx)
- [main.jsx](file://frontend/src/main.jsx)
- [AppShell.jsx](file://frontend/src/components/Layout/AppShell.jsx)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [index.js](file://frontend/src/api/index.js)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [ExecutiveSummary.jsx](file://frontend/src/pages/ExecutiveSummary.jsx)
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)
- [STILAnalysis.jsx](file://frontend/src/pages/STILAnalysis.jsx)
- [api.py](file://api.py)
- [app.py](file://app.py)
- [package.json](file://frontend/package.json)
- [requirements_api.txt](file://requirements_api.txt)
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
This document describes the ATE AI Failure Intelligence Dashboard architecture. It covers the separation between the frontend React single-page application (SPA) and the backend FastAPI server, the data flow from CSV files to API endpoints to React components and visualizations, and the system boundaries. It also documents architectural patterns such as lazy loading, observer-like behavior via React hooks, and the integration of routing, REST APIs, and data visualization libraries.

## Project Structure
The project is organized into three primary areas:
- Frontend React application under frontend/src with pages, components, hooks, and API client
- Backend FastAPI server under api.py serving CSV datasets as JSON
- Shared CSV data under dashboard_data

```mermaid
graph TB
subgraph "Frontend SPA"
FE_Main["main.jsx<br/>React entry point"]
FE_App["App.jsx<br/>Router + lazy pages"]
FE_Shell["AppShell.jsx<br/>Layout shell"]
FE_Pages["Pages<br/>(ExecutiveSummary, SPFStructure, STILAnalysis, ...)<br/>useApiData + Recharts"]
FE_API["api/index.js<br/>Axios baseURL /api"]
FE_Hooks["hooks/useApiData.js<br/>fetch + retry + state"]
end
subgraph "Backend REST API"
BE_API["api.py<br/>FastAPI app + endpoints"]
BE_CORS["CORS middleware"]
BE_CSV["dashboard_data/*.csv<br/>CSV files"]
end
subgraph "External"
Browser["Browser"]
DevServer["Vite Dev Server<br/>localhost:5173"]
ProdBuild["Production Build<br/>localhost:3000"]
end
Browser --> FE_Main
DevServer --> FE_App
ProdBuild --> FE_App
FE_App --> FE_Shell
FE_App --> FE_Pages
FE_Pages --> FE_API
FE_API --> BE_API
BE_API --> BE_CORS
BE_API --> BE_CSV
```

**Diagram sources**
- [main.jsx:1-15](file://frontend/src/main.jsx#L1-L15)
- [App.jsx:1-93](file://frontend/src/App.jsx#L1-L93)
- [AppShell.jsx:1-28](file://frontend/src/components/Layout/AppShell.jsx#L1-L28)
- [index.js:1-13](file://frontend/src/api/index.js#L1-L13)
- [useApiData.js:1-47](file://frontend/src/hooks/useApiData.js#L1-L47)
- [api.py:1-375](file://api.py#L1-L375)

**Section sources**
- [main.jsx:1-15](file://frontend/src/main.jsx#L1-L15)
- [App.jsx:1-93](file://frontend/src/App.jsx#L1-L93)
- [AppShell.jsx:1-28](file://frontend/src/components/Layout/AppShell.jsx#L1-L28)
- [api.py:1-375](file://api.py#L1-L375)

## Core Components
- Frontend SPA
  - Router and lazy-loading pages for performance
  - Global layout shell with sidebar, top bar, and scrollable content
  - API client configured with base URL /api
  - Custom hook for data fetching with retry and lifecycle safety
  - Pages consume endpoints and render visualizations with Recharts
- Backend REST API
  - FastAPI application exposing CSV-backed endpoints
  - CORS configuration for development and production origins
  - Data transformation utilities for safe JSON serialization
  - Aggregated endpoints for KPI dashboards

**Section sources**
- [App.jsx:12-92](file://frontend/src/App.jsx#L12-L92)
- [AppShell.jsx:1-28](file://frontend/src/components/Layout/AppShell.jsx#L1-L28)
- [index.js:1-13](file://frontend/src/api/index.js#L1-L13)
- [useApiData.js:1-47](file://frontend/src/hooks/useApiData.js#L1-L47)
- [api.py:16-375](file://api.py#L16-L375)

## Architecture Overview
The system follows a clear separation of concerns:
- Frontend SPA handles routing, UI composition, and rendering visualizations
- Backend REST API serves preprocessed CSV data as JSON with minimal transformation
- Data storage is file-based (CSV), located under dashboard_data

```mermaid
graph TB
Client["Browser"]
Router["React Router<br/>App.jsx"]
Shell["AppShell.jsx"]
Pages["Page Components<br/>(ExecutiveSummary, SPFStructure, STILAnalysis)"]
Hook["useApiData.js"]
Axios["api/index.js"]
FastAPI["api.py"]
CORS["CORS Middleware"]
CSV["dashboard_data/*.csv"]
Client --> Router
Router --> Shell
Shell --> Pages
Pages --> Hook
Hook --> Axios
Axios --> FastAPI
FastAPI --> CORS
FastAPI --> CSV
```

**Diagram sources**
- [App.jsx:56-92](file://frontend/src/App.jsx#L56-L92)
- [AppShell.jsx:9-27](file://frontend/src/components/Layout/AppShell.jsx#L9-L27)
- [useApiData.js:12-46](file://frontend/src/hooks/useApiData.js#L12-L46)
- [index.js:6-12](file://frontend/src/api/index.js#L6-L12)
- [api.py:16-32](file://api.py#L16-L32)

## Detailed Component Analysis

### Frontend Routing and Lazy Loading
- App.jsx sets up React Router and lazy-loads all nine pages to optimize initial bundle size
- Suspense fallback provides skeleton loaders during chunk downloads
- PageTransition animates route changes using motion primitives

```mermaid
sequenceDiagram
participant U as "User"
participant R as "React Router<br/>App.jsx"
participant S as "Suspense<br/>PageLoader"
participant P as "Lazy Page Component"
U->>R : Navigate to "/spf"
R->>S : Show fallback while loading chunk
S-->>U : Skeleton UI
R->>P : Import page component
P-->>R : Render PageTransition + Page content
R-->>U : Animated page view
```

**Diagram sources**
- [App.jsx:56-92](file://frontend/src/App.jsx#L56-L92)

**Section sources**
- [App.jsx:12-92](file://frontend/src/App.jsx#L12-L92)

### API Client and Data Fetching Pattern
- api/index.js defines an Axios instance with base URL /api and shared headers
- useApiData.js encapsulates fetching, loading, error, and retry logic with a mounted guard to prevent state updates on unmounted components
- Pages call endpoint functions (defined elsewhere) that internally use the Axios instance

```mermaid
flowchart TD
Start(["Hook Init"]) --> Call["Call fetchFn()"]
Call --> Try["Try block"]
Try --> Ok{"Success?"}
Ok --> |Yes| SetData["Set data state"]
Ok --> |No| Retry["Wait 1s then retry"]
Retry --> Ok2{"Retry success?"}
Ok2 --> |Yes| SetData
Ok2 --> |No| SetError["Set error state"]
SetData --> Finally["Finally set loading=false"]
SetError --> Finally
Finally --> End(["Return {data, loading, error, refetch}"])
```

**Diagram sources**
- [useApiData.js:18-46](file://frontend/src/hooks/useApiData.js#L18-L46)
- [index.js:6-12](file://frontend/src/api/index.js#L6-L12)

**Section sources**
- [index.js:1-13](file://frontend/src/api/index.js#L1-L13)
- [useApiData.js:1-47](file://frontend/src/hooks/useApiData.js#L1-L47)

### Page-to-API Interaction Example: Executive Summary
- ExecutiveSummary.jsx consumes multiple endpoints via useApiData
- It computes derived insights from summary and vector-type distribution data
- Renders metrics, charts, and tables using Recharts and shared components

```mermaid
sequenceDiagram
participant Page as "ExecutiveSummary.jsx"
participant Hook as "useApiData.js"
participant API as "api/index.js"
participant BE as "api.py"
participant CSV as "dashboard_data/*.csv"
Page->>Hook : fetchSummary()
Hook->>API : GET /api/summary
API->>BE : Route handler
BE->>CSV : load_csv(...)
CSV-->>BE : DataFrame
BE-->>API : JSON payload
API-->>Hook : {summary}
Hook-->>Page : data=summary
Page->>Hook : fetchSTILVectors(1000,0)
Hook->>API : GET /api/stil/vectors?limit=1000&offset=0
API->>BE : Route handler
BE->>CSV : load_csv(...)
CSV-->>BE : DataFrame
BE-->>API : JSON payload
API-->>Hook : {data,total,limits,...}
Hook-->>Page : data=stilData
Page->>Page : generateInsights(summary,stilData)
Page-->>User : Render metrics + chart + tables
```

**Diagram sources**
- [ExecutiveSummary.jsx:77-84](file://frontend/src/pages/ExecutiveSummary.jsx#L77-L84)
- [useApiData.js:18-46](file://frontend/src/hooks/useApiData.js#L18-L46)
- [index.js:6-12](file://frontend/src/api/index.js#L6-L12)
- [api.py:74-128](file://api.py#L74-L128)
- [api.py:165-191](file://api.py#L165-L191)

**Section sources**
- [ExecutiveSummary.jsx:1-228](file://frontend/src/pages/ExecutiveSummary.jsx#L1-L228)
- [api.py:74-128](file://api.py#L74-L128)
- [api.py:165-191](file://api.py#L165-L191)

### Visualization Rendering with Recharts
- Pages import Recharts components and render responsive charts
- Custom tooltips and legends improve readability
- Data is passed from API responses to chart components

```mermaid
graph LR
APIResp["API Response<br/>{data, aggregations}"]
PageComp["Page Component<br/>(ExecutiveSummary/SPFStructure/STILAnalysis)"]
Recharts["Recharts<br/>Responsive containers + charts"]
DOM["DOM Elements"]
APIResp --> PageComp
PageComp --> Recharts
Recharts --> DOM
```

**Diagram sources**
- [ExecutiveSummary.jsx:150-182](file://frontend/src/pages/ExecutiveSummary.jsx#L150-L182)
- [SPFStructure.jsx:115-133](file://frontend/src/pages/SPFStructure.jsx#L115-L133)
- [STILAnalysis.jsx:69-101](file://frontend/src/pages/STILAnalysis.jsx#L69-L101)

**Section sources**
- [ExecutiveSummary.jsx:1-228](file://frontend/src/pages/ExecutiveSummary.jsx#L1-L228)
- [SPFStructure.jsx:1-181](file://frontend/src/pages/SPFStructure.jsx#L1-L181)
- [STILAnalysis.jsx:1-146](file://frontend/src/pages/STILAnalysis.jsx#L1-L146)

### Backend REST API Endpoints and Data Transformation
- api.py exposes endpoints grouped by domain (SPF, STIL, WGL, AI, Input/Parser, Raw)
- Each endpoint loads CSV files, applies safe transformations, and returns JSON
- Aggregations are computed server-side for charts and summaries
- CORS is configured to allow development and production origins

```mermaid
flowchart TD
Req["HTTP Request<br/>GET /api/..."] --> Router["FastAPI Router"]
Router --> Loader["load_csv(name)"]
Loader --> DF["DataFrame"]
DF --> Transform["df_to_records(), safe_* helpers"]
Transform --> Resp["JSON Response"]
Resp --> Client["Frontend useApiData"]
```

**Diagram sources**
- [api.py:37-70](file://api.py#L37-L70)
- [api.py:133-154](file://api.py#L133-L154)
- [api.py:165-191](file://api.py#L165-L191)
- [api.py:225-250](file://api.py#L225-L250)

**Section sources**
- [api.py:1-375](file://api.py#L1-L375)

### Streamlit Alternative (Unchanged)
- app.py remains as a separate Streamlit application for comparison and demonstration
- It loads the same CSV files and renders a traditional multi-page dashboard
- This provides a baseline for validating CSV content and transformations

**Section sources**
- [app.py:1-377](file://app.py#L1-L377)

## Dependency Analysis
- Technology stack integration
  - Frontend: React 19, React Router 7, Framer Motion, Recharts, Tailwind CSS, Vite
  - Backend: FastAPI, Uvicorn, Pandas
- Inter-component dependencies
  - Pages depend on useApiData and the Axios instance
  - useApiData depends on React and Axios
  - API client depends on base URL /api
  - Backend depends on CSV files under dashboard_data

```mermaid
graph TB
subgraph "Frontend"
React["React"]
Router["React Router"]
Motion["Framer Motion"]
Recharts["Recharts"]
Axios["Axios"]
Pages["Page Components"]
Hook["useApiData"]
end
subgraph "Backend"
FastAPI["FastAPI"]
Uvicorn["Uvicorn"]
Pandas["Pandas"]
end
subgraph "Data"
CSV["CSV Files"]
end
Pages --> Hook
Hook --> Axios
Pages --> Recharts
Pages --> Motion
Axios --> FastAPI
FastAPI --> Pandas
Pandas --> CSV
FastAPI --> Uvicorn
Router --> React
```

**Diagram sources**
- [package.json:12-34](file://frontend/package.json#L12-L34)
- [requirements_api.txt:1-4](file://requirements_api.txt#L1-L4)
- [api.py:10-20](file://api.py#L10-L20)

**Section sources**
- [package.json:1-36](file://frontend/package.json#L1-L36)
- [requirements_api.txt:1-4](file://requirements_api.txt#L1-L4)

## Performance Considerations
- Lazy loading of pages reduces initial JavaScript bundle size
- useApiData implements a single retry with a short delay to handle transient network errors
- Mounted guard prevents memory leaks and errors when components unmount during fetch
- Backend endpoints support pagination (limit/offset) to avoid large payloads
- Safe data transformation ensures JSON serialization compatibility

**Section sources**
- [App.jsx:12-21](file://frontend/src/App.jsx#L12-L21)
- [useApiData.js:18-46](file://frontend/src/hooks/useApiData.js#L18-L46)
- [api.py:165-191](file://api.py#L165-L191)
- [api.py:225-250](file://api.py#L225-L250)

## Troubleshooting Guide
- CORS errors
  - Verify allowed origins in the backend middleware match the frontend origin
  - Confirm the development server runs on the expected port
- Network timeouts
  - Increase timeout in the Axios instance if needed
  - Use the built-in retry mechanism in useApiData
- Empty or missing data
  - Check CSV file presence and names against the backend mapping
  - Validate endpoint responses and column names
- Chart rendering issues
  - Ensure data arrays are non-empty before passing to Recharts
  - Confirm responsive container sizing

**Section sources**
- [api.py:22-29](file://api.py#L22-L29)
- [index.js:6-10](file://frontend/src/api/index.js#L6-L10)
- [useApiData.js:25-32](file://frontend/src/hooks/useApiData.js#L25-L32)
- [api.py:321-357](file://api.py#L321-L357)

## Conclusion
The ATE AI Failure Intelligence Dashboard employs a clean separation between a modern React SPA and a FastAPI backend. The frontend leverages lazy loading, a custom data-fetching hook, and Recharts for visualization, while the backend focuses on reliable CSV ingestion and safe JSON transformation. This design enables scalable enhancements, predictable performance, and maintainable data flows across the system boundaries.