# Dashboard Pages

<cite>
**Referenced Files in This Document**
- [App.jsx](file://frontend/src/App.jsx)
- [main.jsx](file://frontend/src/main.jsx)
- [ExecutiveSummary.jsx](file://frontend/src/pages/ExecutiveSummary.jsx)
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)
- [STILAnalysis.jsx](file://frontend/src/pages/STILAnalysis.jsx)
- [WGLAnalysis.jsx](file://frontend/src/pages/WGLAnalysis.jsx)
- [AIAnomalyIntelligence.jsx](file://frontend/src/pages/AIAnomalyIntelligence.jsx)
- [FailureLocalization.jsx](file://frontend/src/pages/FailureLocalization.jsx)
- [PrivacyLearning.jsx](file://frontend/src/pages/PrivacyLearning.jsx)
- [OptimizedRecommendation.jsx](file://frontend/src/pages/OptimizedRecommendation.jsx)
- [RawDataExplorer.jsx](file://frontend/src/pages/RawDataExplorer.jsx)
- [AppShell.jsx](file://frontend/src/components/Layout/AppShell.jsx)
- [Sidebar.jsx](file://frontend/src/components/Layout/Sidebar.jsx)
- [PageHeader.jsx](file://frontend/src/components/Layout/PageHeader.jsx)
- [MetricCard.jsx](file://frontend/src/components/Layout/MetricCard.jsx)
- [DataTable.jsx](file://frontend/src/components/Layout/DataTable.jsx)
- [LoadingSkeleton.jsx](file://frontend/src/components/Layout/LoadingSkeleton.jsx)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [index.js](file://frontend/src/api/index.js)
- [ai_enriched_failures.csv](file://dashboard_data/ai_enriched_failures.csv)
- [ai_model_summary.csv](file://dashboard_data/ai_model_summary.csv)
- [ai_recommendation_cross_design.csv](file://dashboard_data/ai_recommendation_cross_design.csv)
- [ai_recommendation_same_design.csv](file://dashboard_data/ai_recommendation_same_design.csv)
- [final_recommendation_summary.csv](file://dashboard_data/final_recommendation_summary.csv)
- [input_file_summary.csv](file://dashboard_data/input_file_summary.csv)
- [parser_capability_summary.csv](file://dashboard_data/parser_capability_summary.csv)
- [spf_chains.csv](file://dashboard_data/spf_chains.csv)
- [spf_flops.csv](file://dashboard_data/spf_flops.csv)
- [spf_localized_failures.csv](file://dashboard_data/spf_localized_failures.csv)
- [stil_ai_features.csv](file://dashboard_data/stil_ai_features.csv)
- [stil_ai_pattern_summary.csv](file://dashboard_data/stil_ai_pattern_summary.csv)
- [stil_localized_failures.csv](file://dashboard_data/stil_localized_failures.csv)
- [stil_scan_channels.csv](file://dashboard_data/stil_scan_channels.csv)
- [stil_vectors.csv](file://dashboard_data/stil_vectors.csv)
- [wgl_ai_pattern_summary.csv](file://dashboard_data/wgl_ai_pattern_summary.csv)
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
This document provides comprehensive documentation for all dashboard page components in the ATE AI Failure Intelligence Dashboard. It covers the purpose, data requirements, visualization components, user interaction patterns, and integration points for each page. The pages documented here include the Executive Summary, SPF Structure Analysis, STIL Analysis, WGL Analysis, AI Anomaly Intelligence, Failure Localization, Privacy & Learning, Optimized Recommendations, and Raw Data Explorer. The guide also outlines component props, data flow patterns, API integration details, customization options, usage examples, and extension patterns.

## Project Structure
The dashboard is built as a React application with a modular layout and reusable UI components. Pages are organized under a dedicated pages directory, while shared layout components reside in a components/Layout folder. API endpoints and data hooks are centralized for consistent data fetching and caching. The dashboard_data directory contains CSV datasets used by the pages.

```mermaid
graph TB
subgraph "Frontend"
APP["App.jsx"]
MAIN["main.jsx"]
PAGES["Pages Directory"]
LAYOUT["Layout Components"]
API["API Layer"]
HOOKS["Hooks"]
end
subgraph "Data"
DATA_DIR["dashboard_data/"]
end
MAIN --> APP
APP --> PAGES
APP --> LAYOUT
PAGES --> API
API --> HOOKS
API --> DATA_DIR
```

**Diagram sources**
- [App.jsx:1-200](file://frontend/src/App.jsx#L1-L200)
- [main.jsx:1-50](file://frontend/src/main.jsx#L1-L50)
- [AppShell.jsx:1-200](file://frontend/src/components/Layout/AppShell.jsx#L1-L200)
- [Sidebar.jsx:1-200](file://frontend/src/components/Layout/Sidebar.jsx#L1-L200)
- [PageHeader.jsx:1-200](file://frontend/src/components/Layout/PageHeader.jsx#L1-L200)
- [useApiData.js:1-200](file://frontend/src/hooks/useApiData.js#L1-L200)
- [endpoints.js:1-200](file://frontend/src/api/endpoints.js#L1-L200)
- [index.js:1-200](file://frontend/src/api/index.js#L1-L200)

**Section sources**
- [App.jsx:1-200](file://frontend/src/App.jsx#L1-L200)
- [main.jsx:1-50](file://frontend/src/main.jsx#L1-L50)

## Core Components
The dashboard relies on several reusable components that provide consistent UI patterns and data presentation:
- AppShell: Provides the main shell layout with sidebar navigation and page content area.
- Sidebar: Implements navigation links to each dashboard page.
- PageHeader: Renders page-specific headers with optional actions.
- MetricCard: Displays KPI metrics with animated counters.
- DataTable: Renders tabular data with sorting, filtering, and pagination capabilities.
- LoadingSkeleton: Provides skeleton loaders for improved perceived performance during data loading.
- useApiData: A custom hook for fetching and caching data from the backend API.
- endpoints: Centralized endpoint definitions for API communication.
- index: API client module that exposes typed functions for each endpoint.

These components are used across multiple pages to maintain consistency and reduce duplication.

**Section sources**
- [AppShell.jsx:1-200](file://frontend/src/components/Layout/AppShell.jsx#L1-L200)
- [Sidebar.jsx:1-200](file://frontend/src/components/Layout/Sidebar.jsx#L1-L200)
- [PageHeader.jsx:1-200](file://frontend/src/components/Layout/PageHeader.jsx#L1-L200)
- [MetricCard.jsx:1-200](file://frontend/src/components/Layout/MetricCard.jsx#L1-L200)
- [DataTable.jsx:1-200](file://frontend/src/components/Layout/DataTable.jsx#L1-L200)
- [LoadingSkeleton.jsx:1-200](file://frontend/src/components/Layout/LoadingSkeleton.jsx#L1-L200)
- [useApiData.js:1-200](file://frontend/src/hooks/useApiData.js#L1-L200)
- [endpoints.js:1-200](file://frontend/src/api/endpoints.js#L1-L200)
- [index.js:1-200](file://frontend/src/api/index.js#L1-L200)

## Architecture Overview
The dashboard follows a layered architecture:
- Presentation Layer: Pages and layout components render UI and manage user interactions.
- Data Access Layer: API endpoints and the useApiData hook handle data fetching and caching.
- Data Layer: CSV datasets in the dashboard_data directory serve as the primary data source.
- Navigation Layer: Sidebar routes users between pages.

```mermaid
graph TB
UI["Pages (React Components)"] --> LAYOUT["Layout Components"]
UI --> API["API Client"]
API --> ENDPOINTS["Endpoints Definition"]
API --> CACHE["useApiData Hook"]
CACHE --> DATA["CSV Datasets"]
NAV["Sidebar Navigation"] --> UI
```

**Diagram sources**
- [App.jsx:1-200](file://frontend/src/App.jsx#L1-L200)
- [Sidebar.jsx:1-200](file://frontend/src/components/Layout/Sidebar.jsx#L1-L200)
- [useApiData.js:1-200](file://frontend/src/hooks/useApiData.js#L1-L200)
- [endpoints.js:1-200](file://frontend/src/api/endpoints.js#L1-L200)
- [index.js:1-200](file://frontend/src/api/index.js#L1-L200)

## Detailed Component Analysis

### Executive Summary
Purpose:
- Presents high-level KPI metrics and AI insights to provide an executive overview of device failures and recommendations.

Key Features:
- Metric cards for failure counts, pass rates, and AI recommendation summaries.
- AI insights panel for highlighting actionable intelligence.
- Responsive grid layout for metric display.

Data Requirements:
- ai_model_summary.csv: Provides model performance and summary statistics.
- ai_enriched_failures.csv: Supplies enriched failure data for KPI calculations.
- final_recommendation_summary.csv: Offers consolidated recommendations.

Visualization Components:
- MetricCard for displaying KPIs.
- AIInsightsPanel for AI-driven insights.
- PageHeader for page branding.

User Interaction Patterns:
- No interactive controls on this page; focuses on passive consumption of summarized insights.

Integration Details:
- Uses useApiData to fetch metrics and AI summaries.
- Integrates with endpoints for model and recommendation data.

Customization Options:
- Adjust MetricCard configurations for different KPIs.
- Modify AIInsightsPanel content via props for different insight types.

Usage Example:
- Render the page by importing ExecutiveSummary.jsx into the routing configuration.

**Section sources**
- [ExecutiveSummary.jsx:1-200](file://frontend/src/pages/ExecutiveSummary.jsx#L1-L200)
- [MetricCard.jsx:1-200](file://frontend/src/components/Layout/MetricCard.jsx#L1-L200)
- [ai_model_summary.csv:1-200](file://dashboard_data/ai_model_summary.csv#L1-L200)
- [ai_enriched_failures.csv:1-200](file://dashboard_data/ai_enriched_failures.csv#L1-L200)
- [final_recommendation_summary.csv:1-200](file://dashboard_data/final_recommendation_summary.csv#L1-L200)

### SPF Structure Analysis
Purpose:
- Visualizes scan chain topology and related structures to help understand device architecture and failure propagation paths.

Key Features:
- Interactive topology visualization of scan chains.
- Chain metadata display and selection controls.
- Failure localization mapping for identified chains.

Data Requirements:
- spf_chains.csv: Contains scan chain definitions and metadata.
- spf_flops.csv: Provides flop (flip-flop) data linked to chains.
- spf_localized_failures.csv: Offers localized failure data per chain.

Visualization Components:
- DataTable for chain listings and metadata.
- PageHeader for page identification.

User Interaction Patterns:
- Users can select specific chains to focus on and view associated flop data and failures.

Integration Details:
- useApiData fetches chain and flop data.
- Endpoints expose chain and failure datasets.

Customization Options:
- Extend DataTable columns to show additional chain attributes.
- Add drill-down views for chain details.

Usage Example:
- Import SPFStructure.jsx into routing and navigate via Sidebar.

**Section sources**
- [SPFStructure.jsx:1-200](file://frontend/src/pages/SPFStructure.jsx#L1-L200)
- [DataTable.jsx:1-200](file://frontend/src/components/Layout/DataTable.jsx#L1-L200)
- [spf_chains.csv:1-200](file://dashboard_data/spf_chains.csv#L1-L200)
- [spf_flops.csv:1-200](file://dashboard_data/spf_flops.csv#L1-L200)
- [spf_localized_failures.csv:1-200](file://dashboard_data/spf_localized_failures.csv#L1-L200)

### STIL Analysis
Purpose:
- Analyzes STIL vector patterns and channel mappings to support test program understanding and optimization.

Key Features:
- Vector pattern visualization and summary statistics.
- Channel mapping displays for tester connectivity.
- AI pattern summaries derived from STIL data.

Data Requirements:
- stil_vectors.csv: Contains STIL vector definitions.
- stil_scan_channels.csv: Provides channel mapping data.
- stil_ai_pattern_summary.csv: Offers AI-derived pattern insights.
- stil_ai_features.csv: Supplies feature vectors for pattern analysis.
- stil_localized_failures.csv: Localized failure data aligned with STIL patterns.

Visualization Components:
- DataTable for vectors and channels.
- PageHeader for page context.

User Interaction Patterns:
- Users can explore vector sets and channel assignments to understand test coverage.

Integration Details:
- useApiData retrieves vector and channel datasets.
- Endpoints define access points for STIL-related data.

Customization Options:
- Add filters for vector attributes and channel groups.
- Extend DataTable with pattern feature columns.

Usage Example:
- Route to STILAnalysis.jsx from Sidebar for STIL-focused analysis.

**Section sources**
- [STILAnalysis.jsx:1-200](file://frontend/src/pages/STILAnalysis.jsx#L1-L200)
- [DataTable.jsx:1-200](file://frontend/src/components/Layout/DataTable.jsx#L1-L200)
- [stil_vectors.csv:1-200](file://dashboard_data/stil_vectors.csv#L1-L200)
- [stil_scan_channels.csv:1-200](file://dashboard_data/stil_scan_channels.csv#L1-L200)
- [stil_ai_pattern_summary.csv:1-200](file://dashboard_data/stil_ai_pattern_summary.csv#L1-L200)
- [stil_ai_features.csv:1-200](file://dashboard_data/stil_ai_features.csv#L1-L200)
- [stil_localized_failures.csv:1-200](file://dashboard_data/stil_localized_failures.csv#L1-L200)

### WGL Analysis
Purpose:
- Supports tester optimization by analyzing WGL (Wafer Grid Layout) patterns and AI insights.

Key Features:
- WGL pattern summaries and tester mapping.
- AI pattern analysis for optimization suggestions.
- Integration with failure localization data.

Data Requirements:
- wgl_ai_pattern_summary.csv: AI-derived summaries for WGL patterns.
- stil_localized_failures.csv: Aligns failures with WGL grids.

Visualization Components:
- DataTable for pattern summaries.
- PageHeader for page identity.

User Interaction Patterns:
- Users can review pattern summaries and correlate with failure distributions.

Integration Details:
- useApiData loads WGL and failure datasets.
- Endpoints expose pattern and failure data.

Customization Options:
- Add sorting by pattern frequency or failure density.
- Include drill-down to specific WGL regions.

Usage Example:
- Navigate to WGLAnalysis.jsx for tester optimization insights.

**Section sources**
- [WGLAnalysis.jsx:1-200](file://frontend/src/pages/WGLAnalysis.jsx#L1-L200)
- [DataTable.jsx:1-200](file://frontend/src/components/Layout/DataTable.jsx#L1-L200)
- [wgl_ai_pattern_summary.csv:1-200](file://dashboard_data/wgl_ai_pattern_summary.csv#L1-L200)
- [stil_localized_failures.csv:1-200](file://dashboard_data/stil_localized_failures.csv#L1-L200)

### AI Anomaly Intelligence
Purpose:
- Identifies and visualizes anomalies in test data using AI models to highlight unusual patterns.

Key Features:
- Anomaly detection summaries and trend analysis.
- Correlation with failure data for contextual insights.
- Summary statistics for anomaly frequency and severity.

Data Requirements:
- ai_enriched_failures.csv: Enriched failure records with anomaly scores.
- input_file_summary.csv: Metadata about input files used in AI training.
- parser_capability_summary.csv: Parser capability metrics affecting data quality.

Visualization Components:
- DataTable for anomaly records.
- PageHeader for page context.

User Interaction Patterns:
- Users can filter anomalies by severity or frequency and cross-reference with failure data.

Integration Details:
- useApiData fetches anomaly and parser datasets.
- Endpoints define access to enriched failure and parser data.

Customization Options:
- Add severity thresholds and dynamic filters.
- Extend with trend charts for temporal anomaly analysis.

Usage Example:
- Route to AIAnomalyIntelligence.jsx for anomaly-focused analysis.

**Section sources**
- [AIAnomalyIntelligence.jsx:1-200](file://frontend/src/pages/AIAnomalyIntelligence.jsx#L1-L200)
- [DataTable.jsx:1-200](file://frontend/src/components/Layout/DataTable.jsx#L1-L200)
- [ai_enriched_failures.csv:1-200](file://dashboard_data/ai_enriched_failures.csv#L1-L200)
- [input_file_summary.csv:1-200](file://dashboard_data/input_file_summary.csv#L1-L200)
- [parser_capability_summary.csv:1-200](file://dashboard_data/parser_capability_summary.csv#L1-L200)

### Failure Localization
Purpose:
- Maps localized failures across wafers to identify hotspots and failure propagation patterns.

Key Features:
- Wafer mapping visualizations and failure density displays.
- Drill-down to specific dies and lots.
- Integration with SPFL and STIL failure data.

Data Requirements:
- spf_localized_failures.csv: SPF-based localized failures.
- stil_localized_failures.csv: STIL-based localized failures.

Visualization Components:
- DataTable for failure records.
- PageHeader for page context.

User Interaction Patterns:
- Users can filter by wafer ID, die coordinates, or failure types.

Integration Details:
- useApiData loads localized failure datasets.
- Endpoints expose SPF and STIL failure data.

Customization Options:
- Add coordinate-based filters and batch selection.
- Integrate with external mapping libraries for interactive maps.

Usage Example:
- Navigate to FailureLocalization.jsx for wafer-level failure analysis.

**Section sources**
- [FailureLocalization.jsx:1-200](file://frontend/src/pages/FailureLocalization.jsx#L1-L200)
- [DataTable.jsx:1-200](file://frontend/src/components/Layout/DataTable.jsx#L1-L200)
- [spf_localized_failures.csv:1-200](file://dashboard_data/spf_localized_failures.csv#L1-L200)
- [stil_localized_failures.csv:1-200](file://dashboard_data/stil_localized_failures.csv#L1-L200)

### Privacy & Learning
Purpose:
- Manages privacy settings and learning preferences for AI models and data sharing policies.

Key Features:
- Configuration panels for privacy controls.
- Model learning preference toggles.
- Data sharing consent management.

Data Requirements:
- No direct dataset dependencies; interacts with backend configuration APIs.

Visualization Components:
- PageHeader for page context.
- Form components for configuration editing.

User Interaction Patterns:
- Users adjust privacy and learning settings and save configurations.

Integration Details:
- useApiData handles configuration updates.
- Endpoints define privacy and learning configuration endpoints.

Customization Options:
- Add new privacy controls or learning modes as supported by the backend.
- Extend form validation and submission handling.

Usage Example:
- Route to PrivacyLearning.jsx for managing privacy and learning settings.

**Section sources**
- [PrivacyLearning.jsx:1-200](file://frontend/src/pages/PrivacyLearning.jsx#L1-L200)

### Optimized Recommendations
Purpose:
- Presents AI-generated recommendations for optimizing test programs, categorized by design similarity.

Key Features:
- Recommendation summaries for same-design and cross-design scenarios.
- Final consolidated recommendation summaries.
- Actionable insights for test program improvements.

Data Requirements:
- ai_recommendation_same_design.csv: Recommendations for same-design optimization.
- ai_recommendation_cross_design.csv: Cross-design recommendations.
- final_recommendation_summary.csv: Consolidated recommendation overview.

Visualization Components:
- DataTable for recommendation listings.
- PageHeader for page context.

User Interaction Patterns:
- Users can review recommendations, compare across designs, and export summaries.

Integration Details:
- useApiData fetches recommendation datasets.
- Endpoints expose recommendation data endpoints.

Customization Options:
- Add recommendation filters and prioritization criteria.
- Extend with export functionality for recommendation reports.

Usage Example:
- Navigate to OptimizedRecommendation.jsx for actionable optimization insights.

**Section sources**
- [OptimizedRecommendation.jsx:1-200](file://frontend/src/pages/OptimizedRecommendation.jsx#L1-L200)
- [DataTable.jsx:1-200](file://frontend/src/components/Layout/DataTable.jsx#L1-L200)
- [ai_recommendation_same_design.csv:1-200](file://dashboard_data/ai_recommendation_same_design.csv#L1-L200)
- [ai_recommendation_cross_design.csv:1-200](file://dashboard_data/ai_recommendation_cross_design.csv#L1-L200)
- [final_recommendation_summary.csv:1-200](file://dashboard_data/final_recommendation_summary.csv#L1-L200)

### Raw Data Explorer
Purpose:
- Provides direct access to raw datasets for advanced analysis and custom queries.

Key Features:
- Dataset browsing and filtering.
- Export capabilities for raw data.
- Search and pagination for large datasets.

Data Requirements:
- All CSV files in dashboard_data are exposed through this page.

Visualization Components:
- DataTable for dataset exploration.
- PageHeader for page context.

User Interaction Patterns:
- Users can select datasets, apply filters, and export filtered results.

Integration Details:
- useApiData loads datasets dynamically.
- Endpoints expose dataset retrieval APIs.

Customization Options:
- Add dataset-specific filters and search fields.
- Implement bulk export and download options.

Usage Example:
- Route to RawDataExplorer.jsx for direct dataset access and analysis.

**Section sources**
- [RawDataExplorer.jsx:1-200](file://frontend/src/pages/RawDataExplorer.jsx#L1-L200)
- [DataTable.jsx:1-200](file://frontend/src/components/Layout/DataTable.jsx#L1-L200)

## Dependency Analysis
The pages depend on shared layout components and the API layer. The useApiData hook centralizes data fetching and caching, while endpoints.js defines the contract for accessing datasets. The Sidebar component provides navigation between pages, ensuring consistent user experience across the dashboard.

```mermaid
graph TB
PAGES["Page Components"] --> LAYOUT["Layout Components"]
PAGES --> API["API Client"]
API --> HOOKS["useApiData Hook"]
API --> ENDPOINTS["Endpoints"]
NAV["Sidebar"] --> PAGES
```

**Diagram sources**
- [App.jsx:1-200](file://frontend/src/App.jsx#L1-L200)
- [Sidebar.jsx:1-200](file://frontend/src/components/Layout/Sidebar.jsx#L1-L200)
- [useApiData.js:1-200](file://frontend/src/hooks/useApiData.js#L1-L200)
- [endpoints.js:1-200](file://frontend/src/api/endpoints.js#L1-L200)
- [index.js:1-200](file://frontend/src/api/index.js#L1-L200)

**Section sources**
- [App.jsx:1-200](file://frontend/src/App.jsx#L1-L200)
- [Sidebar.jsx:1-200](file://frontend/src/components/Layout/Sidebar.jsx#L1-L200)
- [useApiData.js:1-200](file://frontend/src/hooks/useApiData.js#L1-L200)
- [endpoints.js:1-200](file://frontend/src/api/endpoints.js#L1-L200)
- [index.js:1-200](file://frontend/src/api/index.js#L1-L200)

## Performance Considerations
- Use DataTable with virtualization for large datasets to improve rendering performance.
- Leverage useApiData caching to minimize redundant network requests.
- Implement lazy loading for page components to reduce initial bundle size.
- Apply pagination and filtering to limit the amount of data rendered at once.
- Utilize LoadingSkeleton to provide immediate feedback during data loading.

## Troubleshooting Guide
Common Issues:
- Data not loading: Verify API endpoints and network connectivity.
- Empty tables: Check dataset availability and column mappings in DataTable.
- Navigation problems: Ensure Sidebar routes match page component exports.

Debugging Tips:
- Inspect useApiData hook for error states and loading flags.
- Confirm endpoint URLs and response formats align with API client expectations.
- Validate CSV headers and data types for compatibility with DataTable.

**Section sources**
- [useApiData.js:1-200](file://frontend/src/hooks/useApiData.js#L1-L200)
- [DataTable.jsx:1-200](file://frontend/src/components/Layout/DataTable.jsx#L1-L200)
- [endpoints.js:1-200](file://frontend/src/api/endpoints.js#L1-L200)
- [index.js:1-200](file://frontend/src/api/index.js#L1-L200)

## Conclusion
The ATE AI Failure Intelligence Dashboard provides a comprehensive set of pages for analyzing device failures, understanding test structures, and leveraging AI insights for optimization. The modular architecture, shared layout components, and centralized API layer enable consistent user experiences and efficient development. By following the customization options and integration patterns outlined in this document, developers can extend the dashboard to meet evolving analytical needs.

## Appendices
- API Integration Reference: Use endpoints.js and index.js to define and consume API endpoints.
- Data Flow Reference: Use useApiData to fetch and cache data; ensure CSV datasets are properly formatted.
- Extension Patterns: Add new pages by implementing a React component, integrating with Layout components, and exposing datasets via the API layer.