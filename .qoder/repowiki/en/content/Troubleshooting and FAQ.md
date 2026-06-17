# Troubleshooting and FAQ

<cite>
**Referenced Files in This Document**
- [api.py](file://api.py)
- [app.py](file://app.py)
- [requirements_api.txt](file://requirements_api.txt)
- [frontend/package.json](file://frontend/package.json)
- [frontend/vite.config.js](file://frontend/vite.config.js)
- [frontend/src/main.jsx](file://frontend/src/main.jsx)
- [frontend/src/App.jsx](file://frontend/src/App.jsx)
- [frontend/src/api/index.js](file://frontend/src/api/index.js)
- [frontend/src/hooks/useApiData.js](file://frontend/src/hooks/useApiData.js)
- [frontend/src/pages/AIAnomalyIntelligence.jsx](file://frontend/src/pages/AIAnomalyIntelligence.jsx)
- [dashboard_data/README.md](file://dashboard_data/README.md)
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
9. [FAQ](#faq)
10. [Conclusion](#conclusion)

## Introduction
This document provides a comprehensive troubleshooting and FAQ guide for the ATE AI Failure Intelligence Dashboard. It covers development server startup issues, API connectivity failures, CSV loading errors, frontend rendering problems, performance bottlenecks, dependency and environment configuration issues, browser compatibility, and API-specific diagnostics such as endpoint validation, data transformation, and CORS. It also includes practical debugging steps, log interpretation, and preventive best practices to keep the system running smoothly.

## Project Structure
The project consists of:
- A FastAPI backend that serves CSV datasets as JSON endpoints.
- A React/Vite frontend that proxies API calls to the backend and renders interactive dashboards.
- A shared dataset folder containing CSV files used by both the backend and a Streamlit standalone app.

```mermaid
graph TB
subgraph "Backend (FastAPI)"
A_API["api.py<br/>REST endpoints"]
A_REQ["requirements_api.txt<br/>Python dependencies"]
end
subgraph "Frontend (React/Vite)"
F_MAIN["frontend/src/main.jsx<br/>entry point"]
F_APP["frontend/src/App.jsx<br/>routing + shell"]
F_VITE["frontend/vite.config.js<br/>proxy config"]
F_API["frontend/src/api/index.js<br/>Axios base config"]
F_HOOK["frontend/src/hooks/useApiData.js<br/>fetch + retry"]
F_PAGE_AI["frontend/src/pages/AIAnomalyIntelligence.jsx<br/>example page"]
end
subgraph "Data"
D_CSV["dashboard_data/*.csv<br/>CSV datasets"]
D_README["dashboard_data/README.md<br/>dataset info"]
end
subgraph "Alternative Frontend"
S_APP["app.py<br/>Streamlit app"]
end
F_MAIN --> F_APP
F_APP --> F_PAGE_AI
F_APP --> F_API
F_API --> F_VITE
F_VITE --> A_API
A_API --> D_CSV
S_APP --> D_CSV
```

**Diagram sources**
- [api.py:1-375](file://api.py#L1-L375)
- [requirements_api.txt:1-4](file://requirements_api.txt#L1-L4)
- [frontend/src/main.jsx:1-15](file://frontend/src/main.jsx#L1-L15)
- [frontend/src/App.jsx:1-93](file://frontend/src/App.jsx#L1-L93)
- [frontend/vite.config.js:1-19](file://frontend/vite.config.js#L1-L19)
- [frontend/src/api/index.js:1-13](file://frontend/src/api/index.js#L1-L13)
- [frontend/src/hooks/useApiData.js:1-47](file://frontend/src/hooks/useApiData.js#L1-L47)
- [frontend/src/pages/AIAnomalyIntelligence.jsx:1-199](file://frontend/src/pages/AIAnomalyIntelligence.jsx#L1-L199)
- [app.py:1-377](file://app.py#L1-L377)

**Section sources**
- [api.py:1-375](file://api.py#L1-L375)
- [frontend/src/App.jsx:1-93](file://frontend/src/App.jsx#L1-L93)
- [frontend/vite.config.js:1-19](file://frontend/vite.config.js#L1-L19)
- [app.py:1-377](file://app.py#L1-L377)

## Core Components
- Backend API server
  - Exposes REST endpoints under /api for all datasets.
  - Provides CORS configuration for local development and production origins.
  - Loads CSVs from a dedicated directory, normalizes missing values, and returns JSON.
  - Includes a health check endpoint and a generic raw dataset endpoint keyed by dataset names.

- Frontend
  - React app with lazy-loaded routes and a global AI insights panel.
  - Axios client configured with a base URL of /api and a 15-second timeout.
  - A generic hook that fetches data, tracks loading/error states, and retries once on failure.
  - Example page consuming AI anomaly datasets and rendering charts.

- Alternative frontend
  - A Streamlit app that loads the same CSV datasets and renders dashboards without the API.

**Section sources**
- [api.py:16-375](file://api.py#L16-L375)
- [frontend/src/api/index.js:1-13](file://frontend/src/api/index.js#L1-L13)
- [frontend/src/hooks/useApiData.js:1-47](file://frontend/src/hooks/useApiData.js#L1-L47)
- [frontend/src/pages/AIAnomalyIntelligence.jsx:1-199](file://frontend/src/pages/AIAnomalyIntelligence.jsx#L1-L199)
- [app.py:16-62](file://app.py#L16-L62)

## Architecture Overview
The frontend communicates with the backend via a reverse proxy configured in Vite. All /api requests are proxied to the backend server. The backend reads CSV files from disk, transforms them to JSON, and returns them to the frontend.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant ViteDev as "Vite Dev Server (port 5173)"
participant Proxy as "Vite Proxy (/api)"
participant API as "FastAPI (port 8000)"
participant FS as "Filesystem"
Browser->>ViteDev : "GET /api/..."
ViteDev->>Proxy : "Forward /api/..."
Proxy->>API : "HTTP GET /api/..."
API->>FS : "Read CSV from dashboard_data/"
FS-->>API : "DataFrame"
API-->>Proxy : "JSON response"
Proxy-->>ViteDev : "JSON response"
ViteDev-->>Browser : "JSON response"
```

**Diagram sources**
- [frontend/vite.config.js:7-16](file://frontend/vite.config.js#L7-L16)
- [api.py:321-375](file://api.py#L321-L375)

**Section sources**
- [frontend/vite.config.js:1-19](file://frontend/vite.config.js#L1-L19)
- [api.py:22-29](file://api.py#L22-L29)

## Detailed Component Analysis

### Backend API (FastAPI)
- CORS configuration allows development origins and production hosts.
- CSV loading helpers replace infinite values and NaN with None for safe JSON serialization.
- Endpoints:
  - Summary metrics aggregation.
  - SPF, STIL, WGL, AI, and input/parser endpoints.
  - Generic raw dataset endpoint keyed by dataset names.
  - Health check endpoint reporting data directory existence and path.

```mermaid
flowchart TD
Start(["Incoming Request"]) --> Route["Match /api/<endpoint>"]
Route --> Handler{"Handler Found?"}
Handler --> |No| NotFound["404 Not Found"]
Handler --> |Yes| Load["load_csv() from dashboard_data/"]
Load --> Normalize["Replace inf/-inf/NaN with None"]
Normalize --> Serialize["to_dict(orient='records')"]
Serialize --> Respond["Return JSON {data,count,total,...}"]
NotFound --> Respond
```

**Diagram sources**
- [api.py:37-70](file://api.py#L37-L70)
- [api.py:341-357](file://api.py#L341-L357)

**Section sources**
- [api.py:22-29](file://api.py#L22-L29)
- [api.py:37-70](file://api.py#L37-L70)
- [api.py:341-357](file://api.py#L341-L357)
- [api.py:372-375](file://api.py#L372-L375)

### Frontend (React + Vite)
- Entry point mounts the app and imports global styles.
- App sets up routing, lazy-loading pages, and a global AI insights panel.
- Axios instance targets /api with a 15-second timeout.
- useApiData hook manages loading, error, and retry logic.

```mermaid
classDiagram
class AppShell {
+layout
}
class AIInsightsPanel {
+open
+onClose()
}
class useApiData {
+data
+loading
+error
+refetch()
}
class AxiosInstance {
+baseURL="/api"
+timeout=15000
}
AppShell <.. AIInsightsPanel : "renders"
useApiData --> AxiosInstance : "consumes"
```

**Diagram sources**
- [frontend/src/App.jsx:56-92](file://frontend/src/App.jsx#L56-L92)
- [frontend/src/hooks/useApiData.js:12-46](file://frontend/src/hooks/useApiData.js#L12-L46)
- [frontend/src/api/index.js:6-10](file://frontend/src/api/index.js#L6-L10)

**Section sources**
- [frontend/src/main.jsx:1-15](file://frontend/src/main.jsx#L1-L15)
- [frontend/src/App.jsx:1-93](file://frontend/src/App.jsx#L1-L93)
- [frontend/src/api/index.js:1-13](file://frontend/src/api/index.js#L1-L13)
- [frontend/src/hooks/useApiData.js:1-47](file://frontend/src/hooks/useApiData.js#L1-L47)

### Example Page: AI Anomaly Intelligence
- Consumes multiple AI endpoints via the hook.
- Aggregates totals and averages from returned datasets.
- Renders charts and a data table using Recharts and custom components.

```mermaid
sequenceDiagram
participant Page as "AIAnomalyIntelligence.jsx"
participant Hook as "useApiData"
participant API as "Axios /api"
participant BE as "FastAPI"
Page->>Hook : "fetchSTILAIPatterns()"
Hook->>API : "GET /api/stil/ai-patterns"
API->>BE : "Forward request"
BE-->>API : "JSON {data,count}"
API-->>Hook : "JSON"
Hook-->>Page : "{data,loading,error,refetch}"
Page->>Hook : "fetchWGLAIPatterns()"
Page->>Hook : "fetchAIModelSummary()"
Page->>Hook : "fetchAIEnrichedFailures(500,0)"
```

**Diagram sources**
- [frontend/src/pages/AIAnomalyIntelligence.jsx:40-44](file://frontend/src/pages/AIAnomalyIntelligence.jsx#L40-L44)
- [frontend/src/hooks/useApiData.js:18-37](file://frontend/src/hooks/useApiData.js#L18-L37)
- [api.py:217-221](file://api.py#L217-L221)
- [api.py:253-256](file://api.py#L253-L256)
- [api.py:269-272](file://api.py#L269-L272)
- [api.py:261-266](file://api.py#L261-L266)

**Section sources**
- [frontend/src/pages/AIAnomalyIntelligence.jsx:1-199](file://frontend/src/pages/AIAnomalyIntelligence.jsx#L1-L199)
- [frontend/src/hooks/useApiData.js:1-47](file://frontend/src/hooks/useApiData.js#L1-L47)
- [api.py:217-221](file://api.py#L217-L221)
- [api.py:253-256](file://api.py#L253-L256)
- [api.py:269-272](file://api.py#L269-L272)
- [api.py:261-266](file://api.py#L261-L266)

## Dependency Analysis
- Backend Python dependencies are declared in requirements_api.txt.
- Frontend dependencies are declared in frontend/package.json.
- Vite proxy forwards /api to the backend server.

```mermaid
graph LR
subgraph "Backend"
BE["FastAPI"]
PD["pandas"]
UV["uvicorn"]
end
subgraph "Frontend"
AX["axios"]
RE["react"]
RC["recharts"]
RT["react-router-dom"]
end
subgraph "Tooling"
VT["vite"]
TW["tailwindcss"]
end
BE --> PD
BE --> UV
AX --> BE
RE --> AX
RC --> RE
RT --> RE
VT --> RE
TW --> RE
```

**Diagram sources**
- [requirements_api.txt:1-4](file://requirements_api.txt#L1-L4)
- [frontend/package.json:12-34](file://frontend/package.json#L12-L34)
- [frontend/vite.config.js:1-19](file://frontend/vite.config.js#L1-L19)

**Section sources**
- [requirements_api.txt:1-4](file://requirements_api.txt#L1-L4)
- [frontend/package.json:1-36](file://frontend/package.json#L1-L36)
- [frontend/vite.config.js:1-19](file://frontend/vite.config.js#L1-L19)

## Performance Considerations
- Large CSV datasets
  - The backend paginates certain endpoints (e.g., STIL/WGL vectors) using limit and offset parameters. Use these parameters to reduce payload sizes.
  - The generic raw dataset endpoint supports limit/offset to prevent oversized responses.

- Frontend rendering
  - Charts render only visible data slices (e.g., top N patterns). Prefer paginated queries to avoid rendering large arrays.
  - Lazy loading of pages reduces initial bundle size.

- Memory usage
  - Avoid loading entire datasets into memory unnecessarily. Prefer streaming or pagination where supported.
  - Monitor browser memory usage during large table rendering.

- Network timeouts
  - The frontend Axios instance sets a 15-second timeout. Increase if needed for very large datasets.

**Section sources**
- [api.py:166-191](file://api.py#L166-L191)
- [api.py:226-250](file://api.py#L226-L250)
- [api.py:341-357](file://api.py#L341-L357)
- [frontend/src/api/index.js:8](file://frontend/src/api/index.js#L8)

## Troubleshooting Guide

### Development Server Startup Problems
- Backend (FastAPI)
  - Ensure Python dependencies are installed according to requirements_api.txt.
  - Run the server with the documented command and confirm the port is free.
  - Verify the data directory exists relative to the backend script.

- Frontend (Vite)
  - Confirm Node.js and npm/yarn are installed.
  - Install dependencies from frontend/package.json.
  - Start the dev server and check for port conflicts on 5173.

- Cross-check
  - Ensure the Vite proxy target matches the backend port (default 8000).
  - Verify CORS origins include localhost:5173 for development.

**Section sources**
- [requirements_api.txt:1-4](file://requirements_api.txt#L1-L4)
- [frontend/package.json:6-11](file://frontend/package.json#L6-L11)
- [frontend/vite.config.js:7-16](file://frontend/vite.config.js#L7-L16)
- [api.py:22-29](file://api.py#L22-L29)

### API Connectivity Failures
- Symptoms
  - Frontend shows loading indefinitely or error messages.
  - Network tab shows 404/500 responses for /api endpoints.

- Diagnostics
  - Health check: Call the backend health endpoint to confirm it is reachable and reports the data directory status.
  - Endpoint validation: Try a simple endpoint (e.g., summary) to verify JSON responses.
  - Proxy verification: Confirm Vite proxy forwards /api to http://localhost:8000.

- Fixes
  - Start the backend before the frontend.
  - Adjust proxy target if the backend runs on a different port.
  - Check CORS configuration if the frontend origin is not allowed.

**Section sources**
- [api.py:372-375](file://api.py#L372-L375)
- [frontend/vite.config.js:10-15](file://frontend/vite.config.js#L10-L15)

### CSV Loading Errors
- Symptoms
  - Empty datasets in the UI.
  - Backend logs indicate missing CSV files or read failures.

- Diagnostics
  - Confirm the CSV files exist in the expected directory.
  - Check file permissions and encoding.
  - Use the generic raw dataset endpoint to list available datasets and row counts.

- Fixes
  - Place CSV files in the correct directory relative to the backend.
  - Ensure filenames match the dataset keys used by the backend.
  - Validate column names expected by frontend pages.

**Section sources**
- [api.py:321-367](file://api.py#L321-L367)
- [api.py:37-46](file://api.py#L37-L46)

### Frontend Rendering Issues
- Symptoms
  - Blank pages, charts not rendering, or skeleton loaders stuck.
  - Errors in the browser console related to network or chart libraries.

- Diagnostics
  - Inspect the network tab for failed API calls and their responses.
  - Verify the Axios base URL and proxy configuration.
  - Check the useApiData hook for error propagation.

- Fixes
  - Ensure the backend is running and healthy.
  - Reduce dataset sizes using limit/offset parameters.
  - Validate that expected columns exist in the returned datasets.

**Section sources**
- [frontend/src/api/index.js:6-10](file://frontend/src/api/index.js#L6-L10)
- [frontend/src/hooks/useApiData.js:18-37](file://frontend/src/hooks/useApiData.js#L18-L37)
- [frontend/src/pages/AIAnomalyIntelligence.jsx:124-139](file://frontend/src/pages/AIAnomalyIntelligence.jsx#L124-L139)

### Performance-Related Issues
- Slow page loading
  - Use pagination parameters on endpoints that support them.
  - Limit the number of rows rendered in tables and charts.

- Memory leaks
  - Avoid storing large arrays in component state unnecessarily.
  - Use memoization for derived computations.

- Large dataset handling
  - Prefer the generic raw dataset endpoint with limit/offset.
  - Consider server-side filtering or pre-aggregation.

**Section sources**
- [api.py:166-191](file://api.py#L166-L191)
- [api.py:226-250](file://api.py#L226-L250)
- [api.py:341-357](file://api.py#L341-L357)

### Dependency Conflicts and Environment Configuration
- Backend
  - Pin versions according to requirements_api.txt.
  - Use a virtual environment to avoid conflicts.

- Frontend
  - Resolve dependency conflicts by aligning major versions of React and related libraries.
  - Ensure Vite and Tailwind configurations are compatible.

- Environment variables
  - No explicit environment variables are used by the backend; ensure ports are free and paths are correct.

**Section sources**
- [requirements_api.txt:1-4](file://requirements_api.txt#L1-L4)
- [frontend/package.json:12-34](file://frontend/package.json#L12-L34)

### Browser Compatibility Problems
- Symptoms
  - Charts fail to render or UI looks broken.
  - JavaScript errors in older browsers.

- Fixes
  - Use modern browsers with full ES2020+ support.
  - Ensure Tailwind and React versions support the target browsers.

**Section sources**
- [frontend/package.json:12-34](file://frontend/package.json#L12-L34)

### API-Specific Troubleshooting
- Endpoint validation
  - Use the datasets listing endpoint to verify available keys.
  - Test individual endpoints with curl or Postman.

- Data transformation errors
  - The backend replaces inf/-inf/NaN with None for JSON safety.
  - Ensure frontend code handles nulls appropriately.

- CORS configuration
  - Verify allowed origins include the frontend host/port.
  - For production, update allowed origins to match deployment domains.

**Section sources**
- [api.py:360-367](file://api.py#L360-L367)
- [api.py:43-46](file://api.py#L43-L46)
- [api.py:22-29](file://api.py#L22-L29)

## FAQ

Q1: How do I start the development servers?
- Start the backend with the documented command and ensure dependencies are installed.
- Start the frontend dev server and confirm the proxy forwards /api to the backend.

Q2: Why do I see “No data available” in the UI?
- The backend could not locate the CSV files or they are empty.
- Check the health endpoint and the generic datasets listing.

Q3: How can I fix CORS errors in the browser?
- Ensure the frontend origin is included in the backend CORS configuration.
- For development, localhost:5173 should be allowed.

Q4: Some charts are blank. What should I check?
- Verify the API responses include the expected columns.
- Reduce dataset sizes using limit/offset parameters.

Q5: How do I handle large CSV files efficiently?
- Use pagination endpoints or the generic raw dataset endpoint with limit/offset.
- Render only visible data slices in charts.

Q6: The page loads but nothing renders. What now?
- Open the browser’s network tab and inspect /api responses.
- Confirm the backend is reachable and healthy.

Q7: Can I run the Streamlit app alongside the FastAPI backend?
- Yes, the Streamlit app loads the same CSV datasets and is independent of the API.

Q8: What should I do if I get a timeout error?
- Increase the Axios timeout in the frontend or reduce the requested dataset size.

Q9: How do I interpret the anomaly charts?
- The AI anomaly page aggregates anomaly counts and rates by pattern and displays trends.
- Refer to the tooltips and legends for detailed values.

Q10: Are there privacy controls in the dashboard?
- The privacy page explains same-design vs cross-design learning modes and data boundaries.

**Section sources**
- [api.py:372-375](file://api.py#L372-L375)
- [api.py:360-367](file://api.py#L360-L367)
- [frontend/src/api/index.js:8](file://frontend/src/api/index.js#L8)
- [frontend/src/pages/AIAnomalyIntelligence.jsx:124-139](file://frontend/src/pages/AIAnomalyIntelligence.jsx#L124-L139)
- [app.py:304-325](file://app.py#L304-L325)

## Conclusion
By following the structured troubleshooting steps, validating endpoints, checking CORS and proxy configurations, and using pagination and lazy loading, most issues with the ATE AI Failure Intelligence Dashboard can be resolved quickly. Adopt the recommended performance practices and maintain clean separation between frontend and backend concerns to ensure a robust and scalable system.