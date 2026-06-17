# STIL Analysis Endpoints

<cite>
**Referenced Files in This Document**
- [api.py](file://api.py)
- [stil_vectors.csv](file://dashboard_data/stil_vectors.csv)
- [stil_scan_channels.csv](file://dashboard_data/stil_scan_channels.csv)
- [stil_ai_features.csv](file://dashboard_data/stil_ai_features.csv)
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
This document provides comprehensive API documentation for STIL (Standard Test Interface Language) analysis endpoints. It covers the vector analysis, scan channel mapping, AI pattern feature extraction, and failure localization capabilities exposed by the backend. The focus is on five key endpoints: `/api/stil/vectors`, `/api/stil/channels`, `/api/stil/ai-patterns`, `/api/stil/failures`, and a pattern summary endpoint. The documentation explains pagination parameters, filtering options, response schemas, and the statistical significance calculations used for anomaly detection and pattern analysis.

## Project Structure
The STIL analysis endpoints are implemented in a FastAPI application that serves CSV datasets as JSON responses. The backend loads CSV files from the `dashboard_data` directory and exposes them via dedicated routes. The relevant datasets include STIL vectors, scan channels, AI features, AI pattern summaries, and localized failures.

```mermaid
graph TB
Client["Client Application"] --> API["FastAPI Server"]
API --> Vectors["/api/stil/vectors"]
API --> Channels["/api/stil/channels"]
API --> AIPatterns["/api/stil/ai-patterns"]
API --> Failures["/api/stil/failures"]
API --> Summary["/api/summary"]
API --> Raw["/api/raw/{dataset_key}"]
API --> Datasets["/api/datasets"]
API --> Health["/api/health"]
```

**Diagram sources**
- [api.py:165-220](file://api.py#L165-L220)

**Section sources**
- [api.py:16-33](file://api.py#L16-L33)

## Core Components
This section outlines the primary STIL analysis endpoints and their roles:

- `/api/stil/vectors`: Returns paginated STIL vector records with aggregations for vector type distribution and top pattern counts.
- `/api/stil/channels`: Returns STIL scan channel mappings for scan-in and scan-out signals.
- `/api/stil/ai-patterns`: Provides AI-derived pattern summaries including anomaly counts and rates.
- `/api/stil/failures`: Delivers localized failure records with estimated locations and counts.
- `/api/summary`: Aggregates KPI metrics across STIL, WGL, and AI datasets.

Key implementation characteristics:
- Pagination via `limit` and `offset` parameters.
- Automatic aggregation for distribution analytics.
- Safe serialization of numeric values and handling of missing data.

**Section sources**
- [api.py:165-220](file://api.py#L165-L220)

## Architecture Overview
The STIL analysis endpoints follow a straightforward pipeline:
- Request arrives at the FastAPI route handler.
- CSV data is loaded from the `dashboard_data` directory.
- Optional aggregations are computed (e.g., value counts).
- Response is serialized to JSON with metadata such as total rows and pagination info.

```mermaid
sequenceDiagram
participant Client as "Client"
participant API as "FastAPI"
participant Loader as "CSV Loader"
participant Aggregator as "Aggregations"
Client->>API : GET /api/stil/vectors?limit=1000&offset=0
API->>Loader : load_csv("stil_vectors.csv")
Loader-->>API : DataFrame
API->>Aggregator : value_counts(vector_type)<br/>value_counts(pattern_label)
Aggregator-->>API : Aggregation results
API-->>Client : JSON response with data, total, limit, offset,<br/>vector_type_distribution, pattern_counts
```

**Diagram sources**
- [api.py:165-191](file://api.py#L165-L191)

**Section sources**
- [api.py:37-70](file://api.py#L37-L70)

## Detailed Component Analysis

### Endpoint: /api/stil/vectors
Purpose:
- Serve paginated STIL vector records with distribution analytics for vector types and patterns.

Parameters:
- `limit: int` (default: 1000): Maximum number of records to return.
- `offset: int` (default: 0): Starting index for pagination.

Response schema:
- `data: array`: Paginated vector records.
- `total: int`: Total number of rows in the dataset.
- `limit: int`: Applied limit.
- `offset: int`: Applied offset.
- `vector_type_distribution: array`: Counts for each vector type.
- `pattern_counts: array`: Top N pattern label counts (sorted by count).

Statistical significance:
- Vector type distribution and pattern counts are computed using value counts on the loaded DataFrame.

Pagination behavior:
- Uses DataFrame slicing (`df.iloc[offset: offset + limit]`) to implement pagination.

Filtering options:
- No explicit filters are applied; filtering can be performed client-side on returned fields.

Example usage:
- Retrieve first 1000 vectors with distribution analytics.

**Section sources**
- [api.py:165-191](file://api.py#L165-L191)
- [stil_vectors.csv:1-50](file://dashboard_data/stil_vectors.csv#L1-L50)

### Endpoint: /api/stil/channels
Purpose:
- Provide scan channel mappings for STIL vectors, linking scan-in and scan-out signals.

Parameters:
- None (returns full dataset).

Response schema:
- `data: array`: Channel mapping records.
- `count: int`: Total number of channel records.

Notes:
- Each record typically includes indices and signal names for scan-in and scan-out pins.

**Section sources**
- [api.py:194-197](file://api.py#L194-L197)
- [stil_scan_channels.csv:1-25](file://dashboard_data/stil_scan_channels.csv#L1-L25)

### Endpoint: /api/stil/ai-patterns
Purpose:
- Deliver AI-derived pattern summaries for STIL vectors.

Response schema:
- `data: array`: AI pattern summary records.
- `count: int`: Total number of AI pattern records.

Fields commonly present:
- Pattern identifiers, total vectors, anomaly counts, average and maximum anomaly scores, and anomaly rates.

Statistical significance:
- Anomaly rates and scores reflect normalized AI anomaly detection outputs aggregated per pattern.

**Section sources**
- [api.py:217-220](file://api.py#L217-L220)
- [stil_ai_pattern_summary.csv:1-8](file://dashboard_data/stil_ai_pattern_summary.csv#L1-L8)

### Endpoint: /api/stil/failures
Purpose:
- Expose localized failure records with estimated locations derived from channel-level data.

Response schema:
- `data: array`: Localized failure records.
- `count: int`: Total number of localized failures.
- `location_counts: array`: Counts for each estimated location.

Failure localization details:
- Records include fields such as pattern label, vector number, tester cycle, cycle number, vector type, scan-out and scan-in signals, expected vs observed values, channel index, and estimated location.

**Section sources**
- [api.py:200-214](file://api.py#L200-L214)
- [stil_localized_failures.csv:1-5](file://dashboard_data/stil_localized_failures.csv#L1-L5)

### Endpoint: /api/summary
Purpose:
- Aggregate KPI metrics across STIL, WGL, and AI datasets for executive dashboards.

Response highlights:
- Total vectors across STIL and WGL.
- Anomaly counts and rates.
- Pattern counts and failure counts.
- Average AI priority score.

**Section sources**
- [api.py:74-128](file://api.py#L74-L128)

## Dependency Analysis
The STIL endpoints depend on CSV datasets located under `dashboard_data`. The FastAPI application loads these datasets and performs lightweight aggregations. There are no external service dependencies for these endpoints.

```mermaid
graph TB
API["FastAPI Application"]
Vectors["stil_vectors.csv"]
Channels["stil_scan_channels.csv"]
AIFeatures["stil_ai_features.csv"]
AIPatterns["stil_ai_pattern_summary.csv"]
Failures["stil_localized_failures.csv"]
API --> Vectors
API --> Channels
API --> AIFeatures
API --> AIPatterns
API --> Failures
```

**Diagram sources**
- [api.py:321-338](file://api.py#L321-L338)

**Section sources**
- [api.py:321-338](file://api.py#L321-L338)

## Performance Considerations
- Pagination: Use `limit` and `offset` to avoid loading large datasets in a single request.
- Aggregations: Vector type distribution and pattern counts are computed server-side; keep `limit` reasonable to minimize processing overhead.
- CSV I/O: The application reads CSV files on each request; consider caching strategies if endpoints are frequently accessed.
- Data types: Numeric values are sanitized to handle missing or infinite values safely.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Empty or missing datasets: The loader replaces NaN/Inf values and returns empty DataFrames when files are missing. Verify file existence in `dashboard_data`.
- Pagination errors: Ensure `limit` and `offset` are integers and within acceptable ranges.
- Missing columns: Aggregations rely on specific column names (e.g., `vector_type`, `pattern_label`). If columns are absent, corresponding aggregations will be empty arrays.
- CORS issues: The server allows requests from development origins; ensure clients are served from allowed origins.

**Section sources**
- [api.py:37-70](file://api.py#L37-L70)
- [api.py:23-29](file://api.py#L23-L29)

## Conclusion
The STIL analysis endpoints provide a robust foundation for exploring vector distributions, channel mappings, AI pattern insights, and localized failures. By leveraging pagination and built-in aggregations, clients can efficiently navigate large datasets while receiving structured analytics suitable for downstream visualization and decision-making.