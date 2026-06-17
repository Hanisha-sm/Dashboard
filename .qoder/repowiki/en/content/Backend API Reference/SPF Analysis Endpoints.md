# SPF Analysis Endpoints

<cite>
**Referenced Files in This Document**
- [api.py](file://ate--ai-ver-1-main/api.py)
- [spf_chains.csv](file://ate--ai-ver-1-main/dashboard_data/spf_chains.csv)
- [spf_flops.csv](file://ate--ai-ver-1-main/dashboard_data/spf_flops.csv)
- [spf_localized_failures.csv](file://ate--ai-ver-1-main/dashboard_data/spf_localized_failures.csv)
- [SPFStructure.jsx](file://ate--ai-ver-1-main/frontend/src/pages/SPFStructure.jsx)
- [endpoints.js](file://ate--ai-ver-1-main/frontend/src/api/endpoints.js)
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
This document provides comprehensive API documentation for SPF (Scan Path Format) analysis endpoints. It focuses on three primary endpoints:
- GET /api/spf/chains: Returns scan chain topology data
- GET /api/spf/flops: Returns flop mapping data with chain-level aggregation
- GET /api/spf/failures: Returns localized failure data

The documentation explains data loading from CSV files, JSON-safe transformations, data aggregation patterns, request parameters, response schemas, validation rules, and practical examples for chain imbalance calculations and flop distribution analysis.

## Project Structure
The SPF endpoints are implemented in a FastAPI backend that serves CSV datasets as JSON. The frontend consumes these endpoints to render chain topology, flop distributions, and failure visualizations.

```mermaid
graph TB
subgraph "Backend"
API["FastAPI app<br/>api.py"]
CSV["CSV Data Directory<br/>dashboard_data/"]
end
subgraph "Frontend"
Pages["React Pages<br/>SPFStructure.jsx"]
Endpoints["API Endpoints<br/>endpoints.js"]
end
Pages --> Endpoints
Endpoints --> API
API --> CSV
```

**Diagram sources**
- [api.py:16-375](file://ate--ai-ver-1-main/api.py#L16-L375)
- [SPFStructure.jsx:1-181](file://ate--ai-ver-1-main/frontend/src/pages/SPFStructure.jsx#L1-L181)
- [endpoints.js:1-27](file://ate--ai-ver-1-main/frontend/src/api/endpoints.js#L1-L27)

**Section sources**
- [api.py:16-375](file://ate--ai-ver-1-main/api.py#L16-L375)
- [SPFStructure.jsx:1-181](file://ate--ai-ver-1-main/frontend/src/pages/SPFStructure.jsx#L1-L181)
- [endpoints.js:1-27](file://ate--ai-ver-1-main/frontend/src/api/endpoints.js#L1-L27)

## Core Components
This section documents the SPF endpoints, their request parameters, response schemas, and data transformations.

### GET /api/spf/chains
- Purpose: Retrieve scan chain topology data
- Request parameters: None
- Response schema:
  - data: Array of chain records
  - count: Number of chain records
- Data loading: Reads spf_chains.csv from the dashboard_data directory
- JSON-safe transformations: Uses df_to_records() to convert DataFrame to list of dictionaries; NaN/Inf values replaced with None during load_csv()

Response example structure:
{
  "data": [
    {
      "customer_id": "X",
      "design_id": "XA",
      "session_id": "XA_session_001",
      "chain_name": "scan_chain_0",
      "scan_in": "SI0",
      "scan_out": "SO0"
    },
    ...
  ],
  "count": 3
}

Validation rules:
- If CSV is missing, returns empty DataFrame transformed to an empty list
- All numeric fields are converted to JSON-safe values (None for NaN/Inf)

**Section sources**
- [api.py:133-136](file://ate--ai-ver-1-main/api.py#L133-L136)
- [api.py:37-46](file://ate--ai-ver-1-main/api.py#L37-L46)
- [api.py:49-51](file://ate--ai-ver-1-main/api.py#L49-L51)
- [spf_chains.csv:1-5](file://ate--ai-ver-1-main/dashboard_data/spf_chains.csv#L1-L5)

### GET /api/spf/flops
- Purpose: Retrieve flop mapping data with chain-level aggregation
- Request parameters: None
- Response schema:
  - data: Array of flop records
  - count: Number of flop records
  - flops_per_chain: Array of aggregated flop counts per chain
- Data loading: Reads spf_flops.csv from the dashboard_data directory
- Aggregation: Groups by chain_name and counts flops per chain
- JSON-safe transformations: Uses df_to_records() for both raw data and aggregated results; NaN/Inf replaced with None during load_csv()

Response example structure:
{
  "data": [
    {
      "customer_id": "X",
      "design_id": "XA",
      "session_id": "XA_session_001",
      "chain_name": "scan_chain_0",
      "scan_in": "SI0",
      "scan_out": "SO0",
      "flop_index": 0,
      "flop_instance": "U0/FF0"
    },
    ...
  ],
  "count": 30,
  "flops_per_chain": [
    {
      "chain_name": "scan_chain_0",
      "flop_count": 10
    },
    {
      "chain_name": "scan_chain_1",
      "flop_count": 10
    },
    {
      "chain_name": "scan_chain_2",
      "flop_count": 10
    }
  ]
}

Validation rules:
- If CSV is missing, returns empty DataFrame transformed to an empty list
- If chain_name column is missing, flops_per_chain remains empty
- All numeric fields are converted to JSON-safe values (None for NaN/Inf)

**Section sources**
- [api.py:139-154](file://ate--ai-ver-1-main/api.py#L139-L154)
- [api.py:37-46](file://ate--ai-ver-1-main/api.py#L37-L46)
- [api.py:49-51](file://ate--ai-ver-1-main/api.py#L49-L51)
- [spf_flops.csv:1-32](file://ate--ai-ver-1-main/dashboard_data/spf_flops.csv#L1-L32)

### GET /api/spf/failures
- Purpose: Retrieve localized failure data mapped to SPF flop instances
- Request parameters: None
- Response schema:
  - data: Array of localized failure records
  - count: Number of failure records
- Data loading: Reads spf_localized_failures.csv from the dashboard_data directory
- JSON-safe transformations: Uses df_to_records() to convert DataFrame to list of dictionaries; NaN/Inf replaced with None during load_csv()

Response example structure:
{
  "data": [
    {
      "customer_id": "X",
      "design_id": "XA",
      "session_id": "XA_session_001",
      "pattern_id": "SA_P2",
      "chain_name": "scan_chain_0",
      "scan_in": "SI0",
      "scan_out": "SO0",
      "scanout_bit_index": 0,
      "expected": 0,
      "observed": 1,
      "failure_type": "exp_0_obs_1",
      "mapped_flop_index": 9,
      "flop_instance": "U0/FF9"
    },
    ...
  ],
  "count": 4
}

Validation rules:
- If CSV is missing, returns empty DataFrame transformed to an empty list
- All numeric fields are converted to JSON-safe values (None for NaN/Inf)

**Section sources**
- [api.py:157-160](file://ate--ai-ver-1-main/api.py#L157-L160)
- [api.py:37-46](file://ate--ai-ver-1-main/api.py#L37-L46)
- [api.py:49-51](file://ate--ai-ver-1-main/api.py#L49-L51)
- [spf_localized_failures.csv:1-6](file://ate--ai-ver-1-main/dashboard_data/spf_localized_failures.csv#L1-L6)

## Architecture Overview
The SPF endpoints follow a straightforward pipeline: CSV loading, JSON-safe conversion, optional aggregation, and response packaging.

```mermaid
sequenceDiagram
participant Client as "Client"
participant API as "FastAPI /api/spf/*"
participant Loader as "load_csv()"
participant Transform as "df_to_records()"
participant Group as "groupby()"
Client->>API : GET /api/spf/chains
API->>Loader : load_csv("spf_chains.csv")
Loader-->>API : DataFrame
API->>Transform : df_to_records(df)
Transform-->>API : List[dict]
API-->>Client : {data : [...], count : n}
Client->>API : GET /api/spf/flops
API->>Loader : load_csv("spf_flops.csv")
Loader-->>API : DataFrame
API->>Transform : df_to_records(df)
Transform-->>API : List[dict]
API->>Group : groupby("chain_name").size()
Group-->>API : Aggregated DataFrame
API->>Transform : df_to_records(agg)
Transform-->>API : List[dict]
API-->>Client : {data : [...], count : n, flops_per_chain : [...]}
Client->>API : GET /api/spf/failures
API->>Loader : load_csv("spf_localized_failures.csv")
Loader-->>API : DataFrame
API->>Transform : df_to_records(df)
Transform-->>API : List[dict]
API-->>Client : {data : [...], count : n}
```

**Diagram sources**
- [api.py:37-51](file://ate--ai-ver-1-main/api.py#L37-L51)
- [api.py:133-160](file://ate--ai-ver-1-main/api.py#L133-L160)

## Detailed Component Analysis

### Data Loading and JSON-Safe Transformations
- load_csv(name): Loads CSV from dashboard_data, replaces Inf/-Inf and NaN with None, returns empty DataFrame if file missing
- df_to_records(df): Converts DataFrame to list of dictionaries suitable for JSON serialization
- safe_int(val)/safe_float(val): Utility helpers to convert values to integers or floats with fallback to 0 or 0.0

```mermaid
flowchart TD
Start(["Request Received"]) --> Load["load_csv(name)"]
Load --> Exists{"File exists?"}
Exists --> |No| EmptyDF["Return empty DataFrame"]
Exists --> |Yes| ReadCSV["pd.read_csv(path)"]
ReadCSV --> Clean["Replace Inf/-Inf and NaN with None"]
Clean --> Convert["df_to_records(df)"]
Convert --> Return["Return JSON-safe list"]
EmptyDF --> Return
```

**Diagram sources**
- [api.py:37-51](file://ate--ai-ver-1-main/api.py#L37-L51)

**Section sources**
- [api.py:37-51](file://ate--ai-ver-1-main/api.py#L37-L51)

### Chain and Flop Data Loading
- Chain topology: spf_chains.csv contains chain metadata (customer_id, design_id, session_id, chain_name, scan_in, scan_out)
- Flop mapping: spf_flops.csv contains per-flop records linked to chains (chain_name, flop_index, flop_instance)
- Localized failures: spf_localized_failures.csv contains failure records mapped to specific flop instances

**Section sources**
- [spf_chains.csv:1-5](file://ate--ai-ver-1-main/dashboard_data/spf_chains.csv#L1-L5)
- [spf_flops.csv:1-32](file://ate--ai-ver-1-main/dashboard_data/spf_flops.csv#L1-L32)
- [spf_localized_failures.csv:1-6](file://ate--ai-ver-1-main/dashboard_data/spf_localized_failures.csv#L1-L6)

### Flop Per Chain Aggregation
The flops endpoint performs a group-by operation to compute flop counts per chain for visualization and analytics.

```mermaid
flowchart TD
Start(["GET /api/spf/flops"]) --> Load["load_csv('spf_flops.csv')"]
Load --> Empty{"DataFrame empty?"}
Empty --> |Yes| ReturnEmpty["Return {data:[], count:0, flops_per_chain:[]}"]
Empty --> |No| Group["groupby('chain_name').size()"]
Group --> Reset["reset_index(name='flop_count')"]
Reset --> Records["df_to_records(agg)"]
Records --> BuildResp["Build response with data, count, flops_per_chain"]
BuildResp --> End(["Return"])
```

**Diagram sources**
- [api.py:139-154](file://ate--ai-ver-1-main/api.py#L139-L154)

**Section sources**
- [api.py:139-154](file://ate--ai-ver-1-main/api.py#L139-L154)

### Frontend Consumption and Visualization
The frontend consumes these endpoints to render:
- Chain topology table
- Flop mapping table
- Flop count per chain bar chart
- Chain imbalance visualization

```mermaid
sequenceDiagram
participant Page as "SPFStructure.jsx"
participant Endpoints as "endpoints.js"
participant API as "FastAPI"
participant CSV as "dashboard_data/*.csv"
Page->>Endpoints : fetchSPFFlops()
Endpoints->>API : GET /api/spf/flops
API->>CSV : load_csv("spf_flops.csv")
CSV-->>API : DataFrame
API-->>Endpoints : {data, count, flops_per_chain}
Endpoints-->>Page : flopsData
Page->>Endpoints : fetchSPFChains()
Endpoints->>API : GET /api/spf/chains
API->>CSV : load_csv("spf_chains.csv")
CSV-->>API : DataFrame
API-->>Endpoints : {data, count}
Endpoints-->>Page : chainsData
```

**Diagram sources**
- [SPFStructure.jsx:72-181](file://ate--ai-ver-1-main/frontend/src/pages/SPFStructure.jsx#L72-L181)
- [endpoints.js:8-10](file://ate--ai-ver-1-main/frontend/src/api/endpoints.js#L8-L10)
- [api.py:133-160](file://ate--ai-ver-1-main/api.py#L133-L160)

**Section sources**
- [SPFStructure.jsx:72-181](file://ate--ai-ver-1-main/frontend/src/pages/SPFStructure.jsx#L72-L181)
- [endpoints.js:8-10](file://ate--ai-ver-1-main/frontend/src/api/endpoints.js#L8-L10)

### Example: Chain Imbalance Calculation
The frontend computes chain imbalance as the difference between the maximum and minimum flop counts across chains. This demonstrates how the flops_per_chain aggregation enables quick analytics.

Calculation steps:
1. Extract flop_count for each chain from flops_per_chain
2. Compute max and min counts
3. Imbalance = max - min

Example values from the sample dataset:
- scan_chain_0: 10 flops
- scan_chain_1: 10 flops
- scan_chain_2: 10 flops
- Imbalance: 10 - 10 = 0

**Section sources**
- [SPFStructure.jsx:80-89](file://ate--ai-ver-1-main/frontend/src/pages/SPFStructure.jsx#L80-L89)
- [spf_flops.csv:1-32](file://ate--ai-ver-1-main/dashboard_data/spf_flops.csv#L1-L32)

### Example: Flop Per Chain Aggregation
Aggregation pattern:
- Group rows by chain_name
- Count occurrences to get flop_count per chain
- Return as flops_per_chain array

Example aggregation from the sample dataset:
- scan_chain_0: 10 flops
- scan_chain_1: 10 flops
- scan_chain_2: 10 flops

**Section sources**
- [api.py:144-148](file://ate--ai-ver-1-main/api.py#L144-L148)
- [spf_flops.csv:1-32](file://ate--ai-ver-1-main/dashboard_data/spf_flops.csv#L1-L32)

### Example: Localized Failure Mapping
Localized failures are mapped to specific flop instances using chain_name and mapped_flop_index. This enables precise failure localization within the scan path.

Sample mapping:
- pattern_id SA_P2 mapped to flop_instance U0/FF9 on scan_chain_0
- pattern_id SA_P3 mapped to flop_instance U1/FF6 on scan_chain_1
- pattern_id SA_P5 mapped to flop_instance U2/FF4 on scan_chain_2

**Section sources**
- [spf_localized_failures.csv:1-6](file://ate--ai-ver-1-main/dashboard_data/spf_localized_failures.csv#L1-L6)

## Dependency Analysis
The SPF endpoints depend on:
- CSV files in dashboard_data
- Pandas for data loading and aggregation
- FastAPI for routing and response handling
- JSON-safe transformations to prevent serialization errors

```mermaid
graph TB
API["api.py"]
Chains["spf_chains.csv"]
Flops["spf_flops.csv"]
Failures["spf_localized_failures.csv"]
Pandas["pandas"]
API --> Chains
API --> Flops
API --> Failures
API --> Pandas
```

**Diagram sources**
- [api.py:37-51](file://ate--ai-ver-1-main/api.py#L37-L51)
- [spf_chains.csv:1-5](file://ate--ai-ver-1-main/dashboard_data/spf_chains.csv#L1-L5)
- [spf_flops.csv:1-32](file://ate--ai-ver-1-main/dashboard_data/spf_flops.csv#L1-L32)
- [spf_localized_failures.csv:1-6](file://ate--ai-ver-1-main/dashboard_data/spf_localized_failures.csv#L1-L6)

**Section sources**
- [api.py:37-51](file://ate--ai-ver-1-main/api.py#L37-L51)

## Performance Considerations
- CSV loading is lightweight and suitable for small to medium datasets typical in ATE contexts
- Aggregation uses pandas groupby, efficient for moderate sizes
- JSON conversion via to_dict(orient="records") is straightforward and fast
- For larger datasets, consider pagination or streaming responses
- Ensure CSV files are preprocessed to minimize NaN/Inf values to reduce cleanup overhead

## Troubleshooting Guide
Common issues and resolutions:
- Missing CSV files: Endpoints return empty lists with count 0; verify dashboard_data directory and file paths
- JSON serialization errors: load_csv() replaces Inf/-Inf and NaN with None; ensure no unsupported types remain
- Missing columns: If chain_name is absent, flops_per_chain aggregation returns empty; verify CSV schema
- Large payloads: Consider client-side pagination or server-side limit/offset parameters if needed

**Section sources**
- [api.py:37-51](file://ate--ai-ver-1-main/api.py#L37-L51)
- [api.py:139-154](file://ate--ai-ver-1-main/api.py#L139-L154)

## Conclusion
The SPF analysis endpoints provide a clean, JSON-safe interface to scan chain topology, flop mapping, and localized failure data. They leverage pandas for efficient data loading and aggregation, enabling quick visualization and analytics. The documented schemas, validation rules, and examples should facilitate reliable integration and interpretation of SPF data.