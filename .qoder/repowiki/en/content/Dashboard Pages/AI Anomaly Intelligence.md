# AI Anomaly Intelligence

<cite>
**Referenced Files in This Document**
- [AIAnomalyIntelligence.jsx](file://frontend/src/pages/AIAnomalyIntelligence.jsx)
- [AIInsightsPanel.jsx](file://frontend/src/components/AIInsightsPanel.jsx)
- [App.jsx](file://frontend/src/App.jsx)
- [main.jsx](file://frontend/src/main.jsx)
- [AppShell.jsx](file://frontend/src/components/Layout/AppShell.jsx)
- [Sidebar.jsx](file://frontend/src/components/Layout/Sidebar.jsx)
- [TopBar.jsx](file://frontend/src/components/Layout/TopBar.jsx)
- [PageHeader.jsx](file://frontend/src/components/Layout/PageHeader.jsx)
- [DataTable.jsx](file://frontend/src/components/Layout/DataTable.jsx)
- [MetricCard.jsx](file://frontend/src/components/Layout/MetricCard.jsx)
- [LoadingSkeleton.jsx](file://frontend/src/components/Layout/LoadingSkeleton.jsx)
- [GlassCard.jsx](file://frontend/src/components/Layout/GlassCard.jsx)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [useAnimatedCounter.js](file://frontend/src/hooks/useAnimatedCounter.js)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [index.js](file://frontend/src/api/index.js)
- [api.py](file://api.py)
- [app.py](file://app.py)
- [ai_enriched_failures.csv](file://dashboard_data/ai_enriched_failures.csv)
- [ai_model_summary.csv](file://dashboard_data/ai_model_summary.csv)
- [stil_ai_pattern_summary.csv](file://dashboard_data/stil_ai_pattern_summary.csv)
- [wgl_ai_pattern_summary.csv](file://dashboard_data/wgl_ai_pattern_summary.csv)
- [stil_localized_failures.csv](file://dashboard_data/stil_localized_failures.csv)
- [final_recommendation_summary.csv](file://dashboard_data/final_recommendation_summary.csv)
- [input_file_summary.csv](file://dashboard_data/input_file_summary.csv)
- [parser_capability_summary.csv](file://dashboard_data/parser_capability_summary.csv)
- [spf_chains.csv](file://dashboard_data/spf_chains.csv)
- [spf_flops.csv](file://dashboard_data/spf_flops.csv)
- [spf_localized_failures.csv](file://dashboard_data/spf_localized_failures.csv)
- [stil_scan_channels.csv](file://dashboard_data/stil_scan_channels.csv)
- [stil_vectors.csv](file://dashboard_data/stil_vectors.csv)
- [ai_recommendation_cross_design.csv](file://dashboard_data/ai_recommendation_cross_design.csv)
- [ai_recommendation_same_design.csv](file://dashboard_data/ai_recommendation_same_design.csv)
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
This document provides comprehensive documentation for the AI Anomaly Intelligence page, focusing on:
- STIL AI pattern anomaly scoring system
- WGL anomaly detection algorithms
- AI-enriched failure record visualization components
- Statistical significance analysis methods
- Anomaly threshold configuration and priority scoring mechanisms
- AI model summary display and enriched failure data integration
- Cross-domain correlation analysis
- Component state management for complex anomaly detection workflows
- User interaction patterns for investigation scenarios
- Integration with privacy enforcement systems

The AI Anomaly Intelligence page orchestrates multiple data sources and visualization components to present actionable insights derived from STIL and WGL anomaly detection pipelines, enriched failure records, and cross-design recommendations.

## Project Structure
The AI Anomaly Intelligence page is implemented as a React single-page application with a modular component architecture. It integrates with backend APIs for data retrieval and visualization components for rendering analytics and insights.

```mermaid
graph TB
subgraph "Frontend"
App["App.jsx"]
Main["main.jsx"]
Shell["AppShell.jsx"]
Sidebar["Sidebar.jsx"]
TopBar["TopBar.jsx"]
PageHeader["PageHeader.jsx"]
AIPage["AIAnomalyIntelligence.jsx"]
Insights["AIInsightsPanel.jsx"]
DataComp["DataTable.jsx"]
Metric["MetricCard.jsx"]
Load["LoadingSkeleton.jsx"]
Glass["GlassCard.jsx"]
HookApi["useApiData.js"]
HookAnim["useAnimatedCounter.js"]
Endpoints["endpoints.js"]
ApiIndex["index.js"]
end
subgraph "Backend"
FlaskApp["app.py"]
FlaskApi["api.py"]
end
subgraph "Data"
CSV1["ai_enriched_failures.csv"]
CSV2["ai_model_summary.csv"]
CSV3["stil_ai_pattern_summary.csv"]
CSV4["wgl_ai_pattern_summary.csv"]
CSV5["stil_localized_failures.csv"]
CSV6["final_recommendation_summary.csv"]
CSV7["input_file_summary.csv"]
CSV8["parser_capability_summary.csv"]
CSV9["spf_chains.csv"]
CSV10["spf_flops.csv"]
CSV11["spf_localized_failures.csv"]
CSV12["stil_scan_channels.csv"]
CSV13["stil_vectors.csv"]
CSV14["ai_recommendation_cross_design.csv"]
CSV15["ai_recommendation_same_design.csv"]
end
Main --> App
App --> Shell
Shell --> Sidebar
Shell --> TopBar
Shell --> PageHeader
Shell --> AIPage
AIPage --> Insights
AIPage --> DataComp
AIPage --> Metric
AIPage --> Load
AIPage --> Glass
AIPage --> HookApi
AIPage --> HookAnim
AIPage --> ApiIndex
ApiIndex --> Endpoints
ApiIndex --> FlaskApi
FlaskApi --> FlaskApp
AIPage --> CSV1
AIPage --> CSV2
AIPage --> CSV3
AIPage --> CSV4
AIPage --> CSV5
AIPage --> CSV6
AIPage --> CSV7
AIPage --> CSV8
AIPage --> CSV9
AIPage --> CSV10
AIPage --> CSV11
AIPage --> CSV12
AIPage --> CSV13
AIPage --> CSV14
AIPage --> CSV15
```

**Diagram sources**
- [AIAnomalyIntelligence.jsx](file://frontend/src/pages/AIAnomalyIntelligence.jsx)
- [AIInsightsPanel.jsx](file://frontend/src/components/AIInsightsPanel.jsx)
- [App.jsx](file://frontend/src/App.jsx)
- [main.jsx](file://frontend/src/main.jsx)
- [AppShell.jsx](file://frontend/src/components/Layout/AppShell.jsx)
- [Sidebar.jsx](file://frontend/src/components/Layout/Sidebar.jsx)
- [TopBar.jsx](file://frontend/src/components/Layout/TopBar.jsx)
- [PageHeader.jsx](file://frontend/src/components/Layout/PageHeader.jsx)
- [DataTable.jsx](file://frontend/src/components/Layout/DataTable.jsx)
- [MetricCard.jsx](file://frontend/src/components/Layout/MetricCard.jsx)
- [LoadingSkeleton.jsx](file://frontend/src/components/Layout/LoadingSkeleton.jsx)
- [GlassCard.jsx](file://frontend/src/components/Layout/GlassCard.jsx)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [useAnimatedCounter.js](file://frontend/src/hooks/useAnimatedCounter.js)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [index.js](file://frontend/src/api/index.js)
- [api.py](file://api.py)
- [app.py](file://app.py)
- [ai_enriched_failures.csv](file://dashboard_data/ai_enriched_failures.csv)
- [ai_model_summary.csv](file://dashboard_data/ai_model_summary.csv)
- [stil_ai_pattern_summary.csv](file://dashboard_data/stil_ai_pattern_summary.csv)
- [wgl_ai_pattern_summary.csv](file://dashboard_data/wgl_ai_pattern_summary.csv)
- [stil_localized_failures.csv](file://dashboard_data/stil_localized_failures.csv)
- [final_recommendation_summary.csv](file://dashboard_data/final_recommendation_summary.csv)
- [input_file_summary.csv](file://dashboard_data/input_file_summary.csv)
- [parser_capability_summary.csv](file://dashboard_data/parser_capability_summary.csv)
- [spf_chains.csv](file://dashboard_data/spf_chains.csv)
- [spf_flops.csv](file://dashboard_data/spf_flops.csv)
- [spf_localized_failures.csv](file://dashboard_data/spf_localized_failures.csv)
- [stil_scan_channels.csv](file://dashboard_data/stil_scan_channels.csv)
- [stil_vectors.csv](file://dashboard_data/stil_vectors.csv)
- [ai_recommendation_cross_design.csv](file://dashboard_data/ai_recommendation_cross_design.csv)
- [ai_recommendation_same_design.csv](file://dashboard_data/ai_recommendation_same_design.csv)

**Section sources**
- [AIAnomalyIntelligence.jsx](file://frontend/src/pages/AIAnomalyIntelligence.jsx)
- [App.jsx](file://frontend/src/App.jsx)
- [main.jsx](file://frontend/src/main.jsx)
- [AppShell.jsx](file://frontend/src/components/Layout/AppShell.jsx)
- [Sidebar.jsx](file://frontend/src/components/Layout/Sidebar.jsx)
- [TopBar.jsx](file://frontend/src/components/Layout/TopBar.jsx)
- [PageHeader.jsx](file://frontend/src/components/Layout/PageHeader.jsx)
- [DataTable.jsx](file://frontend/src/components/Layout/DataTable.jsx)
- [MetricCard.jsx](file://frontend/src/components/Layout/MetricCard.jsx)
- [LoadingSkeleton.jsx](file://frontend/src/components/Layout/LoadingSkeleton.jsx)
- [GlassCard.jsx](file://frontend/src/components/Layout/GlassCard.jsx)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [useAnimatedCounter.js](file://frontend/src/hooks/useAnimatedCounter.js)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [index.js](file://frontend/src/api/index.js)
- [api.py](file://api.py)
- [app.py](file://app.py)

## Core Components
This section outlines the primary building blocks of the AI Anomaly Intelligence page and their roles in anomaly detection and visualization.

- AIAnomalyIntelligence.jsx: Main page component orchestrating data fetching, state management, and rendering of anomaly intelligence panels and charts.
- AIInsightsPanel.jsx: Reusable panel component for displaying AI insights, metrics, and recommendations.
- AppShell.jsx, Sidebar.jsx, TopBar.jsx, PageHeader.jsx: Layout components providing navigation and page framing.
- DataTable.jsx, MetricCard.jsx, LoadingSkeleton.jsx, GlassCard.jsx: UI components for presenting tabular data, key metrics, loading states, and glass-morphism cards.
- useApiData.js: Custom hook for managing API data fetching and caching.
- useAnimatedCounter.js: Custom hook for animated numeric displays.
- endpoints.js, index.js: API endpoint definitions and centralized API client.
- api.py, app.py: Backend Flask application exposing endpoints for anomaly intelligence data.
- CSV datasets: Dashboard data files containing enriched failures, model summaries, STIL/WGL patterns, localized failures, and recommendation summaries.

Key responsibilities:
- Data orchestration: Fetching and combining multiple CSV datasets into cohesive views.
- Visualization: Rendering anomaly scores, thresholds, and prioritized recommendations.
- Interaction: Supporting investigation workflows via filters, selections, and drill-down capabilities.
- Privacy: Integrating privacy enforcement controls for sensitive data exposure.

**Section sources**
- [AIAnomalyIntelligence.jsx](file://frontend/src/pages/AIAnomalyIntelligence.jsx)
- [AIInsightsPanel.jsx](file://frontend/src/components/AIInsightsPanel.jsx)
- [AppShell.jsx](file://frontend/src/components/Layout/AppShell.jsx)
- [Sidebar.jsx](file://frontend/src/components/Layout/Sidebar.jsx)
- [TopBar.jsx](file://frontend/src/components/Layout/TopBar.jsx)
- [PageHeader.jsx](file://frontend/src/components/Layout/PageHeader.jsx)
- [DataTable.jsx](file://frontend/src/components/Layout/DataTable.jsx)
- [MetricCard.jsx](file://frontend/src/components/Layout/MetricCard.jsx)
- [LoadingSkeleton.jsx](file://frontend/src/components/Layout/LoadingSkeleton.jsx)
- [GlassCard.jsx](file://frontend/src/components/Layout/GlassCard.jsx)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [useAnimatedCounter.js](file://frontend/src/hooks/useAnimatedCounter.js)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [index.js](file://frontend/src/api/index.js)
- [api.py](file://api.py)
- [app.py](file://app.py)

## Architecture Overview
The AI Anomaly Intelligence page follows a layered architecture:
- Presentation Layer: React components handle UI rendering and user interactions.
- Data Access Layer: Custom hooks and API client manage data retrieval from backend endpoints.
- Backend Layer: Flask routes serve CSV-backed datasets and aggregated analytics.
- Data Layer: CSV files provide structured datasets for STIL anomalies, WGL anomalies, enriched failures, and recommendations.

```mermaid
graph TB
UI["AIAnomalyIntelligence.jsx<br/>AIInsightsPanel.jsx"] --> Hooks["useApiData.js<br/>useAnimatedCounter.js"]
Hooks --> API["index.js<br/>endpoints.js"]
API --> Flask["api.py<br/>app.py"]
Flask --> Datasets["CSV Files<br/>dashboard_data/*"]
UI --> Layout["AppShell.jsx<br/>Sidebar.jsx<br/>TopBar.jsx<br/>PageHeader.jsx"]
UI --> UX["DataTable.jsx<br/>MetricCard.jsx<br/>LoadingSkeleton.jsx<br/>GlassCard.jsx"]
```

**Diagram sources**
- [AIAnomalyIntelligence.jsx](file://frontend/src/pages/AIAnomalyIntelligence.jsx)
- [AIInsightsPanel.jsx](file://frontend/src/components/AIInsightsPanel.jsx)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [useAnimatedCounter.js](file://frontend/src/hooks/useAnimatedCounter.js)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [index.js](file://frontend/src/api/index.js)
- [api.py](file://api.py)
- [app.py](file://app.py)
- [AppShell.jsx](file://frontend/src/components/Layout/AppShell.jsx)
- [Sidebar.jsx](file://frontend/src/components/Layout/Sidebar.jsx)
- [TopBar.jsx](file://frontend/src/components/Layout/TopBar.jsx)
- [PageHeader.jsx](file://frontend/src/components/Layout/PageHeader.jsx)
- [DataTable.jsx](file://frontend/src/components/Layout/DataTable.jsx)
- [MetricCard.jsx](file://frontend/src/components/Layout/MetricCard.jsx)
- [LoadingSkeleton.jsx](file://frontend/src/components/Layout/LoadingSkeleton.jsx)
- [GlassCard.jsx](file://frontend/src/components/Layout/GlassCard.jsx)

## Detailed Component Analysis

### AI Anomaly Intelligence Page
The main page component manages:
- State initialization for anomaly datasets, thresholds, and UI flags.
- Data fetching via the API client and custom hooks.
- Rendering of anomaly intelligence panels, metrics, and recommendation summaries.
- Integration with layout components and privacy controls.

Processing logic highlights:
- Dataset aggregation: Combines STIL AI pattern anomalies, WGL anomalies, enriched failures, and recommendation summaries.
- Threshold configuration: Applies configurable anomaly thresholds and priority scoring rules.
- Statistical significance: Uses dataset statistics to compute significance indicators for anomalies.
- Cross-domain correlation: Correlates anomalies across designs and domains to surface actionable recommendations.

```mermaid
sequenceDiagram
participant User as "User"
participant Page as "AIAnomalyIntelligence.jsx"
participant Hook as "useApiData.js"
participant API as "index.js"
participant Flask as "api.py"
participant CSV as "dashboard_data/*.csv"
User->>Page : Open AI Anomaly Intelligence
Page->>Hook : initializeDataFetch()
Hook->>API : fetchEndpoint(endpoints.aiAnomalies)
API->>Flask : GET /api/ai-anomalies
Flask->>CSV : load datasets
CSV-->>Flask : return combined data
Flask-->>API : JSON response
API-->>Hook : parsed data
Hook-->>Page : update state
Page->>Page : render anomaly panels and metrics
```

**Diagram sources**
- [AIAnomalyIntelligence.jsx](file://frontend/src/pages/AIAnomalyIntelligence.jsx)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [index.js](file://frontend/src/api/index.js)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [api.py](file://api.py)
- [ai_enriched_failures.csv](file://dashboard_data/ai_enriched_failures.csv)
- [stil_ai_pattern_summary.csv](file://dashboard_data/stil_ai_pattern_summary.csv)
- [wgl_ai_pattern_summary.csv](file://dashboard_data/wgl_ai_pattern_summary.csv)
- [final_recommendation_summary.csv](file://dashboard_data/final_recommendation_summary.csv)

**Section sources**
- [AIAnomalyIntelligence.jsx](file://frontend/src/pages/AIAnomalyIntelligence.jsx)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [index.js](file://frontend/src/api/index.js)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [api.py](file://api.py)

### AI Insights Panel
The AI Insights Panel renders:
- Key anomaly metrics and thresholds.
- Priority scores and statistical significance indicators.
- Enriched failure records with domain correlation highlights.
- Recommendation summaries for cross-design and same-design contexts.

```mermaid
classDiagram
class AIInsightsPanel {
+props : insightsData
+renderMetrics()
+renderPriorityScores()
+renderSignificanceIndicators()
+renderRecommendations()
}
class InsightData {
+anomalyScore : number
+threshold : number
+priority : string
+recommendations : array
+correlations : array
}
AIInsightsPanel --> InsightData : "consumes"
```

**Diagram sources**
- [AIInsightsPanel.jsx](file://frontend/src/components/AIInsightsPanel.jsx)

**Section sources**
- [AIInsightsPanel.jsx](file://frontend/src/components/AIInsightsPanel.jsx)

### STIL AI Pattern Anomaly Scoring System
The STIL anomaly scoring system processes:
- Pattern vectors and scan channels to compute anomaly scores.
- Localized failure aggregations per pattern.
- Statistical significance derived from historical distributions.

```mermaid
flowchart TD
Start(["Load STIL Data"]) --> Vectors["Parse STIL Vectors"]
Vectors --> Channels["Parse Scan Channels"]
Channels --> Compute["Compute Anomaly Scores"]
Compute --> Localized["Aggregate Localized Failures"]
Localized --> Stats["Compute Statistical Significance"]
Stats --> Output["Output STIL Pattern Summary"]
```

**Diagram sources**
- [stil_ai_pattern_summary.csv](file://dashboard_data/stil_ai_pattern_summary.csv)
- [stil_vectors.csv](file://dashboard_data/stil_vectors.csv)
- [stil_scan_channels.csv](file://dashboard_data/stil_scan_channels.csv)
- [stil_localized_failures.csv](file://dashboard_data/stil_localized_failures.csv)

**Section sources**
- [stil_ai_pattern_summary.csv](file://dashboard_data/stil_ai_pattern_summary.csv)
- [stil_vectors.csv](file://dashboard_data/stil_vectors.csv)
- [stil_scan_channels.csv](file://dashboard_data/stil_scan_channels.csv)
- [stil_localized_failures.csv](file://dashboard_data/stil_localized_failures.csv)

### WGL Anomaly Detection Algorithms
The WGL anomaly detection pipeline:
- Processes WGL pattern summaries to identify deviations.
- Applies threshold configurations and priority scoring.
- Generates enriched failure records with correlation metadata.

```mermaid
flowchart TD
StartW(["Load WGL Data"]) --> Patterns["Parse WGL Patterns"]
Patterns --> Threshold["Apply Threshold Configurations"]
Threshold --> Priority["Compute Priority Scores"]
Priority --> Enrich["Enrich Failure Records"]
Enrich --> OutputW["Output WGL Pattern Summary"]
```

**Diagram sources**
- [wgl_ai_pattern_summary.csv](file://dashboard_data/wgl_ai_pattern_summary.csv)
- [ai_enriched_failures.csv](file://dashboard_data/ai_enriched_failures.csv)

**Section sources**
- [wgl_ai_pattern_summary.csv](file://dashboard_data/wgl_ai_pattern_summary.csv)
- [ai_enriched_failures.csv](file://dashboard_data/ai_enriched_failures.csv)

### AI Enriched Failure Record Visualization
Visualization components:
- DataTable.jsx: Renders tabular views of enriched failures with filtering and sorting.
- MetricCard.jsx: Displays key metrics such as total anomalies, priority counts, and significance rates.
- LoadingSkeleton.jsx: Provides skeleton loaders during data fetch.
- GlassCard.jsx: Encapsulates insights in glass-morphism cards for readability.

```mermaid
classDiagram
class DataTable {
+props : data, columns
+render()
+applyFilters()
+sortByColumn()
}
class MetricCard {
+props : value, label, icon
+render()
}
class LoadingSkeleton {
+render()
}
class GlassCard {
+props : children
+render()
}
DataTable --> GlassCard : "wraps"
MetricCard --> GlassCard : "wraps"
LoadingSkeleton --> GlassCard : "wraps"
```

**Diagram sources**
- [DataTable.jsx](file://frontend/src/components/Layout/DataTable.jsx)
- [MetricCard.jsx](file://frontend/src/components/Layout/MetricCard.jsx)
- [LoadingSkeleton.jsx](file://frontend/src/components/Layout/LoadingSkeleton.jsx)
- [GlassCard.jsx](file://frontend/src/components/Layout/GlassCard.jsx)

**Section sources**
- [DataTable.jsx](file://frontend/src/components/Layout/DataTable.jsx)
- [MetricCard.jsx](file://frontend/src/components/Layout/MetricCard.jsx)
- [LoadingSkeleton.jsx](file://frontend/src/components/Layout/LoadingSkeleton.jsx)
- [GlassCard.jsx](file://frontend/src/components/Layout/GlassCard.jsx)

### Statistical Significance Analysis Methods
Statistical significance is computed using:
- Historical distributions from pattern summaries.
- Z-scores or percentile-based methods to flag significant anomalies.
- Confidence intervals applied to anomaly thresholds.

Integration points:
- STIL localized failures and vectors inform significance calculations.
- WGL patterns leverage similar statistical methods for deviation detection.

**Section sources**
- [stil_localized_failures.csv](file://dashboard_data/stil_localized_failures.csv)
- [stil_ai_pattern_summary.csv](file://dashboard_data/stil_ai_pattern_summary.csv)
- [wgl_ai_pattern_summary.csv](file://dashboard_data/wgl_ai_pattern_summary.csv)

### Anomaly Threshold Configuration and Priority Scoring
Threshold configuration:
- Configurable thresholds for STIL and WGL anomalies.
- Dynamic adjustment based on historical baselines and current distributions.

Priority scoring:
- Multi-factor scoring combining anomaly strength, statistical significance, and domain impact.
- Categorization into priority tiers for triage workflows.

**Section sources**
- [stil_ai_pattern_summary.csv](file://dashboard_data/stil_ai_pattern_summary.csv)
- [wgl_ai_pattern_summary.csv](file://dashboard_data/wgl_ai_pattern_summary.csv)
- [ai_enriched_failures.csv](file://dashboard_data/ai_enriched_failures.csv)

### AI Model Summary Display
Model summary data:
- Aggregated model performance metrics and coverage.
- Parser capability summaries and input file characteristics.

Rendering:
- MetricCard.jsx displays key model metrics.
- GlassCard.jsx groups related metrics for clarity.

**Section sources**
- [ai_model_summary.csv](file://dashboard_data/ai_model_summary.csv)
- [parser_capability_summary.csv](file://dashboard_data/parser_capability_summary.csv)
- [input_file_summary.csv](file://dashboard_data/input_file_summary.csv)
- [MetricCard.jsx](file://frontend/src/components/Layout/MetricCard.jsx)
- [GlassCard.jsx](file://frontend/src/components/Layout/GlassCard.jsx)

### Enriched Failure Data Integration
Enriched failure records:
- Combined failure data with anomaly scores, thresholds, and priority.
- Cross-domain correlation metadata for design-to-design insights.

Integration points:
- CSV datasets loaded by the backend and consumed by the frontend.
- UI components render enriched failures with drill-down capabilities.

**Section sources**
- [ai_enriched_failures.csv](file://dashboard_data/ai_enriched_failures.csv)
- [spf_localized_failures.csv](file://dashboard_data/spf_localized_failures.csv)
- [spf_chains.csv](file://dashboard_data/spf_chains.csv)
- [spf_flops.csv](file://dashboard_data/spf_flops.csv)

### Cross-Domain Correlation Analysis
Cross-domain analysis:
- Compares anomalies across designs to identify recurring patterns.
- Generates cross-design recommendations for remediation.

Datasets:
- ai_recommendation_cross_design.csv for cross-domain insights.
- ai_recommendation_same_design.csv for same-design recommendations.

**Section sources**
- [ai_recommendation_cross_design.csv](file://dashboard_data/ai_recommendation_cross_design.csv)
- [ai_recommendation_same_design.csv](file://dashboard_data/ai_recommendation_same_design.csv)
- [final_recommendation_summary.csv](file://dashboard_data/final_recommendation_summary.csv)

### Component State Management
State management patterns:
- useApiData.js centralizes data fetching and caching logic.
- AIAnomalyIntelligence.jsx maintains page-level state for datasets, filters, and UI flags.
- useAnimatedCounter.js handles animated numeric displays for metrics.

```mermaid
stateDiagram-v2
[*] --> Idle
Idle --> Loading : "fetchData()"
Loading --> Ready : "dataReceived"
Ready --> Filtering : "applyFilters()"
Filtering --> Ready : "filtersUpdated"
Ready --> Investigating : "selectRecord()"
Investigating --> Ready : "backToDashboard"
```

**Diagram sources**
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [AIAnomalyIntelligence.jsx](file://frontend/src/pages/AIAnomalyIntelligence.jsx)
- [useAnimatedCounter.js](file://frontend/src/hooks/useAnimatedCounter.js)

**Section sources**
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [AIAnomalyIntelligence.jsx](file://frontend/src/pages/AIAnomalyIntelligence.jsx)
- [useAnimatedCounter.js](file://frontend/src/hooks/useAnimatedCounter.js)

### User Interaction Patterns for Investigation Scenarios
Investigation workflows:
- Filter anomalies by threshold and priority.
- Drill down into enriched failure records for root cause analysis.
- Compare cross-domain recommendations to prioritize remediation actions.

UI affordances:
- DataTable.jsx supports filtering and sorting.
- AIInsightsPanel.jsx provides quick access to recommendations and significance indicators.

**Section sources**
- [DataTable.jsx](file://frontend/src/components/Layout/DataTable.jsx)
- [AIInsightsPanel.jsx](file://frontend/src/components/AIInsightsPanel.jsx)

### Integration with Privacy Enforcement Systems
Privacy enforcement:
- Controls visibility of sensitive data based on user permissions.
- Masks or excludes data points that violate privacy policies.
- Integrates with backend authorization to restrict access to datasets.

Implementation points:
- Backend routes enforce access control.
- Frontend components conditionally render data based on permissions.

**Section sources**
- [api.py](file://api.py)
- [app.py](file://app.py)

## Dependency Analysis
The AI Anomaly Intelligence page exhibits strong cohesion within its presentation and data access layers, with clear separation of concerns between UI components, hooks, and backend services.

```mermaid
graph TB
Page["AIAnomalyIntelligence.jsx"] --> Insights["AIInsightsPanel.jsx"]
Page --> DataComp["DataTable.jsx"]
Page --> Metrics["MetricCard.jsx"]
Page --> Loader["LoadingSkeleton.jsx"]
Page --> Glass["GlassCard.jsx"]
Page --> Hooks["useApiData.js<br/>useAnimatedCounter.js"]
Hooks --> API["index.js"]
API --> Endpoints["endpoints.js"]
API --> Flask["api.py"]
Flask --> CSVs["dashboard_data/*.csv"]
```

**Diagram sources**
- [AIAnomalyIntelligence.jsx](file://frontend/src/pages/AIAnomalyIntelligence.jsx)
- [AIInsightsPanel.jsx](file://frontend/src/components/AIInsightsPanel.jsx)
- [DataTable.jsx](file://frontend/src/components/Layout/DataTable.jsx)
- [MetricCard.jsx](file://frontend/src/components/Layout/MetricCard.jsx)
- [LoadingSkeleton.jsx](file://frontend/src/components/Layout/LoadingSkeleton.jsx)
- [GlassCard.jsx](file://frontend/src/components/Layout/GlassCard.jsx)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [useAnimatedCounter.js](file://frontend/src/hooks/useAnimatedCounter.js)
- [index.js](file://frontend/src/api/index.js)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [api.py](file://api.py)
- [ai_enriched_failures.csv](file://dashboard_data/ai_enriched_failures.csv)

**Section sources**
- [AIAnomalyIntelligence.jsx](file://frontend/src/pages/AIAnomalyIntelligence.jsx)
- [AIInsightsPanel.jsx](file://frontend/src/components/AIInsightsPanel.jsx)
- [DataTable.jsx](file://frontend/src/components/Layout/DataTable.jsx)
- [MetricCard.jsx](file://frontend/src/components/Layout/MetricCard.jsx)
- [LoadingSkeleton.jsx](file://frontend/src/components/Layout/LoadingSkeleton.jsx)
- [GlassCard.jsx](file://frontend/src/components/Layout/GlassCard.jsx)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [useAnimatedCounter.js](file://frontend/src/hooks/useAnimatedCounter.js)
- [index.js](file://frontend/src/api/index.js)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [api.py](file://api.py)

## Performance Considerations
- Data fetching: Use caching and pagination for large CSV datasets to minimize load times.
- Rendering: Virtualize large tables and lazy-load heavy components to improve responsiveness.
- Animations: Limit animated counters to essential metrics to avoid jank.
- Backend: Optimize CSV parsing and aggregation to reduce latency on initial load.

## Troubleshooting Guide
Common issues and resolutions:
- Data not loading: Verify API endpoints and CSV file availability.
- Empty panels: Check dataset completeness and column mappings.
- Performance bottlenecks: Implement data chunking and background processing.
- Privacy violations: Confirm backend authorization and frontend masking logic.

**Section sources**
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [api.py](file://api.py)
- [app.py](file://app.py)

## Conclusion
The AI Anomaly Intelligence page provides a comprehensive, privacy-aware platform for detecting, scoring, and investigating anomalies across STIL and WGL domains. Its modular architecture enables scalable enhancements for statistical methods, threshold tuning, and cross-domain correlation analysis, while maintaining a robust user experience through efficient state management and visualization components.

## Appendices
- Backend API endpoints and CSV datasets are defined and served by the Flask application.
- Frontend components leverage reusable UI primitives for consistent rendering and interaction patterns.