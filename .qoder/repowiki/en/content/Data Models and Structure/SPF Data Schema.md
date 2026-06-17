# SPF Data Schema

<cite>
**Referenced Files in This Document**
- [spf_chains.csv](file://dashboard_data/spf_chains.csv)
- [spf_flops.csv](file://dashboard_data/spf_flops.csv)
- [spf_localized_failures.csv](file://dashboard_data/spf_localized_failures.csv)
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)
- [api.py](file://api.py)
- [app.py](file://app.py)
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
This document describes the Scan Path Format (SPF) data schema used in semiconductor testing analysis. It focuses on three primary datasets:
- Chain-level dataset: scan chain metadata including chain names and flop counts
- Flop-level dataset: per-flop attributes such as addresses and failure probabilities
- Localized failure dataset: failure events with timestamps and test conditions correlated to specific flop instances

The document defines field semantics, data types, validation rules, and business logic for interpreting SPF data. It also explains relationships between chain and flop datasets, common data patterns, data quality considerations, and the role of SPF data in failure localization and test program optimization.

## Project Structure
The SPF datasets are provided as CSV files under the dashboard_data directory. The frontend SPA exposes an SPF structure page that surfaces these datasets for inspection and analysis. The backend API serves the datasets to the frontend.

```mermaid
graph TB
subgraph "Data Layer"
CH["spf_chains.csv"]
FL["spf_flops.csv"]
LF["spf_localized_failures.csv"]
end
subgraph "Backend API"
API["api.py"]
APP["app.py"]
end
subgraph "Frontend"
PAGE["SPFStructure.jsx"]
end
CH --> API
FL --> API
LF --> API
API --> PAGE
APP --> API
```

**Diagram sources**
- [spf_chains.csv](file://dashboard_data/spf_chains.csv)
- [spf_flops.csv](file://dashboard_data/spf_flops.csv)
- [spf_localized_failures.csv](file://dashboard_data/spf_localized_failures.csv)
- [api.py](file://api.py)
- [app.py](file://app.py)
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)

**Section sources**
- [spf_chains.csv](file://dashboard_data/spf_chains.csv)
- [spf_flops.csv](file://dashboard_data/spf_flops.csv)
- [spf_localized_failures.csv](file://dashboard_data/spf_localized_failures.csv)
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)
- [api.py](file://api.py)
- [app.py](file://app.py)

## Core Components
This section documents the three core SPF datasets and their roles in the analysis pipeline.

- Chain dataset (scan chain metadata)
  - Purpose: Describes scan chains present in the design, including identifiers and counts of flops per chain.
  - Typical fields: chain identifier, flop count, and topology descriptors.
  - Business logic: Used to group flops into chains and to compute chain-level statistics.

- Flop dataset (per-flop metadata)
  - Purpose: Provides per-flop attributes such as address and failure probability.
  - Typical fields: flop identifier, address, failure probability, and location mapping.
  - Business logic: Enables failure localization by associating failures to specific flop instances.

- Localized failure dataset (failure events)
  - Purpose: Captures failure occurrences with timestamps and test conditions linked to specific flop instances.
  - Typical fields: failure timestamp, test condition identifiers, and flop identifiers.
  - Business logic: Drives failure localization and supports correlation analysis with chain-level and flop-level attributes.

**Section sources**
- [spf_chains.csv](file://dashboard_data/spf_chains.csv)
- [spf_flops.csv](file://dashboard_data/spf_flops.csv)
- [spf_localized_failures.csv](file://dashboard_data/spf_localized_failures.csv)

## Architecture Overview
The SPF data is consumed by the frontend via the backend API. The frontend SPF structure page renders the datasets and supports downstream analytics.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Frontend as "SPFStructure.jsx"
participant Backend as "api.py"
participant App as "app.py"
participant Data as "CSV Files"
Browser->>Frontend : Navigate to SPF Structure
Frontend->>Backend : Request SPF datasets
Backend->>App : Resolve dataset endpoints
App->>Data : Load spf_chains.csv / spf_flops.csv / spf_localized_failures.csv
Data-->>App : CSV rows
App-->>Backend : JSON payload
Backend-->>Frontend : Dataset response
Frontend-->>Browser : Render datasets and controls
```

**Diagram sources**
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)
- [api.py](file://api.py)
- [app.py](file://app.py)
- [spf_chains.csv](file://dashboard_data/spf_chains.csv)
- [spf_flops.csv](file://dashboard_data/spf_flops.csv)
- [spf_localized_failures.csv](file://dashboard_data/spf_localized_failures.csv)

## Detailed Component Analysis

### Chain Dataset (spf_chains.csv)
- Field definitions and data types
  - chain_id: string or integer identifier for the scan chain
  - flop_count: integer number of flops in the chain
  - topology: string or categorical descriptor of chain topology (e.g., linear, ring, multiplexed)
  - [Add additional fields as present in the dataset]
- Validation rules
  - chain_id must be unique and non-empty
  - flop_count must be a non-negative integer
  - topology must belong to a predefined set of accepted values
- Business logic
  - Chain-level failure rates can be derived by aggregating flop-level failure probabilities weighted by flop_count
  - Chains with higher flop_count contribute more to overall test time and coverage
- Example patterns
  - Single large chain vs. multiple smaller chains
  - Chains with identical topology differing only in flop_count
- Quality considerations
  - Missing flop_count implies incomplete chain metadata
  - Ambiguous topology values require normalization

**Section sources**
- [spf_chains.csv](file://dashboard_data/spf_chains.csv)

### Flop Dataset (spf_flops.csv)
- Field definitions and data types
  - flop_id: string or integer identifier for the flop instance
  - address: numeric or string address within the scan chain
  - failure_probability: float in [0.0, 1.0], normalized failure likelihood
  - location_mapping: string or structured descriptor of physical or logical location
  - [Add additional fields as present in the dataset]
- Validation rules
  - flop_id must be unique and non-empty
  - address must be parseable and consistent with chain topology
  - failure_probability must be within [0.0, 1.0]; out-of-range values indicate data issues
  - location_mapping must be present and meaningful for localization
- Business logic
  - Flop-level failure probability informs ranking for targeted tests and repair actions
  - Address ordering enables deterministic scan chain traversal during testing
- Example patterns
  - High-probability flops clustered near chain terminus
  - Uniform distribution of failure_probability across middle flops
- Quality considerations
  - Missing failure_probability suggests insufficient historical data
  - Inconsistent address values violate scan chain ordering assumptions

**Section sources**
- [spf_flops.csv](file://dashboard_data/spf_flops.csv)

### Localized Failure Dataset (spf_localized_failures.csv)
- Field definitions and data types
  - failure_timestamp: datetime or ISO timestamp indicating when the failure occurred
  - test_condition_id: string or integer identifier linking to test conditions
  - flop_id: links to the flop instance where the failure was observed
  - [Add additional fields as present in the dataset]
- Validation rules
  - failure_timestamp must be a valid, parseable timestamp
  - test_condition_id must reference a known test condition in the test program
  - flop_id must exist in the flop dataset
- Business logic
  - Correlates failures to specific flop instances for root cause analysis
  - Aggregates failures by test_condition_id to identify problematic test vectors or conditions
- Example patterns
  - Spike in failures during specific test_condition_id
  - Clustered failures across consecutive flop addresses
- Quality considerations
  - Missing flop_id indicates failure localization failure or data mismatch
  - Duplicate timestamps suggest repeated observations or logging artifacts

**Section sources**
- [spf_localized_failures.csv](file://dashboard_data/spf_localized_failures.csv)

### Relationships Between Chain, Flop, and Failure Datasets
- Chain-to-flop relationship
  - Each flop belongs to exactly one chain; flop.address is ordered within chain topology
  - Chain-level metrics (e.g., total failure probability) can be computed from flop-level failure_probability and flop_count
- Flop-to-failure relationship
  - Localized failures reference flop_id; this enables attribution of failure events to specific flop instances
  - Aggregation of localized failures by flop_id yields failure frequency and temporal patterns
- Data flow
  - Chain dataset provides grouping and weighting
  - Flop dataset provides risk and location
  - Localized failure dataset provides evidence and timing

```mermaid
erDiagram
CHAIN {
string_or_int chain_id
int flop_count
string topology
}
FLOP {
string_or_int flop_id
numeric_or_string address
float failure_probability
string location_mapping
}
LOCALIZED_FAILURE {
datetime failure_timestamp
string_or_int test_condition_id
string_or_int flop_id
}
CHAIN ||--o{ FLOP : "contains"
FLOP ||--o{ LOCALIZED_FAILURE : "observed_in"
```

**Diagram sources**
- [spf_chains.csv](file://dashboard_data/spf_chains.csv)
- [spf_flops.csv](file://dashboard_data/spf_flops.csv)
- [spf_localized_failures.csv](file://dashboard_data/spf_localized_failures.csv)

## Dependency Analysis
- Frontend depends on backend endpoints to serve CSV datasets
- Backend reads CSV files and returns structured payloads to the frontend
- Data integrity depends on consistent identifiers across datasets (chain_id, flop_id)
- The SPF structure page consumes these datasets to enable downstream analytics

```mermaid
graph LR
CSV1["spf_chains.csv"] --> API["api.py"]
CSV2["spf_flops.csv"] --> API
CSV3["spf_localized_failures.csv"] --> API
API --> FRONT["SPFStructure.jsx"]
APP["app.py"] --> API
```

**Diagram sources**
- [spf_chains.csv](file://dashboard_data/spf_chains.csv)
- [spf_flops.csv](file://dashboard_data/spf_flops.csv)
- [spf_localized_failures.csv](file://dashboard_data/spf_localized_failures.csv)
- [api.py](file://api.py)
- [app.py](file://app.py)
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)

**Section sources**
- [api.py](file://api.py)
- [app.py](file://app.py)
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)

## Performance Considerations
- Data volume
  - Large flop_count increases test time; prioritize high failure_probability flops for accelerated testing
- Indexing and joins
  - Efficient join on flop_id between flop and localized failure datasets improves aggregation performance
- Visualization
  - Rendering large CSVs in the browser benefits from pagination and virtualization
- Backend throughput
  - Streaming CSV parsing and caching can reduce latency for repeated requests

## Troubleshooting Guide
- Missing or invalid identifiers
  - Symptom: Join errors or null references in analyses
  - Action: Validate chain_id and flop_id uniqueness and referential integrity
- Out-of-range failure_probability
  - Symptom: Anomalous chain-level risk estimates
  - Action: Cap or filter values outside [0.0, 1.0]; investigate upstream data sources
- Inconsistent addresses
  - Symptom: Disordered scan chain traversal or misalignment
  - Action: Reorder flops by address within each chain; reconcile topology mismatches
- Missing location_mapping
  - Symptom: Limited ability to localize failures to physical areas
  - Action: Populate missing location_mapping using design netlists or BOM data
- Missing flop_id in localized failures
  - Symptom: Incomplete attribution of failure events
  - Action: Investigate data ingestion gaps; align failure logs with flop inventory

**Section sources**
- [spf_flops.csv](file://dashboard_data/spf_flops.csv)
- [spf_localized_failures.csv](file://dashboard_data/spf_localized_failures.csv)

## Conclusion
The SPF data schema provides a structured foundation for semiconductor test analysis:
- Chain-level metadata organizes flops into traversable scan chains
- Flop-level attributes quantify risk and guide targeted testing
- Localized failure records connect test conditions to specific flop instances for precise localization

By enforcing validation rules, maintaining referential integrity, and leveraging the documented relationships, teams can optimize test programs, accelerate failure localization, and improve yield insights.