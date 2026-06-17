# Raw Dataset Endpoints

<cite>
**Referenced Files in This Document**
- [api.py](file://api.py)
- [app.py](file://app.py)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [RawDataExplorer.jsx](file://frontend/src/pages/RawDataExplorer.jsx)
- [index.js](file://frontend/src/api/index.js)
- [input_file_summary.csv](file://dashboard_data/input_file_summary.csv)
- [stil_vectors.csv](file://dashboard_data/stil_vectors.csv)
- [wgl_vectors.csv](file://dashboard_data/wgl_vectors.csv)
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
This document describes the raw dataset endpoints that power the ATE AI Semiconductor Analytics Dashboard. It focuses on:
- The generic dataset discovery endpoint that enumerates available datasets
- The generic raw dataset endpoint pattern that serves any dataset by key
- Pagination and offset handling for large datasets
- Data transformation utilities that ensure safe JSON serialization
- Integration with the Raw Data Explorer frontend
- Error handling for missing datasets and invalid parameters

These endpoints enable programmatic access to all CSV-backed datasets while maintaining a consistent response structure and pagination semantics.

## Project Structure
The raw dataset functionality spans backend and frontend components:
- Backend FastAPI service exposes REST endpoints and loads CSV files from a dedicated directory
- Frontend React application integrates with the backend via typed endpoint functions and a shared axios instance
- The frontend includes a Raw Data Explorer page that lists datasets and renders tabular data

```mermaid
graph TB
subgraph "Backend"
A["FastAPI app<br/>api.py"]
D["CSV Data Directory<br/>dashboard_data/*.csv"]
end
subgraph "Frontend"
B["Axios Instance<br/>frontend/src/api/index.js"]
C["Endpoint Functions<br/>frontend/src/api/endpoints.js"]
E["useApiData Hook<br/>frontend/src/hooks/useApiData.js"]
F["Raw Data Explorer Page<br/>frontend/src/pages/RawDataExplorer.jsx"]
end
F --> E
E --> C
C --> B
B --> A
A --> D
```

**Diagram sources**
- [api.py:16-30](file://api.py#L16-L30)
- [index.js:6-10](file://frontend/src/api/index.js#L6-L10)
- [endpoints.js:5-26](file://frontend/src/api/endpoints.js#L5-L26)
- [useApiData.js:12-46](file://frontend/src/hooks/useApiData.js#L12-L46)
- [RawDataExplorer.jsx:14-106](file://frontend/src/pages/RawDataExplorer.jsx#L14-L106)

**Section sources**
- [api.py:16-30](file://api.py#L16-L30)
- [index.js:6-10](file://frontend/src/api/index.js#L6-L10)
- [endpoints.js:5-26](file://frontend/src/api/endpoints.js#L5-L26)
- [useApiData.js:12-46](file://frontend/src/hooks/useApiData.js#L12-L46)
- [RawDataExplorer.jsx:14-106](file://frontend/src/pages/RawDataExplorer.jsx#L14-L106)

## Core Components
- Generic dataset discovery endpoint: returns metadata for all available datasets
- Generic raw dataset endpoint: returns paginated records for a given dataset key
- Dataset mapping: a centralized registry linking logical keys to CSV filenames
- Data transformation utilities: ensure safe conversion to JSON-compatible records
- Frontend integration: typed endpoint functions, axios base URL, and a reusable data hook

Key capabilities:
- Enumerate datasets with row counts and column lists
- Fetch any dataset by key with configurable limit and offset
- Receive consistent response shape across endpoints
- Graceful error handling for unknown dataset keys

**Section sources**
- [api.py:361-367](file://api.py#L361-L367)
- [api.py:341-357](file://api.py#L341-L357)
- [api.py:321-338](file://api.py#L321-L338)
- [api.py:37-70](file://api.py#L37-L70)
- [endpoints.js:24-25](file://frontend/src/api/endpoints.js#L24-L25)
- [index.js:6-10](file://frontend/src/api/index.js#L6-L10)

## Architecture Overview
The raw dataset architecture follows a clear separation of concerns:
- Backend FastAPI app defines routes and loads CSV data
- Frontend axios instance proxies requests to the backend
- Frontend endpoint functions encapsulate route URLs and parameter passing
- Frontend hook manages loading, error, and retry logic
- Raw Data Explorer page orchestrates dataset selection and rendering

```mermaid
sequenceDiagram
participant FE as "Frontend Page<br/>RawDataExplorer.jsx"
participant Hook as "Hook<br/>useApiData.js"
participant EP as "Endpoints<br/>endpoints.js"
participant AX as "Axios<br/>index.js"
participant API as "FastAPI<br/>api.py"
participant FS as "CSV Files<br/>dashboard_data/*.csv"
FE->>Hook : useApiData(fetchDatasets)
Hook->>EP : fetchDatasets()
EP->>AX : GET /api/datasets
AX->>API : HTTP request
API->>FS : load CSV metadata
API-->>AX : datasets[]
AX-->>EP : response
EP-->>Hook : datasets[]
Hook-->>FE : datasets
FE->>Hook : useApiData(fetchRawDataset(key, limit, offset))
Hook->>EP : fetchRawDataset(key, limit, offset)
EP->>AX : GET /api/raw/{key}?limit&offset
AX->>API : HTTP request
API->>FS : load CSV by mapping
API-->>AX : dataset + data + pagination
AX-->>EP : response
EP-->>Hook : dataset payload
Hook-->>FE : dataset payload
```

**Diagram sources**
- [RawDataExplorer.jsx:15-22](file://frontend/src/pages/RawDataExplorer.jsx#L15-L22)
- [useApiData.js:18-37](file://frontend/src/hooks/useApiData.js#L18-L37)
- [endpoints.js:24-25](file://frontend/src/api/endpoints.js#L24-L25)
- [index.js:6-10](file://frontend/src/api/index.js#L6-L10)
- [api.py:360-367](file://api.py#L360-L367)
- [api.py:341-357](file://api.py#L341-L357)

## Detailed Component Analysis

### Dataset Discovery Endpoint
- Purpose: Enumerate all available datasets with metadata
- Endpoint: GET /api/datasets
- Behavior:
  - Iterates over the dataset mapping
  - Loads each CSV to compute row count and column list
  - Returns a structured list of dataset descriptors

Response shape:
- datasets: array of objects with keys:
  - key: logical dataset identifier
  - file: CSV filename
  - rows: integer row count
  - columns: array of column names

Integration:
- Frontend calls fetchDatasets() and displays selectable options
- The Raw Data Explorer uses this to populate its dataset selector

**Section sources**
- [api.py:360-367](file://api.py#L360-L367)
- [endpoints.js:24](file://frontend/src/api/endpoints.js#L24)
- [RawDataExplorer.jsx:15](file://frontend/src/pages/RawDataExplorer.jsx#L15)

### Generic Raw Dataset Endpoint
- Purpose: Serve any dataset by key with pagination
- Endpoint: GET /api/raw/{dataset_key}
- Path parameter:
  - dataset_key: logical key present in the dataset mapping
- Query parameters:
  - limit: integer, default 500
  - offset: integer, default 0
- Behavior:
  - Validates dataset_key against the mapping
  - Loads the corresponding CSV file
  - Computes total rows and columns
  - Applies slicing with offset and limit
  - Returns a standardized payload

Response shape:
- dataset: dataset key
- columns: array of column names
- total: total rows in the dataset
- limit: applied limit
- offset: applied offset
- data: array of records (JSON-safe)

Error handling:
- 404 Not Found when dataset_key is not in the mapping
- Detail includes available keys for debugging

**Section sources**
- [api.py:341-357](file://api.py#L341-L357)
- [api.py:321-338](file://api.py#L321-L338)
- [endpoints.js:25](file://frontend/src/api/endpoints.js#L25)
- [RawDataExplorer.jsx:19-22](file://frontend/src/pages/RawDataExplorer.jsx#L19-L22)

### Dataset Mapping System
- Central registry: DATASET_MAP
- Keys: logical identifiers used in endpoints
- Values: CSV filenames located under dashboard_data/
- Coverage includes input files, parser capabilities, AI summaries, SPF/WGL/STIL datasets, and recommendation summaries

Benefits:
- Decouples endpoint keys from filesystem names
- Enables consistent enumeration and access
- Simplifies adding/removing datasets

**Section sources**
- [api.py:321-338](file://api.py#L321-L338)

### Pagination and Offset Handling
- Parameters:
  - limit: maximum number of records to return
  - offset: starting index for slicing
- Implementation:
  - total computed from loaded DataFrame length
  - page extracted via iloc slicing
- Consistency:
  - Responses include total, limit, and offset for client-side pagination
  - Frontend can compute next/previous pages using these values

**Section sources**
- [api.py:346-349](file://api.py#L346-L349)
- [RawDataExplorer.jsx:98-99](file://frontend/src/pages/RawDataExplorer.jsx#L98-L99)

### Data Transformation Utilities
- load_csv(name): safely loads CSV, replaces infinities and NaN with nulls
- df_to_records(df): converts DataFrame to list of dicts for JSON serialization
- safe_int(val), safe_float(val, decimals): coerce numeric values to integers/floats with defaults

Purpose:
- Ensure robustness against malformed CSV data
- Prevent JSON serialization errors
- Provide consistent numeric handling

**Section sources**
- [api.py:37-46](file://api.py#L37-L46)
- [api.py:49-51](file://api.py#L49-L51)
- [api.py:54-69](file://api.py#L54-L69)

### Frontend Integration
- Axios base URL: /api (proxied to backend)
- Endpoint functions:
  - fetchDatasets(): GET /api/datasets
  - fetchRawDataset(key, limit, offset): GET /api/raw/{key}?limit&offset
- Hook:
  - useApiData(): handles loading, error, and retry logic
- Page:
  - RawDataExplorer.jsx: selects dataset, fetches data, renders table

```mermaid
flowchart TD
Start(["User selects dataset"]) --> CallFetchDatasets["Call fetchDatasets()"]
CallFetchDatasets --> DatasetsLoaded["Receive datasets[]"]
DatasetsLoaded --> SelectKey["User chooses key"]
SelectKey --> CallFetchRaw["Call fetchRawDataset(key, limit, offset)"]
CallFetchRaw --> RawLoaded["Receive dataset payload"]
RawLoaded --> Render["Render table with columns and rows"]
```

**Diagram sources**
- [RawDataExplorer.jsx:15-22](file://frontend/src/pages/RawDataExplorer.jsx#L15-L22)
- [endpoints.js:24-25](file://frontend/src/api/endpoints.js#L24-L25)
- [useApiData.js:18-37](file://frontend/src/hooks/useApiData.js#L18-L37)

**Section sources**
- [index.js:6-10](file://frontend/src/api/index.js#L6-L10)
- [endpoints.js:24-25](file://frontend/src/api/endpoints.js#L24-L25)
- [useApiData.js:12-46](file://frontend/src/hooks/useApiData.js#L12-L46)
- [RawDataExplorer.jsx:14-106](file://frontend/src/pages/RawDataExplorer.jsx#L14-L106)

### Example Workflows

#### Dataset Enumeration
- Request: GET /api/datasets
- Expected response: datasets[] with key, file, rows, columns
- Frontend: displays selectable list in Raw Data Explorer

**Section sources**
- [api.py:360-367](file://api.py#L360-L367)
- [endpoints.js:24](file://frontend/src/api/endpoints.js#L24)
- [RawDataExplorer.jsx:15-26](file://frontend/src/pages/RawDataExplorer.jsx#L15-L26)

#### Filtered Access Pattern
- Request: GET /api/raw/{dataset_key}?limit=1000&offset=0
- Response: dataset payload with data[], total, limit, offset
- Frontend: renders table and updates pagination controls

**Section sources**
- [api.py:341-357](file://api.py#L341-L357)
- [endpoints.js:25](file://frontend/src/api/endpoints.js#L25)
- [RawDataExplorer.jsx:19-22](file://frontend/src/pages/RawDataExplorer.jsx#L19-L22)

#### Integration with Raw Data Explorer
- The page initializes with fetchDatasets(), then fetchRawDataset(selectedKey, 500, 0)
- It displays dataset metadata and renders a table with columns and rows

**Section sources**
- [RawDataExplorer.jsx:14-22](file://frontend/src/pages/RawDataExplorer.jsx#L14-L22)

## Dependency Analysis
- Backend dependencies:
  - FastAPI for routing and HTTP handling
  - Pandas for CSV loading and DataFrame manipulation
  - Pathlib for safe file path construction
- Frontend dependencies:
  - Axios for HTTP requests with base URL /api
  - React hooks for state and lifecycle management
  - Framer Motion for animations (UI only)
- Data flow:
  - CSV files under dashboard_data/ feed into backend endpoints
  - Frontend consumes endpoints and renders data

```mermaid
graph LR
CSV["CSV Files<br/>dashboard_data/*.csv"] --> API["FastAPI<br/>api.py"]
API --> FE_API["Axios BaseURL /api<br/>frontend/src/api/index.js"]
FE_API --> FE_END["Endpoint Functions<br/>frontend/src/api/endpoints.js"]
FE_END --> FE_PAGE["Raw Data Explorer<br/>frontend/src/pages/RawDataExplorer.jsx"]
```

**Diagram sources**
- [api.py:32-32](file://api.py#L32-L32)
- [index.js:6-10](file://frontend/src/api/index.js#L6-L10)
- [endpoints.js:5-26](file://frontend/src/api/endpoints.js#L5-L26)
- [RawDataExplorer.jsx:14-106](file://frontend/src/pages/RawDataExplorer.jsx#L14-L106)

**Section sources**
- [requirements_api.txt:1-4](file://requirements_api.txt#L1-L4)
- [api.py:10-14](file://api.py#L10-L14)
- [index.js:6-10](file://frontend/src/api/index.js#L6-L10)

## Performance Considerations
- Limit and offset reduce payload size for large datasets
- CSV loading occurs per-request; consider caching strategies if latency becomes a concern
- Column projection is implicit via DataFrame serialization; clients should request only needed columns
- JSON serialization safety via safe transformations prevents downstream errors

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Unknown dataset key:
  - Symptom: 404 Not Found with detail listing available keys
  - Resolution: Use /api/datasets to discover valid keys
- Excessive memory usage:
  - Cause: Large limit values
  - Resolution: Reduce limit; implement client-side pagination
- Missing CSV files:
  - Cause: Filesystem path mismatch
  - Resolution: Verify dashboard_data directory and filenames match DATASET_MAP entries
- JSON serialization errors:
  - Cause: Inf or NaN values
  - Resolution: Backend replaces infinities and NaN with nulls automatically

**Section sources**
- [api.py:344-345](file://api.py#L344-L345)
- [api.py:37-46](file://api.py#L37-L46)

## Conclusion
The raw dataset endpoints provide a consistent, scalable mechanism to enumerate and access all CSV-backed datasets. With a centralized mapping, standardized pagination, and robust data transformation utilities, the system supports flexible exploration and integration. The frontend integration via typed endpoints and a reusable data hook ensures a smooth developer experience and reliable user interactions.