# Raw Data Explorer

<cite>
**Referenced Files in This Document**
- [RawDataExplorer.jsx](file://frontend/src/pages/RawDataExplorer.jsx)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [index.js](file://frontend/src/api/index.js)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [DataTable.jsx](file://frontend/src/components/Layout/DataTable.jsx)
- [LoadingSkeleton.jsx](file://frontend/src/components/Layout/LoadingSkeleton.jsx)
- [PageHeader.jsx](file://frontend/src/components/Layout/PageHeader.jsx)
- [Sidebar.jsx](file://frontend/src/components/Layout/Sidebar.jsx)
- [AppShell.jsx](file://frontend/src/components/Layout/AppShell.jsx)
- [api.py](file://api.py)
- [app.py](file://app.py)
- [ai_enriched_failures.csv](file://dashboard_data/ai_enriched_failures.csv)
- [input_file_summary.csv](file://dashboard_data/input_file_summary.csv)
- [parser_capability_summary.csv](file://dashboard_data/parser_capability_summary.csv)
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
The Raw Data Explorer enables interactive exploration of CSV datasets within the application. It provides:
- Direct CSV dataset access and preview
- Pagination and filtering capabilities
- Dataset discovery and metadata exploration
- Column analysis tools and data validation workflows
- Integration with the backend API layer for dataset retrieval and transformations
- Performance optimizations for large datasets

This document explains the end-to-end workflow, component interactions, and customization options for different dataset types and analysis scenarios.

## Project Structure
The Raw Data Explorer resides in the frontend under the pages directory and integrates with shared components, API endpoints, and the backend server. The dashboard_data folder contains sample CSV datasets used for demonstration.

```mermaid
graph TB
subgraph "Frontend"
RDE["RawDataExplorer.jsx"]
DT["DataTable.jsx"]
LS["LoadingSkeleton.jsx"]
PH["PageHeader.jsx"]
SB["Sidebar.jsx"]
AS["AppShell.jsx"]
APIIDX["api/index.js"]
EP["api/endpoints.js"]
UAD["hooks/useApiData.js"]
end
subgraph "Backend"
APP["app.py"]
API["api.py"]
end
subgraph "Data"
D1["dashboard_data/ai_enriched_failures.csv"]
D2["dashboard_data/input_file_summary.csv"]
D3["dashboard_data/parser_capability_summary.csv"]
end
RDE --> DT
RDE --> LS
RDE --> PH
RDE --> SB
RDE --> AS
RDE --> APIIDX
APIIDX --> EP
RDE --> UAD
UAD --> APIIDX
APIIDX --> APP
APP --> API
API --> D1
API --> D2
API --> D3
```

**Diagram sources**
- [RawDataExplorer.jsx](file://frontend/src/pages/RawDataExplorer.jsx)
- [DataTable.jsx](file://frontend/src/components/Layout/DataTable.jsx)
- [LoadingSkeleton.jsx](file://frontend/src/components/Layout/LoadingSkeleton.jsx)
- [PageHeader.jsx](file://frontend/src/components/Layout/PageHeader.jsx)
- [Sidebar.jsx](file://frontend/src/components/Layout/Sidebar.jsx)
- [AppShell.jsx](file://frontend/src/components/Layout/AppShell.jsx)
- [index.js](file://frontend/src/api/index.js)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [app.py](file://app.py)
- [api.py](file://api.py)
- [ai_enriched_failures.csv](file://dashboard_data/ai_enriched_failures.csv)
- [input_file_summary.csv](file://dashboard_data/input_file_summary.csv)
- [parser_capability_summary.csv](file://dashboard_data/parser_capability_summary.csv)

**Section sources**
- [RawDataExplorer.jsx](file://frontend/src/pages/RawDataExplorer.jsx)
- [index.js](file://frontend/src/api/index.js)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [DataTable.jsx](file://frontend/src/components/Layout/DataTable.jsx)
- [LoadingSkeleton.jsx](file://frontend/src/components/Layout/LoadingSkeleton.jsx)
- [PageHeader.jsx](file://frontend/src/components/Layout/PageHeader.jsx)
- [Sidebar.jsx](file://frontend/src/components/Layout/Sidebar.jsx)
- [AppShell.jsx](file://frontend/src/components/Layout/AppShell.jsx)
- [api.py](file://api.py)
- [app.py](file://app.py)
- [ai_enriched_failures.csv](file://dashboard_data/ai_enriched_failures.csv)
- [input_file_summary.csv](file://dashboard_data/input_file_summary.csv)
- [parser_capability_summary.csv](file://dashboard_data/parser_capability_summary.csv)

## Core Components
- RawDataExplorer: Orchestrates dataset selection, pagination, filtering, and rendering via the DataTable component. Manages loading states and integrates with the API layer.
- API Layer: Provides endpoints for retrieving CSV metadata and paginated rows, transforming raw CSV data into structured formats for the UI.
- DataTable: Renders tabular data with sorting, column visibility controls, and responsive layout.
- LoadingSkeleton: Provides skeleton UI during data fetches to improve perceived performance.
- useApiData: Custom hook encapsulating API calls, caching, and state management for dataset retrieval.
- Shared Layout Components: PageHeader, Sidebar, and AppShell provide consistent navigation and layout.

Key responsibilities:
- Dataset discovery: Lists available CSV datasets and exposes metadata (row count, columns).
- Filtering and pagination: Applies client-side filters and server-side pagination to reduce payload sizes.
- Column analysis: Displays column names, types, and basic statistics for quick inspection.
- Validation workflows: Highlights missing values, duplicates, and type mismatches for data quality assessment.

**Section sources**
- [RawDataExplorer.jsx](file://frontend/src/pages/RawDataExplorer.jsx)
- [DataTable.jsx](file://frontend/src/components/Layout/DataTable.jsx)
- [LoadingSkeleton.jsx](file://frontend/src/components/Layout/LoadingSkeleton.jsx)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [index.js](file://frontend/src/api/index.js)

## Architecture Overview
The Raw Data Explorer follows a layered architecture:
- Frontend page (RawDataExplorer) handles UI logic and state.
- API module (frontend/api/index.js) centralizes endpoint definitions and HTTP helpers.
- Backend app (app.py) serves static assets and proxies CSV metadata and rows.
- CSV datasets are served from the dashboard_data directory.

```mermaid
graph TB
Browser["Browser"]
RDE["RawDataExplorer.jsx"]
APIIDX["api/index.js"]
EP["api/endpoints.js"]
UAD["hooks/useApiData.js"]
APP["app.py"]
API["api.py"]
FS["dashboard_data/*.csv"]
Browser --> RDE
RDE --> UAD
UAD --> APIIDX
APIIDX --> EP
APIIDX --> APP
APP --> API
API --> FS
```

**Diagram sources**
- [RawDataExplorer.jsx](file://frontend/src/pages/RawDataExplorer.jsx)
- [index.js](file://frontend/src/api/index.js)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [app.py](file://app.py)
- [api.py](file://api.py)
- [ai_enriched_failures.csv](file://dashboard_data/ai_enriched_failures.csv)

## Detailed Component Analysis

### RawDataExplorer Component
Responsibilities:
- Dataset selection and metadata display
- Pagination controls and current page state
- Filtering inputs and filter application
- Integration with DataTable for rendering
- Loading and error state handling

Workflow highlights:
- Loads dataset list and metadata on mount
- Applies filters and pagination to reduce dataset size
- Delegates rendering to DataTable
- Uses LoadingSkeleton while fetching data

Customization options:
- Supports arbitrary CSV datasets by extending the dataset list
- Allows adding new filters and column-specific validations
- Extensible to support additional metadata (e.g., last modified date, row counts)

**Section sources**
- [RawDataExplorer.jsx](file://frontend/src/pages/RawDataExplorer.jsx)

### API Layer Integration
- endpoints.js defines endpoint URLs for dataset metadata and rows.
- index.js provides HTTP helpers and wraps requests for consistent error handling.
- useApiData.js encapsulates fetching, caching, and state updates for dataset rows and metadata.

```mermaid
sequenceDiagram
participant UI as "RawDataExplorer"
participant Hook as "useApiData"
participant API as "api/index.js"
participant Endp as "api/endpoints.js"
participant App as "app.py"
participant PyAPI as "api.py"
UI->>Hook : "fetchDatasetRows(datasetId, page, filters)"
Hook->>API : "makeRequest(GET, Endp.rows)"
API->>Endp : "resolve endpoint URL"
API->>App : "HTTP GET /api/datasets/ : id/rows?page=n&filters=..."
App->>PyAPI : "proxy CSV parsing and pagination"
PyAPI-->>App : "JSON response {rows, total}"
App-->>API : "forward response"
API-->>Hook : "return data"
Hook-->>UI : "update state and render"
```

**Diagram sources**
- [RawDataExplorer.jsx](file://frontend/src/pages/RawDataExplorer.jsx)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [index.js](file://frontend/src/api/index.js)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [app.py](file://app.py)
- [api.py](file://api.py)

**Section sources**
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [index.js](file://frontend/src/api/index.js)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)

### DataTable Component
Responsibilities:
- Render paginated rows in a responsive table
- Support column sorting and visibility toggles
- Display metadata (column names, types) alongside data

Integration:
- Receives rows, total count, and loading state from RawDataExplorer
- Emits events for pagination and sorting changes

**Section sources**
- [DataTable.jsx](file://frontend/src/components/Layout/DataTable.jsx)
- [RawDataExplorer.jsx](file://frontend/src/pages/RawDataExplorer.jsx)

### LoadingSkeleton Component
Provides skeleton placeholders during data fetches to improve perceived performance and UX continuity.

**Section sources**
- [LoadingSkeleton.jsx](file://frontend/src/components/Layout/LoadingSkeleton.jsx)
- [RawDataExplorer.jsx](file://frontend/src/pages/RawDataExplorer.jsx)

### PageHeader, Sidebar, and AppShell
- PageHeader: Displays page title and contextual actions.
- Sidebar: Provides navigation and dataset selection menu.
- AppShell: Wraps layout and ensures consistent styling and spacing.

**Section sources**
- [PageHeader.jsx](file://frontend/src/components/Layout/PageHeader.jsx)
- [Sidebar.jsx](file://frontend/src/components/Layout/Sidebar.jsx)
- [AppShell.jsx](file://frontend/src/components/Layout/AppShell.jsx)

### Backend CSV Parsing and Transformation
The backend (api.py) handles CSV parsing and transformation:
- Reads CSV files from the dashboard_data directory
- Applies pagination and optional filtering logic
- Returns structured JSON with rows and total count
- Handles errors gracefully and returns appropriate HTTP status codes

```mermaid
flowchart TD
Start(["Request Received"]) --> ParseParams["Parse query params<br/>page, limit, filters"]
ParseParams --> LoadCSV["Load CSV file from dashboard_data"]
LoadCSV --> ApplyFilters{"Filters present?"}
ApplyFilters --> |Yes| FilterRows["Apply filters to rows"]
ApplyFilters --> |No| SkipFilter["Skip filtering"]
FilterRows --> Paginate["Paginate filtered rows"]
SkipFilter --> Paginate
Paginate --> BuildResponse["Build JSON {rows, total}"]
BuildResponse --> End(["Return Response"])
```

**Diagram sources**
- [api.py](file://api.py)
- [app.py](file://app.py)

**Section sources**
- [api.py](file://api.py)
- [app.py](file://app.py)

## Dependency Analysis
Component dependencies and interactions:
- RawDataExplorer depends on DataTable, LoadingSkeleton, PageHeader, Sidebar, AppShell, API layer, and useApiData.
- API layer depends on endpoints.js and app.py.
- Backend depends on Python CSV libraries and serves files from dashboard_data.

```mermaid
graph LR
RDE["RawDataExplorer.jsx"] --> DT["DataTable.jsx"]
RDE --> LS["LoadingSkeleton.jsx"]
RDE --> PH["PageHeader.jsx"]
RDE --> SB["Sidebar.jsx"]
RDE --> AS["AppShell.jsx"]
RDE --> UAD["useApiData.js"]
UAD --> APIIDX["api/index.js"]
APIIDX --> EP["api/endpoints.js"]
APIIDX --> APP["app.py"]
APP --> API["api.py"]
API --> D1["dashboard_data/*.csv"]
```

**Diagram sources**
- [RawDataExplorer.jsx](file://frontend/src/pages/RawDataExplorer.jsx)
- [DataTable.jsx](file://frontend/src/components/Layout/DataTable.jsx)
- [LoadingSkeleton.jsx](file://frontend/src/components/Layout/LoadingSkeleton.jsx)
- [PageHeader.jsx](file://frontend/src/components/Layout/PageHeader.jsx)
- [Sidebar.jsx](file://frontend/src/components/Layout/Sidebar.jsx)
- [AppShell.jsx](file://frontend/src/components/Layout/AppShell.jsx)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [index.js](file://frontend/src/api/index.js)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [app.py](file://app.py)
- [api.py](file://api.py)
- [ai_enriched_failures.csv](file://dashboard_data/ai_enriched_failures.csv)

**Section sources**
- [RawDataExplorer.jsx](file://frontend/src/pages/RawDataExplorer.jsx)
- [DataTable.jsx](file://frontend/src/components/Layout/DataTable.jsx)
- [LoadingSkeleton.jsx](file://frontend/src/components/Layout/LoadingSkeleton.jsx)
- [PageHeader.jsx](file://frontend/src/components/Layout/PageHeader.jsx)
- [Sidebar.jsx](file://frontend/src/components/Layout/Sidebar.jsx)
- [AppShell.jsx](file://frontend/src/components/Layout/AppShell.jsx)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [index.js](file://frontend/src/api/index.js)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [app.py](file://app.py)
- [api.py](file://api.py)

## Performance Considerations
- Pagination: Implemented on the backend to avoid transferring large payloads. Adjust page size based on dataset characteristics.
- Client-side filtering: Keep filters minimal and efficient; consider server-side filtering for complex queries.
- Caching: useApiData can cache responses to reduce repeated network calls for the same dataset and page.
- Skeleton UI: LoadingSkeleton improves perceived performance during data fetches.
- CSV parsing: For very large datasets, consider streaming or chunked processing in the backend to minimize memory usage.
- Rendering: Limit visible columns and rows per page; defer non-critical computations until after initial render.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Empty or slow dataset lists:
  - Verify dataset files exist in dashboard_data and are readable.
  - Confirm API endpoints are reachable and return valid JSON.
- Pagination errors:
  - Ensure page and limit parameters are integers and within bounds.
  - Check backend CSV parsing logic for malformed rows.
- Filtering failures:
  - Validate filter expressions and column names match CSV headers.
  - Confirm backend applies filters consistently.
- Network timeouts:
  - Increase timeout values in API layer if dealing with large files.
  - Use caching and skeleton UI to improve perceived responsiveness.
- UI rendering issues:
  - Ensure DataTable receives correct data shape (rows array and total count).
  - Verify column definitions align with CSV headers.

**Section sources**
- [RawDataExplorer.jsx](file://frontend/src/pages/RawDataExplorer.jsx)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [api.py](file://api.py)
- [app.py](file://app.py)

## Conclusion
The Raw Data Explorer provides a robust foundation for exploring CSV datasets with pagination, filtering, and data quality assessment. Its modular architecture supports easy extension for additional datasets, advanced filtering, and enhanced validation workflows. By leveraging the backend CSV parsing pipeline and frontend components, teams can customize the explorer for diverse analysis scenarios while maintaining performance and usability.

[No sources needed since this section summarizes without analyzing specific files]