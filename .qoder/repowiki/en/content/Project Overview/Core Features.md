# Core Features

<cite>
**Referenced Files in This Document**
- [app.py](file://app.py)
- [api.py](file://api.py)
- [ExecutiveSummary.jsx](file://frontend/src/pages/ExecutiveSummary.jsx)
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)
- [STILAnalysis.jsx](file://frontend/src/pages/STILAnalysis.jsx)
- [WGLAnalysis.jsx](file://frontend/src/pages/WGLAnalysis.jsx)
- [FailureLocalization.jsx](file://frontend/src/pages/FailureLocalization.jsx)
- [App.jsx](file://frontend/src/App.jsx)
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
10. [Appendices](#appendices)

## Introduction
This document explains the core features of the ATE AI Failure Intelligence Dashboard. It covers the executive summary with KPI metrics and AI-generated insights, SPF structure analysis (scan chain topology, flop distribution, and imbalance), STIL analysis (vector type distribution, pattern labels, and statistical pattern identification), WGL analysis (vector length distribution, pattern frequency, and AI pattern summary), AI anomaly intelligence (scoring and enriched failure records), failure localization (wafer map, hotspots, and location probability), privacy and learning modes, optimized recommendations, and the raw data explorer. It also describes how these features interconnect to deliver comprehensive semiconductor testing analytics.

## Project Structure
The dashboard consists of:
- A Streamlit frontend that renders static pages and displays KPIs and charts.
- A FastAPI backend that exposes REST endpoints serving CSV datasets as JSON.
- A shared data layer of CSV files under dashboard_data/.
- A React-based frontend (lazy-loaded routes) that consumes the FastAPI endpoints.

```mermaid
graph TB
subgraph "Frontend (React)"
FE_App["App.jsx<br/>Lazy routes + AI Insights panel"]
Pages["Pages:<br/>ExecutiveSummary.jsx<br/>SPFStructure.jsx<br/>STILAnalysis.jsx<br/>WGLAnalysis.jsx<br/>FailureLocalization.jsx"]
end
subgraph "Backend (FastAPI)"
API["api.py<br/>CSV → JSON endpoints"]
end
subgraph "Data"
CSV["dashboard_data/*.csv"]
end
FE_App --> Pages
Pages --> API
API --> CSV
```

**Diagram sources**
- [App.jsx:56-92](file://frontend/src/App.jsx#L56-L92)
- [api.py:16-375](file://api.py#L16-L375)
- [input_file_summary.csv:1-8](file://dashboard_data/input_file_summary.csv#L1-L8)
- [parser_capability_summary.csv:1-11](file://dashboard_data/parser_capability_summary.csv#L1-L11)

**Section sources**
- [App.jsx:1-93](file://frontend/src/App.jsx#L1-L93)
- [api.py:1-375](file://api.py#L1-L375)
- [app.py:1-377](file://app.py#L1-L377)

## Core Components
- Executive Summary dashboard: Presents KPIs, AI insights, vector type distribution, and summary tables.
- SPF Structure: Visualizes scan chain topology, flop distribution, and imbalance.
- STIL Analysis: Shows vector type distribution, pattern label counts, and scan channel mapping.
- WGL Analysis: Displays pattern frequency, vector length distribution, and AI pattern summary.
- AI Anomaly Intelligence: Summarizes anomaly counts and rates by pattern for STIL and WGL.
- Failure Localization: Provides wafer map visualization, failure hotspots, and location probability.
- Privacy & Learning: Supports same-design and same-customer cross-design recommendation modes.
- Optimized Test Recommendation: Aggregates AI-enhanced priority scores and mode breakdown.
- Raw Data Explorer: Allows direct CSV dataset access with pagination.

**Section sources**
- [app.py:89-120](file://app.py#L89-L120)
- [api.py:74-128](file://api.py#L74-L128)

## Architecture Overview
The system architecture separates concerns between data ingestion (CSV), backend API (FastAPI), and presentation (Streamlit and React). The Streamlit app remains functional independently, while the React frontend consumes the FastAPI endpoints for dynamic data fetching and pagination.

```mermaid
graph TB
Client["Browser"]
FE["React Frontend<br/>App.jsx + Pages"]
API["FastAPI Backend<br/>api.py"]
CSV["CSV Datasets<br/>dashboard_data/*.csv"]
Client --> FE
FE --> API
API --> CSV
API --> FE
```

**Diagram sources**
- [App.jsx:56-92](file://frontend/src/App.jsx#L56-L92)
- [api.py:16-375](file://api.py#L16-L375)

## Detailed Component Analysis

### Executive Summary Dashboard
- Purpose: Provide an at-a-glance view of parsing progress, anomaly rates, failure counts, and AI recommendations.
- Key features:
  - KPI metrics: STIL vectors, WGL vectors, SPF flops, scan chains, AI recommendations, total anomalies, total failures, enriched failures.
  - AI-generated insights: Automatically generated from live summary data and STIL vector type distribution.
  - Vector type distribution: Pie chart of STIL vector types.
  - Supporting tables: Input file processing summary, parser capability summary, and AI model summary.
- Data sources: Summary endpoint aggregates multiple CSVs; STIL vector type distribution is computed server-side.

```mermaid
sequenceDiagram
participant U as "User"
participant FE as "ExecutiveSummary.jsx"
participant API as "api.py"
participant CSV as "dashboard_data/*.csv"
U->>FE : Open Executive Summary
FE->>API : GET /api/summary
API->>CSV : Load stil_vectors, wgl_vectors, spf_flops, spf_chains,<br/>final_recommendation, ai_enriched, stil_ai, wgl_ai, spf_failures, stil_failures
API-->>FE : Summary metrics + aggregations
FE->>FE : Generate AI insights from summary + vector type distribution
FE-->>U : Render metrics, insights, vector type pie, tables
```

**Diagram sources**
- [ExecutiveSummary.jsx:77-227](file://frontend/src/pages/ExecutiveSummary.jsx#L77-L227)
- [api.py:74-128](file://api.py#L74-L128)

**Section sources**
- [ExecutiveSummary.jsx:38-146](file://frontend/src/pages/ExecutiveSummary.jsx#L38-L146)
- [api.py:74-128](file://api.py#L74-L128)
- [app.py:89-120](file://app.py#L89-L120)

### SPF Structure Analysis
- Purpose: Analyze scan chain topology, flop distribution, and chain imbalance.
- Key features:
  - Metrics: Number of scan chains, total flops, average flops per chain, chain imbalance.
  - Visualization: Bar chart of flop counts per chain; SVG-based chain comparison diagram.
  - Data tables: SPF scan chains and SPF flop mapping.
- Calculation: Imbalance equals max flop count minus min flop count across chains.

```mermaid
flowchart TD
Start(["Load SPF Flops"]) --> Group["Group by chain_name<br/>to compute flop_count per chain"]
Group --> Stats["Compute stats:<br/>max, min, avg, imbalance"]
Stats --> Chart["Render bar chart of flop_count per chain"]
Stats --> SVG["Render chain comparison SVG"]
Chart --> End(["Done"])
SVG --> End
```

**Diagram sources**
- [SPFStructure.jsx:80-89](file://frontend/src/pages/SPFStructure.jsx#L80-L89)
- [api.py:139-154](file://api.py#L139-L154)

**Section sources**
- [SPFStructure.jsx:72-181](file://frontend/src/pages/SPFStructure.jsx#L72-L181)
- [api.py:133-161](file://api.py#L133-L161)

### STIL Analysis
- Purpose: Examine STIL patterns, vector types, and scan channels.
- Key features:
  - Metrics: Total vector rows, scan channels, unique patterns, vector types.
  - Visualizations: Vector type distribution (bar and pie), top 30 patterns by count, scan channel map, and a sample of vector records.
- Data handling: Server-side aggregation for vector type distribution and pattern counts.

```mermaid
sequenceDiagram
participant U as "User"
participant FE as "STILAnalysis.jsx"
participant API as "api.py"
participant CSV as "stil_vectors.csv"
U->>FE : Open STIL Analysis
FE->>API : GET /api/stil/vectors (limit=1000, offset=0)
API->>CSV : Load and slice vectors
API->>CSV : Compute vector_type_distribution and pattern_counts
API-->>FE : {data, total, vector_type_distribution, pattern_counts}
FE-->>U : Render metrics, charts, tables
```

**Diagram sources**
- [STILAnalysis.jsx:32-146](file://frontend/src/pages/STILAnalysis.jsx#L32-L146)
- [api.py:165-191](file://api.py#L165-L191)

**Section sources**
- [STILAnalysis.jsx:32-146](file://frontend/src/pages/STILAnalysis.jsx#L32-L146)
- [api.py:165-214](file://api.py#L165-L214)

### WGL Analysis
- Purpose: Analyze WGL tester vectors, pattern frequencies, and vector lengths.
- Key features:
  - Metrics: WGL vector rows, unique patterns, vector lengths, AI pattern rows.
  - Visualizations: Top 25 patterns by count and vector length distribution.
  - Data tables: WGL vector records and WGL AI pattern summary.
- Data handling: Server-side aggregation for pattern counts and length distribution.

```mermaid
sequenceDiagram
participant U as "User"
participant FE as "WGLAnalysis.jsx"
participant API as "api.py"
participant CSV as "wgl_vectors.csv"
U->>FE : Open WGL Analysis
FE->>API : GET /api/wgl/vectors (limit=1000, offset=0)
API->>CSV : Load and slice vectors
API->>CSV : Compute pattern_counts and length_distribution
API-->>FE : {data, total, pattern_counts, length_distribution}
FE-->>U : Render metrics, charts, tables
```

**Diagram sources**
- [WGLAnalysis.jsx:31-125](file://frontend/src/pages/WGLAnalysis.jsx#L31-L125)
- [api.py:225-250](file://api.py#L225-L250)

**Section sources**
- [WGLAnalysis.jsx:31-125](file://frontend/src/pages/WGLAnalysis.jsx#L31-L125)
- [api.py:225-256](file://api.py#L225-L256)

### AI Anomaly Intelligence
- Purpose: Aggregate anomaly counts and rates by pattern for STIL and WGL, and surface enriched failure records.
- Key features:
  - STIL AI pattern summary: anomaly counts and rates by pattern.
  - WGL AI pattern summary: anomaly counts and rates by pattern.
  - AI-enriched failure records: detailed failure enrichment dataset.
- Data sources: STIL and WGL AI pattern summary CSVs; AI-enriched failures CSV.

```mermaid
sequenceDiagram
participant U as "User"
participant FE as "ExecutiveSummary.jsx"
participant API as "api.py"
participant CSV as "stil_ai_pattern_summary.csv<br/>wgl_ai_pattern_summary.csv<br/>ai_enriched_failures.csv"
U->>FE : Open AI Anomaly Intelligence
FE->>API : GET /api/stil/ai-patterns
API->>CSV : Load STIL AI patterns
API-->>FE : STIL AI summary
FE->>API : GET /api/wgl/ai-patterns
API->>CSV : Load WGL AI patterns
API-->>FE : WGL AI summary
FE-->>U : Render anomaly summaries and enriched failures
```

**Diagram sources**
- [ExecutiveSummary.jsx:271-299](file://frontend/src/pages/ExecutiveSummary.jsx#L271-L299)
- [api.py:217-221](file://api.py#L217-L221)
- [api.py:253-256](file://api.py#L253-L256)

**Section sources**
- [ExecutiveSummary.jsx:268-299](file://frontend/src/pages/ExecutiveSummary.jsx#L268-L299)
- [api.py:217-221](file://api.py#L217-L221)
- [api.py:253-256](file://api.py#L253-L256)

### Failure Localization
- Purpose: Visualize failure localization across SPF and STIL domains with a wafer map and hotspot analysis.
- Key features:
  - Wafer map: Interactive SVG with color-coded dies based on failure density from SPF and STIL.
  - Hotspots: Animated pulses for high-density failure areas.
  - Metrics: SPF failures, STIL failures, total failures, unique locations.
  - Charts: SPF flop failure hotspots and STIL estimated failure locations.
  - Tables: SPF localized failures and STIL localized failures.
- Data sources: SPF localized failures CSV and STIL localized failures CSV.

```mermaid
flowchart TD
Start(["Load SPF + STIL failures"]) --> Merge["Merge failure records<br/>and derive location keys"]
Merge --> Density["Compute failure density per location"]
Density --> Map["Render wafer map with color bands"]
Density --> Bars["Compute top hotspots:<br/>SPF flop counts + STIL location counts"]
Map --> Alerts["Show critical fault alerts"]
Bars --> Alerts
Alerts --> End(["Done"])
```

**Diagram sources**
- [FailureLocalization.jsx:38-184](file://frontend/src/pages/FailureLocalization.jsx#L38-L184)
- [FailureLocalization.jsx:186-341](file://frontend/src/pages/FailureLocalization.jsx#L186-L341)

**Section sources**
- [FailureLocalization.jsx:186-341](file://frontend/src/pages/FailureLocalization.jsx#L186-L341)
- [api.py:200-214](file://api.py#L200-L214)
- [api.py:157-160](file://api.py#L157-L160)

### Privacy and Learning
- Purpose: Support privacy-safe recommendation modes.
- Modes:
  - Same-design only: Uses only historical data from the same customer and same design.
  - Same-customer cross-design: Uses other designs from the same customer when explicitly enabled.
  - Data from other customers is never included.
- UI: Side-by-side recommendation tables for same-design and cross-design modes.

```mermaid
flowchart TD
Start(["User selects Privacy & Learning"]) --> Mode["Choose mode:<br/>Same-design or Same-customer cross-design"]
Mode --> Fetch["Fetch recommendations from API"]
Fetch --> Compare["Compare same-design vs cross-design recommendations"]
Compare --> End(["Present side-by-side tables"])
```

**Diagram sources**
- [app.py:304-325](file://app.py#L304-L325)

**Section sources**
- [app.py:304-325](file://app.py#L304-L325)

### Optimized Test Recommendation
- Purpose: Present AI-enhanced prioritized test recommendations with mode breakdown.
- Key features:
  - Final recommendation summary table.
  - Priority score visualization by pattern with estimated location coloring.
  - Mode breakdown (donut chart) indicating recommendation mode distribution.
- Data source: Final recommendation summary CSV.

```mermaid
sequenceDiagram
participant U as "User"
participant FE as "OptimizedRecommendation.jsx"
participant API as "api.py"
participant CSV as "final_recommendation_summary.csv"
U->>FE : Open Optimized Test Recommendation
FE->>API : GET /api/ai/final-recommendations
API->>CSV : Load final recommendations
API->>CSV : Compute mode breakdown
API-->>FE : {data, count, mode_breakdown}
FE-->>U : Render summary + priority score chart + mode donut
```

**Diagram sources**
- [api.py:287-302](file://api.py#L287-L302)

**Section sources**
- [api.py:287-302](file://api.py#L287-L302)

### Raw Data Explorer
- Purpose: Allow direct access to underlying CSV datasets with pagination.
- Features:
  - Dataset selector with row/column metadata.
  - Paginated retrieval of dataset rows.
  - Full dataset listing endpoint.
- Data sources: Generic endpoint mapping keys to CSV filenames.

```mermaid
sequenceDiagram
participant U as "User"
participant FE as "RawDataExplorer.jsx"
participant API as "api.py"
participant CSV as "dashboard_data/*.csv"
U->>FE : Select dataset and pagination
FE->>API : GET /api/raw/{dataset_key}?limit&offset
API->>CSV : Load dataset CSV
API-->>FE : {dataset, columns, total, data}
FE-->>U : Render dataset with pagination controls
```

**Diagram sources**
- [api.py:341-357](file://api.py#L341-L357)
- [api.py:360-367](file://api.py#L360-L367)

**Section sources**
- [api.py:341-367](file://api.py#L341-L367)

## Dependency Analysis
- Data dependencies:
  - CSV files under dashboard_data/ feed both the Streamlit app and the FastAPI backend.
  - The backend normalizes data (NaN/Inf handling) and computes aggregations for charts.
- UI dependencies:
  - React pages consume FastAPI endpoints; the Streamlit app reads CSVs directly.
- Coupling:
  - Pages depend on API endpoints; API depends on CSV files.
  - Minimal coupling between pages; cohesive feature-specific components.

```mermaid
graph LR
CSV["CSV Files"] --> API["FastAPI Endpoints"]
CSV --> APP["Streamlit App"]
API --> PAGES["React Pages"]
APP --> PAGES
```

**Diagram sources**
- [api.py:37-46](file://api.py#L37-L46)
- [app.py:21-26](file://app.py#L21-L26)

**Section sources**
- [api.py:37-46](file://api.py#L37-L46)
- [app.py:21-26](file://app.py#L21-L26)

## Performance Considerations
- Pagination: Vector endpoints support limit/offset to avoid large payloads.
- Aggregation caching: The Streamlit app caches CSV loading; consider similar caching in the backend for repeated aggregations.
- Chart rendering: Large datasets are sliced server-side (e.g., top-N bars) to keep charts responsive.
- Lazy loading: React pages are lazy-loaded to reduce initial bundle size.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Missing datasets: The API replaces NaN/Inf with None and returns empty DataFrames if files are missing.
- CORS: Ensure the frontend origin is allowed in the API middleware.
- Pagination limits: Adjust limit/offset parameters to fit browser memory and network constraints.
- Data shape mismatches: Verify column names (e.g., vector_type, pattern_label, num_values) align with expectations.

**Section sources**
- [api.py:37-46](file://api.py#L37-L46)
- [api.py:22-29](file://api.py#L22-L29)

## Conclusion
The ATE AI Failure Intelligence Dashboard integrates parsing, localization, anomaly scoring, privacy-aware learning, and recommendation generation around a unified CSV data layer. The Streamlit app offers a quick overview, while the React frontend provides interactive, paginated exploration powered by FastAPI endpoints. Together, these components enable comprehensive semiconductor testing analytics with strong separation of concerns and scalable data handling.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices
- Example datasets referenced:
  - Input file processing summary and parser capability summary provide context for parsing completeness and outputs.

**Section sources**
- [input_file_summary.csv:1-8](file://dashboard_data/input_file_summary.csv#L1-L8)
- [parser_capability_summary.csv:1-11](file://dashboard_data/parser_capability_summary.csv#L1-L11)