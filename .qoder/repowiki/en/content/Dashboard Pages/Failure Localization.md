# Failure Localization

<cite>
**Referenced Files in This Document**
- [FailureLocalization.jsx](file://frontend/src/pages/FailureLocalization.jsx)
- [App.jsx](file://frontend/src/App.jsx)
- [index.js](file://frontend/src/api/index.js)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [spf_localized_failures.csv](file://dashboard_data/spf_localized_failures.csv)
- [stil_localized_failures.csv](file://dashboard_data/stil_localized_failures.csv)
- [ai_enriched_failures.csv](file://dashboard_data/ai_enriched_failures.csv)
- [spf_flops.csv](file://dashboard_data/spf_flops.csv)
- [spf_chains.csv](file://dashboard_data/spf_chains.csv)
- [stil_scan_channels.csv](file://dashboard_data/stil_scan_channels.csv)
- [stil_vectors.csv](file://dashboard_data/stil_vectors.csv)
- [api.py](file://api.py)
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
This document describes the Failure Localization page and its supporting systems for wafer map visualization, failure hotspot analysis, and interactive exploration. It covers SPF-based exact flop localization, STIL channel-level failure mapping, coordinate transformations from test coordinates to wafer positions, failure density calculations, statistical analysis of failure clustering, integration with geographic visualization libraries, user interaction patterns, and performance optimization strategies for large wafer datasets.

## Project Structure
The Failure Localization feature spans the frontend React application and the backend API server. The frontend page integrates with data endpoints and visualization hooks, while the backend serves CSV datasets and exposes endpoints for localized failures and enriched datasets.

```mermaid
graph TB
subgraph "Frontend"
FL["FailureLocalization.jsx"]
APP["App.jsx"]
APIIDX["api/index.js"]
ENDPT["api/endpoints.js"]
USEAPI["hooks/useApiData.js"]
end
subgraph "Backend"
APIPY["api.py"]
end
subgraph "Data"
SPFF["spf_localized_failures.csv"]
STILF["stil_localized_failures.csv"]
AIEF["ai_enriched_failures.csv"]
SPFFL["spf_flops.csv"]
SPFC["spf_chains.csv"]
STILCH["stil_scan_channels.csv"]
STILV["stil_vectors.csv"]
end
APP --> FL
FL --> USEAPI
USEAPI --> APIIDX
APIIDX --> ENDPT
ENDPT --> APIPY
APIPY --> SPFF
APIPY --> STILF
APIPY --> AIEF
APIPY --> SPFFL
APIPY --> SPFC
APIPY --> STILCH
APIPY --> STILV
```

**Diagram sources**
- [FailureLocalization.jsx](file://frontend/src/pages/FailureLocalization.jsx)
- [App.jsx](file://frontend/src/App.jsx)
- [index.js](file://frontend/src/api/index.js)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [api.py](file://api.py)
- [spf_localized_failures.csv](file://dashboard_data/spf_localized_failures.csv)
- [stil_localized_failures.csv](file://dashboard_data/stil_localized_failures.csv)
- [ai_enriched_failures.csv](file://dashboard_data/ai_enriched_failures.csv)
- [spf_flops.csv](file://dashboard_data/spf_flops.csv)
- [spf_chains.csv](file://dashboard_data/spf_chains.csv)
- [stil_scan_channels.csv](file://dashboard_data/stil_scan_channels.csv)
- [stil_vectors.csv](file://dashboard_data/stil_vectors.csv)

**Section sources**
- [FailureLocalization.jsx](file://frontend/src/pages/FailureLocalization.jsx)
- [App.jsx](file://frontend/src/App.jsx)
- [index.js](file://frontend/src/api/index.js)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [api.py](file://api.py)

## Core Components
- Wafer Map Visualization: Renders failure hotspots on a wafer grid, enabling interactive exploration and zoom/pan navigation.
- SPF-based Exact Flop Localization: Uses SPF flop and chain metadata to map failing scan cells to precise transistor-level locations.
- STIL Channel-level Failure Mapping: Maps failures to scan channels and vectors, enabling channel-wise analysis and correlation with wafer geometry.
- Location Probability Mapping: Computes failure density and clustering statistics to highlight probable failure regions.
- Coordinate Transformation: Translates test coordinates to wafer positions using calibration and geometric transforms.
- Statistical Failure Clustering: Applies spatial statistics to detect clusters and anomalies in failure distributions.
- Geographic Visualization Integration: Integrates with visualization libraries for rendering grids, heatmaps, and overlays.
- User Interaction Patterns: Supports brushing, selection, tooltips, and drill-down from wafer-level to device-level views.
- Performance Optimization: Implements data sampling, chunked loading, and efficient rendering for large datasets.

**Section sources**
- [FailureLocalization.jsx](file://frontend/src/pages/FailureLocalization.jsx)
- [spf_localized_failures.csv](file://dashboard_data/spf_localized_failures.csv)
- [stil_localized_failures.csv](file://dashboard_data/stil_localized_failures.csv)
- [ai_enriched_failures.csv](file://dashboard_data/ai_enriched_failures.csv)
- [spf_flops.csv](file://dashboard_data/spf_flops.csv)
- [spf_chains.csv](file://dashboard_data/spf_chains.csv)
- [stil_scan_channels.csv](file://dashboard_data/stil_scan_channels.csv)
- [stil_vectors.csv](file://dashboard_data/stil_vectors.csv)

## Architecture Overview
The Failure Localization page orchestrates data fetching via API endpoints, processes localized failure datasets, and renders visualizations with interactive controls. The backend serves CSV datasets and exposes endpoints for SPF and STIL-derived failure data.

```mermaid
sequenceDiagram
participant User as "User"
participant FL as "FailureLocalization.jsx"
participant Hook as "useApiData.js"
participant API as "api.py"
participant Data as "CSV Datasets"
User->>FL : Open Failure Localization page
FL->>Hook : Request localized failure data
Hook->>API : GET /api/failures/spf
API->>Data : Load spf_localized_failures.csv
Data-->>API : CSV payload
API-->>Hook : JSON response
Hook-->>FL : Failure data
FL->>FL : Render wafer map and controls
User->>FL : Interact (zoom, select, filter)
FL->>API : Optional filtered queries
API-->>FL : Updated data
FL-->>User : Visual feedback and insights
```

**Diagram sources**
- [FailureLocalization.jsx](file://frontend/src/pages/FailureLocalization.jsx)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [api.py](file://api.py)
- [spf_localized_failures.csv](file://dashboard_data/spf_localized_failures.csv)

## Detailed Component Analysis

### Wafer Map Visualization System
- Purpose: Display failure hotspots on a wafer grid with color-coded intensity and interactive controls.
- Data Inputs: SPF localized failures, STIL localized failures, and optional AI-enriched failure data.
- Rendering Features: Grid overlay, heatmap layer, selection brush, zoom/pan, tooltips with failure counts and rates.
- Controls: Toggle between SPF and STIL views, adjust density thresholds, filter by device type or test program.

```mermaid
flowchart TD
Start(["Render Wafer Map"]) --> LoadData["Load localized failure datasets"]
LoadData --> Transform["Transform coordinates to wafer positions"]
Transform --> ComputeDensity["Compute failure density per bin"]
ComputeDensity --> Cluster["Apply clustering statistics"]
Cluster --> Render["Render grid with heatmap overlay"]
Render --> Interact["Enable zoom, pan, selection"]
Interact --> End(["User Insights"])
```

**Diagram sources**
- [FailureLocalization.jsx](file://frontend/src/pages/FailureLocalization.jsx)
- [spf_localized_failures.csv](file://dashboard_data/spf_localized_failures.csv)
- [stil_localized_failures.csv](file://dashboard_data/stil_localized_failures.csv)
- [ai_enriched_failures.csv](file://dashboard_data/ai_enriched_failures.csv)

**Section sources**
- [FailureLocalization.jsx](file://frontend/src/pages/FailureLocalization.jsx)

### SPF-based Exact Flop Localization Methods
- Purpose: Map failing scan cells to precise flop locations using SPF flop and chain metadata.
- Data Inputs: SPF flops CSV, SPF chains CSV, and SPF localized failures CSV.
- Processing: Join failure records with flop definitions to derive device-level coordinates; apply coordinate transform to wafer positions.
- Output: Device-level failure map with exact flop locations for targeted investigation.

```mermaid
sequenceDiagram
participant FL as "FailureLocalization.jsx"
participant API as "api.py"
participant FLOPS as "spf_flops.csv"
participant CHAINS as "spf_chains.csv"
participant FAIL as "spf_localized_failures.csv"
FL->>API : GET /api/failures/spf
API->>FAIL : Load localized failures
API->>FLOPS : Load flop definitions
API->>CHAINS : Load chain mappings
API-->>FL : Merged failure-to-flop data
FL->>FL : Map flops to wafer coordinates
FL-->>User : Exact flop failure visualization
```

**Diagram sources**
- [FailureLocalization.jsx](file://frontend/src/pages/FailureLocalization.jsx)
- [api.py](file://api.py)
- [spf_flops.csv](file://dashboard_data/spf_flops.csv)
- [spf_chains.csv](file://dashboard_data/spf_chains.csv)
- [spf_localized_failures.csv](file://dashboard_data/spf_localized_failures.csv)

**Section sources**
- [spf_flops.csv](file://dashboard_data/spf_flops.csv)
- [spf_chains.csv](file://dashboard_data/spf_chains.csv)
- [spf_localized_failures.csv](file://dashboard_data/spf_localized_failures.csv)

### STIL Channel-level Failure Mapping
- Purpose: Associate failures with scan channels and vectors for channel-wise analysis.
- Data Inputs: STIL scan channels CSV, STIL vectors CSV, and STIL localized failures CSV.
- Processing: Map channel identifiers to physical wire segments and correlate with wafer geometry; compute channel-level failure rates.
- Output: Channel-level failure map overlaid on wafer layout for targeted probing and repair.

```mermaid
flowchart TD
A["Load STIL Channels/Vectors"] --> B["Map channels to wafer segments"]
B --> C["Join with STIL localized failures"]
C --> D["Aggregate channel-level failure counts"]
D --> E["Overlay on wafer map"]
E --> F["Enable channel filtering and inspection"]
```

**Diagram sources**
- [FailureLocalization.jsx](file://frontend/src/pages/FailureLocalization.jsx)
- [stil_scan_channels.csv](file://dashboard_data/stil_scan_channels.csv)
- [stil_vectors.csv](file://dashboard_data/stil_vectors.csv)
- [stil_localized_failures.csv](file://dashboard_data/stil_localized_failures.csv)

**Section sources**
- [stil_scan_channels.csv](file://dashboard_data/stil_scan_channels.csv)
- [stil_vectors.csv](file://dashboard_data/stil_vectors.csv)
- [stil_localized_failures.csv](file://dashboard_data/stil_localized_failures.csv)

### Location Probability Mapping and Failure Density Calculations
- Purpose: Quantify failure likelihood across wafer locations using density estimation and clustering.
- Methodology: Bin wafer space into uniform grids, count failures per bin, normalize by area, and apply smoothing kernels.
- Statistics: Compute z-scores, local density ratios, and cluster significance using spatial statistics.
- Output: Heatmap representing failure probability density with threshold-based highlighting.

```mermaid
flowchart TD
S(["Start Density Analysis"]) --> G["Grid wafer space into bins"]
G --> N["Count failures per bin"]
N --> T["Normalize by bin area"]
T --> K["Apply kernel smoothing"]
K --> Z["Compute z-scores and significance"]
Z --> H["Generate density heatmap"]
H --> E(["End"])
```

**Diagram sources**
- [FailureLocalization.jsx](file://frontend/src/pages/FailureLocalization.jsx)
- [spf_localized_failures.csv](file://dashboard_data/spf_localized_failures.csv)
- [stil_localized_failures.csv](file://dashboard_data/stil_localized_failures.csv)

**Section sources**
- [FailureLocalization.jsx](file://frontend/src/pages/FailureLocalization.jsx)

### Coordinate Transformation from Test Coordinates to Wafer Positions
- Purpose: Convert device-level test coordinates to wafer XY positions for visualization.
- Inputs: Test coordinate system, wafer center offset, die orientation, and scaling factors.
- Process: Apply affine transformation matrix to align test coordinates with wafer grid; handle mirroring and rotation.
- Output: Consistent wafer-space coordinates for overlaying failures on the wafer map.

```mermaid
flowchart TD
A["Test Coordinates (Xt,Yt)"] --> B["Apply scale and offset"]
B --> C["Rotate and mirror per orientation"]
C --> D["Add wafer center offset"]
D --> E["Wafer XY (Xw,Yw)"]
```

**Diagram sources**
- [FailureLocalization.jsx](file://frontend/src/pages/FailureLocalization.jsx)

**Section sources**
- [FailureLocalization.jsx](file://frontend/src/pages/FailureLocalization.jsx)

### Statistical Analysis of Failure Clustering
- Purpose: Detect spatial clusters and anomalies in failure distributions.
- Methods: Local clustering coefficient, spatial autocorrelation (Moran’s I), and density-based clustering (DBSCAN).
- Outputs: Cluster labels, confidence scores, and anomaly indicators for prioritized investigation.

```mermaid
flowchart TD
Start(["Cluster Analysis"]) --> Prep["Prepare spatial points"]
Prep --> Stats["Compute spatial statistics"]
Stats --> Cluster["Detect clusters"]
Cluster --> Score["Assign confidence scores"]
Score --> Report["Produce cluster report"]
Report --> End(["Investigation Guidance"])
```

**Diagram sources**
- [FailureLocalization.jsx](file://frontend/src/pages/FailureLocalization.jsx)

**Section sources**
- [FailureLocalization.jsx](file://frontend/src/pages/FailureLocalization.jsx)

### Interactive Wafer Exploration Features
- Zoom and Pan: Smooth navigation across large wafer maps.
- Selection Brush: Select regions to filter failure data and focus analysis.
- Tooltips: Hover details for failure counts, density, and cluster membership.
- Drill-down: Switch between wafer-level, die-level, and device-level views.
- Export: Snapshot export and filtered dataset downloads.

```mermaid
sequenceDiagram
participant U as "User"
participant V as "Visualization"
participant S as "Selection Logic"
participant F as "Filter API"
U->>V : Drag selection brush
V->>S : Capture selected region
S->>F : Request filtered data
F-->>S : Filtered failure set
S-->>V : Update visualization
V-->>U : Highlighted selection and metrics
```

**Diagram sources**
- [FailureLocalization.jsx](file://frontend/src/pages/FailureLocalization.jsx)

**Section sources**
- [FailureLocalization.jsx](file://frontend/src/pages/FailureLocalization.jsx)

### Component Integration with Geographic Data Visualization Libraries
- Visualization Libraries: Integrate grid rendering, heatmap overlays, and interactive overlays.
- Data Formats: Accept CSV datasets and convert to visualization-ready structures.
- Rendering Pipeline: Transform datasets to tiles/bins, compute color scales, and render layers with opacity controls.

```mermaid
graph LR
CSV["CSV Datasets"] --> Parser["Parser"]
Parser --> Tiles["Tile/Bin Generation"]
Tiles --> Scale["Color Scale Mapping"]
Scale --> Render["Geographic Renderer"]
Render --> UI["Interactive UI"]
```

**Diagram sources**
- [FailureLocalization.jsx](file://frontend/src/pages/FailureLocalization.jsx)

**Section sources**
- [FailureLocalization.jsx](file://frontend/src/pages/FailureLocalization.jsx)

## Dependency Analysis
The Failure Localization page depends on API endpoints for data retrieval and visualization hooks for efficient updates. The backend serves CSV datasets that are consumed by the frontend for rendering.

```mermaid
graph TB
FL["FailureLocalization.jsx"] --> APIIDX["api/index.js"]
APIIDX --> ENDPT["api/endpoints.js"]
ENDPT --> APIPY["api.py"]
APIPY --> DATAS["CSV Datasets"]
FL --> VIS["Visualization Libraries"]
VIS --> DATAS
```

**Diagram sources**
- [FailureLocalization.jsx](file://frontend/src/pages/FailureLocalization.jsx)
- [index.js](file://frontend/src/api/index.js)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [api.py](file://api.py)

**Section sources**
- [FailureLocalization.jsx](file://frontend/src/pages/FailureLocalization.jsx)
- [index.js](file://frontend/src/api/index.js)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [api.py](file://api.py)

## Performance Considerations
- Data Sampling: Downsample large datasets for initial rendering; enable progressive refinement on demand.
- Chunked Loading: Paginate or tile large CSVs to reduce memory footprint during parsing and rendering.
- Efficient Rendering: Use canvas/webgl for large grids; implement virtualization for interactive overlays.
- Caching: Cache parsed datasets and computed densities; invalidate on data refresh.
- Debouncing: Debounce user interactions (zoom, pan, filter) to avoid excessive re-renders.
- Compression: Serve compressed CSVs and parse incrementally to minimize latency.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- No Data Loaded: Verify API endpoint availability and CSV file accessibility.
- Incorrect Coordinates: Check coordinate transform parameters and orientation settings.
- Slow Rendering: Enable data sampling and reduce overlay complexity.
- Out-of-Range Failures: Validate coordinate bounds and clipping logic.
- Cluster Misalignment: Confirm spatial statistics parameters and bin sizes.

**Section sources**
- [FailureLocalization.jsx](file://frontend/src/pages/FailureLocalization.jsx)
- [api.py](file://api.py)

## Conclusion
The Failure Localization page provides a comprehensive system for wafer-level failure investigation. By combining SPF-based exact flop localization, STIL channel-level mapping, and statistical clustering, it enables precise identification of failure hotspots. Through efficient coordinate transformation, density computation, and interactive visualization, users can explore large wafer datasets effectively. The modular architecture supports scalable performance and future enhancements for deeper analytics.