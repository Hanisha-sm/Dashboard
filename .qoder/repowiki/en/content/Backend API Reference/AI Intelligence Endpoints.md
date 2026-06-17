# AI Intelligence Endpoints

<cite>
**Referenced Files in This Document**
- [api.py](file://api.py)
- [app.py](file://app.py)
- [ai_enriched_failures.csv](file://dashboard_data/ai_enriched_failures.csv)
- [ai_model_summary.csv](file://dashboard_data/ai_model_summary.csv)
- [ai_recommendation_same_design.csv](file://dashboard_data/ai_recommendation_same_design.csv)
- [ai_recommendation_cross_design.csv](file://dashboard_data/ai_recommendation_cross_design.csv)
- [final_recommendation_summary.csv](file://dashboard_data/final_recommendation_summary.csv)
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
This document provides detailed API documentation for the AI intelligence endpoints that serve anomaly enrichment, recommendation prioritization, and model summaries. It explains the purpose, request/response behavior, and data schemas for:
- /api/ai/enriched-failures
- /api/ai/recommendations/same
- /api/ai/recommendations/cross
- /api/ai/final-recommendations
- /api/ai/model-summary

It also documents anomaly scoring concepts, priority calculation behavior, privacy-preserving learning modes, cross-design comparison, and AI model summary integration. Response schemas are provided for anomaly detection results and recommendation prioritization.

## Project Structure
The backend is a FastAPI application that exposes REST endpoints serving CSV datasets as JSON. The CSV files reside under dashboard_data and are loaded dynamically. The frontend (React) consumes these endpoints via a development proxy.

```mermaid
graph TB
Client["Client Application<br/>React Frontend"] --> API["FastAPI Backend<br/>api.py"]
API --> CSV["CSV Datasets<br/>dashboard_data/*.csv"]
API --> Helpers["Helper Functions<br/>load_csv(), df_to_records()"]
API --> Endpoints["AI Intelligence Endpoints<br/>/api/ai/*"]
Endpoints --> CSV
Helpers --> CSV
```

**Diagram sources**
- [api.py:37-70](file://api.py#L37-L70)
- [api.py:261-303](file://api.py#L261-L303)

**Section sources**
- [api.py:10-32](file://api.py#L10-L32)
- [api.py:37-70](file://api.py#L37-L70)

## Core Components
- FastAPI application with CORS configuration and CSV loader helpers
- AI intelligence endpoints that return paginated or aggregated data derived from CSV files
- Privacy-aware recommendation endpoints supporting same-design and same-customer cross-design modes
- AI model summary endpoint exposing anomaly detection model metadata

Key behaviors:
- CSV loading replaces infinite/NaN values with null to ensure JSON serialization safety
- Pagination supported for enriched failures endpoint
- Aggregated mode breakdown for final recommendations
- Generic raw dataset endpoint for ad-hoc access

**Section sources**
- [api.py:16-29](file://api.py#L16-L29)
- [api.py:37-70](file://api.py#L37-L70)
- [api.py:261-303](file://api.py#L261-L303)
- [api.py:341-357](file://api.py#L341-L357)

## Architecture Overview
The AI intelligence endpoints are thin wrappers around CSV datasets. They apply minimal transformations (pagination, aggregation, sanitization) and return structured JSON responses.

```mermaid
sequenceDiagram
participant C as "Client"
participant F as "FastAPI app.py"
participant H as "Helpers"
participant D as "CSV Files"
C->>F : GET /api/ai/enriched-failures?limit&offset
F->>H : load_csv("ai_enriched_failures.csv")
H->>D : Read CSV
D-->>H : DataFrame
H-->>F : DataFrame
F->>F : Sanitize + paginate
F-->>C : {data, total, limit, offset}
C->>F : GET /api/ai/final-recommendations
F->>H : load_csv("final_recommendation_summary.csv")
H->>D : Read CSV
D-->>H : DataFrame
H-->>F : DataFrame
F->>F : Aggregate mode counts
F-->>C : {data, count, mode_breakdown}
```

**Diagram sources**
- [api.py:261-266](file://api.py#L261-L266)
- [api.py:287-302](file://api.py#L287-L302)
- [api.py:37-46](file://api.py#L37-L46)

## Detailed Component Analysis

### Endpoint: /api/ai/enriched-failures
Purpose:
- Serve AI-enriched failure records with pagination support.

Behavior:
- Loads ai_enriched_failures.csv
- Applies pagination via limit and offset
- Replaces NaN/Inf with null for safe JSON serialization
- Returns record list, total count, and pagination metadata

Response schema:
- data: array of objects containing failure and anomaly fields
- total: integer
- limit: integer
- offset: integer

Example fields (from CSV header):
- customer_id, design_id, session_id, pattern_label, vector_number, tester_cycle, cycle_number, vector_type, scan_out, scanout_bit_index, expected, observed, channel_index, scan_in, estimated_flop_position_from_scanout, localization_status, estimated_location, max_ai_anomaly_score, avg_ai_anomaly_score, ai_anomaly_count, total_ai_rows, representative_pattern_vector_id, ai_is_vector_anomalous

Notes:
- Pagination is recommended for large datasets
- Anomaly scores and counts are included for downstream prioritization

**Section sources**
- [api.py:261-266](file://api.py#L261-L266)
- [api.py:37-46](file://api.py#L37-L46)
- [ai_enriched_failures.csv:1](file://dashboard_data/ai_enriched_failures.csv#L1)

### Endpoint: /api/ai/recommendations/same
Purpose:
- Provide recommendations derived from same-design historical data only.

Behavior:
- Loads ai_recommendation_same_design.csv
- Returns all records with count

Response schema:
- data: array of recommendation objects
- count: integer

Example fields (from CSV header):
- pattern_label, estimated_location, current_failure_count, max_ai_anomaly_score, avg_ai_anomaly_score, ai_anomaly_count, total_ai_rows, historical_failure_count, normalized_ai_score, ai_enhanced_priority_score

Privacy note:
- Same-design only mode ensures no cross-customer or cross-design data leakage

**Section sources**
- [api.py:275-278](file://api.py#L275-L278)
- [ai_recommendation_same_design.csv:1](file://dashboard_data/ai_recommendation_same_design.csv#L1)

### Endpoint: /api/ai/recommendations/cross
Purpose:
- Provide recommendations leveraging same-customer cross-design data when enabled.

Behavior:
- Loads ai_recommendation_cross_design.csv
- Returns all records with count

Response schema:
- data: array of recommendation objects
- count: integer

Example fields (from CSV header):
- pattern_label, estimated_location, current_failure_count, max_ai_anomaly_score, avg_ai_anomaly_score, ai_anomaly_count, total_ai_rows, historical_failure_count, normalized_ai_score, ai_enhanced_priority_score

Privacy note:
- Same-customer cross-design mode allows broader historical context while excluding other customers’ data

**Section sources**
- [api.py:281-284](file://api.py#L281-L284)
- [ai_recommendation_cross_design.csv:1](file://dashboard_data/ai_recommendation_cross_design.csv#L1)

### Endpoint: /api/ai/final-recommendations
Purpose:
- Provide final recommendation summary with recommendation mode and mode breakdown.

Behavior:
- Loads final_recommendation_summary.csv
- Aggregates recommendation_mode distribution for visualization
- Returns data, count, and mode_breakdown

Response schema:
- data: array of recommendation objects
- count: integer
- mode_breakdown: array of {mode, count} objects

Example fields (from CSV header):
- pattern_label, estimated_location, current_failure_count, max_ai_anomaly_score, avg_ai_anomaly_score, ai_anomaly_count, total_ai_rows, historical_failure_count, normalized_ai_score, ai_enhanced_priority_score, recommendation_mode

Interpretation:
- recommendation_mode indicates whether same-design only or same-customer cross-design was applied
- ai_enhanced_priority_score reflects combined evidence and AI anomaly signals

**Section sources**
- [api.py:287-302](file://api.py#L287-L302)
- [final_recommendation_summary.csv:1](file://dashboard_data/final_recommendation_summary.csv#L1)

### Endpoint: /api/ai/model-summary
Purpose:
- Expose AI model summary for anomaly detection.

Behavior:
- Loads ai_model_summary.csv
- Returns model metadata and insights

Response schema:
- data: array of model summary objects
- count: integer

Example fields (from CSV header):
- ai_source, rows_analyzed, feature_count, model, contamination, anomalies_found, main_insight

Usage:
- Supports understanding which detector (e.g., IsolationForest) was used, contamination estimates, and high-level insights

**Section sources**
- [api.py:269-272](file://api.py#L269-L272)
- [ai_model_summary.csv:1](file://dashboard_data/ai_model_summary.csv#L1)

## Dependency Analysis
The AI endpoints depend on CSV files located under dashboard_data. The helper functions ensure robustness against missing files and invalid numeric values.

```mermaid
graph LR
A["api.py"] --> B["dashboard_data/ai_enriched_failures.csv"]
A --> C["dashboard_data/ai_recommendation_same_design.csv"]
A --> D["dashboard_data/ai_recommendation_cross_design.csv"]
A --> E["dashboard_data/final_recommendation_summary.csv"]
A --> F["dashboard_data/ai_model_summary.csv"]
A --> G["Helper Functions<br/>load_csv(), df_to_records()"]
```

**Diagram sources**
- [api.py:37-46](file://api.py#L37-L46)
- [api.py:261-303](file://api.py#L261-L303)

**Section sources**
- [api.py:37-46](file://api.py#L37-L46)
- [api.py:261-303](file://api.py#L261-L303)

## Performance Considerations
- Prefer pagination for /api/ai/enriched-failures to avoid large payloads
- Use the generic /api/raw/{dataset_key} endpoint for bulk exports when needed
- CSV loading is synchronous; consider caching or pre-aggregation for high-frequency dashboards
- Avoid unnecessary repeated reads by reusing loaded DataFrames in memory if extending the backend

## Troubleshooting Guide
Common issues and resolutions:
- 404 Not Found for raw dataset key: Verify the key exists in the dataset map and CSV file is present
- Empty responses: Confirm CSV file exists and is readable; helper replaces NaN/Inf to prevent serialization errors
- CORS errors: Ensure client origin is allowed by middleware configuration

**Section sources**
- [api.py:341-357](file://api.py#L341-L357)
- [api.py:37-46](file://api.py#L37-L46)
- [api.py:23-29](file://api.py#L23-L29)

## Conclusion
The AI intelligence endpoints provide a clean, privacy-preserving interface to anomaly enrichment and recommendation data. They expose both same-design and same-customer cross-design recommendations, integrate anomaly scoring, and summarize AI model metadata. Responses are structured and paginated where appropriate, enabling efficient consumption by the frontend and downstream analytics.

## Appendices

### Anomaly Scoring Concepts
- max_ai_anomaly_score and avg_ai_anomaly_score quantify anomaly strength per vector/pattern
- ai_anomaly_count and total_ai_rows indicate frequency and coverage of anomalies
- These scores feed into recommendation prioritization

**Section sources**
- [ai_enriched_failures.csv:1](file://dashboard_data/ai_enriched_failures.csv#L1)
- [ai_recommendation_same_design.csv:1](file://dashboard_data/ai_recommendation_same_design.csv#L1)
- [ai_recommendation_cross_design.csv:1](file://dashboard_data/ai_recommendation_cross_design.csv#L1)

### Priority Calculation Method
- ai_enhanced_priority_score combines current failure evidence, historical failure counts, and normalized AI scores
- recommendation_mode indicates which privacy mode was used during computation

**Section sources**
- [final_recommendation_summary.csv:1](file://dashboard_data/final_recommendation_summary.csv#L1)

### Privacy-Preserving Learning Configurations
- Same-design only: Uses only historical data from the same customer and same design
- Same-customer cross-design: Uses other designs from the same customer when enabled
- Data from other customers is never included

**Section sources**
- [app.py:307-316](file://app.py#L307-L316)

### Cross-Design Comparison Endpoints
- /api/ai/recommendations/same: Same-design recommendations
- /api/ai/recommendations/cross: Same-customer cross-design recommendations
- Compare normalized_ai_score and ai_enhanced_priority_score across endpoints to assess impact of historical context

**Section sources**
- [api.py:275-278](file://api.py#L275-L278)
- [api.py:281-284](file://api.py#L281-L284)

### AI Model Summary Integration
- ai_model_summary.csv provides detector type, contamination estimate, anomalies found, and insight
- Useful for interpreting anomaly detection confidence and scope

**Section sources**
- [api.py:269-272](file://api.py#L269-L272)
- [ai_model_summary.csv:1](file://dashboard_data/ai_model_summary.csv#L1)