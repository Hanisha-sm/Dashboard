# Backend API Reference

<cite>
**Referenced Files in This Document**
- [api.py](file://api.py)
- [requirements_api.txt](file://requirements_api.txt)
- [frontend/src/api/index.js](file://frontend/src/api/index.js)
- [frontend/src/api/endpoints.js](file://frontend/src/api/endpoints.js)
- [frontend/src/pages/ExecutiveSummary.jsx](file://frontend/src/pages/ExecutiveSummary.jsx)
- [frontend/src/pages/SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)
- [frontend/src/pages/STILAnalysis.jsx](file://frontend/src/pages/STILAnalysis.jsx)
- [frontend/src/pages/WGLAnalysis.jsx](file://frontend/src/pages/WGLAnalysis.jsx)
- [frontend/src/pages/AIAnomalyIntelligence.jsx](file://frontend/src/pages/AIAnomalyIntelligence.jsx)
- [frontend/src/pages/RawDataExplorer.jsx](file://frontend/src/pages/RawDataExplorer.jsx)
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
This document provides a comprehensive API reference for the FastAPI backend of the ATE AI Failure Intelligence Dashboard. It catalogs all REST endpoints, their HTTP methods, URL patterns, request parameters, response schemas, and error handling behavior. It also covers CORS configuration, data transformation utilities, and practical usage patterns for frontend integration.

## Project Structure
The backend is implemented as a single FastAPI application that serves analytics datasets derived from CSV files located under the dashboard_data directory. The frontend consumes these endpoints via a proxied base path.

```mermaid
graph TB
subgraph "Backend"
A["FastAPI App<br/>api.py"]
B["CSV Data Directory<br/>dashboard_data/*.csv"]
end
subgraph "Frontend"
C["Axios Instance<br/>frontend/src/api/index.js"]
D["Endpoint Functions<br/>frontend/src/api/endpoints.js"]
E["Pages consuming endpoints<br/>ExecutiveSummary.jsx, SPFStructure.jsx, STILAnalysis.jsx, WGLAnalysis.jsx, AIAnomalyIntelligence.jsx, RawDataExplorer.jsx"]
end
C --> D
D --> A
A --> B
E --> D
```

**Diagram sources**
- [api.py:16-375](file://api.py#L16-L375)
- [frontend/src/api/index.js:6-10](file://frontend/src/api/index.js#L6-L10)
- [frontend/src/api/endpoints.js:7-26](file://frontend/src/api/endpoints.js#L7-L26)

**Section sources**
- [api.py:16-375](file://api.py#L16-L375)
- [frontend/src/api/index.js:6-10](file://frontend/src/api/index.js#L6-L10)
- [frontend/src/api/endpoints.js:7-26](file://frontend/src/api/endpoints.js#L7-L26)

## Core Components
- FastAPI application with CORS middleware configured to allow the React development server and localhost ports.
- Centralized CSV loader that safely handles missing files and replaces invalid numeric values for JSON serialization.
- Utility functions for safe integer/float conversion and DataFrame-to-records conversion.
- Endpoint groups:
  - Executive summary KPI aggregation
  - SPF analysis (scan chains, flops, localized failures)
  - STIL analysis (vectors, channels, localized failures, AI patterns)
  - WGL analysis (vectors, AI patterns)
  - AI intelligence (enriched failures, model summary, recommendations)
  - Input and parser metadata
  - Raw dataset access and discovery

**Section sources**
- [api.py:16-29](file://api.py#L16-L29)
- [api.py:37-70](file://api.py#L37-L70)
- [api.py:74-375](file://api.py#L74-L375)

## Architecture Overview
The backend exposes REST endpoints grouped by functional domain. Frontend pages call typed endpoint functions that use a shared Axios instance with a base URL of /api, which is commonly proxied to the FastAPI server.

```mermaid
sequenceDiagram
participant FE as "Frontend Page"
participant AX as "Axios Instance (/api)"
participant EP as "Endpoint Function"
participant APP as "FastAPI App"
participant CSV as "CSV Loader"
FE->>EP : Call typed endpoint
EP->>AX : GET /api/<endpoint>
AX->>APP : HTTP Request
APP->>CSV : load_csv(file)
CSV-->>APP : DataFrame or empty
APP-->>AX : JSON Response
AX-->>EP : Parsed JSON
EP-->>FE : Response data
```

**Diagram sources**
- [frontend/src/api/index.js:6-10](file://frontend/src/api/index.js#L6-L10)
- [frontend/src/api/endpoints.js:7-26](file://frontend/src/api/endpoints.js#L7-L26)
- [api.py:37-70](file://api.py#L37-L70)

## Detailed Component Analysis

### CORS Configuration
- Origins allowed: development server and common local ports.
- Credentials, methods, and headers are permitted broadly.

**Section sources**
- [api.py:22-29](file://api.py#L22-L29)

### Data Transformation Utilities
- load_csv(name): Loads CSV from dashboard_data; returns empty DataFrame if missing; replaces inf/-inf and NaN with None for safe JSON serialization.
- df_to_records(df): Converts DataFrame to list of dicts suitable for JSON.
- safe_int(val): Returns 0 for None/NaN.
- safe_float(val, decimals=4): Returns 0.0 for None/NaN, rounded to N decimals.

**Section sources**
- [api.py:37-70](file://api.py#L37-L70)

### Executive Summary Endpoints
- Base path: /api/summary
- Method: GET
- Purpose: Aggregated KPI metrics derived from multiple CSVs.
- Response shape:
  - stil_vectors: number
  - wgl_vectors: number
  - spf_flops: number
  - spf_chains: number
  - ai_recommendations: number
  - total_anomalies: number
  - stil_anomalies: number
  - wgl_anomalies: number
  - total_vectors: number
  - anomaly_rate_pct: number
  - stil_patterns: number
  - wgl_patterns: number
  - total_patterns: number
  - ai_enriched_failures: number
  - spf_failures: number
  - stil_failures: number
  - total_failures: number
  - avg_ai_priority_score: number

Usage example (frontend):
- Endpoint function: fetchSummary
- Typical call: fetchSummary()

**Section sources**
- [api.py:74-128](file://api.py#L74-L128)
- [frontend/src/api/endpoints.js:7](file://frontend/src/api/endpoints.js#L7)
- [frontend/src/pages/ExecutiveSummary.jsx:78](file://frontend/src/pages/ExecutiveSummary.jsx#L78)

### SPF Analysis Endpoints
- Base path: /api/spf/chains
  - Method: GET
  - Response: { data: array, count: number }
- Base path: /api/spf/flops
  - Method: GET
  - Response: { data: array, count: number, flops_per_chain: array }
  - flops_per_chain aggregates flop counts by chain_name when available.
- Base path: /api/spf/failures
  - Method: GET
  - Response: { data: array, count: number }

Usage examples (frontend):
- fetchSPFChains(), fetchSPFFlops(), fetchSPFFailures()

**Section sources**
- [api.py:133-160](file://api.py#L133-L160)
- [frontend/src/api/endpoints.js:8-10](file://frontend/src/api/endpoints.js#L8-L10)
- [frontend/src/pages/SPFStructure.jsx:73-74](file://frontend/src/pages/SPFStructure.jsx#L73-L74)

### STIL Analysis Endpoints
- Base path: /api/stil/vectors
  - Method: GET
  - Query parameters:
    - limit: integer, default 1000
    - offset: integer, default 0
  - Response: { data: array, total: number, limit: number, offset: number, vector_type_distribution: array, pattern_counts: array }
  - vector_type_distribution: value counts for vector_type column.
  - pattern_counts: top-N value counts for pattern_label column.
- Base path: /api/stil/channels
  - Method: GET
  - Response: { data: array, count: number }
- Base path: /api/stil/failures
  - Method: GET
  - Response: { data: array, count: number, location_counts: array }
  - location_counts: value counts for estimated_location when present.
- Base path: /api/stil/ai-patterns
  - Method: GET
  - Response: { data: array, count: number }

Usage examples (frontend):
- fetchSTILVectors(limit, offset), fetchSTILChannels(), fetchSTILFailures(), fetchSTILAIPatterns()

**Section sources**
- [api.py:165-220](file://api.py#L165-L220)
- [frontend/src/api/endpoints.js:11-14](file://frontend/src/api/endpoints.js#L11-L14)
- [frontend/src/pages/STILAnalysis.jsx:33-34](file://frontend/src/pages/STILAnalysis.jsx#L33-L34)

### WGL Analysis Endpoints
- Base path: /api/wgl/vectors
  - Method: GET
  - Query parameters:
    - limit: integer, default 1000
    - offset: integer, default 0
  - Response: { data: array, total: number, limit: number, offset: number, pattern_counts: array, length_distribution: array }
  - pattern_counts: top-N value counts for pattern_label column.
  - length_distribution: value counts for num_values column.
- Base path: /api/wgl/ai-patterns
  - Method: GET
  - Response: { data: array, count: number }

Usage examples (frontend):
- fetchWGLVectors(limit, offset), fetchWGLAIPatterns()

**Section sources**
- [api.py:225-256](file://api.py#L225-L256)
- [frontend/src/api/endpoints.js:15-16](file://frontend/src/api/endpoints.js#L15-L16)
- [frontend/src/pages/WGLAnalysis.jsx:32-33](file://frontend/src/pages/WGLAnalysis.jsx#L32-L33)

### AI Intelligence Endpoints
- Base path: /api/ai/enriched-failures
  - Method: GET
  - Query parameters:
    - limit: integer, default 500
    - offset: integer, default 0
  - Response: { data: array, total: number, limit: number, offset: number }
- Base path: /api/ai/model-summary
  - Method: GET
  - Response: { data: array, count: number }
- Base path: /api/ai/recommendations/same
  - Method: GET
  - Response: { data: array, count: number }
- Base path: /api/ai/recommendations/cross
  - Method: GET
  - Response: { data: array, count: number }
- Base path: /api/ai/final-recommendations
  - Method: GET
  - Response: { data: array, count: number, mode_breakdown: array }
  - mode_breakdown: value counts for recommendation_mode when present.

Usage examples (frontend):
- fetchAIEnrichedFailures(limit, offset), fetchAIModelSummary(), fetchAIRecommSame(), fetchAIRecommCross(), fetchFinalRecommendations()

**Section sources**
- [api.py:261-302](file://api.py#L261-L302)
- [frontend/src/api/endpoints.js:17-21](file://frontend/src/api/endpoints.js#L17-L21)
- [frontend/src/pages/AIAnomalyIntelligence.jsx:41-44](file://frontend/src/pages/AIAnomalyIntelligence.jsx#L41-L44)

### Input File and Parser Metadata Endpoints
- Base path: /api/input-files
  - Method: GET
  - Response: { data: array, count: number }
- Base path: /api/parser-capabilities
  - Method: GET
  - Response: { data: array, count: number }

Usage examples (frontend):
- fetchInputFiles(), fetchParserCapabilities()

**Section sources**
- [api.py:307-316](file://api.py#L307-L316)
- [frontend/src/api/endpoints.js:22-23](file://frontend/src/api/endpoints.js#L22-L23)

### Raw Dataset Endpoints
- Base path: /api/datasets
  - Method: GET
  - Response: { datasets: array of { key: string, file: string, rows: number, columns: array } }
- Base path: /api/raw/{dataset_key}
  - Method: GET
  - Path parameter: dataset_key (string)
  - Query parameters:
    - limit: integer, default 500
    - offset: integer, default 0
  - Response: { dataset: string, columns: array, total: number, limit: number, offset: number, data: array }
  - Behavior: Returns 404 if dataset_key is not recognized; available keys are enumerated by /api/datasets.

Usage examples (frontend):
- fetchDatasets(), fetchRawDataset(key, limit, offset)

**Section sources**
- [api.py:321-367](file://api.py#L321-L367)
- [frontend/src/api/endpoints.js:24-25](file://frontend/src/api/endpoints.js#L24-L25)
- [frontend/src/pages/RawDataExplorer.jsx:15-22](file://frontend/src/pages/RawDataExplorer.jsx#L15-L22)

### Health Check Endpoint
- Base path: /api/health
  - Method: GET
  - Response: { status: string, data_dir: string, data_dir_exists: boolean }

**Section sources**
- [api.py:372-375](file://api.py#L372-L375)

## Dependency Analysis
External dependencies for the backend:
- fastapi>=0.110.0
- uvicorn[standard]>=0.29.0
- pandas>=2.0.0

Frontend integration dependencies:
- axios for HTTP client with base URL /api
- Recharts and Ant Design-like components for visualization and tables

```mermaid
graph LR
FE["Frontend Pages"] --> AX["Axios (/api)"]
AX --> API["FastAPI Endpoints"]
API --> UTIL["Utilities<br/>load_csv, df_to_records, safe_*"]
API --> DATA["dashboard_data/*.csv"]
```

**Diagram sources**
- [requirements_api.txt:1-4](file://requirements_api.txt#L1-L4)
- [frontend/src/api/index.js:6-10](file://frontend/src/api/index.js#L6-L10)
- [api.py:37-70](file://api.py#L37-L70)

**Section sources**
- [requirements_api.txt:1-4](file://requirements_api.txt#L1-L4)
- [frontend/src/api/index.js:6-10](file://frontend/src/api/index.js#L6-L10)
- [api.py:37-70](file://api.py#L37-L70)

## Performance Considerations
- Pagination defaults:
  - STIL vectors: limit 1000, offset 0
  - WGL vectors: limit 1000, offset 0
  - AI enriched failures: limit 500, offset 0
  - Raw dataset: limit 500, offset 0
- Aggregation responses compute distributions and counts server-side, reducing client-side computation.
- CSV loading replaces infinite/NaN values to avoid serialization errors and reduce downstream processing overhead.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- 404 Not Found on /api/raw/{dataset_key}:
  - Cause: dataset_key not in the built-in mapping.
  - Action: Call /api/datasets to discover valid keys and their row counts.
- Empty or partial data:
  - Cause: Missing CSV file or empty dataset.
  - Action: Verify dashboard_data directory contents and file presence.
- CORS errors:
  - Cause: Requests from disallowed origins.
  - Action: Ensure the frontend runs on an allowed origin or adjust CORS configuration accordingly.

**Section sources**
- [api.py:344-345](file://api.py#L344-L345)
- [api.py:360-367](file://api.py#L360-L367)
- [api.py:22-29](file://api.py#L22-L29)

## Conclusion
The backend provides a focused set of REST endpoints that expose CSV-derived analytics for the ATE AI Failure Intelligence Dashboard. The API follows predictable patterns: paginated lists with totals and aggregations, discovery endpoints for raw datasets, and health checks. The frontend integrates seamlessly via a shared Axios instance and typed endpoint functions.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Endpoint Catalog
- Executive Summary
  - GET /api/summary → { ...KPI metrics... }
- SPF
  - GET /api/spf/chains → { data, count }
  - GET /api/spf/flops → { data, count, flops_per_chain }
  - GET /api/spf/failures → { data, count }
- STIL
  - GET /api/stil/vectors?limit&offset → { data, total, limit, offset, vector_type_distribution, pattern_counts }
  - GET /api/stil/channels → { data, count }
  - GET /api/stil/failures → { data, count, location_counts }
  - GET /api/stil/ai-patterns → { data, count }
- WGL
  - GET /api/wgl/vectors?limit&offset → { data, total, limit, offset, pattern_counts, length_distribution }
  - GET /api/wgl/ai-patterns → { data, count }
- AI Intelligence
  - GET /api/ai/enriched-failures?limit&offset → { data, total, limit, offset }
  - GET /api/ai/model-summary → { data, count }
  - GET /api/ai/recommendations/same → { data, count }
  - GET /api/ai/recommendations/cross → { data, count }
  - GET /api/ai/final-recommendations → { data, count, mode_breakdown }
- Inputs and Parser
  - GET /api/input-files → { data, count }
  - GET /api/parser-capabilities → { data, count }
- Raw Datasets
  - GET /api/datasets → { datasets }
  - GET /api/raw/{dataset_key}?limit&offset → { dataset, columns, total, limit, offset, data }
- Health
  - GET /api/health → { status, data_dir, data_dir_exists }

**Section sources**
- [api.py:74-375](file://api.py#L74-L375)

### Frontend Integration Patterns
- Axios base URL: /api
- Endpoint functions wrap axios.get and return normalized data.data
- Pages pass parameters (limit/offset) to paginated endpoints
- Discovery endpoints populate dataset selection UI

**Section sources**
- [frontend/src/api/index.js:6-10](file://frontend/src/api/index.js#L6-L10)
- [frontend/src/api/endpoints.js:7-26](file://frontend/src/api/endpoints.js#L7-L26)
- [frontend/src/pages/ExecutiveSummary.jsx:78](file://frontend/src/pages/ExecutiveSummary.jsx#L78)
- [frontend/src/pages/SPFStructure.jsx:73-74](file://frontend/src/pages/SPFStructure.jsx#L73-L74)
- [frontend/src/pages/STILAnalysis.jsx:33-34](file://frontend/src/pages/STILAnalysis.jsx#L33-L34)
- [frontend/src/pages/WGLAnalysis.jsx:32-33](file://frontend/src/pages/WGLAnalysis.jsx#L32-L33)
- [frontend/src/pages/AIAnomalyIntelligence.jsx:41-44](file://frontend/src/pages/AIAnomalyIntelligence.jsx#L41-L44)
- [frontend/src/pages/RawDataExplorer.jsx:15-22](file://frontend/src/pages/RawDataExplorer.jsx#L15-L22)