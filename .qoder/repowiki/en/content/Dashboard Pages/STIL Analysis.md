# STIL Analysis

<cite>
**Referenced Files in This Document**
- [STILAnalysis.jsx](file://frontend/src/pages/STILAnalysis.jsx)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [DataTable.jsx](file://frontend/src/components/Layout/DataTable.jsx)
- [MetricCard.jsx](file://frontend/src/components/Layout/MetricCard.jsx)
- [api.py](file://api.py)
- [stil_vectors.csv](file://dashboard_data/stil_vectors.csv)
- [stil_scan_channels.csv](file://dashboard_data/stil_scan_channels.csv)
- [stil_ai_pattern_summary.csv](file://dashboard_data/stil_ai_pattern_summary.csv)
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
The STIL Analysis page provides a focused, interactive view of Standard Test Interface Language (STIL) test data. It visualizes vector type distributions, presents pattern-level counts, and exposes scan channel mappings alongside raw vector samples. The page integrates with backend endpoints that serve pre-aggregated summaries and paginated datasets derived from CSV files, enabling efficient exploration of large-scale vector datasets.

## Project Structure
The STIL Analysis page is implemented as a React component that composes reusable UI elements and consumes typed API endpoints. Data is loaded via a generic hook and rendered using responsive charting libraries and a sortable data table.

```mermaid
graph TB
subgraph "Frontend"
SA["STILAnalysis.jsx"]
DT["DataTable.jsx"]
MC["MetricCard.jsx"]
APIH["useApiData.js"]
EP["endpoints.js"]
end
subgraph "Backend"
API["api.py"]
end
subgraph "Data"
SV["stil_vectors.csv"]
SC["stil_scan_channels.csv"]
SAI["stil_ai_pattern_summary.csv"]
SLF["stil_localized_failures.csv"]
end
SA --> EP
EP --> APIH
APIH --> API
API --> SV
API --> SC
API --> SAI
API --> SLF
SA --> DT
SA --> MC
```

**Diagram sources**
- [STILAnalysis.jsx:32-146](file://frontend/src/pages/STILAnalysis.jsx#L32-L146)
- [DataTable.jsx:1-151](file://frontend/src/components/Layout/DataTable.jsx#L1-L151)
- [MetricCard.jsx:25-70](file://frontend/src/components/Layout/MetricCard.jsx#L25-L70)
- [useApiData.js:12-46](file://frontend/src/hooks/useApiData.js#L12-L46)
- [endpoints.js:11-12](file://frontend/src/api/endpoints.js#L11-L12)
- [api.py:165-197](file://api.py#L165-L197)
- [stil_vectors.csv:1-20](file://dashboard_data/stil_vectors.csv#L1-L20)
- [stil_scan_channels.csv:1-25](file://dashboard_data/stil_scan_channels.csv#L1-L25)
- [stil_ai_pattern_summary.csv:1-8](file://dashboard_data/stil_ai_pattern_summary.csv#L1-L8)
- [stil_localized_failures.csv:1-5](file://dashboard_data/stil_localized_failures.csv#L1-L5)

**Section sources**
- [STILAnalysis.jsx:32-146](file://frontend/src/pages/STILAnalysis.jsx#L32-L146)
- [api.py:165-197](file://api.py#L165-L197)

## Core Components
- STILAnalysis page orchestrates metrics, charts, and tables using reusable components.
- useApiData provides centralized data fetching with retry logic and loading/error states.
- endpoints.js defines typed API functions for STIL vectors and channels.
- DataTable renders paginated, sortable, and filterable tabular data.
- MetricCard displays animated KPIs with accent theming.

**Section sources**
- [STILAnalysis.jsx:32-146](file://frontend/src/pages/STILAnalysis.jsx#L32-L146)
- [useApiData.js:12-46](file://frontend/src/hooks/useApiData.js#L12-L46)
- [endpoints.js:11-12](file://frontend/src/api/endpoints.js#L11-L12)
- [DataTable.jsx:12-151](file://frontend/src/components/Layout/DataTable.jsx#L12-L151)
- [MetricCard.jsx:25-70](file://frontend/src/components/Layout/MetricCard.jsx#L25-L70)

## Architecture Overview
The STIL Analysis page follows a clean separation of concerns:
- Frontend: React components render UI and manage local state for UI interactions (sorting, filtering, pagination).
- Hooks: Centralized data fetching and retry logic.
- Backend: FastAPI endpoints serve CSV-derived JSON with precomputed aggregations and paginated slices.

```mermaid
sequenceDiagram
participant U as "User"
participant P as "STILAnalysis.jsx"
participant H as "useApiData.js"
participant E as "endpoints.js"
participant B as "api.py"
participant D as "CSV Files"
U->>P : Open STIL Analysis page
P->>H : useApiData(fetchSTILVectors(limit, offset))
H->>E : fetchSTILVectors(limit, offset)
E->>B : GET /api/stil/vectors?limit&offset
B->>D : Load stil_vectors.csv
B-->>E : JSON {data, total, vector_type_distribution, pattern_counts}
E-->>H : Response data
H-->>P : {data, loading, error}
P->>H : useApiData(fetchSTILChannels)
H->>E : fetchSTILChannels()
E->>B : GET /api/stil/channels
B->>D : Load stil_scan_channels.csv
B-->>E : JSON {data, count}
E-->>H : Response data
H-->>P : {data, loading, error}
```

**Diagram sources**
- [STILAnalysis.jsx:32-34](file://frontend/src/pages/STILAnalysis.jsx#L32-L34)
- [useApiData.js:18-37](file://frontend/src/hooks/useApiData.js#L18-L37)
- [endpoints.js:11-12](file://frontend/src/api/endpoints.js#L11-L12)
- [api.py:165-197](file://api.py#L165-L197)
- [stil_vectors.csv:1-20](file://dashboard_data/stil_vectors.csv#L1-L20)
- [stil_scan_channels.csv:1-25](file://dashboard_data/stil_scan_channels.csv#L1-L25)

## Detailed Component Analysis

### Vector Type Distribution Visualization
The page displays two complementary views of vector type distribution:
- Bar chart: Shows absolute counts per vector type.
- Pie chart: Shows proportional breakdown of vector types.

Both charts consume the vector_type_distribution aggregation returned by the backend vectors endpoint. The frontend applies consistent color palettes and responsive containers for optimal rendering across screen sizes.

```mermaid
flowchart TD
Start(["Page Mount"]) --> FetchVT["fetchSTILVectors(limit, offset)"]
FetchVT --> Agg["Backend computes vector_type_distribution"]
Agg --> RenderBar["Render Bar Chart"]
Agg --> RenderPie["Render Pie Chart"]
RenderBar --> End(["Charts Visible"])
RenderPie --> End
```

**Diagram sources**
- [STILAnalysis.jsx:69-101](file://frontend/src/pages/STILAnalysis.jsx#L69-L101)
- [api.py:172-178](file://api.py#L172-L178)

**Section sources**
- [STILAnalysis.jsx:69-101](file://frontend/src/pages/STILAnalysis.jsx#L69-L101)
- [api.py:172-178](file://api.py#L172-L178)

### Pattern Label Analysis Components
The pattern label analysis presents:
- Top-N pattern vector counts (bar chart) for quick insight into dominant patterns.
- A metrics panel summarizing total vector rows, scan channels, unique patterns, and vector types.

The backend computes pattern_counts (top 30) from the vectors dataset, while metrics derive counts from the same dataset.

```mermaid
flowchart TD
Start(["Page Mount"]) --> FetchVecs["fetchSTILVectors(limit, offset)"]
FetchVecs --> ComputePC["Backend computes pattern_counts (top 30)"]
ComputePC --> RenderPC["Render Pattern Counts Bar Chart"]
RenderPC --> Metrics["Compute Metrics (total, channels, patterns, types)"]
Metrics --> End(["Metrics Panel Updated"])
```

**Diagram sources**
- [STILAnalysis.jsx:104-121](file://frontend/src/pages/STILAnalysis.jsx#L104-L121)
- [api.py:179-182](file://api.py#L179-L182)

**Section sources**
- [STILAnalysis.jsx:54-59](file://frontend/src/pages/STILAnalysis.jsx#L54-L59)
- [STILAnalysis.jsx:104-121](file://frontend/src/pages/STILAnalysis.jsx#L104-L121)
- [api.py:179-182](file://api.py#L179-L182)

### Scan Channel Mapping Systems
The scan channel mapping system provides:
- A sortable, filterable, and paginated table of scan channel mappings.
- Row-level metadata including channel indices, scan-in/out signals, and raw annotations.

The backend serves the scan channels dataset as-is, enabling downstream filtering and sorting in the frontend.

```mermaid
sequenceDiagram
participant P as "STILAnalysis.jsx"
participant H as "useApiData.js"
participant E as "endpoints.js"
participant B as "api.py"
participant C as "stil_scan_channels.csv"
P->>H : useApiData(fetchSTILChannels)
H->>E : fetchSTILChannels()
E->>B : GET /api/stil/channels
B->>C : Load CSV
B-->>E : JSON {data, count}
E-->>H : Response
H-->>P : {data, loading, error}
P->>P : Render DataTable with channels data
```

**Diagram sources**
- [STILAnalysis.jsx:124-141](file://frontend/src/pages/STILAnalysis.jsx#L124-L141)
- [DataTable.jsx:12-151](file://frontend/src/components/Layout/DataTable.jsx#L12-L151)
- [endpoints.js](file://frontend/src/api/endpoints.js#L12)
- [api.py:194-197](file://api.py#L194-L197)
- [stil_scan_channels.csv:1-25](file://dashboard_data/stil_scan_channels.csv#L1-L25)

**Section sources**
- [STILAnalysis.jsx:124-141](file://frontend/src/pages/STILAnalysis.jsx#L124-L141)
- [DataTable.jsx:12-151](file://frontend/src/components/Layout/DataTable.jsx#L12-L151)
- [api.py:194-197](file://api.py#L194-L197)

### Statistical Pattern Identification and Failure Mapping
While the STIL Analysis page focuses on vector and channel data, supporting datasets enable deeper insights:
- AI pattern summary: Provides anomaly counts and scores per pattern for statistical anomaly detection.
- Localized failures: Offers channel-level failure mapping with estimated locations for targeted diagnostics.

These datasets are served by dedicated endpoints and can be integrated for advanced analytics.

```mermaid
graph LR
A["stil_ai_pattern_summary.csv"] --> B["/api/stil/ai-patterns"]
C["stil_localized_failures.csv"] --> D["/api/stil/failures"]
B --> E["Frontend: AI Pattern Table/Charts"]
D --> F["Frontend: Failure Localization Views"]
```

**Diagram sources**
- [api.py:217-220](file://api.py#L217-L220)
- [api.py:200-214](file://api.py#L200-L214)
- [stil_ai_pattern_summary.csv:1-8](file://dashboard_data/stil_ai_pattern_summary.csv#L1-L8)
- [stil_localized_failures.csv:1-5](file://dashboard_data/stil_localized_failures.csv#L1-L5)

**Section sources**
- [api.py:217-220](file://api.py#L217-L220)
- [api.py:200-214](file://api.py#L200-L214)

### Interactive Data Exploration Features
The page supports:
- Sorting and filtering within the DataTable for scan channels and vector samples.
- Pagination to navigate large datasets efficiently.
- Responsive charts with tooltips and legends for contextual insights.

```mermaid
flowchart TD
Init(["Open Page"]) --> Load["Load initial datasets"]
Load --> View["View Metrics & Charts"]
View --> Filter["Filter rows in DataTable"]
Filter --> Sort["Sort columns in DataTable"]
Sort --> Paginate["Navigate pages in DataTable"]
Paginate --> View
```

**Diagram sources**
- [DataTable.jsx:26-49](file://frontend/src/components/Layout/DataTable.jsx#L26-L49)
- [DataTable.jsx:51-59](file://frontend/src/components/Layout/DataTable.jsx#L51-L59)
- [DataTable.jsx:128-147](file://frontend/src/components/Layout/DataTable.jsx#L128-L147)

**Section sources**
- [DataTable.jsx:12-151](file://frontend/src/components/Layout/DataTable.jsx#L12-L151)

### Component State Management
- useApiData manages loading, error, and retry states for API calls.
- STILAnalysis composes metrics and chart rendering based on fetched data.
- DataTable maintains internal state for sorting, filtering, and pagination.

```mermaid
stateDiagram-v2
[*] --> Idle
Idle --> Loading : "fetch()"
Loading --> Success : "data received"
Loading --> Error : "retry failed"
Success --> Idle : "refetch"
Error --> Loading : "retry"
```

**Diagram sources**
- [useApiData.js:18-37](file://frontend/src/hooks/useApiData.js#L18-L37)

**Section sources**
- [useApiData.js:12-46](file://frontend/src/hooks/useApiData.js#L12-L46)
- [STILAnalysis.jsx:32-34](file://frontend/src/pages/STILAnalysis.jsx#L32-L34)

### Integration with the Broader Dashboard Ecosystem
- The STIL Analysis page leverages shared UI components (MetricCard, DataTable) and hooks (useApiData).
- Backend endpoints are part of a unified API surface that also serves other analyses (SPF, WGL, AI recommendations).
- Consistent theming and layout components ensure cohesive user experience across pages.

**Section sources**
- [MetricCard.jsx:25-70](file://frontend/src/components/Layout/MetricCard.jsx#L25-L70)
- [DataTable.jsx:12-151](file://frontend/src/components/Layout/DataTable.jsx#L12-L151)
- [api.py:16-30](file://api.py#L16-L30)

## Dependency Analysis
The STIL Analysis page depends on:
- Typed endpoints for vectors and channels.
- Generic data fetching hook for robust network handling.
- Reusable UI components for consistent UX.
- Backend endpoints that compute aggregations and serve paginated data.

```mermaid
graph TB
SA["STILAnalysis.jsx"] --> EP["endpoints.js"]
SA --> DT["DataTable.jsx"]
SA --> MC["MetricCard.jsx"]
EP --> APIH["useApiData.js"]
APIH --> API["api.py"]
API --> SV["stil_vectors.csv"]
API --> SC["stil_scan_channels.csv"]
```

**Diagram sources**
- [STILAnalysis.jsx:32-146](file://frontend/src/pages/STILAnalysis.jsx#L32-L146)
- [endpoints.js:11-12](file://frontend/src/api/endpoints.js#L11-L12)
- [useApiData.js:12-46](file://frontend/src/hooks/useApiData.js#L12-L46)
- [DataTable.jsx:12-151](file://frontend/src/components/Layout/DataTable.jsx#L12-L151)
- [MetricCard.jsx:25-70](file://frontend/src/components/Layout/MetricCard.jsx#L25-L70)
- [api.py:165-197](file://api.py#L165-L197)
- [stil_vectors.csv:1-20](file://dashboard_data/stil_vectors.csv#L1-L20)
- [stil_scan_channels.csv:1-25](file://dashboard_data/stil_scan_channels.csv#L1-L25)

**Section sources**
- [STILAnalysis.jsx:32-146](file://frontend/src/pages/STILAnalysis.jsx#L32-L146)
- [api.py:165-197](file://api.py#L165-L197)

## Performance Considerations
- Backend pagination: The vectors endpoint supports limit/offset to avoid loading entire datasets client-side.
- Precomputed aggregations: vector_type_distribution and pattern_counts reduce client-side computation.
- Responsive charts: Lightweight rendering with minimal DOM updates.
- Efficient CSV loading: Backend replaces NaN/Inf with None to prevent serialization errors and improve stability.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Empty or missing data: Verify backend health endpoint and CSV presence.
- Network errors: useApiData retries once automatically; check CORS configuration and endpoint availability.
- Large datasets: Use DataTable pagination and filters to reduce rendering overhead.
- Chart rendering: Ensure data arrays are non-empty before rendering charts.

**Section sources**
- [useApiData.js:24-32](file://frontend/src/hooks/useApiData.js#L24-L32)
- [api.py:372-375](file://api.py#L372-L375)
- [DataTable.jsx:61-67](file://frontend/src/components/Layout/DataTable.jsx#L61-L67)

## Conclusion
The STIL Analysis page delivers a comprehensive, interactive view of STIL test data through well-structured components and efficient backend integrations. It balances performance with usability by leveraging pagination, precomputed aggregations, and reusable UI components, while providing clear pathways for further analysis via supporting datasets.