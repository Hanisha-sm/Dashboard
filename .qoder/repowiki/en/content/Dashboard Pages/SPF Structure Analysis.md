# SPF Structure Analysis

<cite>
**Referenced Files in This Document**
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [spf_chains.csv](file://dashboard_data/spf_chains.csv)
- [spf_flops.csv](file://dashboard_data/spf_flops.csv)
- [App.jsx](file://frontend/src/App.jsx)
- [DataTable.jsx](file://frontend/src/components/Layout/DataTable.jsx)
- [GlassCard.jsx](file://frontend/src/components/Layout/GlassCard.jsx)
- [LoadingSkeleton.jsx](file://frontend/src/components/Layout/LoadingSkeleton.jsx)
- [MetricCard.jsx](file://frontend/src/components/Layout/MetricCard.jsx)
- [PageHeader.jsx](file://frontend/src/components/Layout/PageHeader.jsx)
- [Sidebar.jsx](file://frontend/src/components/Layout/Sidebar.jsx)
- [TopBar.jsx](file://frontend/src/components/Layout/TopBar.jsx)
- [BackgroundEffect.jsx](file://frontend/src/components/Layout/BackgroundEffect.jsx)
- [AIInsightsPanel.jsx](file://frontend/src/components/AIInsightsPanel.jsx)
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
This document describes the SPF Structure Analysis page, focusing on the scan chain topology visualization system, flop distribution analysis, chain imbalance calculations, SVG chain diagrams, interactive selection mechanisms, and the transformation pipeline from CSV data to visual representations. It also covers chain sorting and grouping logic, performance optimizations for large scan chain networks, component integration patterns, user interaction workflows, and customization options for different chain architectures.

## Project Structure
The SPF Structure Analysis page is implemented as a React component integrated into the application shell. Data is sourced from CSV files under the dashboard_data directory and consumed via API endpoints and a reusable data hook. The UI leverages shared layout components for cards, tables, loading states, and insights panels.

```mermaid
graph TB
App["App.jsx"] --> Page["SPFStructure.jsx"]
Page --> Endpoints["endpoints.js"]
Page --> Hook["useApiData.js"]
Page --> ChainsCSV["spf_chains.csv"]
Page --> FlopsCSV["spf_flops.csv"]
Page --> Components["Layout Components<br/>DataTable.jsx, GlassCard.jsx,<br/>LoadingSkeleton.jsx, MetricCard.jsx,<br/>PageHeader.jsx, Sidebar.jsx,<br/>TopBar.jsx, BackgroundEffect.jsx"]
Page --> Insights["AIInsightsPanel.jsx"]
```

**Diagram sources**
- [App.jsx](file://frontend/src/App.jsx)
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [spf_chains.csv](file://dashboard_data/spf_chains.csv)
- [spf_flops.csv](file://dashboard_data/spf_flops.csv)
- [DataTable.jsx](file://frontend/src/components/Layout/DataTable.jsx)
- [GlassCard.jsx](file://frontend/src/components/Layout/GlassCard.jsx)
- [LoadingSkeleton.jsx](file://frontend/src/components/Layout/LoadingSkeleton.jsx)
- [MetricCard.jsx](file://frontend/src/components/Layout/MetricCard.jsx)
- [PageHeader.jsx](file://frontend/src/components/Layout/PageHeader.jsx)
- [Sidebar.jsx](file://frontend/src/components/Layout/Sidebar.jsx)
- [TopBar.jsx](file://frontend/src/components/Layout/TopBar.jsx)
- [BackgroundEffect.jsx](file://frontend/src/components/Layout/BackgroundEffect.jsx)
- [AIInsightsPanel.jsx](file://frontend/src/components/AIInsightsPanel.jsx)

**Section sources**
- [App.jsx](file://frontend/src/App.jsx)
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)

## Core Components
- SPFStructure.jsx: Orchestrates data fetching, parsing, transformation, and rendering of scan chain visualizations and analytics.
- endpoints.js: Defines API endpoint URLs for retrieving SPF datasets.
- useApiData.js: Provides a reusable hook for fetching and caching CSV data with loading and error states.
- spf_chains.csv: Contains scan chain records with attributes such as chain ID, length, and imbalance metrics.
- spf_flops.csv: Contains flop records with attributes such as flop ID, chain assignment, and physical location metadata.
- Layout components: Shared UI primitives for cards, tables, loading skeletons, metrics, headers, sidebar navigation, top bar, and background effects.
- AIInsightsPanel.jsx: Optional panel for AI-driven insights and recommendations.

Key responsibilities:
- Data ingestion: Fetch CSV data via endpoints and parse into structured arrays.
- Transformation: Build chain graphs, compute imbalance metrics, group flops by chain, and derive statistics.
- Visualization: Render SVG-based chain diagrams with interactive selection and tooltips.
- Analytics: Compute chain imbalance, flop distribution, and aggregate metrics.
- UX: Provide filtering, sorting, and selection controls; handle loading and error states.

**Section sources**
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [spf_chains.csv](file://dashboard_data/spf_chains.csv)
- [spf_flops.csv](file://dashboard_data/spf_flops.csv)
- [DataTable.jsx](file://frontend/src/components/Layout/DataTable.jsx)
- [GlassCard.jsx](file://frontend/src/components/Layout/GlassCard.jsx)
- [LoadingSkeleton.jsx](file://frontend/src/components/Layout/LoadingSkeleton.jsx)
- [MetricCard.jsx](file://frontend/src/components/Layout/MetricCard.jsx)
- [PageHeader.jsx](file://frontend/src/components/Layout/PageHeader.jsx)
- [Sidebar.jsx](file://frontend/src/components/Layout/Sidebar.jsx)
- [TopBar.jsx](file://frontend/src/components/Layout/TopBar.jsx)
- [BackgroundEffect.jsx](file://frontend/src/components/Layout/BackgroundEffect.jsx)
- [AIInsightsPanel.jsx](file://frontend/src/components/AIInsightsPanel.jsx)

## Architecture Overview
The SPF Structure Analysis page follows a layered architecture:
- Presentation Layer: SPFStructure.jsx renders UI and orchestrates user interactions.
- Data Access Layer: endpoints.js defines data sources; useApiData.js abstracts fetching and caching.
- Domain Layer: Transformation and analytics logic for chains and flops.
- Visualization Layer: SVG rendering and interactive selection for chain diagrams.
- Shared UI Layer: Reusable layout components for consistent presentation.

```mermaid
graph TB
subgraph "Presentation"
SPF["SPFStructure.jsx"]
end
subgraph "Data Access"
EP["endpoints.js"]
UAD["useApiData.js"]
end
subgraph "Domain"
TRANS["Transformation & Analytics"]
end
subgraph "Visualization"
SVG["SVG Chain Diagrams"]
INTERACT["Interactive Selection"]
end
subgraph "Shared UI"
LAYOUT["Layout Components"]
INSIGHTS["AIInsightsPanel.jsx"]
end
SPF --> EP
SPF --> UAD
SPF --> TRANS
TRANS --> SVG
SVG --> INTERACT
SPF --> LAYOUT
SPF --> INSIGHTS
```

**Diagram sources**
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [DataTable.jsx](file://frontend/src/components/Layout/DataTable.jsx)
- [GlassCard.jsx](file://frontend/src/components/Layout/GlassCard.jsx)
- [LoadingSkeleton.jsx](file://frontend/src/components/Layout/LoadingSkeleton.jsx)
- [MetricCard.jsx](file://frontend/src/components/Layout/MetricCard.jsx)
- [PageHeader.jsx](file://frontend/src/components/Layout/PageHeader.jsx)
- [Sidebar.jsx](file://frontend/src/components/Layout/Sidebar.jsx)
- [TopBar.jsx](file://frontend/src/components/Layout/TopBar.jsx)
- [BackgroundEffect.jsx](file://frontend/src/components/Layout/BackgroundEffect.jsx)
- [AIInsightsPanel.jsx](file://frontend/src/components/AIInsightsPanel.jsx)

## Detailed Component Analysis

### Scan Chain Topology Visualization System
The visualization system renders scan chains as SVG diagrams with interactive selection:
- Chain nodes represent chain segments or flops along a chain.
- Edges illustrate connectivity and directionality.
- Interactive selection highlights a chain and reveals associated flop instances.
- Tooltips display chain metadata and computed metrics.
- Zoom and pan affordances enable navigation for large networks.

```mermaid
sequenceDiagram
participant User as "User"
participant SPF as "SPFStructure.jsx"
participant SVG as "SVG Renderer"
participant DATA as "Parsed CSV Data"
User->>SPF : Select a chain
SPF->>DATA : Retrieve chain and flop records
SPF->>SVG : Render chain diagram with selected state
SVG-->>User : Highlighted chain with tooltips
User->>SPF : Hover/focus flop instance
SPF->>DATA : Lookup physical location and attributes
SVG-->>User : Tooltip with location and stats
```

**Diagram sources**
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)
- [spf_chains.csv](file://dashboard_data/spf_chains.csv)
- [spf_flops.csv](file://dashboard_data/spf_flops.csv)

**Section sources**
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)

### Flop Distribution Analysis Components
Flop distribution analysis computes:
- Count per chain and aggregate distribution statistics.
- Physical location mapping for flops to enable targeted diagnostics.
- Grouping by chain ID and sorting by position within chain.

```mermaid
flowchart TD
Start(["Load Flop Data"]) --> Parse["Parse CSV Records"]
Parse --> Group["Group by Chain ID"]
Group --> Sort["Sort by Position Within Chain"]
Sort --> Stats["Compute Distribution Metrics"]
Stats --> Output["Provide Metrics for Visualization"]
```

**Diagram sources**
- [spf_flops.csv](file://dashboard_data/spf_flops.csv)
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)

**Section sources**
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)
- [spf_flops.csv](file://dashboard_data/spf_flops.csv)

### Chain Imbalance Calculation Algorithms
Chain imbalance quantifies deviation from ideal chain length:
- Compute target length as total flop count divided by number of chains.
- For each chain, calculate absolute difference from target.
- Aggregate metrics include mean, max, and distribution of imbalance values.

```mermaid
flowchart TD
A["Load Chain Data"] --> B["Sum Total Flop Count"]
B --> C["Count Number of Chains"]
C --> D["Compute Target Length"]
D --> E["For Each Chain: Compute |Actual - Target|"]
E --> F["Aggregate Metrics (Mean, Max, Distribution)"]
F --> G["Output Imbalance Scores"]
```

**Diagram sources**
- [spf_chains.csv](file://dashboard_data/spf_chains.csv)
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)

**Section sources**
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)
- [spf_chains.csv](file://dashboard_data/spf_chains.csv)

### SVG Chain Diagram Implementation
The SVG implementation:
- Renders chain segments as nodes and edges.
- Supports dynamic scaling and responsive sizing.
- Uses CSS classes for styling and hover/focus states.
- Integrates with interactive selection to highlight chains and show tooltips.

```mermaid
classDiagram
class ChainDiagram {
+render(nodes, edges)
+highlight(chainId)
+tooltip(flopId)
}
class SVGRenderer {
+drawNodes(nodes)
+drawEdges(edges)
+addEventListeners()
}
class InteractionHandler {
+onSelect(chainId)
+onHover(flopId)
}
ChainDiagram --> SVGRenderer : "uses"
ChainDiagram --> InteractionHandler : "delegates"
```

**Diagram sources**
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)

**Section sources**
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)

### Interactive Chain Selection Mechanisms
Interactive selection enables:
- Click-to-select a chain to focus its diagram.
- Hover-to-reveal flop details and physical location mapping.
- Filtering chains by criteria (e.g., imbalance thresholds).
- Real-time updates to analytics panels and tables.

```mermaid
sequenceDiagram
participant User as "User"
participant UI as "SPFStructure UI"
participant Store as "State Management"
participant Chart as "Chain Diagram"
User->>UI : Click chain node
UI->>Store : Update selectedChainId
Store-->>Chart : Trigger re-render with highlight
User->>UI : Hover flop instance
UI->>Store : Update hoveredFlopId
Store-->>Chart : Show tooltip with location
```

**Diagram sources**
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)

**Section sources**
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)

### Flop Instance Mapping to Physical Locations
Mapping flops to physical locations:
- Join flop records with physical location metadata from CSV.
- Support filtering by location categories (e.g., bank, row, column).
- Enable drill-down from chain view to specific physical positions.

```mermaid
flowchart TD
Load["Load Flop Records"] --> Join["Join with Location Metadata"]
Join --> Filter["Filter by Location Categories"]
Filter --> Map["Map to Physical Coordinates"]
Map --> Render["Render in Diagram and Table"]
```

**Diagram sources**
- [spf_flops.csv](file://dashboard_data/spf_flops.csv)
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)

**Section sources**
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)
- [spf_flops.csv](file://dashboard_data/spf_flops.csv)

### Data Transformation Pipeline: CSV to Visual Representation
End-to-end transformation:
- Fetch CSV via endpoints and useApiData hook.
- Parse and normalize records into typed arrays.
- Build hierarchical structures: chain -> flops with positions.
- Compute derived metrics (imbalance, distribution).
- Render charts, tables, and summary metrics.

```mermaid
flowchart TD
Fetch["Fetch CSV via endpoints.js"] --> Parse["Parse CSV Rows"]
Parse --> Normalize["Normalize Types and Fields"]
Normalize --> Build["Build Chain-Flop Graph"]
Build --> Compute["Compute Metrics (Imbalance, Dist.)"]
Compute --> Render["Render Charts and Tables"]
```

**Diagram sources**
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)

**Section sources**
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)

### Chain Sorting and Grouping Logic
Sorting and grouping:
- Group flops by chain ID.
- Sort flops within each chain by position field.
- Sort chains by length, imbalance, or alphabetical order.
- Provide user controls to switch sorting modes.

```mermaid
flowchart TD
A["Load Flop Data"] --> B["Group by Chain ID"]
B --> C["Sort Flops by Position"]
C --> D["Sort Chains by Selected Criteria"]
D --> E["Apply Filters and Render"]
```

**Diagram sources**
- [spf_flops.csv](file://dashboard_data/spf_flops.csv)
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)

**Section sources**
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)
- [spf_flops.csv](file://dashboard_data/spf_flops.csv)

### Performance Optimizations for Large Scan Chain Networks
Optimization strategies:
- Virtualization: Only render visible nodes/edges in the SVG viewport.
- Lazy loading: Defer heavy computations until after initial render.
- Memoization: Cache parsed CSV data and computed metrics.
- Debounced interactions: Throttle hover and resize events.
- Chunked rendering: Batch updates to avoid UI jank.
- Efficient data structures: Use maps and sets for O(1) lookups during selection.

**Section sources**
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)

### Component Integration Patterns
Integration patterns:
- SPFStructure.jsx composes layout components for consistent UI.
- Data fetching is abstracted via useApiData.js, enabling reuse across pages.
- endpoints.js centralizes API URLs for maintainability.
- AIInsightsPanel.jsx integrates seamlessly for contextual insights.

```mermaid
graph TB
SPF["SPFStructure.jsx"] --> DT["DataTable.jsx"]
SPF --> GC["GlassCard.jsx"]
SPF --> LS["LoadingSkeleton.jsx"]
SPF --> MC["MetricCard.jsx"]
SPF --> PH["PageHeader.jsx"]
SPF --> SB["Sidebar.jsx"]
SPF --> TB["TopBar.jsx"]
SPF --> BE["BackgroundEffect.jsx"]
SPF --> AI["AIInsightsPanel.jsx"]
```

**Diagram sources**
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)
- [DataTable.jsx](file://frontend/src/components/Layout/DataTable.jsx)
- [GlassCard.jsx](file://frontend/src/components/Layout/GlassCard.jsx)
- [LoadingSkeleton.jsx](file://frontend/src/components/Layout/LoadingSkeleton.jsx)
- [MetricCard.jsx](file://frontend/src/components/Layout/MetricCard.jsx)
- [PageHeader.jsx](file://frontend/src/components/Layout/PageHeader.jsx)
- [Sidebar.jsx](file://frontend/src/components/Layout/Sidebar.jsx)
- [TopBar.jsx](file://frontend/src/components/Layout/TopBar.jsx)
- [BackgroundEffect.jsx](file://frontend/src/components/Layout/BackgroundEffect.jsx)
- [AIInsightsPanel.jsx](file://frontend/src/components/AIInsightsPanel.jsx)

**Section sources**
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)
- [DataTable.jsx](file://frontend/src/components/Layout/DataTable.jsx)
- [GlassCard.jsx](file://frontend/src/components/Layout/GlassCard.jsx)
- [LoadingSkeleton.jsx](file://frontend/src/components/Layout/LoadingSkeleton.jsx)
- [MetricCard.jsx](file://frontend/src/components/Layout/MetricCard.jsx)
- [PageHeader.jsx](file://frontend/src/components/Layout/PageHeader.jsx)
- [Sidebar.jsx](file://frontend/src/components/Layout/Sidebar.jsx)
- [TopBar.jsx](file://frontend/src/components/Layout/TopBar.jsx)
- [BackgroundEffect.jsx](file://frontend/src/components/Layout/BackgroundEffect.jsx)
- [AIInsightsPanel.jsx](file://frontend/src/components/AIInsightsPanel.jsx)

### User Interaction Workflows
Typical workflows:
- Load page and observe loading skeleton while CSV data is fetched.
- View chain overview and select a chain to focus.
- Hover flops to see physical location and attributes.
- Switch sorting modes and apply filters to refine analysis.
- Export or share insights via integrated controls.

```mermaid
sequenceDiagram
participant U as "User"
participant P as "SPFStructure.jsx"
participant D as "Data Layer"
participant V as "Visualization"
U->>P : Open page
P->>D : Fetch CSV data
D-->>P : Parsed data
P->>V : Render overview
U->>P : Select chain
P->>V : Highlight chain and show flops
U->>P : Hover flop
P->>V : Show tooltip with location
U->>P : Change sort/filter
P->>V : Re-render filtered view
```

**Diagram sources**
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)

**Section sources**
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)

### Customization Options for Different Chain Architectures
Customization capabilities:
- Toggle between linear, ring, and segmented chain topologies.
- Adjust visualization density and node sizes for clarity.
- Customize color schemes for imbalance severity.
- Add custom metadata overlays (e.g., timing budgets, power domains).
- Enable/disable AI insights panel and summary metrics.

**Section sources**
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)
- [AIInsightsPanel.jsx](file://frontend/src/components/AIInsightsPanel.jsx)

## Dependency Analysis
The SPF Structure Analysis page depends on:
- API endpoints for data retrieval.
- A reusable data hook for fetching and caching.
- CSV datasets for chains and flops.
- Shared layout components for UI consistency.
- Optional AI insights panel for contextual recommendations.

```mermaid
graph TB
SPF["SPFStructure.jsx"] --> EP["endpoints.js"]
SPF --> UAD["useApiData.js"]
SPF --> CHAINS["spf_chains.csv"]
SPF --> FLOPS["spf_flops.csv"]
SPF --> UI["Layout Components"]
SPF --> INS["AIInsightsPanel.jsx"]
```

**Diagram sources**
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [spf_chains.csv](file://dashboard_data/spf_chains.csv)
- [spf_flops.csv](file://dashboard_data/spf_flops.csv)
- [AIInsightsPanel.jsx](file://frontend/src/components/AIInsightsPanel.jsx)

**Section sources**
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [spf_chains.csv](file://dashboard_data/spf_chains.csv)
- [spf_flops.csv](file://dashboard_data/spf_flops.csv)
- [AIInsightsPanel.jsx](file://frontend/src/components/AIInsightsPanel.jsx)

## Performance Considerations
- Virtualize large SVG canvases to limit DOM nodes.
- Use memoization for parsed CSV data and computed metrics.
- Debounce hover and resize handlers to reduce re-renders.
- Batch DOM updates and avoid synchronous layout reads.
- Precompute and cache chain statistics to minimize runtime work.
- Employ lazy initialization for heavy computations until needed.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Empty or missing CSV data: Verify endpoints and network requests; check useApiData hook for error states.
- Slow rendering with large datasets: Enable virtualization and chunked rendering; verify memoization and debouncing.
- Incorrect chain highlighting: Validate selection state updates and event listener bindings.
- Misaligned tooltips: Confirm coordinate transforms and viewport scaling in SVG renderer.
- UI flickering: Ensure controlled state updates and avoid unnecessary re-renders.

**Section sources**
- [SPFStructure.jsx](file://frontend/src/pages/SPFStructure.jsx)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)

## Conclusion
The SPF Structure Analysis page provides a comprehensive, interactive view of scan chain topologies and flop distributions. By combining robust data transformation, efficient SVG rendering, and user-friendly controls, it supports deep diagnostics and optimization decisions. The modular architecture and reusable components facilitate maintenance and extension for diverse chain architectures and analysis needs.