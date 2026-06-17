# Project Overview

<cite>
**Referenced Files in This Document**
- [api.py](file://api.py)
- [app.py](file://app.py)
- [package.json](file://frontend/package.json)
- [requirements_api.txt](file://requirements_api.txt)
- [frontend/README.md](file://frontend/README.md)
- [frontend/src/App.jsx](file://frontend/src/App.jsx)
- [frontend/src/pages/ExecutiveSummary.jsx](file://frontend/src/pages/ExecutiveSummary.jsx)
- [frontend/src/pages/SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)
- [frontend/src/pages/STILAnalysis.jsx](file://frontend/src/pages/STILAnalysis.jsx)
- [frontend/src/pages/AIAnomalyIntelligence.jsx](file://frontend/src/pages/AIAnomalyIntelligence.jsx)
- [frontend/src/api/endpoints.js](file://frontend/src/api/endpoints.js)
- [frontend/src/hooks/useApiData.js](file://frontend/src/hooks/useApiData.js)
- [dashboard_data/README.md](file://dashboard_data/README.md)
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
The ATE AI Failure Intelligence Dashboard is a semiconductor testing analytics platform designed to accelerate defect analysis and optimize Automatic Test Equipment (ATE) processes. It provides AI-powered failure detection, anomaly intelligence, and privacy-preserving recommendations grounded in parsed STIL, WGL, and SPF datasets. The platform targets semiconductor engineers and quality assurance professionals who need actionable insights from test data to prioritize diagnostics, localize failures, and improve test coverage efficiently.

Key capabilities include:
- Executive summaries and KPI dashboards
- SPF scan chain and flop analysis
- STIL and WGL vector and pattern analysis
- AI anomaly intelligence with Isolation Forest scoring
- Privacy-safe customer learning across same-design and same-customer cross-design contexts
- Optimized test recommendations derived from AI-enriched failure records

## Project Structure
The project follows a clean separation of concerns:
- Backend: FastAPI REST API serving CSV-based analytics datasets
- Frontend: React + Vite single-page application with route-based lazy loading
- Data: CSV files under dashboard_data representing parsed test artifacts and AI outputs

```mermaid
graph TB
subgraph "Frontend (React/Vite)"
FE_App["App.jsx<br/>Routing + Layout"]
FE_Pages["Pages:<br/>ExecutiveSummary.jsx<br/>SPFStructure.jsx<br/>STILAnalysis.jsx<br/>AIAnomalyIntelligence.jsx"]
FE_API["API Layer:<br/>endpoints.js<br/>useApiData.js"]
end
subgraph "Backend (FastAPI)"
BE_API["api.py<br/>REST Endpoints"]
BE_Data["CSV Data:<br/>dashboard_data/*.csv"]
end
FE_App --> FE_Pages
FE_Pages --> FE_API
FE_API --> BE_API
BE_API --> BE_Data
```

**Diagram sources**
- [frontend/src/App.jsx:1-93](file://frontend/src/App.jsx#L1-L93)
- [frontend/src/pages/ExecutiveSummary.jsx:1-228](file://frontend/src/pages/ExecutiveSummary.jsx#L1-L228)
- [frontend/src/pages/SPFStructure.jsx:1-181](file://frontend/src/pages/SPFStructure.jsx#L1-L181)
- [frontend/src/pages/STILAnalysis.jsx:1-146](file://frontend/src/pages/STILAnalysis.jsx#L1-L146)
- [frontend/src/pages/AIAnomalyIntelligence.jsx:1-199](file://frontend/src/pages/AIAnomalyIntelligence.jsx#L1-L199)
- [frontend/src/api/endpoints.js](file://frontend/src/api/endpoints.js)
- [frontend/src/hooks/useApiData.js](file://frontend/src/hooks/useApiData.js)
- [api.py:1-375](file://api.py#L1-L375)

**Section sources**
- [frontend/package.json:1-36](file://frontend/package.json#L1-L36)
- [requirements_api.txt:1-4](file://requirements_api.txt#L1-L4)
- [api.py:1-375](file://api.py#L1-L375)
- [frontend/src/App.jsx:1-93](file://frontend/src/App.jsx#L1-L93)

## Core Components
- Technology Stack
  - Frontend: React 19, Vite, React Router, Tailwind CSS, Recharts, Framer Motion
  - Backend: FastAPI, Uvicorn, Pandas
  - Data: CSV files under dashboard_data
- Target Audience
  - Semiconductor engineers and QA professionals performing ATE analytics and test optimization
- Key Features
  - Executive summaries with anomaly rates and AI recommendation counts
  - SPF scan chain and flop distribution analysis
  - STIL and WGL vector/pattern exploration with distributions and charts
  - AI anomaly intelligence with Isolation Forest scoring and trend visualization
  - Privacy-preserving recommendation systems (same-design and same-customer cross-design)
  - Raw dataset explorer with pagination and column metadata

**Section sources**
- [frontend/package.json:12-20](file://frontend/package.json#L12-L20)
- [requirements_api.txt:1-4](file://requirements_api.txt#L1-L4)
- [api.py:74-128](file://api.py#L74-L128)
- [frontend/src/pages/ExecutiveSummary.jsx:77-146](file://frontend/src/pages/ExecutiveSummary.jsx#L77-L146)
- [frontend/src/pages/SPFStructure.jsx:72-105](file://frontend/src/pages/SPFStructure.jsx#L72-L105)
- [frontend/src/pages/STILAnalysis.jsx:32-59](file://frontend/src/pages/STILAnalysis.jsx#L32-L59)
- [frontend/src/pages/AIAnomalyIntelligence.jsx:40-85](file://frontend/src/pages/AIAnomalyIntelligence.jsx#L40-L85)

## Architecture Overview
The system architecture connects React components to FastAPI endpoints, which serve preprocessed CSV datasets. The frontend consumes REST endpoints, renders interactive charts, and presents summarized insights.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant React as "React App (Vite)"
participant API as "FastAPI Backend (api.py)"
participant CSV as "CSV Data Files"
Browser->>React : Navigate to "/spf", "/stil", etc.
React->>API : Fetch dataset via REST endpoint
API->>CSV : Load CSV file (dashboard_data/*.csv)
CSV-->>API : DataFrame (safe JSON conversion)
API-->>React : JSON response (records + metadata)
React-->>Browser : Render charts and tables
```

**Diagram sources**
- [frontend/src/App.jsx:56-92](file://frontend/src/App.jsx#L56-L92)
- [frontend/src/api/endpoints.js](file://frontend/src/api/endpoints.js)
- [frontend/src/hooks/useApiData.js](file://frontend/src/hooks/useApiData.js)
- [api.py:37-70](file://api.py#L37-L70)
- [api.py:133-154](file://api.py#L133-L154)

## Detailed Component Analysis

### Backend API (FastAPI)
The backend exposes REST endpoints grouped by domain:
- Summary KPIs: aggregated metrics for executive overview
- SPF: scan chains, flops, and flop-per-chain aggregation
- STIL: vectors, channels, localized failures, and AI pattern summaries
- WGL: vectors, AI pattern summaries
- AI: enriched failures, model summaries, and recommendations
- Inputs/Parsers: input file summaries and parser capability summaries
- Raw datasets: generic dataset listing and paginated access

```mermaid
flowchart TD
Start(["Request"]) --> Route{"Endpoint Path"}
Route --> |"/api/summary"| Sum["Aggregated KPIs"]
Route --> |"/api/spf/*"| SPF["SPF endpoints"]
Route --> |"/api/stil/*"| STIL["STIL endpoints"]
Route --> |"/api/wgl/*"| WGL["WGL endpoints"]
Route --> |"/api/ai/*"| AI["AI endpoints"]
Route --> |"/api/input-files"| IF["Input files summary"]
Route --> |"/api/parser-capabilities"| PC["Parser capabilities"]
Route --> |"/api/raw/{dataset_key}"| RAW["Raw dataset"]
Route --> |"/api/datasets"| DS["List datasets"]
RAW --> Limit["Apply limit/offset"]
SPF --> Load["Load CSV"]
STIL --> Load
WGL --> Load
AI --> Load
IF --> Load
PC --> Load
DS --> Load
Load --> Clean["Replace NaN/Inf + to_dict('records')"]
Clean --> Return["JSON response"]
```

**Diagram sources**
- [api.py:74-128](file://api.py#L74-L128)
- [api.py:133-154](file://api.py#L133-L154)
- [api.py:165-214](file://api.py#L165-L214)
- [api.py:225-250](file://api.py#L225-L250)
- [api.py:261-302](file://api.py#L261-L302)
- [api.py:307-316](file://api.py#L307-L316)
- [api.py:341-357](file://api.py#L341-L357)
- [api.py:360-367](file://api.py#L360-L367)

**Section sources**
- [api.py:1-375](file://api.py#L1-L375)

### Frontend Pages and Data Flow
- Executive Summary
  - Fetches summary KPIs, input files, parser capabilities, AI model summary, and STIL vector distributions
  - Generates AI insights from live data and renders charts and tables
- SPF Structure
  - Renders chain/flop metrics, bar charts, and an SVG-based chain comparison
- STIL Analysis
  - Visualizes vector type distributions (bar + pie), pattern counts, and displays channel and vector samples
- AI Anomaly Intelligence
  - Shows STIL/WGL anomaly counts, anomaly rate metrics, AI model cards, and anomaly score timelines
- Other pages (WGL Analysis, Failure Localization, Privacy & Learning, Optimized Test Recommendation, Raw Data Explorer) follow similar patterns of fetching paginated data and rendering domain-specific visualizations

```mermaid
sequenceDiagram
participant Page as "React Page"
participant Hook as "useApiData"
participant Endp as "endpoints.js"
participant API as "FastAPI"
participant Data as "CSV"
Page->>Hook : Call useApiData(fetchFn)
Hook->>Endp : Resolve endpoint URL
Endp->>API : GET /api/...
API->>Data : Read CSV and convert to records
Data-->>API : DataFrame
API-->>Endp : JSON payload
Endp-->>Hook : Data + metadata
Hook-->>Page : Render charts and tables
```

**Diagram sources**
- [frontend/src/pages/ExecutiveSummary.jsx:77-84](file://frontend/src/pages/ExecutiveSummary.jsx#L77-L84)
- [frontend/src/pages/SPFStructure.jsx:72-79](file://frontend/src/pages/SPFStructure.jsx#L72-L79)
- [frontend/src/pages/STILAnalysis.jsx:32-39](file://frontend/src/pages/STILAnalysis.jsx#L32-L39)
- [frontend/src/pages/AIAnomalyIntelligence.jsx:40-49](file://frontend/src/pages/AIAnomalyIntelligence.jsx#L40-L49)
- [frontend/src/hooks/useApiData.js](file://frontend/src/hooks/useApiData.js)
- [frontend/src/api/endpoints.js](file://frontend/src/api/endpoints.js)
- [api.py:37-70](file://api.py#L37-L70)

**Section sources**
- [frontend/src/pages/ExecutiveSummary.jsx:1-228](file://frontend/src/pages/ExecutiveSummary.jsx#L1-L228)
- [frontend/src/pages/SPFStructure.jsx:1-181](file://frontend/src/pages/SPFStructure.jsx#L1-L181)
- [frontend/src/pages/STILAnalysis.jsx:1-146](file://frontend/src/pages/STILAnalysis.jsx#L1-L146)
- [frontend/src/pages/AIAnomalyIntelligence.jsx:1-199](file://frontend/src/pages/AIAnomalyIntelligence.jsx#L1-L199)
- [frontend/src/hooks/useApiData.js](file://frontend/src/hooks/useApiData.js)
- [frontend/src/api/endpoints.js](file://frontend/src/api/endpoints.js)

### Data Visualization Layer
- Charts and tables are rendered using Recharts and custom DataTable components
- Interactive tooltips, responsive containers, and skeleton loaders enhance UX
- Domain-specific visualizations:
  - STIL: vector type distributions (bar + pie), pattern counts
  - SPF: flop per chain bar chart and chain flow SVG
  - AI anomaly: anomaly count bars, anomaly score trends, model summary cards
  - Recommendations: priority score distributions and mode breakdowns

```mermaid
graph LR
Exec["ExecutiveSummary.jsx"] --> Charts1["STIL Vector Types (Pie)"]
SPF["SPFStructure.jsx"] --> Charts2["Flop per Chain (Bar)"]
STIL["STILAnalysis.jsx"] --> Charts3["Vector Type (Bar/Pie)"]
AI["AIAnomalyIntelligence.jsx"] --> Charts4["Anomaly Bars + Timeline"]
Charts1 --> Recharts["Recharts"]
Charts2 --> Recharts
Charts3 --> Recharts
Charts4 --> Recharts
```

**Diagram sources**
- [frontend/src/pages/ExecutiveSummary.jsx:150-182](file://frontend/src/pages/ExecutiveSummary.jsx#L150-L182)
- [frontend/src/pages/SPFStructure.jsx:109-134](file://frontend/src/pages/SPFStructure.jsx#L109-L134)
- [frontend/src/pages/STILAnalysis.jsx:63-102](file://frontend/src/pages/STILAnalysis.jsx#L63-L102)
- [frontend/src/pages/AIAnomalyIntelligence.jsx:118-184](file://frontend/src/pages/AIAnomalyIntelligence.jsx#L118-L184)

**Section sources**
- [frontend/src/pages/ExecutiveSummary.jsx:1-228](file://frontend/src/pages/ExecutiveSummary.jsx#L1-L228)
- [frontend/src/pages/SPFStructure.jsx:1-181](file://frontend/src/pages/SPFStructure.jsx#L1-L181)
- [frontend/src/pages/STILAnalysis.jsx:1-146](file://frontend/src/pages/STILAnalysis.jsx#L1-L146)
- [frontend/src/pages/AIAnomalyIntelligence.jsx:1-199](file://frontend/src/pages/AIAnomalyIntelligence.jsx#L1-L199)

## Dependency Analysis
- Frontend dependencies include React, React Router, Recharts, Tailwind CSS, and Axios for API communication
- Backend depends on FastAPI, Uvicorn, and Pandas for CSV ingestion and JSON serialization
- Data dependencies are CSV files located under dashboard_data; endpoints map dataset keys to filenames

```mermaid
graph TB
subgraph "Frontend"
R["React"]
RR["React Router"]
RC["Recharts"]
TW["Tailwind CSS"]
AX["Axios"]
end
subgraph "Backend"
FA["FastAPI"]
UV["Uvicorn"]
PD["Pandas"]
end
subgraph "Data"
CSV["CSV Files"]
end
R --> RR
R --> RC
R --> AX
RC --> R
AX --> FA
FA --> PD
PD --> CSV
FA --> UV
```

**Diagram sources**
- [frontend/package.json:12-20](file://frontend/package.json#L12-L20)
- [requirements_api.txt:1-4](file://requirements_api.txt#L1-L4)
- [api.py:10-20](file://api.py#L10-L20)

**Section sources**
- [frontend/package.json:1-36](file://frontend/package.json#L1-L36)
- [requirements_api.txt:1-4](file://requirements_api.txt#L1-L4)
- [api.py:1-30](file://api.py#L1-L30)

## Performance Considerations
- Frontend
  - Route-based lazy loading reduces initial bundle size
  - Skeleton loaders and responsive charts improve perceived performance
  - Pagination via limit/offset prevents large payloads
- Backend
  - CSV loading with NaN/Inf normalization ensures robust JSON serialization
  - Aggregation endpoints compute derived metrics server-side to reduce client work
  - CORS configured for development and production builds

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Health check
  - Verify backend availability and data directory existence via the health endpoint
- Data directory
  - Ensure dashboard_data contains required CSV files; missing files return empty DataFrames
- CORS errors
  - Confirm origins include localhost ports used by Vite and production builds
- Pagination and limits
  - Use limit and offset parameters to manage large datasets

**Section sources**
- [api.py:372-375](file://api.py#L372-L375)
- [api.py:37-70](file://api.py#L37-L70)
- [api.py:22-29](file://api.py#L22-L29)

## Conclusion
The ATE AI Failure Intelligence Dashboard integrates CSV-based semiconductor test analytics with a modern React/Vite frontend and a FastAPI backend to deliver AI-driven insights for SPF, STIL, and WGL datasets. Its modular architecture, privacy-preserving recommendation systems, and rich visualizations enable semiconductor engineers and QA professionals to quickly identify anomalies, localize failures, and optimize test programs with confidence.