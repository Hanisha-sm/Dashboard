# Data Models and Structure

<cite>
**Referenced Files in This Document**
- [api.py](file://api.py)
- [app.py](file://app.py)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)
- [STILAnalysis.jsx](file://frontend/src/pages/STILAnalysis.jsx)
- [WGLAnalysis.jsx](file://frontend/src/pages/WGLAnalysis.jsx)
- [RawDataExplorer.jsx](file://frontend/src/pages/RawDataExplorer.jsx)
- [AIAnomalyIntelligence.jsx](file://frontend/src/pages/AIAnomalyIntelligence.jsx)
- [spf_chains.csv](file://dashboard_data/spf_chains.csv)
- [spf_flops.csv](file://dashboard_data/spf_flops.csv)
- [spf_localized_failures.csv](file://dashboard_data/spf_localized_failures.csv)
- [stil_vectors.csv](file://dashboard_data/stil_vectors.csv)
- [stil_ai_features.csv](file://dashboard_data/stil_ai_features.csv)
- [stil_ai_pattern_summary.csv](file://dashboard_data/stil_ai_pattern_summary.csv)
- [stil_localized_failures.csv](file://dashboard_data/stil_localized_failures.csv)
- [stil_scan_channels.csv](file://dashboard_data/stil_scan_channels.csv)
- [wgl_ai_pattern_summary.csv](file://dashboard_data/wgl_ai_pattern_summary.csv)
- [ai_enriched_failures.csv](file://dashboard_data/ai_enriched_failures.csv)
- [ai_model_summary.csv](file://dashboard_data/ai_model_summary.csv)
- [ai_recommendation_cross_design.csv](file://dashboard_data/ai_recommendation_cross_design.csv)
- [ai_recommendation_same_design.csv](file://dashboard_data/ai_recommendation_same_design.csv)
- [final_recommendation_summary.csv](file://dashboard_data/final_recommendation_summary.csv)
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
This document describes the CSV-based dataset architecture powering the ATE AI Dashboard. It defines the schema and relationships for major dataset categories: SPF (Scan Path Framework), STIL (Standard Interchange Template), WGL (Waveform Generation Language), and AI Enrichment. It also documents data transformation utilities, loading patterns, pagination strategies, caching mechanisms, validation rules, and performance considerations for large datasets.

## Project Structure
The dashboard organizes datasets under a dedicated folder and exposes them via a Python backend API to a React frontend. The frontend pages consume the API through typed endpoints and hooks, enabling data-driven visualizations and exploratory views.

```mermaid
graph TB
subgraph "Dashboard Data"
SPF1["spf_chains.csv"]
SPF2["spf_flops.csv"]
SPF3["spf_localized_failures.csv"]
STIL1["stil_vectors.csv"]
STIL2["stil_ai_features.csv"]
STIL3["stil_ai_pattern_summary.csv"]
STIL4["stil_localized_failures.csv"]
STIL5["stil_scan_channels.csv"]
WGL1["wgl_ai_pattern_summary.csv"]
AI1["ai_enriched_failures.csv"]
AI2["ai_model_summary.csv"]
AI3["ai_recommendation_cross_design.csv"]
AI4["ai_recommendation_same_design.csv"]
AI5["final_recommendation_summary.csv"]
META1["input_file_summary.csv"]
META2["parser_capability_summary.csv"]
end
subgraph "Backend"
API["api.py"]
APP["app.py"]
end
subgraph "Frontend"
ENDPOINTS["frontend/src/api/endpoints.js"]
USEAPI["frontend/src/hooks/useApiData.js"]
PAGES["Pages: SPFStructure, STILAnalysis, WGLAnalysis, RawDataExplorer, AIAnomalyIntelligence"]
end
ENDPOINTS --> USEAPI
USEAPI --> PAGES
PAGES --> API
API --> APP
APP --> API
API --> SPF1
API --> SPF2
API --> SPF3
API --> STIL1
API --> STIL2
API --> STIL3
API --> STIL4
API --> STIL5
API --> WGL1
API --> AI1
API --> AI2
API --> AI3
API --> AI4
API --> AI5
API --> META1
API --> META2
```

**Diagram sources**
- [api.py](file://api.py)
- [app.py](file://app.py)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)
- [STILAnalysis.jsx](file://frontend/src/pages/STILAnalysis.jsx)
- [WGLAnalysis.jsx](file://frontend/src/pages/WGLAnalysis.jsx)
- [RawDataExplorer.jsx](file://frontend/src/pages/RawDataExplorer.jsx)
- [AIAnomalyIntelligence.jsx](file://frontend/src/pages/AIAnomalyIntelligence.jsx)
- [spf_chains.csv](file://dashboard_data/spf_chains.csv)
- [spf_flops.csv](file://dashboard_data/spf_flops.csv)
- [spf_localized_failures.csv](file://dashboard_data/spf_localized_failures.csv)
- [stil_vectors.csv](file://dashboard_data/stil_vectors.csv)
- [stil_ai_features.csv](file://dashboard_data/stil_ai_features.csv)
- [stil_ai_pattern_summary.csv](file://dashboard_data/stil_ai_pattern_summary.csv)
- [stil_localized_failures.csv](file://dashboard_data/stil_localized_failures.csv)
- [stil_scan_channels.csv](file://dashboard_data/stil_scan_channels.csv)
- [wgl_ai_pattern_summary.csv](file://dashboard_data/wgl_ai_pattern_summary.csv)
- [ai_enriched_failures.csv](file://dashboard_data/ai_enriched_failures.csv)
- [ai_model_summary.csv](file://dashboard_data/ai_model_summary.csv)
- [ai_recommendation_cross_design.csv](file://dashboard_data/ai_recommendation_cross_design.csv)
- [ai_recommendation_same_design.csv](file://dashboard_data/ai_recommendation_same_design.csv)
- [final_recommendation_summary.csv](file://dashboard_data/final_recommendation_summary.csv)
- [input_file_summary.csv](file://dashboard_data/input_file_summary.csv)
- [parser_capability_summary.csv](file://dashboard_data/parser_capability_summary.csv)

**Section sources**
- [api.py](file://api.py)
- [app.py](file://app.py)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)
- [STILAnalysis.jsx](file://frontend/src/pages/STILAnalysis.jsx)
- [WGLAnalysis.jsx](file://frontend/src/pages/WGLAnalysis.jsx)
- [RawDataExplorer.jsx](file://frontend/src/pages/RawDataExplorer.jsx)
- [AIAnomalyIntelligence.jsx](file://frontend/src/pages/AIAnomalyIntelligence.jsx)

## Core Components
- Backend API: Exposes endpoints to serve CSV datasets as JSON, with optional filtering and pagination.
- Frontend API Layer: Typed endpoints and a reusable hook for fetching paginated data with caching.
- Dataset Pages: Specialized views for SPF, STIL, WGL, Raw Data Explorer, and AI Anomaly Intelligence.

Key responsibilities:
- Data transformation: Convert CSV values to JSON-safe types, normalize missing values, and ensure numeric/string consistency.
- Loading patterns: Fetch subsets of data per page to avoid large payloads.
- Caching: Store recent responses to reduce repeated network requests.
- Validation: Enforce presence of required keys and acceptable value ranges.

**Section sources**
- [api.py](file://api.py)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)

## Architecture Overview
The system follows a client-server architecture:
- Frontend pages call typed endpoints to request datasets.
- The API reads CSV files, transforms rows to JSON, applies filters/pagination, and returns structured responses.
- The frontend caches responses and renders paginated tables and charts.

```mermaid
sequenceDiagram
participant UI as "Frontend Page"
participant EP as "endpoints.js"
participant Hook as "useApiData.js"
participant API as "api.py"
participant FS as "CSV Files"
UI->>EP : "Call endpoint with datasetId and params"
EP->>Hook : "Invoke fetch with cache key"
Hook->>API : "HTTP GET /data/{datasetId}"
API->>FS : "Read CSV and transform rows"
API-->>Hook : "JSON response (rows, total)"
Hook-->>UI : "Render paginated data"
```

**Diagram sources**
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [api.py](file://api.py)

## Detailed Component Analysis

### SPF Data Model
SPF datasets capture scan path structure and failure localization:
- Chain-level structure and flop instances
- Localizations of failures mapped to chains

Representative datasets:
- [spf_chains.csv](file://dashboard_data/spf_chains.csv)
- [spf_flops.csv](file://dashboard_data/spf_flops.csv)
- [spf_localized_failures.csv](file://dashboard_data/spf_localized_failures.csv)

Relationships:
- Chains define hierarchical scan paths; flops are leaf-level test points within chains.
- Localized failures reference chain identifiers to associate defects with scan paths.

Data transformation utilities:
- Normalize numeric identifiers and counts to integers/floats.
- Replace empty or placeholder values with null/undefined for absent data.
- Ensure consistent casing for categorical fields.

Validation rules:
- Required keys: chain identifiers, flop identifiers, and failure counts.
- Non-negative counts; valid chain hierarchy references.

```mermaid
erDiagram
CHAIN {
string id
string name
int depth
string parent_id
}
FLOP {
string id
string chain_id FK
string vector_label
float expected_value
}
LOCALIZATION {
string id
string chain_id FK
int count
string severity
}
CHAIN ||--o{ FLOP : "contains"
CHAIN ||--o{ LOCALIZATION : "localized_in"
```

**Diagram sources**
- [spf_chains.csv](file://dashboard_data/spf_chains.csv)
- [spf_flops.csv](file://dashboard_data/spf_flops.csv)
- [spf_localized_failures.csv](file://dashboard_data/spf_localized_failures.csv)

**Section sources**
- [spf_chains.csv](file://dashboard_data/spf_chains.csv)
- [spf_flops.csv](file://dashboard_data/spf_flops.csv)
- [spf_localized_failures.csv](file://dashboard_data/spf_localized_failures.csv)

### STIL Data Model
STIL datasets represent waveform vectors and AI-derived features:
- Vector definitions with channel mappings and pattern labels
- AI features extracted per vector/pattern
- Pattern-level summaries and localized failures
- Scan channels metadata

Representative datasets:
- [stil_vectors.csv](file://dashboard_data/stil_vectors.csv)
- [stil_ai_features.csv](file://dashboard_data/stil_ai_features.csv)
- [stil_ai_pattern_summary.csv](file://dashboard_data/stil_ai_pattern_summary.csv)
- [stil_localized_failures.csv](file://dashboard_data/stil_localized_failures.csv)
- [stil_scan_channels.csv](file://dashboard_data/stil_scan_channels.csv)

Relationships:
- Vectors are grouped by pattern labels; AI features annotate per-vector statistics.
- Pattern summary aggregates per-pattern metrics.
- Localized failures map to specific vectors or patterns.

Data transformation utilities:
- Convert vector indices and timing fields to numeric types.
- Normalize pattern labels to canonical form.
- Aggregate per-vector metrics into per-pattern summaries.

Validation rules:
- Required keys: vector identifiers, pattern labels, channel names.
- Numeric fields must be non-negative; timestamps must be monotonic.

```mermaid
erDiagram
VECTOR {
string id
string pattern_label
string channel_name
int vector_length
float ai_score
}
AI_FEATURE {
string vector_id FK
string feature_name
float feature_value
}
PATTERN_SUMMARY {
string pattern_label
int total_vectors
float avg_ai_score
int failure_count
}
SCAN_CHANNEL {
string name
string type
int bit_width
}
VECTOR ||--o{ AI_FEATURE : "has"
VECTOR ||--|| PATTERN_SUMMARY : "aggregates_to"
SCAN_CHANNEL ||--o{ VECTOR : "drives"
```

**Diagram sources**
- [stil_vectors.csv](file://dashboard_data/stil_vectors.csv)
- [stil_ai_features.csv](file://dashboard_data/stil_ai_features.csv)
- [stil_ai_pattern_summary.csv](file://dashboard_data/stil_ai_pattern_summary.csv)
- [stil_localized_failures.csv](file://dashboard_data/stil_localized_failures.csv)
- [stil_scan_channels.csv](file://dashboard_data/stil_scan_channels.csv)

**Section sources**
- [stil_vectors.csv](file://dashboard_data/stil_vectors.csv)
- [stil_ai_features.csv](file://dashboard_data/stil_ai_features.csv)
- [stil_ai_pattern_summary.csv](file://dashboard_data/stil_ai_pattern_summary.csv)
- [stil_localized_failures.csv](file://dashboard_data/stil_localized_failures.csv)
- [stil_scan_channels.csv](file://dashboard_data/stil_scan_channels.csv)

### WGL Data Model
WGL datasets focus on AI pattern summaries derived from waveform generation:
- Per-pattern metrics including vector lengths and AI scores
- Aggregated statistics for performance and anomaly detection

Representative dataset:
- [wgl_ai_pattern_summary.csv](file://dashboard_data/wgl_ai_pattern_summary.csv)

Relationships:
- Each row corresponds to a unique pattern label with computed metrics.
- Metrics inform downstream anomaly scoring and recommendation prioritization.

Data transformation utilities:
- Normalize pattern identifiers and compute derived metrics (e.g., average AI score).
- Replace missing metric values with zeros or nulls consistently.

Validation rules:
- Required keys: pattern label, vector length, AI score.
- Vector length must be positive; AI score within expected range.

```mermaid
erDiagram
WGL_PATTERN {
string pattern_label
int vector_length
float ai_score
float normalized_score
}
```

**Diagram sources**
- [wgl_ai_pattern_summary.csv](file://dashboard_data/wgl_ai_pattern_summary.csv)

**Section sources**
- [wgl_ai_pattern_summary.csv](file://dashboard_data/wgl_ai_pattern_summary.csv)

### AI Enrichment Data Model
AI enrichment datasets provide anomaly counts and recommendation priorities:
- Enriched failures with anomaly metrics
- Model summaries and recommendation catalogs across and within designs
- Final recommendation summaries and metadata

Representative datasets:
- [ai_enriched_failures.csv](file://dashboard_data/ai_enriched_failures.csv)
- [ai_model_summary.csv](file://dashboard_data/ai_model_summary.csv)
- [ai_recommendation_cross_design.csv](file://dashboard_data/ai_recommendation_cross_design.csv)
- [ai_recommendation_same_design.csv](file://dashboard_data/ai_recommendation_same_design.csv)
- [final_recommendation_summary.csv](file://dashboard_data/final_recommendation_summary.csv)
- [input_file_summary.csv](file://dashboard_data/input_file_summary.csv)
- [parser_capability_summary.csv](file://dashboard_data/parser_capability_summary.csv)

Relationships:
- Enriched failures feed anomaly counts and severity classifications.
- Recommendations are prioritized by anomaly severity and cross-design comparisons.
- Final recommendation summaries consolidate actionable insights.

Data transformation utilities:
- Convert anomaly counts to integers; normalize recommendation priorities to ordered categories.
- Merge metadata from input and parser capability summaries to enrich context.

Validation rules:
- Required keys: failure identifiers, anomaly counts, recommendation ranks.
- Priority categories must belong to predefined sets; counts non-negative.

```mermaid
erDiagram
ENRICHED_FAILURE {
string id
int anomaly_count
string severity_level
}
MODEL_SUMMARY {
string model_id
string status
int total_anomalies
float accuracy_score
}
RECOMMENDATION_SAME {
string design_id
string recommendation_id
int priority
}
RECOMMENDATION_CROSS {
string target_design_id
string recommendation_id
int priority
}
FINAL_SUMMARY {
string report_id
int total_recommendations
int high_priority_count
}
INPUT_SUMMARY {
string file_id
string source_type
datetime processed_at
}
PARSER_CAPABILITY {
string parser_id
string supported_formats
string status
}
ENRICHED_FAILURE ||--o{ MODEL_SUMMARY : "evaluated_by"
MODEL_SUMMARY ||--o{ RECOMMENDATION_SAME : "generates"
MODEL_SUMMARY ||--o{ RECOMMENDATION_CROSS : "generates"
RECOMMENDATION_SAME ||--|| FINAL_SUMMARY : "included_in"
RECOMMENDATION_CROSS ||--|| FINAL_SUMMARY : "included_in"
INPUT_SUMMARY ||--|| MODEL_SUMMARY : "processed_for"
PARSER_CAPABILITY ||--|| INPUT_SUMMARY : "supports"
```

**Diagram sources**
- [ai_enriched_failures.csv](file://dashboard_data/ai_enriched_failures.csv)
- [ai_model_summary.csv](file://dashboard_data/ai_model_summary.csv)
- [ai_recommendation_cross_design.csv](file://dashboard_data/ai_recommendation_cross_design.csv)
- [ai_recommendation_same_design.csv](file://dashboard_data/ai_recommendation_same_design.csv)
- [final_recommendation_summary.csv](file://dashboard_data/final_recommendation_summary.csv)
- [input_file_summary.csv](file://dashboard_data/input_file_summary.csv)
- [parser_capability_summary.csv](file://dashboard_data/parser_capability_summary.csv)

**Section sources**
- [ai_enriched_failures.csv](file://dashboard_data/ai_enriched_failures.csv)
- [ai_model_summary.csv](file://dashboard_data/ai_model_summary.csv)
- [ai_recommendation_cross_design.csv](file://dashboard_data/ai_recommendation_cross_design.csv)
- [ai_recommendation_same_design.csv](file://dashboard_data/ai_recommendation_same_design.csv)
- [final_recommendation_summary.csv](file://dashboard_data/final_recommendation_summary.csv)
- [input_file_summary.csv](file://dashboard_data/input_file_summary.csv)
- [parser_capability_summary.csv](file://dashboard_data/parser_capability_summary.csv)

### Data Transformation Utilities
Transformation responsibilities:
- Type normalization: coerce strings to numbers, booleans, or nulls.
- Missing value handling: replace placeholders with nulls; fill defaults for optional fields.
- String normalization: trim whitespace, canonicalize labels, and standardize separators.
- Derived aggregations: compute averages, totals, and ratios from raw fields.

Common patterns:
- Map header names to consistent keys across datasets.
- Validate ranges for numeric fields (e.g., non-negative counts, bounded AI scores).
- Ensure unique identifiers for joins (chain ids, vector ids, pattern labels).

**Section sources**
- [api.py](file://api.py)

### Data Loading Patterns, Pagination, and Caching
Loading patterns:
- Frontend pages request datasets via typed endpoints with dataset identifiers and optional filters.
- Backend serves paginated responses with total counts for UI pagination controls.

Pagination strategies:
- Page size limits to keep payloads small.
- Cursor-based pagination using offset/limit or marker-based approaches.
- Sorting by primary keys or computed metrics to ensure stable ordering.

Caching mechanisms:
- Client-side caching keyed by endpoint parameters to avoid redundant requests.
- Cache invalidation on filter changes or refresh triggers.

```mermaid
flowchart TD
Start(["Fetch Data"]) --> Params["Build Request Params<br/>datasetId, page, size, filters"]
Params --> CacheCheck{"Cache Hit?"}
CacheCheck --> |Yes| ReturnCache["Return Cached Response"]
CacheCheck --> |No| CallAPI["Call Backend Endpoint"]
CallAPI --> Transform["Transform CSV to JSON<br/>Normalize Types, Handle Missing Values"]
Transform --> Paginate["Apply Pagination and Sorting"]
Paginate --> ReturnPage["Return {rows, total}"]
ReturnCache --> End(["Render UI"])
ReturnPage --> End
```

**Diagram sources**
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [api.py](file://api.py)

**Section sources**
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [api.py](file://api.py)

### Data Quality Assessment and Metadata Exploration
Quality checks:
- Presence of required keys per dataset.
- Cardinality checks (unique identifiers, referential integrity).
- Range validations (counts, scores, lengths).
- Consistency across related datasets (e.g., pattern labels match between vectors and summaries).

Metadata exploration:
- Use input file summaries to track sources and processing timestamps.
- Parser capability summaries to validate format support and status.

**Section sources**
- [input_file_summary.csv](file://dashboard_data/input_file_summary.csv)
- [parser_capability_summary.csv](file://dashboard_data/parser_capability_summary.csv)

## Dependency Analysis
Dataset dependencies and relationships:
- SPF depends on chain and flop structures; localized failures depend on chain identifiers.
- STIL depends on vector definitions and scan channels; pattern summaries depend on vector-level AI features.
- WGL depends on pattern-level metrics aggregated from vectors.
- AI enrichment depends on enriched failures, model summaries, and recommendation catalogs.

```mermaid
graph TB
subgraph "SPF"
SPFC["spf_chains.csv"]
SPFF["spf_flops.csv"]
SPFLOC["spf_localized_failures.csv"]
end
subgraph "STIL"
STILV["stil_vectors.csv"]
STILF["stil_ai_features.csv"]
STILPS["stil_ai_pattern_summary.csv"]
STILL["stil_localized_failures.csv"]
STILSC["stil_scan_channels.csv"]
end
subgraph "WGL"
WGLP["wgl_ai_pattern_summary.csv"]
end
subgraph "AI Enrichment"
AIEF["ai_enriched_failures.csv"]
AIM["ai_model_summary.csv"]
AIRSD["ai_recommendation_same_design.csv"]
AIRCD["ai_recommendation_cross_design.csv"]
AISUM["final_recommendation_summary.csv"]
INPS["input_file_summary.csv"]
PARSC["parser_capability_summary.csv"]
end
SPFC --> SPFF
SPFF --> SPFLOC
STILV --> STILF
STILV --> STILPS
STILSC --> STILV
STILPS --> AIEF
WGLP --> AIEF
AIEF --> AIM
AIM --> AIRSD
AIM --> AIRCD
AIRSD --> AISUM
AIRCD --> AISUM
INPS --> AIM
PARSC --> INPS
```

**Diagram sources**
- [spf_chains.csv](file://dashboard_data/spf_chains.csv)
- [spf_flops.csv](file://dashboard_data/spf_flops.csv)
- [spf_localized_failures.csv](file://dashboard_data/spf_localized_failures.csv)
- [stil_vectors.csv](file://dashboard_data/stil_vectors.csv)
- [stil_ai_features.csv](file://dashboard_data/stil_ai_features.csv)
- [stil_ai_pattern_summary.csv](file://dashboard_data/stil_ai_pattern_summary.csv)
- [stil_localized_failures.csv](file://dashboard_data/stil_localized_failures.csv)
- [stil_scan_channels.csv](file://dashboard_data/stil_scan_channels.csv)
- [wgl_ai_pattern_summary.csv](file://dashboard_data/wgl_ai_pattern_summary.csv)
- [ai_enriched_failures.csv](file://dashboard_data/ai_enriched_failures.csv)
- [ai_model_summary.csv](file://dashboard_data/ai_model_summary.csv)
- [ai_recommendation_same_design.csv](file://dashboard_data/ai_recommendation_same_design.csv)
- [ai_recommendation_cross_design.csv](file://dashboard_data/ai_recommendation_cross_design.csv)
- [final_recommendation_summary.csv](file://dashboard_data/final_recommendation_summary.csv)
- [input_file_summary.csv](file://dashboard_data/input_file_summary.csv)
- [parser_capability_summary.csv](file://dashboard_data/parser_capability_summary.csv)

**Section sources**
- [spf_chains.csv](file://dashboard_data/spf_chains.csv)
- [spf_flops.csv](file://dashboard_data/spf_flops.csv)
- [spf_localized_failures.csv](file://dashboard_data/spf_localized_failures.csv)
- [stil_vectors.csv](file://dashboard_data/stil_vectors.csv)
- [stil_ai_features.csv](file://dashboard_data/stil_ai_features.csv)
- [stil_ai_pattern_summary.csv](file://dashboard_data/stil_ai_pattern_summary.csv)
- [stil_localized_failures.csv](file://dashboard_data/stil_localized_failures.csv)
- [stil_scan_channels.csv](file://dashboard_data/stil_scan_channels.csv)
- [wgl_ai_pattern_summary.csv](file://dashboard_data/wgl_ai_pattern_summary.csv)
- [ai_enriched_failures.csv](file://dashboard_data/ai_enriched_failures.csv)
- [ai_model_summary.csv](file://dashboard_data/ai_model_summary.csv)
- [ai_recommendation_same_design.csv](file://dashboard_data/ai_recommendation_same_design.csv)
- [ai_recommendation_cross_design.csv](file://dashboard_data/ai_recommendation_cross_design.csv)
- [final_recommendation_summary.csv](file://dashboard_data/final_recommendation_summary.csv)
- [input_file_summary.csv](file://dashboard_data/input_file_summary.csv)
- [parser_capability_summary.csv](file://dashboard_data/parser_capability_summary.csv)

## Performance Considerations
- Prefer server-side pagination to limit payload sizes.
- Cache frequently accessed datasets with short TTLs for rapid re-navigation.
- Use columnar projections to load only required fields for specific views.
- Index datasets by primary keys to accelerate joins and lookups.
- Compress CSV responses when bandwidth is constrained.
- Batch updates for recommendation summaries to minimize render cycles.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Missing or malformed CSV headers: validate against expected schema; log missing keys.
- Unexpected data types: coerce values during transformation; enforce numeric ranges.
- Empty or partial datasets: return empty arrays with correct structure; surface warnings.
- Pagination inconsistencies: ensure stable sort keys; handle ties deterministically.
- Cache coherency: invalidate cache on dataset updates or schema changes.

**Section sources**
- [api.py](file://api.py)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)

## Conclusion
The ATE AI Dashboard organizes its data around four primary domains: SPF, STIL, WGL, and AI Enrichment. Robust transformation utilities, pagination, and caching enable scalable exploration and analysis of large datasets. Clear validation rules and metadata support ensure data quality and reproducibility across views.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Field Definitions and Validation Rules
- SPF
  - Chain: identifier, name, depth, parent identifier
  - Flop: identifier, chain identifier, vector label, expected value
  - Localization: identifier, chain identifier, count, severity
- STIL
  - Vector: identifier, pattern label, channel name, vector length, AI score
  - AI Feature: vector identifier, feature name, feature value
  - Pattern Summary: pattern label, total vectors, average AI score, failure count
  - Scan Channel: channel name, type, bit width
- WGL
  - Pattern: pattern label, vector length, AI score, normalized score
- AI Enrichment
  - Enriched Failure: identifier, anomaly count, severity level
  - Model Summary: model identifier, status, total anomalies, accuracy score
  - Recommendation (Same Design): design identifier, recommendation identifier, priority
  - Recommendation (Cross Design): target design identifier, recommendation identifier, priority
  - Final Summary: report identifier, total recommendations, high-priority count
  - Input Summary: file identifier, source type, processed timestamp
  - Parser Capability: parser identifier, supported formats, status

Validation rules:
- Required keys present in each row.
- Numeric fields non-negative; vector length > 0; AI score within expected bounds.
- Pattern labels consistent across related datasets.
- Priorities ordered; severity levels from predefined set.

**Section sources**
- [spf_chains.csv](file://dashboard_data/spf_chains.csv)
- [spf_flops.csv](file://dashboard_data/spf_flops.csv)
- [spf_localized_failures.csv](file://dashboard_data/spf_localized_failures.csv)
- [stil_vectors.csv](file://dashboard_data/stil_vectors.csv)
- [stil_ai_features.csv](file://dashboard_data/stil_ai_features.csv)
- [stil_ai_pattern_summary.csv](file://dashboard_data/stil_ai_pattern_summary.csv)
- [stil_localized_failures.csv](file://dashboard_data/stil_localized_failures.csv)
- [stil_scan_channels.csv](file://dashboard_data/stil_scan_channels.csv)
- [wgl_ai_pattern_summary.csv](file://dashboard_data/wgl_ai_pattern_summary.csv)
- [ai_enriched_failures.csv](file://dashboard_data/ai_enriched_failures.csv)
- [ai_model_summary.csv](file://dashboard_data/ai_model_summary.csv)
- [ai_recommendation_same_design.csv](file://dashboard_data/ai_recommendation_same_design.csv)
- [ai_recommendation_cross_design.csv](file://dashboard_data/ai_recommendation_cross_design.csv)
- [final_recommendation_summary.csv](file://dashboard_data/final_recommendation_summary.csv)
- [input_file_summary.csv](file://dashboard_data/input_file_summary.csv)
- [parser_capability_summary.csv](file://dashboard_data/parser_capability_summary.csv)