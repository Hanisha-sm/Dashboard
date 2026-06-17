# React Application Structure

<cite>
**Referenced Files in This Document**
- [main.jsx](file://frontend/src/main.jsx)
- [App.jsx](file://frontend/src/App.jsx)
- [index.html](file://frontend/index.html)
- [vite.config.js](file://frontend/vite.config.js)
- [package.json](file://frontend/package.json)
- [AppShell.jsx](file://frontend/src/components/Layout/AppShell.jsx)
- [AIInsightsPanel.jsx](file://frontend/src/components/AIInsightsPanel.jsx)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [api/index.js](file://frontend/src/api/index.js)
- [api/endpoints.js](file://frontend/src/api/endpoints.js)
- [api.py](file://api.py)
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
This document explains the React application structure of the ATE AI Dashboard. It covers the application entry point, routing with lazy loading and Suspense-based fallbacks, layout composition, global state patterns, API integration with a FastAPI backend, and performance optimizations such as code splitting and bundle analysis. The goal is to help developers understand how the frontend is organized, how routes are configured, and how data flows from the backend to the UI.

## Project Structure
The frontend is a Vite-powered React application with the following high-level organization:
- Entry point mounts the root React component into the DOM.
- Routing is handled by React Router with lazy-loaded page components.
- Layout is composed via a shell component that hosts sidebar, top bar, and main content area.
- Global state is managed with React hooks and a custom data-fetching hook.
- API communication is centralized through an Axios instance with typed endpoint functions.
- The backend is a FastAPI service exposing REST endpoints proxied from the dev server.

```mermaid
graph TB
Browser["Browser"] --> HTML["index.html"]
HTML --> Main["main.jsx"]
Main --> App["App.jsx"]
App --> Router["React Router"]
Router --> Pages["Lazy-loaded Pages"]
App --> Shell["AppShell.jsx"]
Shell --> Sidebar["Sidebar"]
Shell --> TopBar["TopBar"]
Shell --> MainArea["Main Content"]
App --> Insights["AIInsightsPanel.jsx"]
Pages --> Hooks["useApiData.js"]
Hooks --> API["api/endpoints.js"]
API --> Axios["api/index.js"]
Axios --> Proxy["Vite Dev Server Proxy"]
Proxy --> FastAPI["FastAPI Backend (api.py)"]
```

**Diagram sources**
- [index.html:1-27](file://frontend/index.html#L1-L27)
- [main.jsx:1-15](file://frontend/src/main.jsx#L1-L15)
- [App.jsx:1-93](file://frontend/src/App.jsx#L1-L93)
- [AppShell.jsx:1-28](file://frontend/src/components/Layout/AppShell.jsx#L1-L28)
- [AIInsightsPanel.jsx:1-217](file://frontend/src/components/AIInsightsPanel.jsx#L1-L217)
- [useApiData.js:1-47](file://frontend/src/hooks/useApiData.js#L1-L47)
- [api/endpoints.js:1-27](file://frontend/src/api/endpoints.js#L1-L27)
- [api/index.js:1-13](file://frontend/src/api/index.js#L1-L13)
- [vite.config.js:1-19](file://frontend/vite.config.js#L1-L19)
- [api.py:1-375](file://api.py#L1-L375)

**Section sources**
- [main.jsx:1-15](file://frontend/src/main.jsx#L1-L15)
- [index.html:1-27](file://frontend/index.html#L1-L27)
- [vite.config.js:1-19](file://frontend/vite.config.js#L1-L19)
- [package.json:1-36](file://frontend/package.json#L1-L36)

## Core Components
- Application entry point initializes the React root and renders the root App component.
- Root App component configures React Router, sets up Suspense-based fallbacks, and defines all routes with lazy-loaded page components.
- AppShell composes the layout with sidebar, top bar, and main content area.
- AIInsightsPanel provides a slide-in panel with AI-generated insights, triggered globally from the App component.
- useApiData is a reusable hook for fetching data with loading, error, and retry logic.
- API module exports a configured Axios instance and typed endpoint functions.

Key implementation references:
- Entry point mounting: [main.jsx:10-14](file://frontend/src/main.jsx#L10-L14)
- Router and lazy routes: [App.jsx:56-74](file://frontend/src/App.jsx#L56-L74)
- Suspense fallback: [App.jsx:38-54](file://frontend/src/App.jsx#L38-L54)
- Layout shell: [AppShell.jsx:9-27](file://frontend/src/components/Layout/AppShell.jsx#L9-L27)
- AI insights panel: [AIInsightsPanel.jsx:104-216](file://frontend/src/components/AIInsightsPanel.jsx#L104-L216)
- Data hook: [useApiData.js:12-46](file://frontend/src/hooks/useApiData.js#L12-L46)
- API client: [api/index.js:6-10](file://frontend/src/api/index.js#L6-L10)
- Endpoint functions: [api/endpoints.js:7-26](file://frontend/src/api/endpoints.js#L7-L26)

**Section sources**
- [main.jsx:1-15](file://frontend/src/main.jsx#L1-L15)
- [App.jsx:1-93](file://frontend/src/App.jsx#L1-L93)
- [AppShell.jsx:1-28](file://frontend/src/components/Layout/AppShell.jsx#L1-L28)
- [AIInsightsPanel.jsx:1-217](file://frontend/src/components/AIInsightsPanel.jsx#L1-L217)
- [useApiData.js:1-47](file://frontend/src/hooks/useApiData.js#L1-L47)
- [api/index.js:1-13](file://frontend/src/api/index.js#L1-L13)
- [api/endpoints.js:1-27](file://frontend/src/api/endpoints.js#L1-L27)

## Architecture Overview
The frontend follows a layered architecture:
- Presentation Layer: App component, pages, and UI components.
- Routing Layer: React Router with lazy-loaded routes and Suspense fallback.
- Data Access Layer: Axios instance and typed endpoint functions.
- Backend Integration: FastAPI endpoints served under /api with CORS enabled and Vite proxy in development.

```mermaid
graph TB
subgraph "Frontend"
A["App.jsx"]
R["React Router"]
L["Lazy Pages"]
S["AppShell.jsx"]
P["Pages (ExecutiveSummary, SPFStructure, STILAnalysis, WGLAnalysis,<br/>FailureLocalization, AIAnomalyIntelligence, PrivacyLearning,<br/>OptimizedRecommendation, RawDataExplorer)"]
H["useApiData.js"]
E["api/endpoints.js"]
X["api/index.js"]
end
subgraph "Backend"
F["FastAPI (api.py)"]
end
A --> R
R --> L
L --> P
A --> S
P --> H
H --> E
E --> X
X --> F
```

**Diagram sources**
- [App.jsx:12-21](file://frontend/src/App.jsx#L12-L21)
- [App.jsx:63-73](file://frontend/src/App.jsx#L63-L73)
- [AppShell.jsx:9-27](file://frontend/src/components/Layout/AppShell.jsx#L9-L27)
- [useApiData.js:12-46](file://frontend/src/hooks/useApiData.js#L12-L46)
- [api/endpoints.js:7-26](file://frontend/src/api/endpoints.js#L7-L26)
- [api/index.js:6-10](file://frontend/src/api/index.js#L6-L10)
- [api.py:74-375](file://api.py#L74-L375)

## Detailed Component Analysis

### Application Entry Point and HTML Template
- The HTML template defines the root container and preconnects fonts for performance. It also sets a dark theme background and ensures the root element behaves as a container for React’s portal-like rendering.
- The entry point creates the React root and renders the App component inside the #root element.

Implementation references:
- HTML template and preconnects: [index.html:1-27](file://frontend/index.html#L1-L27)
- Entry point mounting: [main.jsx:10-14](file://frontend/src/main.jsx#L10-L14)

**Section sources**
- [index.html:1-27](file://frontend/index.html#L1-L27)
- [main.jsx:1-15](file://frontend/src/main.jsx#L1-L15)

### Root App Component and Routing
- App configures BrowserRouter and renders AppShell as the layout container.
- All nine pages are lazy-loaded using dynamic imports to enable code splitting.
- Suspense wraps the route rendering to show a shimmering skeleton loader while chunks are downloading.
- PageTransition provides a brief animation for route changes using motion primitives.
- A floating AI Insights trigger button is positioned fixed at the bottom-right and opens the AIInsightsPanel.

Implementation references:
- Lazy imports: [App.jsx:13-21](file://frontend/src/App.jsx#L13-L21)
- Suspense fallback: [App.jsx:38-54](file://frontend/src/App.jsx#L38-L54)
- PageTransition: [App.jsx:24-35](file://frontend/src/App.jsx#L24-L35)
- Routes: [App.jsx:63-73](file://frontend/src/App.jsx#L63-L73)
- Floating trigger and panel: [App.jsx:77-89](file://frontend/src/App.jsx#L77-L89)

```mermaid
sequenceDiagram
participant U as "User"
participant R as "React Router"
participant S as "Suspense"
participant L as "Lazy Page Chunk"
participant C as "Page Component"
U->>R : Navigate to "/spf"
R->>S : Render with fallback
S->>L : Import chunk
L-->>S : Loaded
S->>C : Render page component
C-->>U : Display content
```

**Diagram sources**
- [App.jsx:13-21](file://frontend/src/App.jsx#L13-L21)
- [App.jsx:63-73](file://frontend/src/App.jsx#L63-L73)
- [App.jsx:38-54](file://frontend/src/App.jsx#L38-L54)

**Section sources**
- [App.jsx:1-93](file://frontend/src/App.jsx#L1-L93)

### Layout Composition with AppShell
- AppShell provides a full-screen layout with animated background, a sidebar, and a main content area that scrolls independently.
- The main area receives all routed page components as children.

Implementation references:
- Layout composition: [AppShell.jsx:9-27](file://frontend/src/components/Layout/AppShell.jsx#L9-L27)

```mermaid
graph TB
Shell["AppShell.jsx"] --> BG["BackgroundEffect"]
Shell --> Side["Sidebar"]
Shell --> Right["TopBar + Main Area"]
Right --> Main["<main> children (pages)"]
```

**Diagram sources**
- [AppShell.jsx:9-27](file://frontend/src/components/Layout/AppShell.jsx#L9-L27)

**Section sources**
- [AppShell.jsx:1-28](file://frontend/src/components/Layout/AppShell.jsx#L1-L28)

### Global State Management and Data Fetching
- useApiData encapsulates data fetching with loading, error, and retry logic. It accepts a fetch function and optional dependencies, returns data, loading, error, and a refetch method.
- The hook performs a single retry on failure and guards against setting state on unmounted components.

Implementation references:
- Hook definition and retry logic: [useApiData.js:12-46](file://frontend/src/hooks/useApiData.js#L12-L46)

```mermaid
flowchart TD
Start(["Call useApiData(fetchFn)"]) --> Load["Set loading=true, error=null"]
Load --> Try["Try fetchFn()"]
Try --> Success{"Success?"}
Success --> |Yes| SetData["Set data if mounted"]
Success --> |No| Retry["Wait 1s and retry"]
Retry --> SecondTry["Try fetchFn() again"]
SecondTry --> SecondSuccess{"Second success?"}
SecondSuccess --> |Yes| SetData
SecondSuccess --> |No| SetError["Set error message"]
SetData --> Finally["Set loading=false"]
SetError --> Finally
Finally --> End(["Return { data, loading, error, refetch }"])
```

**Diagram sources**
- [useApiData.js:18-37](file://frontend/src/hooks/useApiData.js#L18-L37)

**Section sources**
- [useApiData.js:1-47](file://frontend/src/hooks/useApiData.js#L1-L47)

### API Integration and Backend Endpoints
- The Axios instance is configured with a base URL of /api and a 15-second timeout.
- Endpoint functions wrap GET requests and return the .data portion of responses.
- The Vite dev server proxies /api/* to the FastAPI backend running on port 8000.
- The backend exposes endpoints for summaries, SPF, STIL, WGL, AI enrichment, recommendations, datasets, and health checks.

Implementation references:
- Axios instance: [api/index.js:6-10](file://frontend/src/api/index.js#L6-L10)
- Endpoint functions: [api/endpoints.js:7-26](file://frontend/src/api/endpoints.js#L7-L26)
- Vite proxy config: [vite.config.js:9-16](file://frontend/vite.config.js#L9-L16)
- Backend endpoints: [api.py:74-375](file://api.py#L74-L375)

```mermaid
sequenceDiagram
participant C as "Component"
participant H as "useApiData.js"
participant E as "api/endpoints.js"
participant A as "api/index.js"
participant V as "Vite Proxy"
participant B as "FastAPI (api.py)"
C->>H : Call useApiData(fetchFn)
H->>E : Invoke endpoint function
E->>A : Axios GET /api/...
A->>V : Request /api/...
V->>B : Forward to http : //localhost : 8000
B-->>V : JSON response
V-->>A : JSON response
A-->>E : Response data
E-->>H : data payload
H-->>C : { data, loading, error }
```

**Diagram sources**
- [useApiData.js:18-37](file://frontend/src/hooks/useApiData.js#L18-L37)
- [api/endpoints.js:7-26](file://frontend/src/api/endpoints.js#L7-L26)
- [api/index.js:6-10](file://frontend/src/api/index.js#L6-L10)
- [vite.config.js:9-16](file://frontend/vite.config.js#L9-L16)
- [api.py:74-375](file://api.py#L74-L375)

**Section sources**
- [api/index.js:1-13](file://frontend/src/api/index.js#L1-L13)
- [api/endpoints.js:1-27](file://frontend/src/api/endpoints.js#L1-L27)
- [vite.config.js:1-19](file://frontend/vite.config.js#L1-L19)
- [api.py:1-375](file://api.py#L1-L375)

### AI Insights Panel
- The AIInsightsPanel is a slide-in panel that generates contextual insights from summary, STIL AI patterns, and final recommendations.
- It uses the useApiData hook to fetch data and computes severity-based insights with icons and badges.
- The panel is globally accessible via a floating trigger button rendered in the App component.

Implementation references:
- Panel and trigger: [AIInsightsPanel.jsx:91-101](file://frontend/src/components/AIInsightsPanel.jsx#L91-L101)
- Insight generation: [AIInsightsPanel.jsx:43-88](file://frontend/src/components/AIInsightsPanel.jsx#L43-L88)
- Data fetching: [AIInsightsPanel.jsx:105-111](file://frontend/src/components/AIInsightsPanel.jsx#L105-L111)

```mermaid
classDiagram
class AIInsightsPanel {
+props : open, onClose
+renders backdrop and slide-in panel
+fetches summary, STIL AI patterns, recommendations
+computes insights from data
}
class AIInsightsTrigger {
+props : onClick
+renders floating button
}
AIInsightsPanel --> AIInsightsTrigger : "triggered by"
```

**Diagram sources**
- [AIInsightsPanel.jsx:104-216](file://frontend/src/components/AIInsightsPanel.jsx#L104-L216)
- [AIInsightsPanel.jsx:91-101](file://frontend/src/components/AIInsightsPanel.jsx#L91-L101)

**Section sources**
- [AIInsightsPanel.jsx:1-217](file://frontend/src/components/AIInsightsPanel.jsx#L1-L217)
- [App.jsx:77-89](file://frontend/src/App.jsx#L77-L89)

## Dependency Analysis
- Runtime dependencies include React, React Router, Framer Motion, Recharts, Lucide icons, and Axios.
- Development dependencies include Vite, React plugin, Tailwind CSS, PostCSS, ESLint, and related tooling.
- The application relies on Vite for bundling and development server features, including proxying API requests to the backend.

Implementation references:
- Dependencies: [package.json:12-20](file://frontend/package.json#L12-L20)
- Dev dependencies: [package.json:21-33](file://frontend/package.json#L21-L33)

```mermaid
graph TB
Pkg["package.json"]
D1["react, react-dom"]
D2["react-router-dom"]
D3["framer-motion, lucide-react, recharts"]
D4["axios"]
Dev1["@vitejs/plugin-react, vite"]
Dev2["tailwindcss, postcss, autoprefixer"]
Dev3["eslint, globals"]
Pkg --> D1
Pkg --> D2
Pkg --> D3
Pkg --> D4
Pkg --> Dev1
Pkg --> Dev2
Pkg --> Dev3
```

**Diagram sources**
- [package.json:12-33](file://frontend/package.json#L12-L33)

**Section sources**
- [package.json:1-36](file://frontend/package.json#L1-L36)

## Performance Considerations
- Code splitting: Implemented via dynamic imports for all page components, enabling lazy loading and reducing initial bundle size.
- Bundle analysis: Use Vite’s built-in preview and analyzer plugins to inspect bundle composition during development and production builds.
- Suspense fallback: Provides a smooth user experience while route chunks are loading.
- Network reliability: useApiData includes a single retry with a short delay to mitigate transient network errors.
- CSS and assets: Tailwind and minimal CSS ensure efficient styling without heavy runtime overhead.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- API connectivity:
  - Ensure the Vite proxy is configured to forward /api to the backend address and port.
  - Confirm the backend is running and CORS allows the frontend origin.
- Route loading:
  - If a route appears blank, verify the lazy import resolves and the Suspense fallback is visible during loading.
- Data fetching:
  - useApiData surfaces errors via the error state; check the console for network errors and ensure endpoint URLs match backend routes.
- Build and preview:
  - Use the provided scripts to develop, build, and preview the application.

Implementation references:
- Proxy configuration: [vite.config.js:9-16](file://frontend/vite.config.js#L9-L16)
- Backend CORS and origins: [api.py:22-29](file://api.py#L22-L29)
- Endpoint functions: [api/endpoints.js:7-26](file://frontend/src/api/endpoints.js#L7-L26)
- Scripts: [package.json:6-10](file://frontend/package.json#L6-L10)

**Section sources**
- [vite.config.js:1-19](file://frontend/vite.config.js#L1-L19)
- [api.py:22-29](file://api.py#L22-L29)
- [api/endpoints.js:1-27](file://frontend/src/api/endpoints.js#L1-L27)
- [package.json:6-10](file://frontend/package.json#L6-L10)

## Conclusion
The ATE AI Dashboard frontend is structured around React Router with lazy-loaded pages, a clean layout shell, and a centralized API layer. The Vite configuration enables seamless development with a proxy to the FastAPI backend, while Suspense and a custom data hook improve UX and reliability. The architecture supports scalable growth by keeping concerns separated and leveraging modern React features for performance and maintainability.