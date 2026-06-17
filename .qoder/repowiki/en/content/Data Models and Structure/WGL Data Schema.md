# WGL Data Schema

<cite>
**Referenced Files in This Document**
- [wgl_ai_pattern_summary.csv](file://dashboard_data/wgl_ai_pattern_summary.csv)
- [WGLAnalysis.jsx](file://frontend/src/pages/WGLAnalysis.jsx)
- [api.py](file://api.py)
- [app.py](file://app.py)
- [wgl_ai_features.csv](file://dashboard_data/wgl_ai_features.csv)
- [wgl_vectors.csv](file://dashboard_data/wgl_vectors.csv)
- [stil_ai_pattern_summary.csv](file://dashboard_data/stil_ai_pattern_summary.csv)
- [stil_vectors.csv](file://dashboard_data/stil_vectors.csv)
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
This document describes the Wireless General Language (WGL) data schema used for wireless test vector analysis and AI pattern recognition within the automated test equipment (ATE) workflow. It focuses on the AI pattern summary schema, including vector length distributions, pattern frequency analysis, anomaly detection scores, and tester optimization recommendations. It also documents the data structure for wireless test vector processing, pattern classification results, and statistical significance measures, along with field definitions, data types, validation rules, and practical use cases in wireless testing. The document explains how WGL analysis integrates into modern semiconductor testing workflows and highlights data quality considerations.

## Project Structure
The repository organizes WGL-related artifacts under the dashboard data directory and exposes them via a frontend page and backend API. The key elements are:
- Dashboard data CSVs containing WGL AI pattern summaries, features, and vectors
- Frontend page for WGL analysis visualization
- Backend API and application entry points for serving data and recommendations

```mermaid
graph TB
subgraph "Dashboard Data"
WGLPattern["wgl_ai_pattern_summary.csv"]
WGLFeatures["wgl_ai_features.csv"]
WGLVectors["wgl_vectors.csv"]
STILPattern["stil_ai_pattern_summary.csv"]
STILVectors["stil_vectors.csv"]
end
subgraph "Frontend"
WGLPage["WGLAnalysis.jsx"]
end
subgraph "Backend"
API["api.py"]
APP["app.py"]
end
WGLPage --> API
API --> WGLPattern
API --> WGLFeatures
API --> WGLVectors
API --> STILPattern
API --> STILVectors
APP --> API
```

**Diagram sources**
- [wgl_ai_pattern_summary.csv](file://dashboard_data/wgl_ai_pattern_summary.csv)
- [wgl_ai_features.csv](file://dashboard_data/wgl_ai_features.csv)
- [wgl_vectors.csv](file://dashboard_data/wgl_vectors.csv)
- [stil_ai_pattern_summary.csv](file://dashboard_data/stil_ai_pattern_summary.csv)
- [stil_vectors.csv](file://dashboard_data/stil_vectors.csv)
- [WGLAnalysis.jsx](file://frontend/src/pages/WGLAnalysis.jsx)
- [api.py](file://api.py)
- [app.py](file://app.py)

**Section sources**
- [wgl_ai_pattern_summary.csv](file://dashboard_data/wgl_ai_pattern_summary.csv)
- [wgl_ai_features.csv](file://dashboard_data/wgl_ai_features.csv)
- [wgl_vectors.csv](file://dashboard_data/wgl_vectors.csv)
- [stil_ai_pattern_summary.csv](file://dashboard_data/stil_ai_pattern_summary.csv)
- [stil_vectors.csv](file://dashboard_data/stil_vectors.csv)
- [WGLAnalysis.jsx](file://frontend/src/pages/WGLAnalysis.jsx)
- [api.py](file://api.py)
- [app.py](file://app.py)

## Core Components
This section defines the WGL data schema and its AI enrichment outputs used for wireless test vector analysis and optimization.

- WGL AI Pattern Summary
  - Purpose: Summarizes AI-derived insights for WGL test vectors, including vector length distributions, pattern frequencies, anomaly detection scores, and optimization recommendations.
  - Typical fields:
    - Vector identifier or group key
    - Vector length distribution statistics (e.g., min, max, mean, std)
    - Pattern frequency counts and percentages
    - Anomaly detection score per pattern or vector
    - Tester optimization recommendation flags or metrics
  - Data types: Numeric for statistics; categorical for pattern identifiers and recommendations; timestamps for provenance
  - Validation rules:
    - Vector length distribution statistics must be non-negative and consistent with observed lengths
    - Pattern frequencies must sum to 100% within a design or batch
    - Anomaly scores must be normalized to a defined range (e.g., 0–1)
    - Recommendations must reference valid optimization actions

- WGL Vectors
  - Purpose: Stores processed WGL test vectors with metadata for downstream analysis and optimization.
  - Typical fields:
    - Vector ID or sequence index
    - Vector content (encoded representation suitable for AI analysis)
    - Metadata such as design name, test program version, and scan chain assignment
    - Timestamps for ingestion and processing
  - Data types: String identifiers; encoded numeric arrays; categorical metadata; timestamps
  - Validation rules:
    - Vector IDs must be unique within a dataset
    - Encoded vectors must match expected dimensionality for the model
    - Metadata must be consistent across related vectors

- WGL AI Features
  - Purpose: Extracted feature vectors derived from WGL vectors for machine learning tasks.
  - Typical fields:
    - Vector ID linking to WGL vectors
    - Feature array values (numeric)
    - Feature set identifier (e.g., waveform shape, timing jitter)
  - Data types: Numeric arrays; categorical feature set keys
  - Validation rules:
    - Feature arrays must be fixed-length per feature set
    - Missing or malformed features should be flagged during preprocessing

- Relationship to STIL
  - STIL counterparts (pattern summary and vectors) provide complementary analysis for structured test language contexts. WGL focuses on generalized wireless vector patterns, while STIL targets structured STIL-based test sequences.

**Section sources**
- [wgl_ai_pattern_summary.csv](file://dashboard_data/wgl_ai_pattern_summary.csv)
- [wgl_ai_features.csv](file://dashboard_data/wgl_ai_features.csv)
- [wgl_vectors.csv](file://dashboard_data/wgl_vectors.csv)
- [stil_ai_pattern_summary.csv](file://dashboard_data/stil_ai_pattern_summary.csv)
- [stil_vectors.csv](file://dashboard_data/stil_vectors.csv)

## Architecture Overview
The WGL analysis pipeline connects frontend visualization to backend APIs and CSV datasets. The frontend page renders dashboards and charts, while the backend serves CSV data and orchestrates recommendations.

```mermaid
sequenceDiagram
participant User as "User"
participant Frontend as "WGLAnalysis.jsx"
participant API as "api.py"
participant Data as "dashboard_data/*.csv"
User->>Frontend : Open WGL Analysis page
Frontend->>API : Request WGL AI pattern summary
API->>Data : Load wgl_ai_pattern_summary.csv
Data-->>API : CSV rows
API-->>Frontend : JSON payload
Frontend-->>User : Render charts and metrics
User->>Frontend : Request WGL vectors/features
Frontend->>API : Request WGL vectors/features
API->>Data : Load wgl_vectors.csv / wgl_ai_features.csv
Data-->>API : CSV rows
API-->>Frontend : JSON payload
Frontend-->>User : Render tables and plots
```

**Diagram sources**
- [WGLAnalysis.jsx](file://frontend/src/pages/WGLAnalysis.jsx)
- [api.py](file://api.py)
- [wgl_ai_pattern_summary.csv](file://dashboard_data/wgl_ai_pattern_summary.csv)
- [wgl_vectors.csv](file://dashboard_data/wgl_vectors.csv)
- [wgl_ai_features.csv](file://dashboard_data/wgl_ai_features.csv)

**Section sources**
- [WGLAnalysis.jsx](file://frontend/src/pages/WGLAnalysis.jsx)
- [api.py](file://api.py)
- [app.py](file://app.py)

## Detailed Component Analysis

### WGL AI Pattern Summary Schema
This component encapsulates AI-derived insights for WGL test vectors. It supports:
- Vector length distributions: descriptive statistics for vector lengths across patterns
- Pattern frequency analysis: counts and proportions of recurring patterns
- Anomaly detection scores: per-pattern or per-vector anomaly severity
- Tester optimization recommendations: actionable suggestions to reduce test time or improve yield

```mermaid
erDiagram
WGL_AI_PATTERN_SUMMARY {
string pattern_key
number vector_length_min
number vector_length_max
number vector_length_mean
number vector_length_std
number pattern_frequency_pct
number anomaly_score
string recommendation_flag
timestamp processed_at
}
```

- Field definitions and validation:
  - pattern_key: Unique identifier for a WGL pattern or vector group; must be non-empty and unique within a dataset
  - vector_length_*: Statistics for vector lengths; must be non-negative; mean and std must be finite
  - pattern_frequency_pct: Percentage of vectors belonging to the pattern; must be in [0, 100]
  - anomaly_score: Normalized anomaly severity; must be in [0, 1] or equivalent scale
  - recommendation_flag: Categorical flag indicating optimization action type
  - processed_at: Timestamp of processing; must be a valid datetime

**Diagram sources**
- [wgl_ai_pattern_summary.csv](file://dashboard_data/wgl_ai_pattern_summary.csv)

**Section sources**
- [wgl_ai_pattern_summary.csv](file://dashboard_data/wgl_ai_pattern_summary.csv)

### WGL Vectors Schema
This component stores processed WGL test vectors and associated metadata for downstream analysis.

```mermaid
erDiagram
WGL_VECTORS {
string vector_id
string design_name
string test_program_version
string scan_chain_assignment
timestamp created_at
timestamp processed_at
}
```

- Field definitions and validation:
  - vector_id: Unique vector identifier; must be unique within a dataset
  - design_name: Design or product family identifier; must be non-empty
  - test_program_version: Version string; must be parseable and consistent
  - scan_chain_assignment: Logical grouping for vector execution; must be a valid category
  - created_at/processed_at: Timestamps; must be valid datetimes

**Diagram sources**
- [wgl_vectors.csv](file://dashboard_data/wgl_vectors.csv)

**Section sources**
- [wgl_vectors.csv](file://dashboard_data/wgl_vectors.csv)

### WGL AI Features Schema
This component extracts feature vectors from WGL vectors for machine learning tasks.

```mermaid
erDiagram
WGL_AI_FEATURES {
string vector_id
string feature_set_key
number[] feature_vector
timestamp extracted_at
}
```

- Field definitions and validation:
  - vector_id: Must reference a valid WGL vector
  - feature_set_key: Identifies the feature extraction method or domain (e.g., waveform, timing)
  - feature_vector: Fixed-length numeric array; missing or malformed entries should be flagged
  - extracted_at: Timestamp of feature extraction; must be valid

**Diagram sources**
- [wgl_ai_features.csv](file://dashboard_data/wgl_ai_features.csv)

**Section sources**
- [wgl_ai_features.csv](file://dashboard_data/wgl_ai_features.csv)

### STIL Counterparts
For comparison and completeness, STIL AI pattern summary and vectors provide analogous structures for STIL-based test sequences.

```mermaid
erDiagram
STIL_AI_PATTERN_SUMMARY {
string pattern_key
number vector_length_min
number vector_length_max
number vector_length_mean
number vector_length_std
number pattern_frequency_pct
number anomaly_score
string recommendation_flag
timestamp processed_at
}
STIL_VECTORS {
string vector_id
string design_name
string test_program_version
string scan_chain_assignment
timestamp created_at
timestamp processed_at
}
```

- These schemas mirror WGL structures and enable cross-format comparisons for optimization strategies.

**Diagram sources**
- [stil_ai_pattern_summary.csv](file://dashboard_data/stil_ai_pattern_summary.csv)
- [stil_vectors.csv](file://dashboard_data/stil_vectors.csv)

**Section sources**
- [stil_ai_pattern_summary.csv](file://dashboard_data/stil_ai_pattern_summary.csv)
- [stil_vectors.csv](file://dashboard_data/stil_vectors.csv)

### Frontend and API Integration
The frontend page consumes CSV data via the backend API, rendering charts and tables for WGL analysis. The backend loads CSV files and exposes endpoints for client consumption.

```mermaid
flowchart TD
Start(["Load WGL Analysis"]) --> FetchPattern["Fetch wgl_ai_pattern_summary.csv"]
FetchPattern --> ParsePattern["Parse CSV rows"]
ParsePattern --> TransformPattern["Transform to JSON"]
TransformPattern --> RenderPattern["Render charts and metrics"]
Start --> FetchVectors["Fetch wgl_vectors.csv / wgl_ai_features.csv"]
FetchVectors --> ParseVectors["Parse CSV rows"]
ParseVectors --> TransformVectors["Transform to JSON"]
TransformVectors --> RenderVectors["Render tables and plots"]
RenderPattern --> End(["Done"])
RenderVectors --> End
```

**Diagram sources**
- [WGLAnalysis.jsx](file://frontend/src/pages/WGLAnalysis.jsx)
- [api.py](file://api.py)
- [wgl_ai_pattern_summary.csv](file://dashboard_data/wgl_ai_pattern_summary.csv)
- [wgl_vectors.csv](file://dashboard_data/wgl_vectors.csv)
- [wgl_ai_features.csv](file://dashboard_data/wgl_ai_features.csv)

**Section sources**
- [WGLAnalysis.jsx](file://frontend/src/pages/WGLAnalysis.jsx)
- [api.py](file://api.py)

## Dependency Analysis
WGL analysis depends on CSV datasets and the frontend/backend integration. The relationships are straightforward: the frontend requests data from the backend, which reads CSV files and returns JSON payloads.

```mermaid
graph TB
WGLPage["WGLAnalysis.jsx"] --> API["api.py"]
API --> PatternCSV["wgl_ai_pattern_summary.csv"]
API --> VectorsCSV["wgl_vectors.csv"]
API --> FeaturesCSV["wgl_ai_features.csv"]
API --> App["app.py"]
```

**Diagram sources**
- [WGLAnalysis.jsx](file://frontend/src/pages/WGLAnalysis.jsx)
- [api.py](file://api.py)
- [app.py](file://app.py)
- [wgl_ai_pattern_summary.csv](file://dashboard_data/wgl_ai_pattern_summary.csv)
- [wgl_vectors.csv](file://dashboard_data/wgl_vectors.csv)
- [wgl_ai_features.csv](file://dashboard_data/wgl_ai_features.csv)

**Section sources**
- [WGLAnalysis.jsx](file://frontend/src/pages/WGLAnalysis.jsx)
- [api.py](file://api.py)
- [app.py](file://app.py)

## Performance Considerations
- Data volume: Large WGL datasets can increase load times. Consider pagination or chunked loading in the frontend and server-side filtering in the backend.
- CSV parsing: Optimize parsing by precomputing statistics and caching frequently accessed subsets.
- Visualization: Render only visible data ranges and defer heavy computations until user interaction.
- Network efficiency: Compress CSV exports and use efficient JSON serialization in the API.

## Troubleshooting Guide
Common issues and resolutions:
- Missing or invalid CSV files:
  - Verify file paths and permissions for dashboard data CSVs.
  - Ensure filenames match expected patterns (e.g., wgl_ai_pattern_summary.csv).
- Parsing errors:
  - Validate column counts and data types before ingestion.
  - Normalize timestamps and handle missing values consistently.
- Frontend rendering problems:
  - Confirm API endpoints return JSON with expected schema.
  - Check browser console for network errors and CORS configurations.
- Inconsistent recommendations:
  - Re-run AI processing to regenerate pattern summaries and recommendations.
  - Align metadata (design_name, test_program_version) across related CSVs.

**Section sources**
- [wgl_ai_pattern_summary.csv](file://dashboard_data/wgl_ai_pattern_summary.csv)
- [wgl_vectors.csv](file://dashboard_data/wgl_vectors.csv)
- [wgl_ai_features.csv](file://dashboard_data/wgl_ai_features.csv)
- [WGLAnalysis.jsx](file://frontend/src/pages/WGLAnalysis.jsx)
- [api.py](file://api.py)

## Conclusion
The WGL data schema provides a structured foundation for wireless test vector analysis and AI-driven optimization. By combining vector metadata, feature sets, and AI pattern summaries, teams can quantify vector length distributions, assess pattern frequencies, detect anomalies, and derive actionable tester optimization recommendations. Integrating WGL analysis into modern ATE workflows enhances test efficiency, improves failure localization, and supports continuous optimization across designs.

## Appendices

### Practical Use Cases
- Vector length distribution analysis: Identify outliers and optimize vector compression strategies.
- Pattern frequency analysis: Focus test resources on high-frequency patterns and reduce redundant sequences.
- Anomaly detection scoring: Prioritize vectors with elevated anomaly scores for deeper inspection.
- Tester optimization recommendations: Apply recommended actions to shorten test time or improve yield.

### Data Quality Considerations
- Consistency: Ensure vector IDs and metadata remain consistent across CSVs.
- Completeness: Flag missing or malformed feature vectors and anomaly scores.
- Validity: Enforce numeric ranges for statistics and anomaly scores.
- Provenance: Track timestamps and versions to support reproducibility and audits.