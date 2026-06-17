# AI Enrichment Schema

<cite>
**Referenced Files in This Document**
- [ai_enriched_failures.csv](file://dashboard_data/ai_enriched_failures.csv)
- [ai_model_summary.csv](file://dashboard_data/ai_model_summary.csv)
- [final_recommendation_summary.csv](file://dashboard_data/final_recommendation_summary.csv)
- [ai_recommendation_same_design.csv](file://dashboard_data/ai_recommendation_same_design.csv)
- [ai_recommendation_cross_design.csv](file://dashboard_data/ai_recommendation_cross_design.csv)
- [input_file_summary.csv](file://dashboard_data/input_file_summary.csv)
- [stil_ai_features.csv](file://dashboard_data/stil_ai_features.csv)
- [stil_ai_pattern_summary.csv](file://dashboard_data/stil_ai_pattern_summary.csv)
- [wgl_ai_pattern_summary.csv](file://dashboard_data/wgl_ai_pattern_summary.csv)
- [spf_localized_failures.csv](file://dashboard_data/spf_localized_failures.csv)
- [stil_localized_failures.csv](file://dashboard_data/stil_localized_failures.csv)
- [app.py](file://app.py)
- [api.py](file://api.py)
- [AIAnomalyIntelligence.jsx](file://frontend/src/pages/AIAnomalyIntelligence.jsx)
- [OptimizedRecommendation.jsx](file://frontend/src/pages/OptimizedRecommendation.jsx)
- [ExecutiveSummary.jsx](file://frontend/src/pages/ExecutiveSummary.jsx)
- [FailureLocalization.jsx](file://frontend/src/pages/FailureLocalization.jsx)
- [AIInsightsPanel.jsx](file://frontend/src/components/AIInsightsPanel.jsx)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [index.js](file://frontend/src/api/index.js)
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
This document describes the AI enrichment data schema that powers anomaly detection and recommendation systems for test program optimization. It covers three primary schemas:
- Enriched failure data schema: anomaly counts, priority scores, recommendation flags, and statistical significance measures derived from raw test data.
- AI model summary schema: model performance metrics, feature importance, training data characteristics, and confidence intervals.
- Final recommendation summary schema: priority rankings, action items, historical learning integration, and recommendation confidence scores.

It also documents data transformation logic, validation rules, and business logic for AI-driven decision-making, along with examples of AI enrichment workflows and integration between raw test data and AI-derived insights.

## Project Structure
The AI enrichment pipeline produces CSV artifacts under dashboard_data and exposes them via a backend API and a React-based frontend dashboard. Key components:
- Backend: Flask-based API serving CSV endpoints and orchestrating enrichment workflows.
- Frontend: React pages and components visualizing anomalies, recommendations, and executive summaries.
- Data artifacts: CSV files representing enriched failures, model summaries, and final recommendations.

```mermaid
graph TB
subgraph "Backend"
APP["app.py"]
API["api.py"]
end
subgraph "Data Artifacts"
EF["ai_enriched_failures.csv"]
MS["ai_model_summary.csv"]
RS["final_recommendation_summary.csv"]
RSD["ai_recommendation_same_design.csv"]
RCD["ai_recommendation_cross_design.csv"]
IF["input_file_summary.csv"]
SFA["stil_ai_features.csv"]
SAP["stil_ai_pattern_summary.csv"]
WAP["wgl_ai_pattern_summary.csv"]
SPF["spf_localized_failures.csv"]
STL["stil_localized_failures.csv"]
end
subgraph "Frontend"
ESI["ExecutiveSummary.jsx"]
AAI["AIAnomalyIntelligence.jsx"]
FR["FailureLocalization.jsx"]
OR["OptimizedRecommendation.jsx"]
AIP["AIInsightsPanel.jsx"]
EP["endpoints.js"]
AXI["index.js"]
end
APP --> API
API --> EF
API --> MS
API --> RS
API --> RSD
API --> RCD
API --> IF
API --> SFA
API --> SAP
API --> WAP
API --> SPF
API --> STL
EP --> AXI
AXI --> ESI
AXI --> AAI
AXI --> FR
AXI --> OR
AXI --> AIP
```

**Diagram sources**
- [app.py](file://app.py)
- [api.py](file://api.py)
- [ai_enriched_failures.csv](file://dashboard_data/ai_enriched_failures.csv)
- [ai_model_summary.csv](file://dashboard_data/ai_model_summary.csv)
- [final_recommendation_summary.csv](file://dashboard_data/final_recommendation_summary.csv)
- [ai_recommendation_same_design.csv](file://dashboard_data/ai_recommendation_same_design.csv)
- [ai_recommendation_cross_design.csv](file://dashboard_data/ai_recommendation_cross_design.csv)
- [input_file_summary.csv](file://dashboard_data/input_file_summary.csv)
- [stil_ai_features.csv](file://dashboard_data/stil_ai_features.csv)
- [stil_ai_pattern_summary.csv](file://dashboard_data/stil_ai_pattern_summary.csv)
- [wgl_ai_pattern_summary.csv](file://dashboard_data/wgl_ai_pattern_summary.csv)
- [spf_localized_failures.csv](file://dashboard_data/spf_localized_failures.csv)
- [stil_localized_failures.csv](file://dashboard_data/stil_localized_failures.csv)
- [ExecutiveSummary.jsx](file://frontend/src/pages/ExecutiveSummary.jsx)
- [AIAnomalyIntelligence.jsx](file://frontend/src/pages/AIAnomalyIntelligence.jsx)
- [FailureLocalization.jsx](file://frontend/src/pages/FailureLocalization.jsx)
- [OptimizedRecommendation.jsx](file://frontend/src/pages/OptimizedRecommendation.jsx)
- [AIInsightsPanel.jsx](file://frontend/src/components/AIInsightsPanel.jsx)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [index.js](file://frontend/src/api/index.js)

**Section sources**
- [app.py](file://app.py)
- [api.py](file://api.py)

## Core Components
This section defines the three primary schemas and their roles in AI-driven test program optimization.

### Enriched Failure Data Schema
Purpose: Augment raw localized failures with AI-derived signals for anomaly detection and prioritization.

Key fields and definitions:
- Entity identifiers:
  - Test entity ID: Unique identifier for the test item or channel.
  - Design variant: Indicates whether the test belongs to the same or cross-design context.
- Anomaly indicators:
  - Anomaly count: Number of detected anomalies associated with the entity.
  - Statistical significance measure: Confidence-like score indicating the strength of anomaly detection.
- Priority scoring:
  - Priority score: Numeric score ranking the urgency of attention for the entity.
  - Recommendation flag: Boolean indicator signaling whether the entity qualifies for a recommendation.
- Historical context:
  - Historical learning integration: Aggregated metrics or flags reflecting prior learning applied to improve detection accuracy.
- Data quality and provenance:
  - Confidence score: Model-derived confidence for the enriched signal.
  - Enrichment timestamp: Timestamp marking when the enrichment was performed.

Validation rules and business logic:
- Anomaly count must be non-negative integer.
- Statistical significance measure must be a probability-like value within [0, 1].
- Priority score must be numeric; higher values indicate higher priority.
- Recommendation flag must be boolean.
- Historical learning integration must be consistent with prior runs and aggregated appropriately.
- Confidence score must be within [0, 1]; missing values should be handled via imputation or flagged.

Data transformation logic:
- Aggregate raw localized failures per entity.
- Apply anomaly detection model outputs to compute anomaly counts and significance.
- Compute priority score using weighted feature contributions and thresholds.
- Derive recommendation flags based on thresholds for anomaly count and significance.
- Integrate historical learning by merging with prior pattern summaries.

Common data patterns:
- Entities with high anomaly counts and high statistical significance drive top priority.
- Cross-design entities may receive adjusted weights to reflect design differences.
- Entities with low anomaly counts but high historical learning impact may still qualify for recommendations.

**Section sources**
- [ai_enriched_failures.csv](file://dashboard_data/ai_enriched_failures.csv)
- [spf_localized_failures.csv](file://dashboard_data/spf_localized_failures.csv)
- [stil_localized_failures.csv](file://dashboard_data/stil_localized_failures.csv)
- [stil_ai_pattern_summary.csv](file://dashboard_data/stil_ai_pattern_summary.csv)
- [wgl_ai_pattern_summary.csv](file://dashboard_data/wgl_ai_pattern_summary.csv)

### AI Model Summary Schema
Purpose: Provide a consolidated view of model performance, feature importance, training characteristics, and uncertainty quantification.

Key fields and definitions:
- Model metadata:
  - Model ID: Unique identifier for the trained model version.
  - Training date: Timestamp of model training.
  - Algorithm type: Identifier for the ML algorithm used.
- Performance metrics:
  - Accuracy: Fraction of correct predictions.
  - Precision: True positives / (True positives + False positives).
  - Recall: True positives / (True positives + False negatives).
  - F1-score: Harmonic mean of precision and recall.
  - ROC-AUC: Area under the ROC curve.
- Feature importance:
  - Feature name: Name of the contributing feature.
  - Importance score: Weight or coefficient indicating feature influence.
- Training data characteristics:
  - Training samples: Total number of training instances.
  - Positive rate: Proportion of positive labels in training data.
  - Class distribution: Distribution across target classes.
- Uncertainty quantification:
  - Confidence interval: Lower and upper bounds for key metrics.
  - Prediction variance: Estimated variance of predictions.
- Model stability:
  - Stability metric: Measure of model robustness across folds or datasets.

Validation rules and business logic:
- Metrics must be numeric and within expected ranges (e.g., probabilities in [0, 1]).
- Feature importance must be non-negative and normalized per model.
- Confidence intervals must be coherent with standard deviations or bootstrap estimates.
- Stability metrics must be interpretable and compared against thresholds.

Data transformation logic:
- Aggregate evaluation results across cross-validation folds.
- Normalize feature importance scores per model.
- Compute confidence intervals using bootstrapping or analytical approximations.
- Record training data statistics and class balance adjustments.

Common data patterns:
- Models with balanced class distributions and high ROC-AUC tend to generalize better.
- Features with high importance and stable rankings across folds are prioritized for interpretability.

**Section sources**
- [ai_model_summary.csv](file://dashboard_data/ai_model_summary.csv)
- [stil_ai_features.csv](file://dashboard_data/stil_ai_features.csv)

### Final Recommendation Summary Schema
Purpose: Deliver actionable recommendations with priority rankings, action items, historical learning integration, and recommendation confidence.

Key fields and definitions:
- Recommendation identifiers:
  - Recommendation ID: Unique identifier for each recommendation record.
  - Test entity ID: Target entity for the recommendation.
  - Design variant: Same or cross-design context.
- Priority and confidence:
  - Priority rank: Ordinal rank among recommendations.
  - Recommendation confidence: Probability-like score indicating recommendation reliability.
- Action items:
  - Action type: Type of recommended action (e.g., adjust scan channels, re-run vectors).
  - Action parameters: Specific parameters for the action (e.g., new delay values, frequency changes).
- Historical learning integration:
  - Historical impact: Aggregated measure of prior learning influencing the recommendation.
  - Pattern match: Identifier linking to matched historical patterns.
- Enrichment metadata:
  - Enrichment timestamp: Timestamp of recommendation generation.
  - Model ID: Model used to derive the recommendation.

Validation rules and business logic:
- Priority rank must be a positive integer and unique per design variant.
- Recommendation confidence must be in [0, 1]; missing values should be imputed or flagged.
- Action parameters must be validated against feasible ranges for the test system.
- Historical impact must be consistent with pattern summaries and aggregated appropriately.

Data transformation logic:
- Rank recommendations by priority score and confidence.
- Generate action items based on model predictions and system constraints.
- Integrate historical learning by aligning with pattern summaries and localized failures.
- Attach model metadata and timestamps for traceability.

Common data patterns:
- Recommendations with high confidence and strong historical impact are prioritized.
- Cross-design recommendations may include design adaptation parameters.

**Section sources**
- [final_recommendation_summary.csv](file://dashboard_data/final_recommendation_summary.csv)
- [ai_recommendation_same_design.csv](file://dashboard_data/ai_recommendation_same_design.csv)
- [ai_recommendation_cross_design.csv](file://dashboard_data/ai_recommendation_cross_design.csv)
- [stil_ai_pattern_summary.csv](file://dashboard_data/stil_ai_pattern_summary.csv)
- [wgl_ai_pattern_summary.csv](file://dashboard_data/wgl_ai_pattern_summary.csv)

## Architecture Overview
The AI enrichment pipeline transforms raw test data into actionable insights through three stages:
1. Data ingestion and preprocessing: Raw localized failures and pattern summaries are ingested and normalized.
2. AI enrichment: Anomaly detection models and pattern matching enrich entities with anomaly counts, significance, and priority scores.
3. Recommendation synthesis: Recommendations are generated, ranked, and integrated with historical learning and confidence scores.

```mermaid
sequenceDiagram
participant Raw as "Raw Localized Failures"
participant Pre as "Preprocessing"
participant Anom as "Anomaly Detection Models"
participant Summ as "Pattern Summaries"
participant Enr as "Enrichment Engine"
participant Rec as "Recommendation Generator"
participant Out as "Final Outputs"
Raw->>Pre : "Load and normalize localized failures"
Pre->>Anom : "Entity-level features"
Anom-->>Enr : "Anomaly counts and significance"
Summ-->>Enr : "Historical learning and patterns"
Enr-->>Out : "Enriched failures and model summaries"
Enr->>Rec : "Priority scores and flags"
Rec-->>Out : "Final recommendation summary"
```

[No sources needed since this diagram shows conceptual workflow, not actual code structure]

## Detailed Component Analysis

### Enriched Failure Data Schema Analysis
- Entity-level aggregation: Group raw localized failures by test entity and design variant.
- Anomaly detection integration: Merge anomaly counts and statistical significance from model outputs.
- Priority computation: Combine anomaly metrics with feature weights to produce priority scores.
- Recommendation flagging: Apply thresholds to determine recommendation eligibility.
- Historical learning: Incorporate pattern summaries to adjust anomaly significance and priority.

```mermaid
flowchart TD
Start(["Start Enrichment"]) --> Load["Load localized failures"]
Load --> Aggregate["Aggregate by entity and design variant"]
Aggregate --> Detect["Run anomaly detection models"]
Detect --> MergePatterns["Merge historical pattern summaries"]
MergePatterns --> ComputePriority["Compute priority scores"]
ComputePriority --> Flag["Apply recommendation flags"]
Flag --> Output["Write enriched failures CSV"]
Output --> End(["End"])
```

**Diagram sources**
- [ai_enriched_failures.csv](file://dashboard_data/ai_enriched_failures.csv)
- [spf_localized_failures.csv](file://dashboard_data/spf_localized_failures.csv)
- [stil_localized_failures.csv](file://dashboard_data/stil_localized_failures.csv)
- [stil_ai_pattern_summary.csv](file://dashboard_data/stil_ai_pattern_summary.csv)
- [wgl_ai_pattern_summary.csv](file://dashboard_data/wgl_ai_pattern_summary.csv)

**Section sources**
- [ai_enriched_failures.csv](file://dashboard_data/ai_enriched_failures.csv)

### AI Model Summary Schema Analysis
- Performance aggregation: Compute metrics across cross-validation folds and datasets.
- Feature importance normalization: Normalize importance scores per model for comparability.
- Confidence intervals: Estimate uncertainty bounds for key metrics.
- Stability assessment: Evaluate model robustness across folds and datasets.

```mermaid
flowchart TD
Start(["Start Model Summary"]) --> Eval["Evaluate across folds"]
Eval --> Metrics["Compute performance metrics"]
Metrics --> Import["Normalize feature importance"]
Import --> Uncert["Estimate confidence intervals"]
Uncert --> Stability["Assess stability metrics"]
Stability --> Output["Write model summary CSV"]
Output --> End(["End"])
```

**Diagram sources**
- [ai_model_summary.csv](file://dashboard_data/ai_model_summary.csv)
- [stil_ai_features.csv](file://dashboard_data/stil_ai_features.csv)

**Section sources**
- [ai_model_summary.csv](file://dashboard_data/ai_model_summary.csv)

### Final Recommendation Summary Schema Analysis
- Ranking: Rank recommendations by priority score and confidence.
- Action generation: Generate action items aligned with system capabilities and constraints.
- Historical integration: Link recommendations to historical patterns and localized failures.
- Confidence scoring: Assign recommendation confidence based on model outputs and historical impact.

```mermaid
flowchart TD
Start(["Start Recommendation Generation"]) --> Enrich["Read enriched failures"]
Enrich --> Rank["Rank by priority and confidence"]
Rank --> Actions["Generate action items"]
Actions --> Hist["Integrate historical learning"]
Hist --> Output["Write final recommendation summary"]
Output --> End(["End"])
```

**Diagram sources**
- [final_recommendation_summary.csv](file://dashboard_data/final_recommendation_summary.csv)
- [ai_recommendation_same_design.csv](file://dashboard_data/ai_recommendation_same_design.csv)
- [ai_recommendation_cross_design.csv](file://dashboard_data/ai_recommendation_cross_design.csv)
- [stil_ai_pattern_summary.csv](file://dashboard_data/stil_ai_pattern_summary.csv)
- [wgl_ai_pattern_summary.csv](file://dashboard_data/wgl_ai_pattern_summary.csv)

**Section sources**
- [final_recommendation_summary.csv](file://dashboard_data/final_recommendation_summary.csv)

### Conceptual Overview
The AI enrichment workflow connects raw test data to actionable recommendations:
- Raw localized failures are enriched with anomaly counts and significance.
- Model summaries provide interpretability and uncertainty quantification.
- Final recommendations integrate priority, actions, and historical learning.

```mermaid
graph TB
RF["Raw Localized Failures"] --> EF["Enriched Failures"]
EF --> MS["Model Summary"]
EF --> RS["Final Recommendation Summary"]
MS --> RS
```

[No sources needed since this diagram shows conceptual workflow, not actual code structure]

## Dependency Analysis
The backend API serves CSV endpoints consumed by the frontend. The frontend pages and components depend on API endpoints to render dashboards.

```mermaid
graph TB
API["api.py"] --> Endpoints["endpoints.js"]
Endpoints --> Index["index.js"]
Index --> Pages["React Pages"]
Pages --> Panels["AI Insights Panel"]
API --> EF["ai_enriched_failures.csv"]
API --> MS["ai_model_summary.csv"]
API --> RS["final_recommendation_summary.csv"]
API --> RSD["ai_recommendation_same_design.csv"]
API --> RCD["ai_recommendation_cross_design.csv"]
API --> IF["input_file_summary.csv"]
API --> SFA["stil_ai_features.csv"]
API --> SAP["stil_ai_pattern_summary.csv"]
API --> WAP["wgl_ai_pattern_summary.csv"]
API --> SPF["spf_localized_failures.csv"]
API --> STL["stil_localized_failures.csv"]
```

**Diagram sources**
- [api.py](file://api.py)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [index.js](file://frontend/src/api/index.js)
- [AIAnomalyIntelligence.jsx](file://frontend/src/pages/AIAnomalyIntelligence.jsx)
- [OptimizedRecommendation.jsx](file://frontend/src/pages/OptimizedRecommendation.jsx)
- [ExecutiveSummary.jsx](file://frontend/src/pages/ExecutiveSummary.jsx)
- [FailureLocalization.jsx](file://frontend/src/pages/FailureLocalization.jsx)
- [AIInsightsPanel.jsx](file://frontend/src/components/AIInsightsPanel.jsx)
- [ai_enriched_failures.csv](file://dashboard_data/ai_enriched_failures.csv)
- [ai_model_summary.csv](file://dashboard_data/ai_model_summary.csv)
- [final_recommendation_summary.csv](file://dashboard_data/final_recommendation_summary.csv)
- [ai_recommendation_same_design.csv](file://dashboard_data/ai_recommendation_same_design.csv)
- [ai_recommendation_cross_design.csv](file://dashboard_data/ai_recommendation_cross_design.csv)
- [input_file_summary.csv](file://dashboard_data/input_file_summary.csv)
- [stil_ai_features.csv](file://dashboard_data/stil_ai_features.csv)
- [stil_ai_pattern_summary.csv](file://dashboard_data/stil_ai_pattern_summary.csv)
- [wgl_ai_pattern_summary.csv](file://dashboard_data/wgl_ai_pattern_summary.csv)
- [spf_localized_failures.csv](file://dashboard_data/spf_localized_failures.csv)
- [stil_localized_failures.csv](file://dashboard_data/stil_localized_failures.csv)

**Section sources**
- [api.py](file://api.py)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [index.js](file://frontend/src/api/index.js)

## Performance Considerations
- Data volume: Large localized failure datasets require efficient aggregation and filtering to compute anomaly counts and priority scores.
- Model latency: Recommendation generation should batch process entities to minimize latency while maintaining accuracy.
- Frontend rendering: Paginate and lazy-load recommendation lists to improve dashboard responsiveness.
- Caching: Cache model summaries and pattern summaries to reduce repeated computations.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Missing or invalid anomaly counts: Validate that anomaly detection outputs are present and non-negative; apply imputation if necessary.
- Priority score inconsistencies: Ensure normalization and threshold logic are consistent across design variants.
- Confidence score out-of-range: Clamp values to [0, 1] and log outliers for investigation.
- Historical learning mismatches: Verify alignment between pattern summaries and localized failures; reconcile IDs and timestamps.
- API endpoint errors: Confirm CSV availability and endpoint routing; check CORS and authentication if applicable.
- Frontend rendering issues: Validate data shape and column names; handle missing keys gracefully.

**Section sources**
- [ai_enriched_failures.csv](file://dashboard_data/ai_enriched_failures.csv)
- [ai_model_summary.csv](file://dashboard_data/ai_model_summary.csv)
- [final_recommendation_summary.csv](file://dashboard_data/final_recommendation_summary.csv)
- [api.py](file://api.py)

## Conclusion
The AI enrichment schema provides a structured pathway from raw test data to actionable insights. By combining anomaly detection, model summaries, and historical learning, the system enables priority-driven recommendations that optimize test programs. Adhering to validation rules and business logic ensures reliable and interpretable outputs suitable for operational dashboards.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Appendix A: Example Workflows
- Anomaly-driven enrichment:
  - Input: Raw localized failures grouped by entity and design variant.
  - Process: Run anomaly detection models; compute anomaly counts and statistical significance; derive priority scores and recommendation flags.
  - Output: Enriched failures CSV for downstream recommendation synthesis.
- Recommendation synthesis:
  - Input: Enriched failures and pattern summaries.
  - Process: Rank by priority and confidence; generate action items; integrate historical learning.
  - Output: Final recommendation summary with priority ranks and confidence scores.

[No sources needed since this section provides general guidance]