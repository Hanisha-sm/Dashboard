# STIL Data Schema

<cite>
**Referenced Files in This Document**
- [stil_vectors.csv](file://dashboard_data/stil_vectors.csv)
- [stil_ai_features.csv](file://dashboard_data/stil_ai_features.csv)
- [stil_localized_failures.csv](file://dashboard_data/stil_localized_failures.csv)
- [stil_scan_channels.csv](file://dashboard_data/stil_scan_channels.csv)
- [stil_ai_pattern_summary.csv](file://dashboard_data/stil_ai_pattern_summary.csv)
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
This document provides comprehensive documentation for the STIL (Standard Test Interface Language) data schema used in semiconductor testing workflows. The schema covers vector data representation, AI-enhanced pattern analysis, localized failure records, scan channel mappings, and pattern classification summaries. It explains field definitions, data relationships, validation rules, and practical interpretation examples for test program analysis and anomaly detection.

## Project Structure
The STIL dataset is organized as CSV files within the dashboard_data directory, each representing a distinct aspect of the STIL schema:
- Vector data: raw pattern vectors with timing and signal mappings
- AI features: statistical descriptors and anomaly metrics per vector
- Localized failures: failure records mapped to specific vectors and channels
- Scan channels: channel-to-signal routing and scan chain definitions
- AI pattern summary: aggregated pattern classification and anomaly statistics

```mermaid
graph TB
subgraph "STIL Data Schema"
A["stil_vectors.csv<br/>Vector definitions and timing"]
B["stil_ai_features.csv<br/>Statistical and ML features"]
C["stil_localized_failures.csv<br/>Localized failure records"]
D["stil_scan_channels.csv<br/>Channel-to-signal mappings"]
E["stil_ai_pattern_summary.csv<br/>Pattern classification summary"]
end
A --> B
A --> C
D --> C
B --> E
```

**Diagram sources**
- [stil_vectors.csv:1-20](file://dashboard_data/stil_vectors.csv#L1-L20)
- [stil_ai_features.csv:1-20](file://dashboard_data/stil_ai_features.csv#L1-L20)
- [stil_localized_failures.csv:1-5](file://dashboard_data/stil_localized_failures.csv#L1-L5)
- [stil_scan_channels.csv:1-25](file://dashboard_data/stil_scan_channels.csv#L1-L25)
- [stil_ai_pattern_summary.csv:1-8](file://dashboard_data/stil_ai_pattern_summary.csv#L1-L8)

**Section sources**
- [stil_vectors.csv:1-20](file://dashboard_data/stil_vectors.csv#L1-L20)
- [stil_ai_features.csv:1-20](file://dashboard_data/stil_ai_features.csv#L1-L20)
- [stil_localized_failures.csv:1-5](file://dashboard_data/stil_localized_failures.csv#L1-L5)
- [stil_scan_channels.csv:1-25](file://dashboard_data/stil_scan_channels.csv#L1-L25)
- [stil_ai_pattern_summary.csv:1-8](file://dashboard_data/stil_ai_pattern_summary.csv#L1-L8)

## Core Components

### Vector Data Schema (stil_vectors.csv)
The vector data schema defines the fundamental building blocks of STIL patterns, including pattern labels, vector indices, timing information, and signal representations.

Key fields:
- Pattern identification: customer_id, design_id, session_id, pattern_label, pattern_vector_id
- Vector positioning: vector_number, tester_cycle, cycle_number
- Pattern type: pattern_type, vector_type
- Signal definitions: bidi_value, pi_value, po_expected, raw_v_block
- Presence indicators: has_bidi, has_pi, has_expected_po

Validation rules:
- Pattern identifiers must be consistent across related records
- Vector_number must be monotonically increasing within a pattern
- tester_cycle and cycle_number define temporal ordering
- has_* flags indicate presence of respective signal components

**Section sources**
- [stil_vectors.csv:1-20](file://dashboard_data/stil_vectors.csv#L1-L20)

### AI Features Schema (stil_ai_features.csv)
The AI features schema extends vector data with statistical descriptors and machine learning metrics for anomaly detection and pattern classification.

Key fields:
- Pattern metadata: pattern_label, pattern_vector_id, vector_type, pattern_type
- Timing coordinates: vector_number, tester_cycle, cycle_number
- Signal lengths: bidi_len, pi_len, po_len
- Expected output flag: has_expected_output
- Statistical distributions: count and density metrics for each signal state (clean_0, clean_1, clean_X, clean_H, clean_L, clean_Z, clean_N)
- Machine learning outputs: ai_raw_prediction, ai_normality_score, ai_anomaly_score, ai_is_anomaly

Validation rules:
- Count densities must sum to 1.0 for each signal domain
- Clean counts must be non-negative integers
- Anomaly scores should be normalized around zero mean
- Expected output flag aligns with po_* fields

**Section sources**
- [stil_ai_features.csv:1-319](file://dashboard_data/stil_ai_features.csv#L1-L319)

### Localized Failures Schema (stil_localized_failures.csv)
The localized failures schema connects failure events to specific vectors and scan channels for targeted diagnosis.

Key fields:
- Pattern linkage: pattern_label, vector_number, tester_cycle, cycle_number
- Vector type: vector_type
- Channel mapping: scan_out, scanout_bit_index, scan_in
- Failure data: expected, observed, channel_index
- Localization metadata: estimated_flop_position_from_scanout, localization_status, estimated_location

Validation rules:
- scan_out and scan_in must correspond to valid channel pairs
- Bit index must be within the bounds of the scan chain width
- localization_status indicates whether further SPF matching is required
- estimated_location provides structured failure location hints

**Section sources**
- [stil_localized_failures.csv:1-5](file://dashboard_data/stil_localized_failures.csv#L1-L5)

### Scan Channels Schema (stil_scan_channels.csv)
The scan channels schema defines the physical signal routing and scan chain topology.

Key fields:
- Pattern context: ann_index, pattern_number, vector_number, tester_cycle
- Channel index: channel_index
- Signal routing: scan_in, scan_out
- Raw annotation: raw_annotation containing complete scan chain mapping

Validation rules:
- Each channel_index maps to a unique scan_in/scan_out pair
- Raw annotation encodes complete scan chain connectivity
- Channel indices must be contiguous within a pattern

**Section sources**
- [stil_scan_channels.csv:1-25](file://dashboard_data/stil_scan_channels.csv#L1-L25)

### AI Pattern Summary Schema (stil_ai_pattern_summary.csv)
The AI pattern summary schema aggregates anomaly detection results across patterns for high-level analysis.

Key fields:
- Pattern identifier: pattern_label
- Vector statistics: total_vectors
- Anomaly metrics: ai_anomaly_count, avg_anomaly_score, max_anomaly_score
- Anomaly rate: ai_anomaly_rate

Validation rules:
- ai_anomaly_count ≤ total_vectors
- ai_anomaly_rate ∈ [0, 1]
- Average and maximum anomaly scores reflect vector-level distributions

**Section sources**
- [stil_ai_pattern_summary.csv:1-8](file://dashboard_data/stil_ai_pattern_summary.csv#L1-L8)

## Architecture Overview
The STIL data schema forms a cohesive ecosystem where vectors serve as the foundation, AI features enhance analytical capabilities, localized failures provide actionable insights, and scan channels enable precise signal routing.

```mermaid
sequenceDiagram
participant V as "Vectors"
participant F as "AI Features"
participant L as "Localized Failures"
participant S as "Scan Channels"
participant P as "Pattern Summary"
V->>F : Enrich with statistical descriptors
V->>L : Link failure records to vectors
S->>L : Provide channel-to-signal mappings
F->>P : Aggregate anomaly metrics per pattern
P->>V : Support pattern-level analysis
```

**Diagram sources**
- [stil_vectors.csv:1-20](file://dashboard_data/stil_vectors.csv#L1-L20)
- [stil_ai_features.csv:1-20](file://dashboard_data/stil_ai_features.csv#L1-L20)
- [stil_localized_failures.csv:1-5](file://dashboard_data/stil_localized_failures.csv#L1-L5)
- [stil_scan_channels.csv:1-25](file://dashboard_data/stil_scan_channels.csv#L1-L25)
- [stil_ai_pattern_summary.csv:1-8](file://dashboard_data/stil_ai_pattern_summary.csv#L1-L8)

## Detailed Component Analysis

### Vector Processing Workflow
The vector processing pipeline transforms raw pattern data into analyzable structures with embedded timing and signal information.

```mermaid
flowchart TD
Start(["Vector Record"]) --> Parse["Parse Pattern Identifiers"]
Parse --> Extract["Extract Timing Coordinates"]
Extract --> Signals["Process Signal Components"]
Signals --> Flags["Set Presence Flags"]
Flags --> Validate["Validate Consistency"]
Validate --> Store["Store Vector Record"]
Store --> End(["Ready for Analysis"])
```

**Diagram sources**
- [stil_vectors.csv:1-20](file://dashboard_data/stil_vectors.csv#L1-L20)

### AI Feature Generation
AI feature generation computes statistical distributions and anomaly metrics from vector data.

```mermaid
flowchart TD
Vectors["Vector Data"] --> Stats["Compute Signal Statistics"]
Stats --> Densities["Calculate Density Metrics"]
Densities --> ML["Generate ML Predictions"]
ML --> Anomaly["Compute Anomaly Scores"]
Anomaly --> Features["Output AI Features"]
```

**Diagram sources**
- [stil_ai_features.csv:1-319](file://dashboard_data/stil_ai_features.csv#L1-L319)

### Failure Localization Process
Failure localization maps observed failures to specific vectors and channels for targeted investigation.

```mermaid
flowchart TD
Failures["Failure Events"] --> Match["Match to Vectors"]
Match --> Channels["Map to Scan Channels"]
Channels --> Validate["Validate Channel Pairings"]
Validate --> Location["Assign Failure Location"]
Location --> Report["Generate Localized Reports"]
```

**Diagram sources**
- [stil_localized_failures.csv:1-5](file://dashboard_data/stil_localized_failures.csv#L1-L5)
- [stil_scan_channels.csv:1-25](file://dashboard_data/stil_scan_channels.csv#L1-L25)

### Pattern Classification Analysis
Pattern classification aggregates anomaly detection results across multiple vectors to identify problematic patterns.

```mermaid
flowchart TD
Vectors["Vector-Level Anomalies"] --> Aggregate["Aggregate by Pattern"]
Aggregate --> Metrics["Compute Summary Metrics"]
Metrics --> Threshold["Apply Classification Thresholds"]
Threshold --> Summary["Generate Pattern Summary"]
```

**Diagram sources**
- [stil_ai_pattern_summary.csv:1-8](file://dashboard_data/stil_ai_pattern_summary.csv#L1-L8)

**Section sources**
- [stil_vectors.csv:1-20](file://dashboard_data/stil_vectors.csv#L1-L20)
- [stil_ai_features.csv:1-319](file://dashboard_data/stil_ai_features.csv#L1-L319)
- [stil_localized_failures.csv:1-5](file://dashboard_data/stil_localized_failures.csv#L1-L5)
- [stil_scan_channels.csv:1-25](file://dashboard_data/stil_scan_channels.csv#L1-L25)
- [stil_ai_pattern_summary.csv:1-8](file://dashboard_data/stil_ai_pattern_summary.csv#L1-L8)

## Dependency Analysis
The STIL schema exhibits hierarchical dependencies where lower-level components provide the foundation for higher-level analytics.

```mermaid
graph TB
subgraph "Foundation Layer"
V["Vectors"]
S["Scan Channels"]
end
subgraph "Analytics Layer"
F["AI Features"]
L["Localized Failures"]
end
subgraph "Summary Layer"
P["Pattern Summary"]
end
V --> F
V --> L
S --> L
F --> P
```

**Diagram sources**
- [stil_vectors.csv:1-20](file://dashboard_data/stil_vectors.csv#L1-L20)
- [stil_ai_features.csv:1-20](file://dashboard_data/stil_ai_features.csv#L1-L20)
- [stil_localized_failures.csv:1-5](file://dashboard_data/stil_localized_failures.csv#L1-L5)
- [stil_scan_channels.csv:1-25](file://dashboard_data/stil_scan_channels.csv#L1-L25)
- [stil_ai_pattern_summary.csv:1-8](file://dashboard_data/stil_ai_pattern_summary.csv#L1-L8)

**Section sources**
- [stil_vectors.csv:1-20](file://dashboard_data/stil_vectors.csv#L1-L20)
- [stil_ai_features.csv:1-20](file://dashboard_data/stil_ai_features.csv#L1-L20)
- [stil_localized_failures.csv:1-5](file://dashboard_data/stil_localized_failures.csv#L1-L5)
- [stil_scan_channels.csv:1-25](file://dashboard_data/stil_scan_channels.csv#L1-L25)
- [stil_ai_pattern_summary.csv:1-8](file://dashboard_data/stil_ai_pattern_summary.csv#L1-L8)

## Performance Considerations
- Vector processing scales linearly with pattern length and vector count
- AI feature computation benefits from batch processing of similar patterns
- Failure localization requires efficient channel mapping lookups
- Pattern summary aggregation supports incremental updates for streaming analysis

## Troubleshooting Guide
Common validation issues and resolutions:
- Inconsistent pattern identifiers: Verify customer_id, design_id, session_id match across related records
- Invalid vector numbering: Ensure vector_number sequences are monotonic within patterns
- Channel mapping errors: Confirm scan_in and scan_out pairs exist in scan_channels
- Anomaly score inconsistencies: Validate that anomaly rates fall within [0,1] range
- Statistical distribution violations: Check that density metrics sum to 1.0 per signal domain

**Section sources**
- [stil_vectors.csv:1-20](file://dashboard_data/stil_vectors.csv#L1-L20)
- [stil_ai_features.csv:1-319](file://dashboard_data/stil_ai_features.csv#L1-L319)
- [stil_localized_failures.csv:1-5](file://dashboard_data/stil_localized_failures.csv#L1-L5)
- [stil_scan_channels.csv:1-25](file://dashboard_data/stil_scan_channels.csv#L1-L25)
- [stil_ai_pattern_summary.csv:1-8](file://dashboard_data/stil_ai_pattern_summary.csv#L1-L8)

## Conclusion
The STIL data schema provides a robust framework for semiconductor test program analysis, combining detailed vector definitions with AI-enhanced analytics and precise failure localization. The schema's layered architecture enables scalable processing while maintaining clear data relationships and validation rules essential for reliable test program interpretation and optimization.