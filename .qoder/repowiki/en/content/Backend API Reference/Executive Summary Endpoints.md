# Executive Summary Endpoints

<cite>
**Referenced Files in This Document**
- [api.py](file://api.py)
- [ExecutiveSummary.jsx](file://frontend/src/pages/ExecutiveSummary.jsx)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [input_file_summary.csv](file://dashboard_data/input_file_summary.csv)
- [ai_model_summary.csv](file://dashboard_data/ai_model_summary.csv)
- [stil_ai_pattern_summary.csv](file://dashboard_data/stil_ai_pattern_summary.csv)
- [final_recommendation_summary.csv](file://dashboard_data/final_recommendation_summary.csv)
- [stil_vectors.csv](file://dashboard_data/stil_vectors.csv)
- [wgl_vectors.csv](file://dashboard_data/wgl_vectors.csv)
- [spf_localized_failures.csv](file://dashboard_data/spf_localized_failures.csv)
- [stil_localized_failures.csv](file://dashboard_data/stil_localized_failures.csv)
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
This document provides comprehensive API documentation for the executive summary endpoints, focusing on the `/api/summary` endpoint that aggregates KPI metrics for the Executive Summary dashboard. It explains how data is loaded from CSV files, transformed into JSON-safe formats, and aggregated into a unified response. The documentation covers request/response schemas, parameter specifications, data validation rules, and integration patterns for frontend consumption.

## Project Structure
The executive summary functionality spans backend API endpoints, CSV data sources, and frontend integration:

- Backend: FastAPI application serving REST endpoints
- Data: CSV files under `dashboard_data/`
- Frontend: React components consuming the API via typed endpoint functions

```mermaid
graph TB
subgraph "Backend"
API[FastAPI Application]
Endpoints["Endpoints<br/>/api/summary, /api/input-files,<br/>/api/ai/model-summary"]
Helpers["Helpers<br/>load_csv(), df_to_records(),<br/>safe_int(), safe_float()"]
end
subgraph "Data"
CSVs["CSV Files<br/>input_file_summary.csv<br/>ai_model_summary.csv<br/>stil_ai_pattern_summary.csv<br/>final_recommendation_summary.csv<br/>stil_vectors.csv<br/>wgl_vectors.csv<br/>spf_localized_failures.csv<br/>stil_localized_failures.csv"]
end
subgraph "Frontend"
ExecPage["ExecutiveSummary.jsx"]
Hooks["useApiData.js"]
EndpointsJS["endpoints.js"]
end
ExecPage --> Hooks
Hooks --> EndpointsJS
EndpointsJS --> API
API --> Helpers
Helpers --> CSVs
```

**Diagram sources**
- [api.py](file://api.py)
- [ExecutiveSummary.jsx](file://frontend/src/pages/ExecutiveSummary.jsx)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)

**Section sources**
- [api.py](file://api.py)
- [ExecutiveSummary.jsx](file://frontend/src/pages/ExecutiveSummary.jsx)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)

## Core Components
This section documents the `/api/summary` endpoint and supporting helpers that transform CSV data into a JSON-safe, aggregated response.

- Endpoint: GET `/api/summary`
- Purpose: Aggregate KPI metrics for the Executive Summary dashboard
- Data sources:
  - `stil_vectors.csv`
  - `wgl_vectors.csv`
  - `spf_flops.csv`
  - `spf_chains.csv`
  - `final_recommendation_summary.csv`
  - `ai_enriched_failures.csv`
  - `stil_ai_pattern_summary.csv`
  - `wgl_ai_pattern_summary.csv`
  - `spf_localized_failures.csv`
  - `stil_localized_failures.csv`

Key transformations:
- CSV loading with fallback to empty DataFrame when missing
- JSON-safe conversion replacing NaN/Inf with None
- Safe numeric conversions (int/float) with defaults
- Aggregation of counts, rates, and averages

Response schema (fields returned by the endpoint):
- stil_vectors: integer count
- wgl_vectors: integer count
- spf_flops: integer count
- spf_chains: integer count
- ai_recommendations: integer count
- total_anomalies: integer sum
- stil_anomalies: integer sum
- wgl_anomalies: integer sum
- total_vectors: integer sum
- anomaly_rate_pct: float percentage (rounded to 2 decimals)
- stil_patterns: integer unique count
- wgl_patterns: integer unique count
- total_patterns: integer sum
- ai_enriched_failures: integer count
- spf_failures: integer count
- stil_failures: integer count
- total_failures: integer sum
- avg_ai_priority_score: float average (rounded to 4 decimals)

Validation rules:
- Missing CSV files are handled gracefully by returning zero counts
- Numeric fields default to 0 for missing/invalid values
- Percentages and averages are rounded to prevent excessive precision

**Section sources**
- [api.py](file://api.py)

## Architecture Overview
The executive summary pipeline follows a predictable flow: frontend requests summary data, the backend loads and transforms CSV files, and returns a consolidated JSON payload.

```mermaid
sequenceDiagram
participant FE as "Frontend<br/>ExecutiveSummary.jsx"
participant Hook as "useApiData.js"
participant EP as "endpoints.js"
participant API as "FastAPI<br/>/api/summary"
participant Helper as "Helpers<br/>load_csv(), df_to_records()"
participant CSV as "CSV Files"
FE->>Hook : useApiData(fetchSummary)
Hook->>EP : fetchSummary()
EP->>API : GET /api/summary
API->>Helper : load_csv("stil_vectors.csv")
API->>Helper : load_csv("wgl_vectors.csv")
API->>Helper : load_csv("spf_flops.csv")
API->>Helper : load_csv("spf_chains.csv")
API->>Helper : load_csv("final_recommendation_summary.csv")
API->>Helper : load_csv("ai_enriched_failures.csv")
API->>Helper : load_csv("stil_ai_pattern_summary.csv")
API->>Helper : load_csv("wgl_ai_pattern_summary.csv")
API->>Helper : load_csv("spf_localized_failures.csv")
API->>Helper : load_csv("stil_localized_failures.csv")
Helper->>CSV : Read CSV files
CSV-->>Helper : DataFrame or empty
Helper-->>API : JSON-safe records
API-->>EP : Aggregated JSON response
EP-->>Hook : Parsed JSON
Hook-->>FE : Summary data for rendering
```

**Diagram sources**
- [ExecutiveSummary.jsx](file://frontend/src/pages/ExecutiveSummary.jsx)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [api.py](file://api.py)

## Detailed Component Analysis

### Backend Endpoint: /api/summary
The `/api/summary` endpoint aggregates KPI metrics by loading multiple CSV files and computing derived values.

Processing logic:
- Load CSV files into DataFrames using a helper that replaces NaN/Inf with None
- Compute anomaly counts from STIL and WGL AI pattern summaries
- Count unique patterns from STIL and WGL vectors
- Calculate anomaly rate as total_anomalies / total_vectors * 100
- Compute average AI priority score from final recommendation summary
- Return a structured JSON object containing all metrics

```mermaid
flowchart TD
Start(["GET /api/summary"]) --> Load["Load CSV files<br/>stil_vectors, wgl_vectors,<br/>spf_flops, spf_chains,<br/>final_recommendation,<br/>ai_enriched_failures,<br/>stil_ai_pattern_summary,<br/>wgl_ai_pattern_summary,<br/>spf_localized_failures,<br/>stil_localized_failures"]
Load --> Anomalies["Compute STIL/WGL anomaly counts"]
Load --> Patterns["Count unique patterns"]
Load --> Vectors["Count total vectors"]
Load --> Priority["Average AI priority score"]
Anomalies --> Rate["Calculate anomaly_rate_pct"]
Patterns --> Totals["Compute total_anomalies, total_patterns"]
Vectors --> Totals
Priority --> Response["Build JSON response"]
Totals --> Response
Rate --> Response
Response --> End(["Return aggregated metrics"])
```

**Diagram sources**
- [api.py](file://api.py)

**Section sources**
- [api.py](file://api.py)

### Frontend Integration: Executive Summary Page
The frontend consumes the `/api/summary` endpoint and generates AI insights dynamically from the returned metrics.

Key integration points:
- `fetchSummary`: typed endpoint that calls GET `/api/summary`
- `useApiData`: generic hook handling loading/error states and retry logic
- `generateInsights`: client-side logic that produces contextual insights based on summary metrics and STIL vector distributions

```mermaid
sequenceDiagram
participant Page as "ExecutiveSummary.jsx"
participant Hook as "useApiData"
participant EP as "endpoints.js"
participant API as "FastAPI"
participant STIL as "STIL Vectors Endpoint"
Page->>Hook : useApiData(fetchSummary)
Hook->>EP : fetchSummary()
EP->>API : GET /api/summary
API-->>EP : Summary JSON
EP-->>Hook : Summary data
Hook-->>Page : Summary ready
Page->>Hook : useApiData(() => fetchSTILVectors(1000, 0))
Hook->>EP : fetchSTILVectors(1000, 0)
EP->>API : GET /api/stil/vectors?limit=1000&offset=0
API-->>EP : STIL vector data + aggregations
EP-->>Hook : STIL data
Hook-->>Page : STIL data for chart
Page->>Page : generateInsights(summary, stilData)
Page-->>Page : Render AI insights banner
```

**Diagram sources**
- [ExecutiveSummary.jsx](file://frontend/src/pages/ExecutiveSummary.jsx)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [api.py](file://api.py)

**Section sources**
- [ExecutiveSummary.jsx](file://frontend/src/pages/ExecutiveSummary.jsx)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [endpoints.js](file://frontend/src/api/endpoints.js)

### Data Loading and Transformation Helpers
The backend provides helper functions to ensure robust data loading and JSON-safe transformations.

- `load_csv(name)`: Loads CSV from `dashboard_data/`, returns empty DataFrame if missing, replaces NaN/Inf with None
- `df_to_records(df)`: Converts DataFrame to list of dictionaries suitable for JSON serialization
- `safe_int(val)`: Converts to integer, defaulting to 0 for None/NaN
- `safe_float(val, decimals=4)`: Converts to float, defaulting to 0.0 and rounding to specified decimals

These helpers are used across endpoints to maintain consistency and prevent serialization errors.

**Section sources**
- [api.py](file://api.py)

### Request/Response Specifications

- Endpoint: `GET /api/summary`
- Authentication: Not specified in the backend; CORS configured for development origins
- Request parameters: None
- Response body: JSON object containing aggregated KPI metrics

Typical response fields:
- `stil_vectors`: number
- `wgl_vectors`: number
- `spf_flops`: number
- `spf_chains`: number
- `ai_recommendations`: number
- `total_anomalies`: number
- `stil_anomalies`: number
- `wgl_anomalies`: number
- `total_vectors`: number
- `anomaly_rate_pct`: number (percentage)
- `stil_patterns`: number
- `wgl_patterns`: number
- `total_patterns`: number
- `ai_enriched_failures`: number
- `spf_failures`: number
- `stil_failures`: number
- `total_failures`: number
- `avg_ai_priority_score`: number (average)

Validation rules:
- All numeric fields default to 0 when data is missing or invalid
- Percentages and averages are rounded to avoid excessive precision
- Empty DataFrames are handled gracefully

Integration patterns:
- Frontend calls `fetchSummary()` and renders metric cards
- Additional insights are generated client-side using `generateInsights()`
- STIL vector data is fetched separately for chart visualization

**Section sources**
- [api.py](file://api.py)
- [ExecutiveSummary.jsx](file://frontend/src/pages/ExecutiveSummary.jsx)

## Dependency Analysis
The executive summary endpoint depends on multiple CSV datasets. Understanding these dependencies helps anticipate impact when data changes.

```mermaid
graph TB
Summary["/api/summary"]
STIL_AI["stil_ai_pattern_summary.csv"]
WGL_AI["wgl_ai_pattern_summary.csv"]
STIL_VEC["stil_vectors.csv"]
WGL_VEC["wgl_vectors.csv"]
SP_FLOPS["spf_flops.csv"]
SP_CHAINS["spf_chains.csv"]
REC_SUM["final_recommendation_summary.csv"]
AI_ENR["ai_enriched_failures.csv"]
SPF_FAIL["spf_localized_failures.csv"]
STIL_FAIL["stil_localized_failures.csv"]
Summary --> STIL_AI
Summary --> WGL_AI
Summary --> STIL_VEC
Summary --> WGL_VEC
Summary --> SP_FLOPS
Summary --> SP_CHAINS
Summary --> REC_SUM
Summary --> AI_ENR
Summary --> SPF_FAIL
Summary --> STIL_FAIL
```

**Diagram sources**
- [api.py](file://api.py)

**Section sources**
- [api.py](file://api.py)

## Performance Considerations
- CSV loading: All endpoints load CSV files synchronously; consider caching or lazy loading for large datasets
- Aggregation: Simple operations (sums, counts, means) are efficient; avoid unnecessary repeated computations
- JSON serialization: Helpers ensure NaN/Inf replacement prevents serialization errors and reduces overhead
- Frontend pagination: STIL/WGL endpoints support limit/offset; apply similar patterns for summary data if needed

## Troubleshooting Guide
Common issues and resolutions:
- Missing CSV files: The backend returns zeros for missing files; verify file paths under `dashboard_data/`
- Serialization errors: Helpers replace NaN/Inf with None; ensure no custom transformations reintroduce problematic values
- Empty DataFrames: Aggregation functions handle empty DataFrames gracefully; confirm column names match expectations
- CORS errors: Verify allowed origins in middleware configuration
- Frontend loading states: The generic hook handles single retry on failure; inspect error messages for underlying causes

**Section sources**
- [api.py](file://api.py)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)

## Conclusion
The `/api/summary` endpoint provides a centralized, JSON-safe aggregation of KPI metrics derived from multiple CSV datasets. Its design emphasizes robustness through safe numeric conversions and graceful handling of missing data, while the frontend integrates the data to render dynamic insights and visualizations. Following the documented request/response specifications and validation rules ensures reliable integration and predictable behavior across environments.