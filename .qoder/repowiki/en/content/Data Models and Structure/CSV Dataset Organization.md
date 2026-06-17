# CSV Dataset Organization

<cite>
**Referenced Files in This Document**
- [app.py](file://app.py)
- [api.py](file://api.py)
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)
- [STILAnalysis.jsx](file://frontend/src/pages/STILAnalysis.jsx)
- [WGLAnalysis.jsx](file://frontend/src/pages/WGLAnalysis.jsx)
- [AIAnomalyIntelligence.jsx](file://frontend/src/pages/AIAnomalyIntelligence.jsx)
- [FailureLocalization.jsx](file://frontend/src/pages/FailureLocalization.jsx)
- [AIInsightsPanel.jsx](file://frontend/src/components/AIInsightsPanel.jsx)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [index.js](file://frontend/src/api/index.js)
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

## Introduction
This document describes the CSV dataset organization within the ATE AI Dashboard, focusing on how datasets are structured, named, and consumed across functional domains. The datasets support semiconductor test analysis workflows and feed the analytics pipeline that powers insights, localization, recommendations, and executive summaries. The organization follows clear naming conventions and grouping patterns that reflect domain-specific responsibilities: SPF (Scan Path Format), STIL (Standard Test Interface Language), WGL (Wireless General Language), and AI enrichment datasets.

## Project Structure
The datasets reside under the dashboard_data directory and are consumed by the frontend pages and API backend. The frontend pages map to specific dataset categories, while the backend serves these datasets via API endpoints.

```mermaid
graph TB
subgraph "Dashboard Data"
D1["spf_chains.csv"]
D2["spf_flops.csv"]
D3["spf_localized_failures.csv"]
D4["stil_vectors.csv"]
D5["stil_ai_features.csv"]
D6["stil_ai_pattern_summary.csv"]
D7["stil_localized_failures.csv"]
D8["stil_scan_channels.csv"]
D9["wgl_ai_pattern_summary.csv"]
D10["ai_enriched_failures.csv"]
D11["ai_model_summary.csv"]
D12["ai_recommendation_cross_design.csv"]
D13["ai_recommendation_same_design.csv"]
D14["final_recommendation_summary.csv"]
D15["input_file_summary.csv"]
D16["parser_capability_summary.csv"]
end
subgraph "Backend"
A1["api.py"]
A2["app.py"]
end
subgraph "Frontend"
F1["SPFStructure.jsx"]
F2["STILAnalysis.jsx"]
F3["WGLAnalysis.jsx"]
F4["AIAnomalyIntelligence.jsx"]
F5["FailureLocalization.jsx"]
F6["AIInsightsPanel.jsx"]
E1["endpoints.js"]
E2["index.js"]
end
F1 --> E1
F2 --> E1
F3 --> E1
F4 --> E1
F5 --> E1
F6 --> E1
E1 --> A1
A1 --> A2
A2 --> D1
A2 --> D2
A2 --> D3
A2 --> D4
A2 --> D5
A2 --> D6
A2 --> D7
A2 --> D8
A2 --> D9
A2 --> D10
A2 --> D11
A2 --> D12
A2 --> D13
A2 --> D14
A2 --> D15
A2 --> D16
```

**Diagram sources**
- [app.py](file://app.py)
- [api.py](file://api.py)
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)
- [STILAnalysis.jsx](file://frontend/src/pages/STILAnalysis.jsx)
- [WGLAnalysis.jsx](file://frontend/src/pages/WGLAnalysis.jsx)
- [AIAnomalyIntelligence.jsx](file://frontend/src/pages/AIAnomalyIntelligence.jsx)
- [FailureLocalization.jsx](file://frontend/src/pages/FailureLocalization.jsx)
- [AIInsightsPanel.jsx](file://frontend/src/components/AIInsightsPanel.jsx)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [index.js](file://frontend/src/api/index.js)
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
- [app.py](file://app.py)
- [api.py](file://api.py)
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)
- [STILAnalysis.jsx](file://frontend/src/pages/STILAnalysis.jsx)
- [WGLAnalysis.jsx](file://frontend/src/pages/WGLAnalysis.jsx)
- [AIAnomalyIntelligence.jsx](file://frontend/src/pages/AIAnomalyIntelligence.jsx)
- [FailureLocalization.jsx](file://frontend/src/pages/FailureLocalization.jsx)
- [AIInsightsPanel.jsx](file://frontend/src/components/AIInsightsPanel.jsx)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [index.js](file://frontend/src/api/index.js)

## Core Components
The dataset collection is organized into four primary functional domains:

- SPF datasets: Chain and flop analysis for scan path structures
- STIL datasets: Vector and pattern analysis for test vectors and channels
- WGL datasets: AI pattern recognition summaries for wireless/general patterns
- AI enrichment datasets: Enriched failures, model summaries, recommendations, and capability summaries

Each domain is represented by dedicated CSV files with clear, descriptive names that indicate purpose and scope. These datasets are served by the backend and rendered by corresponding frontend pages.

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
- [ai_recommendation_cross_design.csv](file://dashboard_data/ai_recommendation_cross_design.csv)
- [ai_recommendation_same_design.csv](file://dashboard_data/ai_recommendation_same_design.csv)
- [final_recommendation_summary.csv](file://dashboard_data/final_recommendation_summary.csv)
- [input_file_summary.csv](file://dashboard_data/input_file_summary.csv)
- [parser_capability_summary.csv](file://dashboard_data/parser_capability_summary.csv)

## Architecture Overview
The analytics pipeline integrates frontend pages, API endpoints, and CSV datasets. The frontend pages request specific datasets via endpoints, which are served by the backend application. The datasets are grouped by functional domain and are designed to support distinct analytical tasks.

```mermaid
sequenceDiagram
participant UI as "Frontend Page"
participant EP as "endpoints.js"
participant API as "api.py"
participant APP as "app.py"
participant DATA as "dashboard_data/*.csv"
UI->>EP : Request dataset endpoint
EP->>API : Fetch dataset route
API->>APP : Route resolution
APP->>DATA : Load CSV file
DATA-->>APP : CSV content
APP-->>API : JSON response
API-->>EP : JSON payload
EP-->>UI : Render dataset
```

**Diagram sources**
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [api.py](file://api.py)
- [app.py](file://app.py)
- [spf_chains.csv](file://dashboard_data/spf_chains.csv)
- [stil_ai_pattern_summary.csv](file://dashboard_data/stil_ai_pattern_summary.csv)
- [wgl_ai_pattern_summary.csv](file://dashboard_data/wgl_ai_pattern_summary.csv)
- [ai_enriched_failures.csv](file://dashboard_data/ai_enriched_failures.csv)

## Detailed Component Analysis

### SPF Datasets (Scan Path Format)
Purpose:
- Analyze scan chain structures and flop behavior during testing
- Support failure localization and structural insights for scan-based tests

Key datasets:
- spf_chains.csv: Chain-level metadata and metrics
- spf_flops.csv: Flop-level attributes and counts
- spf_localized_failures.csv: Localized failure records per chain/flop

Naming convention:
- Domain prefix "spf_" indicates Scan Path Format
- Suffixes describe scope: _chains, _flops, _localized_failures

Usage:
- Consumed by SPFStructure page for chain and flop analysis
- Supports downstream analytics for failure localization

Rationale:
- SPF datasets enable understanding of scan path topology and flop characteristics, crucial for targeted test analysis and diagnostics.

**Section sources**
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)
- [spf_chains.csv](file://dashboard_data/spf_chains.csv)
- [spf_flops.csv](file://dashboard_data/spf_flops.csv)
- [spf_localized_failures.csv](file://dashboard_data/spf_localized_failures.csv)

### STIL Datasets (Standard Test Interface Language)
Purpose:
- Vector and pattern analysis for automated test equipment (ATE) programming
- Channel mapping and pattern summarization for test vector execution

Key datasets:
- stil_vectors.csv: Vector-level records for test execution
- stil_ai_features.csv: AI-derived features extracted from STIL vectors
- stil_ai_pattern_summary.csv: Summary statistics of AI patterns identified in vectors
- stil_localized_failures.csv: Localized failure records mapped to STIL vectors/channels
- stil_scan_channels.csv: Scan channel configurations and assignments

Naming convention:
- Domain prefix "stil_" indicates Standard Test Interface Language
- Suffixes describe scope: _vectors, _ai_features, _ai_pattern_summary, _localized_failures, _scan_channels

Usage:
- Consumed by STILAnalysis page for vector and pattern exploration
- Supports failure localization and pattern recognition workflows

Rationale:
- STIL datasets bridge test program generation and execution, enabling pattern-based diagnostics and channel-aware failure analysis.

**Section sources**
- [STILAnalysis.jsx](file://frontend/src/pages/STILAnalysis.jsx)
- [stil_vectors.csv](file://dashboard_data/stil_vectors.csv)
- [stil_ai_features.csv](file://dashboard_data/stil_ai_features.csv)
- [stil_ai_pattern_summary.csv](file://dashboard_data/stil_ai_pattern_summary.csv)
- [stil_localized_failures.csv](file://dashboard_data/stil_localized_failures.csv)
- [stil_scan_channels.csv](file://dashboard_data/stil_scan_channels.csv)

### WGL Datasets (Wireless General Language)
Purpose:
- AI pattern recognition summaries for wireless/general test patterns
- Cross-design pattern insights and anomaly detection support

Key dataset:
- wgl_ai_pattern_summary.csv: Summary of AI-identified patterns across designs and channels

Naming convention:
- Domain prefix "wgl_" indicates Wireless General Language
- Suffix "_ai_pattern_summary" denotes AI pattern summary

Usage:
- Consumed by WGLAnalysis page for wireless/general pattern analysis
- Supports cross-design comparisons and anomaly detection

Rationale:
- WGL datasets capture generalized patterns beyond traditional SPF/STIL domains, enabling broader anomaly detection and recommendation workflows.

**Section sources**
- [WGLAnalysis.jsx](file://frontend/src/pages/WGLAnalysis.jsx)
- [wgl_ai_pattern_summary.csv](file://dashboard_data/wgl_ai_pattern_summary.csv)

### AI Enrichment Datasets
Purpose:
- Enrich raw failures with AI insights and recommendations
- Summarize model performance and parser capabilities
- Provide cross-design and same-design recommendations

Key datasets:
- ai_enriched_failures.csv: Enriched failure records with AI scores and metadata
- ai_model_summary.csv: Summary of AI model performance and training metrics
- ai_recommendation_cross_design.csv: Recommendations across different designs
- ai_recommendation_same_design.csv: Recommendations within the same design
- final_recommendation_summary.csv: Consolidated recommendations for action
- input_file_summary.csv: Summary of input files processed by the pipeline
- parser_capability_summary.csv: Parser capability metrics and coverage

Naming convention:
- Prefix "ai_" indicates AI enrichment
- Descriptive suffixes define scope: _enriched_failures, _model_summary, _recommendation_* (cross/same design), _final_recommendation_summary, _input_file_summary, _parser_capability_summary

Usage:
- Consumed by AIAnomalyIntelligence and FailureLocalization pages
- Integrated into AIInsightsPanel for executive summaries and recommendations

Rationale:
- AI enrichment datasets unify raw test data with machine learning insights, driving actionable recommendations and performance monitoring.

**Section sources**
- [AIAnomalyIntelligence.jsx](file://frontend/src/pages/AIAnomalyIntelligence.jsx)
- [FailureLocalization.jsx](file://frontend/src/pages/FailureLocalization.jsx)
- [AIInsightsPanel.jsx](file://frontend/src/components/AIInsightsPanel.jsx)
- [ai_enriched_failures.csv](file://dashboard_data/ai_enriched_failures.csv)
- [ai_model_summary.csv](file://dashboard_data/ai_model_summary.csv)
- [ai_recommendation_cross_design.csv](file://dashboard_data/ai_recommendation_cross_design.csv)
- [ai_recommendation_same_design.csv](file://dashboard_data/ai_recommendation_same_design.csv)
- [final_recommendation_summary.csv](file://dashboard_data/final_recommendation_summary.csv)
- [input_file_summary.csv](file://dashboard_data/input_file_summary.csv)
- [parser_capability_summary.csv](file://dashboard_data/parser_capability_summary.csv)

## Dependency Analysis
Dataset dependencies reflect the analytics pipeline stages: raw data ingestion, domain-specific analysis, AI enrichment, and recommendation synthesis.

```mermaid
graph TB
RAW["Raw Test Data"] --> SPF["SPF Datasets"]
RAW --> STIL["STIL Datasets"]
RAW --> WGL["WGL Datasets"]
SPF --> AIENR["AI Enrichment Datasets"]
STIL --> AIENR
WGL --> AIENR
AIENR --> RECS["Recommendation Datasets"]
AIENR --> INSIGHTS["Executive Insights"]
```

- SPF datasets depend on raw test data and inform AI enrichment
- STIL datasets depend on vector and channel data and inform AI enrichment
- WGL datasets depend on cross-design patterns and inform AI enrichment
- AI enrichment consolidates insights into recommendation datasets and executive summaries

[No sources needed since this diagram shows conceptual relationships, not specific code structure]

## Performance Considerations
- File size and column count: Keep CSV files lean; avoid unnecessary columns to reduce load times
- Pagination and virtualization: For large datasets, implement pagination or virtualized rendering in frontend pages
- Caching: Cache frequently accessed datasets at the API layer to minimize repeated reads
- Endpoint design: Serve only required subsets of data; avoid returning entire datasets unless necessary
- Compression: Enable gzip compression for CSV responses where supported

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Missing datasets: Verify file paths and names match frontend endpoint requests
- Permission errors: Ensure the backend process has read access to dashboard_data directory
- CORS errors: Configure API CORS policies to allow frontend origin
- Large file loads: Implement chunked loading or server-side filtering for large CSV files
- Endpoint mismatches: Confirm endpoint names in endpoints.js align with backend routes

**Section sources**
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [api.py](file://api.py)
- [app.py](file://app.py)

## Conclusion
The CSV dataset organization in the ATE AI Dashboard is structured around four functional domains—SPF, STIL, WGL, and AI enrichment—each with clear naming conventions and consumption patterns. This organization supports semiconductor testing workflows by enabling chain/flop analysis, vector/pattern inspection, cross-design pattern recognition, and AI-driven recommendations. The frontend pages and API backend integrate seamlessly with these datasets to deliver actionable insights and executive summaries.