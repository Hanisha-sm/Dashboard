# Frontend Architecture

<cite>
**Referenced Files in This Document**
- [App.jsx](file://frontend/src/App.jsx)
- [main.jsx](file://frontend/src/main.jsx)
- [AppShell.jsx](file://frontend/src/components/Layout/AppShell.jsx)
- [AIInsightsPanel.jsx](file://frontend/src/components/AIInsightsPanel.jsx)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [useAnimatedCounter.js](file://frontend/src/hooks/useAnimatedCounter.js)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [index.js](file://frontend/src/api/index.js)
- [ExecutiveSummary.jsx](file://frontend/src/pages/ExecutiveSummary.jsx)
- [package.json](file://frontend/package.json)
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
This document describes the frontend architecture of the React-based ATE AI Dashboard. It covers the component hierarchy starting from the root App.jsx with React Router configuration, the layout system using AppShell and shared components, the page-based architecture for specialized analytics modules, state management patterns with React hooks, the API integration layer with custom hooks, and the data visualization components built with Recharts and Plotly. It also explains the styling architecture using Tailwind CSS, animation systems with Framer Motion, responsive design patterns, component composition strategies, prop drilling alternatives, performance optimization techniques such as lazy loading and suspense-based loading, and the integration between frontend components and backend API endpoints.

## Project Structure
The frontend is organized around a clear separation of concerns:
- Entry point mounts the root App component.
- App configures routing and lazy-loads page components.
- AppShell provides the global layout (sidebar, top bar, main content area).
- Shared components under Layout encapsulate UI primitives (cards, tables, skeletons).
- Pages implement domain-specific analytics dashboards.
- Hooks encapsulate reusable state and data-fetching logic.
- API module defines a typed set of endpoint functions backed by a shared Axios instance.

```mermaid
graph TB
main["main.jsx<br/>Mounts App"] --> app["App.jsx<br/>Router + Suspense + AppShell"]
app --> shell["AppShell.jsx<br/>Sidebar + TopBar + main"]
app --> routes["Routes<br/>Lazy-loaded pages"]
routes --> exec["ExecutiveSummary.jsx"]
routes --> other_pages["Other pages..."]
app --> insights["AIInsightsPanel.jsx<br/>Floating panel"]
exec --> hooks["useApiData.js"]
hooks --> api_endpoints["endpoints.js"]
api_endpoints --> api_client["index.js (Axios)"]
```

**Diagram sources**
- [main.jsx:1-15](file://frontend/src/main.jsx#L1-L15)
- [App.jsx:56-92](file://frontend/src/App.jsx#L56-L92)
- [AppShell.jsx:9-27](file://frontend/src/components/Layout/AppShell.jsx#L9-L27)
- [ExecutiveSummary.jsx:77-227](file://frontend/src/pages/ExecutiveSummary.jsx#L77-L227)
- [useApiData.js:12-46](file://frontend/src/hooks/useApiData.js#L12-L46)
- [endpoints.js:7-26](file://frontend/src/api/endpoints.js#L7-L26)
- [index.js:6-12](file://frontend/src/api/index.js#L6-L12)

**Section sources**
- [main.jsx:1-15](file://frontend/src/main.jsx#L1-L15)
- [App.jsx:56-92](file://frontend/src/App.jsx#L56-L92)
- [AppShell.jsx:9-27](file://frontend/src/components/Layout/AppShell.jsx#L9-L27)
- [package.json:12-34](file://frontend/package.json#L12-L34)

## Core Components
- App.jsx: Root component orchestrating routing, page transitions, lazy-loading, and the AI Insights panel trigger.
- AppShell.jsx: Full-screen layout container with sidebar, top bar, and scrollable main area.
- AIInsightsPanel.jsx: Slide-in panel that generates insights from live data and displays severity-tagged messages.
- useApiData.js: Generic data-fetching hook returning data, loading, error, and refetch with automatic retry-once semantics.
- useAnimatedCounter.js: Hook that animates numeric values over time using requestAnimationFrame.
- endpoints.js: Typed endpoint functions wrapping the shared Axios client.
- index.js: Axios instance configured with base URL and defaults.
- ExecutiveSummary.jsx: Example page demonstrating Recharts integration, data tables, and animations.

**Section sources**
- [App.jsx:56-92](file://frontend/src/App.jsx#L56-L92)
- [AppShell.jsx:9-27](file://frontend/src/components/Layout/AppShell.jsx#L9-L27)
- [AIInsightsPanel.jsx:104-216](file://frontend/src/components/AIInsightsPanel.jsx#L104-L216)
- [useApiData.js:12-46](file://frontend/src/hooks/useApiData.js#L12-L46)
- [useAnimatedCounter.js:10-43](file://frontend/src/hooks/useAnimatedCounter.js#L10-L43)
- [endpoints.js:7-26](file://frontend/src/api/endpoints.js#L7-L26)
- [index.js:6-12](file://frontend/src/api/index.js#L6-L12)
- [ExecutiveSummary.jsx:77-227](file://frontend/src/pages/ExecutiveSummary.jsx#L77-L227)

## Architecture Overview
The frontend follows a layered architecture:
- Presentation Layer: App.jsx, AppShell.jsx, and page components.
- Composition Layer: Shared layout and UI primitives.
- Data Access Layer: endpoints.js and index.js.
- State Management: React hooks (useState, useEffect, useMemo, useCallback) and custom hooks (useApiData, useAnimatedCounter).
- Animation and Effects: Framer Motion for page transitions and panel animations.
- Visualization: Recharts for charts and Plotly for interactive plots.

```mermaid
graph TB
subgraph "Presentation"
app["App.jsx"]
shell["AppShell.jsx"]
page_exec["ExecutiveSummary.jsx"]
insights["AIInsightsPanel.jsx"]
end
subgraph "Composition"
layout["Layout components<br/>Sidebar, TopBar, Cards, Tables"]
end
subgraph "Data Access"
endpoints["endpoints.js"]
api["index.js (Axios)"]
end
subgraph "State & Effects"
hook_api["useApiData.js"]
hook_counter["useAnimatedCounter.js"]
end
subgraph "Animation & Visualization"
framer["Framer Motion"]
recharts["Recharts"]
end
app --> shell
app --> page_exec
app --> insights
page_exec --> hook_api
insights --> hook_api
hook_api --> endpoints
endpoints --> api
page_exec --> recharts
app --> framer
insights --> framer
```

**Diagram sources**
- [App.jsx:56-92](file://frontend/src/App.jsx#L56-L92)
- [AppShell.jsx:9-27](file://frontend/src/components/Layout/AppShell.jsx#L9-L27)
- [ExecutiveSummary.jsx:77-227](file://frontend/src/pages/ExecutiveSummary.jsx#L77-L227)
- [AIInsightsPanel.jsx:104-216](file://frontend/src/components/AIInsightsPanel.jsx#L104-L216)
- [useApiData.js:12-46](file://frontend/src/hooks/useApiData.js#L12-L46)
- [endpoints.js:7-26](file://frontend/src/api/endpoints.js#L7-L26)
- [index.js:6-12](file://frontend/src/api/index.js#L6-L12)

## Detailed Component Analysis

### App.jsx: Routing, Lazy Loading, and Transitions
- Configures React Router with BrowserRouter and defines routes for nine pages.
- Uses React.lazy to split bundles and Suspense to show a skeleton loader during chunk load.
- Wraps route elements with a PageTransition motion wrapper for smooth page transitions.
- Provides a floating AI Insights trigger button with Framer Motion entrance animation.
- Manages AI Insights panel visibility via local state.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Router as "React Router"
participant App as "App.jsx"
participant Shell as "AppShell.jsx"
participant Page as "Page Component"
participant Motion as "Framer Motion"
Browser->>Router : Navigate to "/spf"
Router->>App : Render route element
App->>Motion : Wrap with PageTransition
Motion->>Shell : Render AppShell
Shell->>Page : Render lazy-loaded page
App-->>Browser : UI updates with transition
```

**Diagram sources**
- [App.jsx:64-73](file://frontend/src/App.jsx#L64-L73)
- [App.jsx:24-35](file://frontend/src/App.jsx#L24-L35)
- [AppShell.jsx:9-27](file://frontend/src/components/Layout/AppShell.jsx#L9-L27)

**Section sources**
- [App.jsx:56-92](file://frontend/src/App.jsx#L56-L92)

### AppShell.jsx: Global Layout Container
- Establishes a full-screen flex layout with a background effect behind the UI.
- Places Sidebar on the left and a stacked column (TopBar + main) on the right.
- Ensures the main content area is scrollable and receives all routed children.

```mermaid
flowchart TD
A["AppShell.jsx"] --> B["BackgroundEffect (z-lowest)"]
A --> C["Sidebar (left)"]
A --> D["Right Column (z-higher)"]
D --> E["TopBar"]
D --> F["main.scrollable area"]
F --> G["Routed children"]
```

**Diagram sources**
- [AppShell.jsx:9-27](file://frontend/src/components/Layout/AppShell.jsx#L9-L27)

**Section sources**
- [AppShell.jsx:9-27](file://frontend/src/components/Layout/AppShell.jsx#L9-L27)

### AIInsightsPanel.jsx: AI-Driven Insights Overlay
- Provides a slide-in panel triggered by a floating button.
- Fetches summary, STIL AI patterns, and final recommendations via useApiData.
- Computes severity-tagged insights from live data and renders them with Framer Motion.
- Uses a backdrop with fade-in/out and spring-based panel animation.

```mermaid
sequenceDiagram
participant User as "User"
participant Trigger as "AIInsightsTrigger"
participant Panel as "AIInsightsPanel"
participant Hook as "useApiData"
participant Endpoints as "endpoints.js"
participant API as "index.js (Axios)"
User->>Trigger : Click "AI Insights"
Trigger->>Panel : onClick handler
Panel->>Hook : useApiData(fetchSummary)
Panel->>Hook : useApiData(fetchSTILAIPatterns)
Panel->>Hook : useApiData(fetchFinalRecommendations)
Hook->>Endpoints : Call endpoint functions
Endpoints->>API : Axios GET requests
API-->>Endpoints : JSON data
Endpoints-->>Hook : Parsed data
Hook-->>Panel : {data, loading, error}
Panel-->>User : Render insights list
```

**Diagram sources**
- [AIInsightsPanel.jsx:91-101](file://frontend/src/components/AIInsightsPanel.jsx#L91-L101)
- [AIInsightsPanel.jsx:104-216](file://frontend/src/components/AIInsightsPanel.jsx#L104-L216)
- [useApiData.js:12-46](file://frontend/src/hooks/useApiData.js#L12-L46)
- [endpoints.js:7-26](file://frontend/src/api/endpoints.js#L7-L26)
- [index.js:6-12](file://frontend/src/api/index.js#L6-L12)

**Section sources**
- [AIInsightsPanel.jsx:104-216](file://frontend/src/components/AIInsightsPanel.jsx#L104-L216)

### useApiData.js: Generic Data Hook
- Accepts a fetch function and optional dependencies.
- Manages data, loading, and error states with cleanup via a mounted ref.
- Implements a single retry after failure with a short delay.
- Exposes a refetch function and returns memoized results when appropriate.

```mermaid
flowchart TD
Start(["Call useApiData(fetchFn, deps)"]) --> Load["load(): set loading=true, error=null"]
Load --> TryFetch["await fetchFn()"]
TryFetch --> Success{"Success?"}
Success --> |Yes| SetData["setData(result)"]
Success --> |No| Retry["Wait 1s then retry"]
Retry --> RetryFetch["await fetchFn()"]
RetryFetch --> RetrySuccess{"Retry success?"}
RetrySuccess --> |Yes| SetData
RetrySuccess --> |No| SetError["setError(message)"]
SetData --> Finally["Set loading=false"]
SetError --> Finally
Finally --> End(["Return { data, loading, error, refetch }"])
```

**Diagram sources**
- [useApiData.js:12-46](file://frontend/src/hooks/useApiData.js#L12-L46)

**Section sources**
- [useApiData.js:12-46](file://frontend/src/hooks/useApiData.js#L12-L46)

### useAnimatedCounter.js: Numeric Animation Hook
- Animates a number from zero to a target value over a configurable duration.
- Uses requestAnimationFrame and an ease-out cubic function.
- Supports decimal precision and cleans up animation frames on unmount.

```mermaid
flowchart TD
Enter(["useAnimatedCounter(target, duration, decimals)"]) --> Init["Initialize state=0, rafRef"]
Init --> Request["requestAnimationFrame(step(now))"]
Request --> Compute["elapsed = now - start<br/>progress = min(elapsed/duration, 1)<br/>ease = 1 - (1-progress)^3"]
Compute --> SetValue["setValue(start + (target-start)*ease)"]
SetValue --> Done{"progress < 1?"}
Done --> |Yes| NextFrame["requestAnimationFrame(step)"]
Done --> |No| Final["setValue(target)"]
Final --> Cleanup["Cancel raf on unmount"]
NextFrame --> Compute
Cleanup --> Exit(["Return animated value"])
```

**Diagram sources**
- [useAnimatedCounter.js:10-43](file://frontend/src/hooks/useAnimatedCounter.js#L10-L43)

**Section sources**
- [useAnimatedCounter.js:10-43](file://frontend/src/hooks/useAnimatedCounter.js#L10-L43)

### API Integration Layer: endpoints.js and index.js
- endpoints.js exports typed functions that wrap axios.get calls and return parsed data.
- index.js creates a shared Axios instance with a base URL pointing to /api and default headers/timeouts.
- All page and panel components import endpoint functions and pass them to useApiData.

```mermaid
sequenceDiagram
participant Page as "Page Component"
participant Hook as "useApiData"
participant Endpoint as "endpoints.js"
participant Axios as "index.js (Axios)"
participant Backend as "FastAPI /api/*"
Page->>Hook : useApiData(fetchSummary)
Hook->>Endpoint : fetchSummary()
Endpoint->>Axios : api.get('/summary')
Axios->>Backend : HTTP GET /api/summary
Backend-->>Axios : JSON response
Axios-->>Endpoint : { data : ... }
Endpoint-->>Hook : data
Hook-->>Page : { data, loading, error }
```

**Diagram sources**
- [endpoints.js:7-26](file://frontend/src/api/endpoints.js#L7-L26)
- [index.js:6-12](file://frontend/src/api/index.js#L6-L12)
- [useApiData.js:12-46](file://frontend/src/hooks/useApiData.js#L12-L46)

**Section sources**
- [endpoints.js:7-26](file://frontend/src/api/endpoints.js#L7-L26)
- [index.js:6-12](file://frontend/src/api/index.js#L6-L12)

### ExecutiveSummary.jsx: Page-Based Analytics
- Demonstrates a comprehensive dashboard page integrating multiple data sources.
- Uses Recharts for a responsive pie chart and custom tooltips.
- Renders data tables via shared components and skeleton loaders during loading.
- Applies Framer Motion for staggered animations of metric cards and insight blocks.

```mermaid
flowchart TD
A["ExecutiveSummary.jsx"] --> B["useApiData(fetchSummary)"]
A --> C["useApiData(fetchInputFiles)"]
A --> D["useApiData(fetchParserCapabilities)"]
A --> E["useApiData(fetchAIModelSummary)"]
A --> F["useApiData(() => fetchSTILVectors(1000,0))"]
B --> G["Summary data"]
F --> H["STIL vector distribution"]
A --> I["Recharts PieChart + Tooltip + Legend"]
A --> J["DataTable + Skeleton"]
A --> K["Framer Motion animations"]
```

**Diagram sources**
- [ExecutiveSummary.jsx:77-227](file://frontend/src/pages/ExecutiveSummary.jsx#L77-L227)
- [useApiData.js:12-46](file://frontend/src/hooks/useApiData.js#L12-L46)
- [endpoints.js:7-26](file://frontend/src/api/endpoints.js#L7-L26)

**Section sources**
- [ExecutiveSummary.jsx:77-227](file://frontend/src/pages/ExecutiveSummary.jsx#L77-L227)

## Dependency Analysis
External dependencies relevant to architecture:
- react, react-dom: Core framework.
- react-router-dom: Declarative routing and navigation.
- framer-motion: Page transitions and panel animations.
- axios: HTTP client for API communication.
- lucide-react: Icons used across UI.
- recharts: Charting library for data visualization.

```mermaid
graph LR
react["react"] --> app["App.jsx"]
react_router["react-router-dom"] --> app
framer["framer-motion"] --> app
axios_lib["axios"] --> endpoints["endpoints.js"]
lucide["lucide-react"] --> components["UI components"]
recharts_lib["recharts"] --> exec_page["ExecutiveSummary.jsx"]
```

**Diagram sources**
- [package.json:12-34](file://frontend/package.json#L12-L34)
- [App.jsx:56-92](file://frontend/src/App.jsx#L56-L92)
- [ExecutiveSummary.jsx:77-227](file://frontend/src/pages/ExecutiveSummary.jsx#L77-L227)
- [endpoints.js:7-26](file://frontend/src/api/endpoints.js#L7-L26)

**Section sources**
- [package.json:12-34](file://frontend/package.json#L12-L34)

## Performance Considerations
- Bundle Splitting and Lazy Loading: Routes are lazy-loaded to reduce initial bundle size and improve TTI.
- Suspense-Based Loading: A skeleton loader is shown while chunks are downloading, improving perceived performance.
- Minimal Re-Renders: useApiData returns a stable refetch function and avoids unnecessary dependency churn.
- Animation Efficiency: useAnimatedCounter leverages requestAnimationFrame and cancels on unmount.
- Chart Responsiveness: Recharts containers adapt to viewport changes; keep datasets reasonably sized to avoid heavy DOM updates.
- Network Resilience: useApiData retries once on failure to mitigate transient network errors.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- No Data Displayed:
  - Verify that endpoints.js functions resolve to valid keys in the backend responses.
  - Confirm that the proxy/baseURL is correctly configured so requests reach /api.
- Frequent Retries:
  - useApiData performs a single retry after a delay; check network stability and backend health endpoints.
- Stuck Loading States:
  - Ensure components using useApiData guard rendering with loading flags and handle error states gracefully.
- Animation Issues:
  - useAnimatedCounter requires numeric targets; ensure inputs are valid numbers to prevent unexpected behavior.

**Section sources**
- [useApiData.js:12-46](file://frontend/src/hooks/useApiData.js#L12-L46)
- [endpoints.js:7-26](file://frontend/src/api/endpoints.js#L7-L26)
- [index.js:6-12](file://frontend/src/api/index.js#L6-L12)

## Conclusion
The ATE AI Dashboard frontend employs a clean, modular architecture centered on React Router, lazy-loaded pages, and a shared AppShell layout. State management is handled through React hooks and custom hooks that encapsulate data fetching and animations. The API integration layer provides typed endpoint functions backed by a centralized Axios client. Visualization is achieved with Recharts and Plotly, while Tailwind CSS and Framer Motion deliver a polished, responsive UI. Performance is optimized through lazy loading, suspense fallbacks, and efficient animation hooks, ensuring a smooth user experience across specialized analytics modules.