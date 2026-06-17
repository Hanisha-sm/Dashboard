# WGL Analysis Endpoints

<cite>
**Referenced Files in This Document**
- [api.py](file://api.py)
- [app.py](file://app.py)
- [wgl_ai_pattern_summary.csv](file://dashboard_data/wgl_ai_pattern_summary.csv)
- [wgl_vectors.csv](file://dashboard_data/wgl_vectors.csv)
- [WGLAnalysis.jsx](file://frontend/src/pages/WGLAnalysis.jsx)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [index.js](file://frontend/src/api/index.js)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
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
This document provides comprehensive API documentation for the Wireless General Language (WGL) analysis endpoints. It focuses on the `/api/wgl/vectors` and `/api/wgl/ai-patterns` endpoints, explaining how they load data from CSV files, transform it into JSON-safe formats, and expose vector length distributions, pattern frequency analysis, and AI pattern scoring. The documentation also covers integration with the frontend WGL Analysis page and how these endpoints support tester vector optimization workflows.

## Project Structure
The WGL analysis functionality spans backend endpoints, CSV datasets, and a frontend page:
- Backend FastAPI service exposes REST endpoints for WGL data
- CSV datasets under `dashboard_data` provide raw vector and AI pattern summaries
- Frontend page consumes these endpoints to render charts and tables

```mermaid
graph TB
subgraph "Backend (FastAPI)"
API["api.py<br/>Endpoints: /api/wgl/vectors, /api/wgl/ai-patterns"]
DATA_DIR["dashboard_data/<br/>CSV files"]
end
subgraph "Frontend"
PAGE["WGLAnalysis.jsx<br/>WGL Analysis page"]
ENDPOINTS["endpoints.js<br/>fetchWGLVectors(), fetchWGLAIPatterns()"]
AXIOS["index.js<br/>Axios base config"]
HOOK["useApiData.js<br/>Data fetching hook"]
end
PAGE --> ENDPOINTS
ENDPOINTS --> AXIOS
ENDPOINTS --> API
API --> DATA_DIR
```

**Diagram sources**
- [api.py:223-256](file://api.py#L223-L256)
- [WGLAnalysis.jsx:31-38](file://frontend/src/pages/WGLAnalysis.jsx#L31-L38)
- [endpoints.js:15-16](file://frontend/src/api/endpoints.js#L15-L16)
- [index.js:6-10](file://frontend/src/api/index.js#L6-L10)
- [useApiData.js:12-46](file://frontend/src/hooks/useApiData.js#L12-L46)

**Section sources**
- [api.py:31-32](file://api.py#L31-L32)
- [api.py:223-256](file://api.py#L223-L256)
- [WGLAnalysis.jsx:31-38](file://frontend/src/pages/WGLAnalysis.jsx#L31-L38)
- [endpoints.js:15-16](file://frontend/src/api/endpoints.js#L15-L16)
- [index.js:6-10](file://frontend/src/api/index.js#L6-L10)
- [useApiData.js:12-46](file://frontend/src/hooks/useApiData.js#L12-L46)

## Core Components
This section documents the WGL endpoints and their data loading and transformation mechanisms.

- `/api/wgl/vectors`: Returns paginated WGL vector records along with pattern frequency distributions and vector length distributions.
- `/api/wgl/ai-patterns`: Returns AI pattern summary data for WGL patterns.

Both endpoints:
- Load CSV data from the `dashboard_data` directory
- Convert dataframes to JSON-safe records
- Apply safe numeric conversions for integers and floats
- Return structured responses suitable for frontend consumption

Response schemas:
- Vectors endpoint: includes `data`, `total`, `limit`, `offset`, `pattern_counts`, and `length_distribution`
- AI patterns endpoint: includes `data` and `count`

**Section sources**
- [api.py:225-250](file://api.py#L225-L250)
- [api.py:253-256](file://api.py#L253-L256)
- [api.py:37-70](file://api.py#L37-L70)

## Architecture Overview
The WGL analysis pipeline connects frontend requests to backend endpoints, which read CSV files and return JSON responses.

```mermaid
sequenceDiagram
participant FE as "WGLAnalysis.jsx"
participant EP as "endpoints.js"
participant AX as "index.js (Axios)"
participant BE as "api.py"
participant FS as "dashboard_data"
FE->>EP : fetchWGLVectors(limit, offset)
EP->>AX : GET /api/wgl/vectors?limit&offset
AX->>BE : HTTP Request
BE->>FS : Load wgl_vectors.csv
BE-->>AX : JSON response (data, total, pattern_counts, length_distribution)
AX-->>EP : Response data
EP-->>FE : Vectors data
FE->>EP : fetchWGLAIPatterns()
EP->>AX : GET /api/wgl/ai-patterns
AX->>BE : HTTP Request
BE->>FS : Load wgl_ai_pattern_summary.csv
BE-->>AX : JSON response (data, count)
AX-->>EP : Response data
EP-->>FE : AI patterns data
```

**Diagram sources**
- [WGLAnalysis.jsx:32-33](file://frontend/src/pages/WGLAnalysis.jsx#L32-L33)
- [endpoints.js:15-16](file://frontend/src/api/endpoints.js#L15-L16)
- [index.js:6-10](file://frontend/src/api/index.js#L6-L10)
- [api.py:225-250](file://api.py#L225-L250)
- [api.py:253-256](file://api.py#L253-L256)

## Detailed Component Analysis

### WGL Vectors Endpoint (`/api/wgl/vectors`)
Purpose:
- Serve WGL vector records with pagination
- Compute pattern frequency distributions (top N patterns)
- Compute vector length distributions (counts per vector length)

Processing logic:
- Loads `wgl_vectors.csv`
- Applies pagination via `limit` and `offset`
- Computes pattern counts by aggregating `pattern_label`
- Computes length distribution by counting occurrences of each `num_values`

Response schema:
- `data`: array of vector records (JSON-safe)
- `total`: total number of rows in the dataset
- `limit`: requested page size
- `offset`: requested offset
- `pattern_counts`: array of `{ pattern_label, count }` for top patterns
- `length_distribution`: array of `{ num_values, count }` for vector lengths

```mermaid
flowchart TD
Start(["Request /api/wgl/vectors"]) --> Load["Load wgl_vectors.csv"]
Load --> Paginate["Apply limit/offset"]
Paginate --> PatternAgg["Compute pattern_label counts"]
Paginate --> LengthAgg["Compute num_values counts"]
PatternAgg --> BuildResp["Build response with data, total, limit, offset, pattern_counts"]
LengthAgg --> BuildResp
BuildResp --> SafeConv["Ensure JSON-safe numeric values"]
SafeConv --> End(["Return JSON"])
```

**Diagram sources**
- [api.py:225-250](file://api.py#L225-L250)
- [api.py:37-70](file://api.py#L37-L70)

**Section sources**
- [api.py:225-250](file://api.py#L225-L250)
- [api.py:37-70](file://api.py#L37-L70)

### WGL AI Patterns Endpoint (`/api/wgl/ai-patterns`)
Purpose:
- Serve AI-enhanced pattern summaries for WGL patterns
- Provide anomaly counts and rates for prioritization

Processing logic:
- Loads `wgl_ai_pattern_summary.csv`
- Converts to JSON-safe records
- Returns dataset metadata and row count

Response schema:
- `data`: array of AI pattern summary records (JSON-safe)
- `count`: total number of AI pattern summary rows

```mermaid
sequenceDiagram
participant FE as "WGLAnalysis.jsx"
participant EP as "endpoints.js"
participant AX as "index.js"
participant BE as "api.py"
participant FS as "dashboard_data"
FE->>EP : fetchWGLAIPatterns()
EP->>AX : GET /api/wgl/ai-patterns
AX->>BE : HTTP Request
BE->>FS : Load wgl_ai_pattern_summary.csv
BE-->>AX : JSON { data, count }
AX-->>EP : Response
EP-->>FE : AI patterns data
```

**Diagram sources**
- [WGLAnalysis.jsx:33](file://frontend/src/pages/WGLAnalysis.jsx#L33)
- [endpoints.js:16](file://frontend/src/api/endpoints.js#L16)
- [api.py:253-256](file://api.py#L253-L256)

**Section sources**
- [api.py:253-256](file://api.py#L253-L256)

### Frontend Integration (`WGLAnalysis.jsx`)
The frontend page integrates with the backend via typed endpoint functions and a shared data fetching hook:
- Uses `fetchWGLVectors()` and `fetchWGLAIPatterns()` to retrieve data
- Renders metrics, bar charts for patterns and vector lengths, and data tables
- Leverages `useApiData()` for robust loading and retry logic

```mermaid
graph TB
PAGE["WGLAnalysis.jsx"]
HOOK["useApiData.js"]
ENDPOINTS["endpoints.js"]
AXIOS["index.js"]
API["api.py"]
PAGE --> HOOK
PAGE --> ENDPOINTS
ENDPOINTS --> AXIOS
AXIOS --> API
```

**Diagram sources**
- [WGLAnalysis.jsx:31-38](file://frontend/src/pages/WGLAnalysis.jsx#L31-L38)
- [useApiData.js:12-46](file://frontend/src/hooks/useApiData.js#L12-L46)
- [endpoints.js:15-16](file://frontend/src/api/endpoints.js#L15-L16)
- [index.js:6-10](file://frontend/src/api/index.js#L6-L10)
- [api.py:223-256](file://api.py#L223-L256)

**Section sources**
- [WGLAnalysis.jsx:31-38](file://frontend/src/pages/WGLAnalysis.jsx#L31-L38)
- [useApiData.js:12-46](file://frontend/src/hooks/useApiData.js#L12-L46)
- [endpoints.js:15-16](file://frontend/src/api/endpoints.js#L15-L16)
- [index.js:6-10](file://frontend/src/api/index.js#L6-L10)

## Dependency Analysis
The WGL endpoints depend on CSV datasets located in the `dashboard_data` directory. The frontend depends on the backend endpoints and a shared Axios configuration.

```mermaid
graph TB
API["api.py"]
VECTORS["wgl_vectors.csv"]
AI_SUM["wgl_ai_pattern_summary.csv"]
FE_PAGE["WGLAnalysis.jsx"]
FE_ENDP["endpoints.js"]
FE_AXIOS["index.js"]
API --> VECTORS
API --> AI_SUM
FE_PAGE --> FE_ENDP
FE_ENDP --> FE_AXIOS
FE_ENDP --> API
```

**Diagram sources**
- [api.py:31-32](file://api.py#L31-L32)
- [wgl_vectors.csv:1](file://dashboard_data/wgl_vectors.csv#L1)
- [wgl_ai_pattern_summary.csv:1](file://dashboard_data/wgl_ai_pattern_summary.csv#L1)
- [WGLAnalysis.jsx:31-38](file://frontend/src/pages/WGLAnalysis.jsx#L31-L38)
- [endpoints.js:15-16](file://frontend/src/api/endpoints.js#L15-L16)
- [index.js:6-10](file://frontend/src/api/index.js#L6-L10)

**Section sources**
- [api.py:31-32](file://api.py#L31-L32)
- [wgl_vectors.csv:1](file://dashboard_data/wgl_vectors.csv#L1)
- [wgl_ai_pattern_summary.csv:1](file://dashboard_data/wgl_ai_pattern_summary.csv#L1)
- [WGLAnalysis.jsx:31-38](file://frontend/src/pages/WGLAnalysis.jsx#L31-L38)
- [endpoints.js:15-16](file://frontend/src/api/endpoints.js#L15-L16)
- [index.js:6-10](file://frontend/src/api/index.js#L6-L10)

## Performance Considerations
- Pagination: The vectors endpoint supports `limit` and `offset` to avoid large payloads and enable incremental loading.
- Aggregation caching: Pattern and length distributions are computed on-the-fly; consider precomputing and caching for very large datasets.
- JSON safety: Numeric conversion helpers ensure safe serialization; avoid unnecessary repeated conversions in client-side rendering.
- Network efficiency: Use the generic `/api/raw/{dataset_key}` endpoint for bulk access when needed, but prefer dedicated endpoints for UI-specific aggregations.

## Troubleshooting Guide
Common issues and resolutions:
- Missing CSV files: If a CSV is absent, the loader returns an empty DataFrame; verify `dashboard_data` path and file presence.
- JSON serialization errors: The helper replaces infinite and NaN values with null; ensure client-side code handles nulls appropriately.
- CORS errors: Verify allowed origins in middleware configuration match the frontend origin.
- Endpoint not found: Confirm endpoint paths and method signatures match the backend definitions.

**Section sources**
- [api.py:37-46](file://api.py#L37-L46)
- [api.py:223-256](file://api.py#L223-L256)
- [api.py:24-29](file://api.py#L24-L29)

## Conclusion
The WGL analysis endpoints provide efficient access to vector records, pattern frequencies, vector length distributions, and AI pattern summaries. They integrate seamlessly with the frontend WGL Analysis page, enabling interactive exploration and supporting tester vector optimization workflows through prioritized anomaly insights and distribution analytics.