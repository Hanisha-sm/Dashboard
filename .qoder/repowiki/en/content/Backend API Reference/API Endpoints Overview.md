# API Endpoints Overview

<cite>
**Referenced Files in This Document**
- [api.py](file://api.py)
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
This document provides a comprehensive overview of the FastAPI backend’s REST API endpoints that serve semiconductor analytics datasets as JSON. It explains the API architecture, endpoint organization patterns, base URL structure, endpoint naming conventions, parameter validation, CORS configuration, data transformation utilities, and error handling mechanisms. It also outlines the relationship between endpoint categories and their roles in the overall system.

## Project Structure
The backend is implemented as a single FastAPI application module with a dedicated data directory containing CSV files. The API exposes multiple categories of endpoints grouped by domain: summary metrics, SPF (Scan Path Format), STIL (Standard Test Interface Language), WGL (Wireless Generalized Language), AI enrichment and recommendations, input and parser metadata, and a generic raw dataset endpoint.

```mermaid
graph TB
Client["Client Application"] --> API["FastAPI App"]
API --> CORS["CORS Middleware"]
API --> Endpoints["Endpoint Handlers"]
Endpoints --> Helpers["Helper Functions"]
Endpoints --> DataDir["dashboard_data/ (CSV files)"]
Helpers --> Pandas["Pandas DataFrame"]
```

**Diagram sources**
- [api.py:16-29](file://api.py#L16-L29)
- [api.py:37-70](file://api.py#L37-L70)
- [api.py:321-338](file://api.py#L321-L338)

**Section sources**
- [api.py:16-29](file://api.py#L16-L29)
- [api.py:321-338](file://api.py#L321-L338)

## Core Components
- FastAPI application with metadata and CORS configuration
- CSV loader and data transformation helpers
- Category-specific endpoints for aggregated summaries, domain-specific datasets, and a generic raw dataset endpoint
- Health check endpoint for service readiness

Key capabilities:
- JSON-safe conversion of DataFrames
- Safe numeric conversions with defaults for missing or invalid values
- Pagination via limit/offset parameters for large datasets
- Aggregated statistics for charts and dashboards

**Section sources**
- [api.py:16-20](file://api.py#L16-L20)
- [api.py:22-29](file://api.py#L22-L29)
- [api.py:37-70](file://api.py#L37-L70)
- [api.py:74-128](file://api.py#L74-L128)
- [api.py:372-375](file://api.py#L372-L375)

## Architecture Overview
The API follows a straightforward architecture:
- Central FastAPI app registers middleware and routes
- Each route handler loads a specific CSV file, transforms it to JSON-safe records, and returns a standardized response envelope
- A generic raw dataset endpoint allows dynamic access to any registered dataset with pagination and column introspection

```mermaid
graph TB
subgraph "API Layer"
A["/api/summary"]
B["/api/spf/*"]
C["/api/stil/*"]
D["/api/wgl/*"]
E["/api/ai/*"]
F["/api/input-files"]
G["/api/parser-capabilities"]
H["/api/raw/{dataset_key}"]
I["/api/datasets"]
J["/api/health"]
end
subgraph "Data Layer"
R["dashboard_data/*.csv"]
end
A --> R
B --> R
C --> R
D --> R
E --> R
F --> R
G --> R
H --> R
I --> R
J --> R
```

**Diagram sources**
- [api.py:74-128](file://api.py#L74-L128)
- [api.py:133-161](file://api.py#L133-L161)
- [api.py:165-221](file://api.py#L165-L221)
- [api.py:225-257](file://api.py#L225-L257)
- [api.py:261-303](file://api.py#L261-L303)
- [api.py:307-317](file://api.py#L307-L317)
- [api.py:341-367](file://api.py#L341-L367)
- [api.py:372-375](file://api.py#L372-L375)

## Detailed Component Analysis

### Base URL and Naming Conventions
- Base path: /api
- Naming convention: hierarchical segments separated by slashes; category-specific subpaths; resource identifiers as last segments when applicable
- Examples:
  - Aggregated summary: GET /api/summary
  - SPF endpoints: GET /api/spf/chains, GET /api/spf/flops, GET /api/spf/failures
  - STIL endpoints: GET /api/stil/vectors, GET /api/stil/channels, GET /api/stil/failures, GET /api/stil/ai-patterns
  - WGL endpoints: GET /api/wgl/vectors, GET /api/wgl/ai-patterns
  - AI endpoints: GET /api/ai/enriched-failures, GET /api/ai/model-summary, GET /api/ai/recommendations/same, GET /api/ai/recommendations/cross, GET /api/ai/final-recommendations
  - Metadata endpoints: GET /api/input-files, GET /api/parser-capabilities
  - Generic raw dataset: GET /api/raw/{dataset_key}, GET /api/datasets
  - Health: GET /api/health

**Section sources**
- [api.py:74-128](file://api.py#L74-L128)
- [api.py:133-161](file://api.py#L133-L161)
- [api.py:165-221](file://api.py#L165-L221)
- [api.py:225-257](file://api.py#L225-L257)
- [api.py:261-303](file://api.py#L261-L303)
- [api.py:307-317](file://api.py#L307-L317)
- [api.py:341-367](file://api.py#L341-L367)
- [api.py:372-375](file://api.py#L372-L375)

### CORS Configuration
- Origins allowed: development and common production ports
- Credentials permitted
- Methods and headers allowed broadly
- Purpose: enable frontend applications (including dev servers) to call the API from the same origin policy perspective

**Section sources**
- [api.py:22-29](file://api.py#L22-L29)

### Data Transformation Utilities
- CSV loading: loads a CSV from the data directory; returns an empty DataFrame if missing
- JSON safety: replaces infinities and NaN with null-like values; nulls are converted to None for JSON serialization
- Record conversion: converts DataFrame rows to lists of dictionaries
- Numeric safety:
  - safe_int: converts to integer, defaulting to zero for invalid values
  - safe_float: rounds to a fixed number of decimals, defaulting to zero for invalid values

These utilities ensure robustness against malformed or incomplete CSV data.

**Section sources**
- [api.py:37-46](file://api.py#L37-L46)
- [api.py:49-51](file://api.py#L49-L51)
- [api.py:54-70](file://api.py#L54-L70)

### Parameter Validation Patterns
- Pagination: limit and offset parameters are used consistently across vector endpoints to support large datasets
- Presence checks: handlers verify column existence before aggregation to avoid errors
- Enumerated dataset keys: the generic raw endpoint validates dataset keys against a predefined map

Validation outcomes:
- Successful: paginated data returned with metadata
- Not Found: generic raw endpoint raises a 404 with available keys

**Section sources**
- [api.py:166](file://api.py#L166)
- [api.py:228](file://api.py#L228)
- [api.py:265](file://api.py#L265)
- [api.py:344-345](file://api.py#L344-L345)

### Endpoint Categories and Responsibilities

#### Summary Metrics
- Endpoint: GET /api/summary
- Purpose: aggregates KPIs across multiple datasets for executive dashboards
- Data sources: multiple CSVs including anomaly counts, pattern counts, failure counts, and average scores
- Response envelope: includes counts, rates, and derived metrics

```mermaid
flowchart TD
Start(["GET /api/summary"]) --> Load["Load multiple CSVs"]
Load --> Compute["Compute aggregates<br/>counts, rates, averages"]
Compute --> Build["Build summary payload"]
Build --> Return["Return JSON envelope"]
```

**Diagram sources**
- [api.py:74-128](file://api.py#L74-L128)

**Section sources**
- [api.py:74-128](file://api.py#L74-L128)

#### SPF (Scan Path Format)
- Endpoints:
  - GET /api/spf/chains: returns scan chain records and count
  - GET /api/spf/flops: returns flop records, count, and per-chain aggregation
  - GET /api/spf/failures: returns localized failure records and count
- Response envelope: data, count, and optional aggregations for charts

```mermaid
sequenceDiagram
participant Client as "Client"
participant API as "FastAPI"
participant Loader as "load_csv()"
participant DF as "DataFrame"
participant Conv as "df_to_records()"
Client->>API : GET /api/spf/flops
API->>Loader : load_csv("spf_flops.csv")
Loader-->>API : DataFrame
API->>DF : groupby("chain_name") for aggregation
DF-->>API : aggregated Series
API->>Conv : convert to records
Conv-->>API : list of dicts
API-->>Client : {data, count, flops_per_chain}
```

**Diagram sources**
- [api.py:139-154](file://api.py#L139-L154)
- [api.py:37-46](file://api.py#L37-L46)
- [api.py:49-51](file://api.py#L49-L51)

**Section sources**
- [api.py:133-161](file://api.py#L133-L161)

#### STIL (Standard Test Interface Language)
- Endpoints:
  - GET /api/stil/vectors: paginated vector records with distributions for top patterns and vector types
  - GET /api/stil/channels: channel mapping records and count
  - GET /api/stil/failures: localized failure records with estimated location counts
  - GET /api/stil/ai-patterns: AI pattern summary
- Response envelope: data, total, limit, offset, plus distribution charts data

```mermaid
sequenceDiagram
participant Client as "Client"
participant API as "FastAPI"
participant Loader as "load_csv()"
participant DF as "DataFrame"
participant Conv as "df_to_records()"
Client->>API : GET /api/stil/vectors?limit=1000&offset=0
API->>Loader : load_csv("stil_vectors.csv")
Loader-->>API : DataFrame
API->>DF : slice [offset : offset+limit]
DF-->>API : page DataFrame
API->>Conv : convert page to records
Conv-->>API : list of dicts
API-->>Client : {data, total, limit, offset,<br/>vector_type_distribution, pattern_counts}
```

**Diagram sources**
- [api.py:165-191](file://api.py#L165-L191)
- [api.py:37-46](file://api.py#L37-L46)
- [api.py:49-51](file://api.py#L49-L51)

**Section sources**
- [api.py:165-221](file://api.py#L165-L221)

#### WGL (Wireless Generalized Language)
- Endpoints:
  - GET /api/wgl/vectors: paginated vector records with pattern and length distributions
  - GET /api/wgl/ai-patterns: AI pattern summary
- Response envelope: data, total, limit, offset, plus distribution charts data

**Section sources**
- [api.py:225-257](file://api.py#L225-L257)

#### AI Enrichment and Recommendations
- Endpoints:
  - GET /api/ai/enriched-failures: paginated enriched failure records
  - GET /api/ai/model-summary: model metadata
  - GET /api/ai/recommendations/same: same-design recommendations
  - GET /api/ai/recommendations/cross: cross-design recommendations
  - GET /api/ai/final-recommendations: final recommendation summary with mode breakdown
- Response envelope: data, count, and optional breakdowns

**Section sources**
- [api.py:261-303](file://api.py#L261-L303)

#### Input and Parser Metadata
- Endpoints:
  - GET /api/input-files: input file processing summary
  - GET /api/parser-capabilities: parser capability summary
- Response envelope: data, count

**Section sources**
- [api.py:307-317](file://api.py#L307-L317)

#### Generic Raw Dataset Access
- Endpoints:
  - GET /api/raw/{dataset_key}: fetches a dataset by key with pagination and column introspection
  - GET /api/datasets: lists available dataset keys, filenames, row counts, and columns
- Response envelope: dataset metadata, columns, total, limit, offset, and data

```mermaid
sequenceDiagram
participant Client as "Client"
participant API as "FastAPI"
participant Map as "DATASET_MAP"
participant Loader as "load_csv()"
participant DF as "DataFrame"
participant Slice as "slice [offset : offset+limit]"
participant Conv as "df_to_records()"
Client->>API : GET /api/raw/{dataset_key}?limit=500&offset=0
API->>Map : lookup dataset_key
Map-->>API : filename or 404
API->>Loader : load_csv(filename)
Loader-->>API : DataFrame
API->>DF : compute total and slice
DF->>Slice : apply offset/limit
Slice-->>API : page DataFrame
API->>Conv : convert page to records
Conv-->>API : list of dicts
API-->>Client : {dataset, columns, total, limit, offset, data}
```

**Diagram sources**
- [api.py:341-357](file://api.py#L341-L357)
- [api.py:360-367](file://api.py#L360-L367)
- [api.py:321-338](file://api.py#L321-L338)

**Section sources**
- [api.py:321-367](file://api.py#L321-L367)

#### Health Check
- Endpoint: GET /api/health
- Response envelope: service status, data directory path, and existence flag

**Section sources**
- [api.py:372-375](file://api.py#L372-L375)

### Request and Response Handling Patterns
- Request parameters:
  - limit: integer, default 1000 for vector endpoints; default 500 for enriched failures
  - offset: integer, default 0
  - dataset_key: string, validated against DATASET_MAP
- Response envelopes:
  - Consistent shape across endpoints: data, count, and optional metadata (aggregations, totals, limits, offsets)
  - Generic raw endpoint adds dataset, columns, total, limit, offset
- Error handling:
  - 404 Not Found raised when dataset_key is invalid in the generic endpoint
  - HTTPException used for explicit error signaling

**Section sources**
- [api.py:166](file://api.py#L166)
- [api.py:228](file://api.py#L228)
- [api.py:265](file://api.py#L265)
- [api.py:344-345](file://api.py#L344-L345)

### Example Responses and Error Scenarios
- Successful response examples:
  - Summary: includes counts, rates, and totals
  - Vector endpoints: include paginated data, total, limit, offset, plus distribution charts data
  - Generic raw endpoint: includes dataset metadata, columns, total, limit, offset, and data
- Common error scenario:
  - Invalid dataset_key in GET /api/raw/{dataset_key}: returns 404 with available keys

Note: Specific JSON payloads are not reproduced here; refer to the endpoint handlers for exact shapes.

**Section sources**
- [api.py:74-128](file://api.py#L74-L128)
- [api.py:165-191](file://api.py#L165-L191)
- [api.py:341-357](file://api.py#L341-L357)
- [api.py:344-345](file://api.py#L344-L345)

## Dependency Analysis
External dependencies:
- FastAPI: web framework and ASGI server integration
- Uvicorn: ASGI server runtime
- Pandas: CSV loading and DataFrame manipulation

```mermaid
graph TB
Req["requirements_api.txt"] --> FastAPI["fastapi>=0.110.0"]
Req --> Uvicorn["uvicorn[standard]>=0.29.0"]
Req --> Pandas["pandas>=2.0.0"]
API["api.py"] --> FastAPI
API --> Pandas
```

**Diagram sources**
- [requirements_api.txt:1-4](file://requirements_api.txt#L1-L4)
- [api.py:10](file://api.py#L10)

**Section sources**
- [requirements_api.txt:1-4](file://requirements_api.txt#L1-L4)

## Performance Considerations
- Pagination: limit and offset reduce payload sizes for large datasets
- Aggregation pre-processing: grouping and counting are performed server-side to minimize client work
- Data sanitization: replacing infinities and NaN prevents serialization overhead and errors
- CSV loading: lazy loading per endpoint reduces startup cost

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- CORS issues:
  - Verify allowed origins match the frontend origin/port
- Missing datasets:
  - Confirm CSV files exist in the data directory
  - Use GET /api/datasets to enumerate available keys
- Invalid dataset_key:
  - Expect a 404 with a message listing available keys
- Empty or partial data:
  - Handlers gracefully handle missing columns and return safe defaults

**Section sources**
- [api.py:22-29](file://api.py#L22-L29)
- [api.py:360-367](file://api.py#L360-L367)
- [api.py:344-345](file://api.py#L344-L345)
- [api.py:37-46](file://api.py#L37-L46)

## Conclusion
The FastAPI backend organizes endpoints by domain and provides a consistent response envelope across all routes. It emphasizes robustness through data sanitization, pagination for scalability, and a generic raw dataset endpoint for flexible access. The CORS configuration enables seamless frontend integration, while the summary and domain-specific endpoints deliver the analytics data required by the dashboard.