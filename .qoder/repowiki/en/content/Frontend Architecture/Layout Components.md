# Layout Components

<cite>
**Referenced Files in This Document**
- [AppShell.jsx](file://frontend/src/components/Layout/AppShell.jsx)
- [Sidebar.jsx](file://frontend/src/components/Layout/Sidebar.jsx)
- [TopBar.jsx](file://frontend/src/components/Layout/TopBar.jsx)
- [PageHeader.jsx](file://frontend/src/components/Layout/PageHeader.jsx)
- [GlassCard.jsx](file://frontend/src/components/Layout/GlassCard.jsx)
- [MetricCard.jsx](file://frontend/src/components/Layout/MetricCard.jsx)
- [BackgroundEffect.jsx](file://frontend/src/components/Layout/BackgroundEffect.jsx)
- [DataTable.jsx](file://frontend/src/components/Layout/DataTable.jsx)
- [LoadingSkeleton.jsx](file://frontend/src/components/Layout/LoadingSkeleton.jsx)
- [AIInsightsPanel.jsx](file://frontend/src/components/AIInsightsPanel.jsx)
- [useAnimatedCounter.js](file://frontend/src/hooks/useAnimatedCounter.js)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)
- [App.jsx](file://frontend/src/App.jsx)
- [index.css](file://frontend/src/index.css)
- [tailwind.config.js](file://frontend/tailwind.config.js)
- [vite.config.js](file://frontend/vite.config.js)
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
This document describes the layout system that provides a consistent UI structure across all dashboard pages. It focuses on the AppShell container, Sidebar navigation, TopBar, PageHeader, and specialized content cards (GlassCard and MetricCard). It also covers responsive behavior, accessibility, styling via Tailwind CSS, and integration patterns with page components.

## Project Structure
The layout system resides under the frontend/src/components/Layout directory and integrates with page components and shared hooks. The AppShell orchestrates the overall layout, while Sidebar and TopBar provide navigation and user controls. PageHeader renders dynamic titles and breadcrumbs. GlassCard and MetricCard encapsulate glass-morphism design and metric presentation respectively.

```mermaid
graph TB
subgraph "Layout Components"
AS["AppShell.jsx"]
SB["Sidebar.jsx"]
TB["TopBar.jsx"]
PH["PageHeader.jsx"]
GC["GlassCard.jsx"]
MC["MetricCard.jsx"]
BE["BackgroundEffect.jsx"]
DT["DataTable.jsx"]
LS["LoadingSkeleton.jsx"]
end
subgraph "Pages"
P1["ExecutiveSummary.jsx"]
P2["FailureLocalization.jsx"]
P3["OptimizedRecommendation.jsx"]
end
subgraph "Shared"
H1["useAnimatedCounter.js"]
H2["useApiData.js"]
AIP["AIInsightsPanel.jsx"]
end
AS --> SB
AS --> TB
AS --> PH
AS --> GC
AS --> MC
AS --> BE
AS --> DT
AS --> LS
P1 --> AS
P2 --> AS
P3 --> AS
GC --> H1
MC --> H2
DT --> AIP
```

**Diagram sources**
- [AppShell.jsx](file://frontend/src/components/Layout/AppShell.jsx)
- [Sidebar.jsx](file://frontend/src/components/Layout/Sidebar.jsx)
- [TopBar.jsx](file://frontend/src/components/Layout/TopBar.jsx)
- [PageHeader.jsx](file://frontend/src/components/Layout/PageHeader.jsx)
- [GlassCard.jsx](file://frontend/src/components/Layout/GlassCard.jsx)
- [MetricCard.jsx](file://frontend/src/components/Layout/MetricCard.jsx)
- [BackgroundEffect.jsx](file://frontend/src/components/Layout/BackgroundEffect.jsx)
- [DataTable.jsx](file://frontend/src/components/Layout/DataTable.jsx)
- [LoadingSkeleton.jsx](file://frontend/src/components/Layout/LoadingSkeleton.jsx)
- [AIInsightsPanel.jsx](file://frontend/src/components/AIInsightsPanel.jsx)
- [useAnimatedCounter.js](file://frontend/src/hooks/useAnimatedCounter.js)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)

**Section sources**
- [AppShell.jsx](file://frontend/src/components/Layout/AppShell.jsx)
- [Sidebar.jsx](file://frontend/src/components/Layout/Sidebar.jsx)
- [TopBar.jsx](file://frontend/src/components/Layout/TopBar.jsx)
- [PageHeader.jsx](file://frontend/src/components/Layout/PageHeader.jsx)
- [GlassCard.jsx](file://frontend/src/components/Layout/GlassCard.jsx)
- [MetricCard.jsx](file://frontend/src/components/Layout/MetricCard.jsx)
- [BackgroundEffect.jsx](file://frontend/src/components/Layout/BackgroundEffect.jsx)
- [DataTable.jsx](file://frontend/src/components/Layout/DataTable.jsx)
- [LoadingSkeleton.jsx](file://frontend/src/components/Layout/LoadingSkeleton.jsx)
- [AIInsightsPanel.jsx](file://frontend/src/components/AIInsightsPanel.jsx)
- [useAnimatedCounter.js](file://frontend/src/hooks/useAnimatedCounter.js)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)

## Core Components
- AppShell: Main container coordinating layout regions (navigation sidebar, top bar, content area, background effects).
- Sidebar: Navigation drawer with menu items and active state management.
- TopBar: Header region containing user controls and notifications.
- PageHeader: Dynamic page title and breadcrumb rendering.
- GlassCard: Glass-morphism card component with backdrop blur and subtle borders.
- MetricCard: Card designed to present metrics with counters and optional animations.

Integration highlights:
- Pages render inside AppShell to inherit consistent spacing, typography, and responsive behavior.
- Sidebar and TopBar communicate with page components via props and state to reflect active selections and user actions.
- GlassCard and MetricCard are reusable building blocks for content areas, supporting responsive variants and interactive states.

**Section sources**
- [AppShell.jsx](file://frontend/src/components/Layout/AppShell.jsx)
- [Sidebar.jsx](file://frontend/src/components/Layout/Sidebar.jsx)
- [TopBar.jsx](file://frontend/src/components/Layout/TopBar.jsx)
- [PageHeader.jsx](file://frontend/src/components/Layout/PageHeader.jsx)
- [GlassCard.jsx](file://frontend/src/components/Layout/GlassCard.jsx)
- [MetricCard.jsx](file://frontend/src/components/Layout/MetricCard.jsx)

## Architecture Overview
The layout system follows a container pattern where AppShell defines the global structure and delegates navigation and content rendering to Sidebar, TopBar, and PageHeader. Content cards (GlassCard, MetricCard) are composed within page components and benefit from shared styling and responsive behavior.

```mermaid
graph TB
AS["AppShell"]
SB["Sidebar"]
TB["TopBar"]
PH["PageHeader"]
GC["GlassCard"]
MC["MetricCard"]
AS --> SB
AS --> TB
AS --> PH
AS --> GC
AS --> MC
```

**Diagram sources**
- [AppShell.jsx](file://frontend/src/components/Layout/AppShell.jsx)
- [Sidebar.jsx](file://frontend/src/components/Layout/Sidebar.jsx)
- [TopBar.jsx](file://frontend/src/components/Layout/TopBar.jsx)
- [PageHeader.jsx](file://frontend/src/components/Layout/PageHeader.jsx)
- [GlassCard.jsx](file://frontend/src/components/Layout/GlassCard.jsx)
- [MetricCard.jsx](file://frontend/src/components/Layout/MetricCard.jsx)

## Detailed Component Analysis

### AppShell
Responsibilities:
- Defines the global layout grid and regions.
- Manages background effects and z-index stacking.
- Provides consistent padding/margins and responsive breakpoints.
- Hosts Sidebar, TopBar, PageHeader, and content areas.

Key behaviors:
- Responsive layout switching between collapsed/expanded sidebar states.
- Background effect integration for immersive visuals.
- Container for page content with safe gutters.

Accessibility considerations:
- Proper landmark roles for regions (navigation, main).
- Focus management when toggling sidebar.

Styling approach:
- Uses Tailwind utilities for spacing, grid, and responsive modifiers.
- Applies backdrop filters and transparency for modern UI.

Integration patterns:
- Pages wrap content inside AppShell to inherit layout and spacing.
- Sidebar and TopBar receive state from AppShell to maintain synchronization.

**Section sources**
- [AppShell.jsx](file://frontend/src/components/Layout/AppShell.jsx)
- [BackgroundEffect.jsx](file://frontend/src/components/Layout/BackgroundEffect.jsx)
- [index.css](file://frontend/src/index.css)
- [tailwind.config.js](file://frontend/tailwind.config.js)

### Sidebar
Responsibilities:
- Renders navigation menu items.
- Manages active state selection and highlights.
- Supports collapsible/expansion behavior coordinated with AppShell.

Props interface:
- items: array of menu item objects with label, href, icon, and optional groups.
- activeItem: string identifier for currently selected item.
- onNavigate: callback invoked with target item identifier.
- expanded: boolean controlling expanded/collapsed state.

Active state management:
- Tracks current selection via activeItem prop.
- Highlights the active item visually.
- Invokes onNavigate to update parent state.

Responsive behavior:
- Collapsed mode reduces width and shows icons-only.
- Expanded mode shows full labels and full-width layout.

Accessibility considerations:
- Keyboard navigation support (arrow keys, enter/space).
- Focus indicators for keyboard users.
- ARIA attributes for menu and selected state.

**Section sources**
- [Sidebar.jsx](file://frontend/src/components/Layout/Sidebar.jsx)

### TopBar
Responsibilities:
- Displays user profile controls and notification indicators.
- Integrates with user session and preferences.
- Provides quick actions and settings access.

Props interface:
- user: object containing user profile data (name, avatar, role).
- notifications: array of notification items with read/unread status.
- onAction: callback for user-triggered actions (logout, settings).

Interactive states:
- Hover/focus states for actionable elements.
- Notification badge updates based on unread count.

Accessibility considerations:
- Proper contrast for text and icons.
- ARIA labels for icons and buttons.
- Keyboard operability for dropdown menus.

**Section sources**
- [TopBar.jsx](file://frontend/src/components/Layout/TopBar.jsx)

### PageHeader
Responsibilities:
- Renders dynamic page titles and breadcrumbs.
- Supports optional actions (export, refresh, help).

Props interface:
- title: string for the page headline.
- breadcrumbs: array of breadcrumb objects with label and onClick handler.
- actions: optional array of action button configurations.

Behavior:
- Breadcrumb navigation triggers onClick handlers to update route state.
- Actions are rendered as compact buttons with icons.

Accessibility considerations:
- Semantic heading hierarchy (h1/h2).
- ARIA-labels for action buttons.
- Focus management for breadcrumb links.

**Section sources**
- [PageHeader.jsx](file://frontend/src/components/Layout/PageHeader.jsx)

### GlassCard
Responsibilities:
- Provides a glass-morphism card with backdrop blur and subtle borders.
- Supports responsive variants and interactive hover states.
- Encapsulates content with rounded corners and soft shadows.

Props interface:
- children: node(s) to render inside the card.
- className: optional additional Tailwind classes for customization.
- interactive: boolean enabling hover/active states.

Styling approach:
- Backdrop blur and semi-transparent backgrounds.
- Subtle border and shadow utilities.
- Responsive padding and sizing.

Accessibility considerations:
- Sufficient color contrast against blurred backgrounds.
- Focus outlines visible over glass surfaces.

**Section sources**
- [GlassCard.jsx](file://frontend/src/components/Layout/GlassCard.jsx)

### MetricCard
Responsibilities:
- Presents metrics with animated counters and optional trend indicators.
- Supports responsive sizing and alignment.
- Integrates with data hooks for live updates.

Props interface:
- value: number or formatted string to display.
- label: string describing the metric.
- change: optional numeric change value with direction indicator.
- animate: boolean to enable counter animation.
- loading: boolean to show skeleton loader.

Integration with hooks:
- Uses useAnimatedCounter for smooth numeric transitions.
- Uses useApiData to fetch and update metric values.

Accessibility considerations:
- Clear labeling for screen readers.
- Visual and textual indicators for positive/negative changes.

**Section sources**
- [MetricCard.jsx](file://frontend/src/components/Layout/MetricCard.jsx)
- [useAnimatedCounter.js](file://frontend/src/hooks/useAnimatedCounter.js)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)

### Supporting Components
- BackgroundEffect: Optional ambient visual layer behind content.
- DataTable: Tabular data presentation with sorting and pagination.
- LoadingSkeleton: Skeleton loaders for improved perceived performance.

**Section sources**
- [BackgroundEffect.jsx](file://frontend/src/components/Layout/BackgroundEffect.jsx)
- [DataTable.jsx](file://frontend/src/components/Layout/DataTable.jsx)
- [LoadingSkeleton.jsx](file://frontend/src/components/Layout/LoadingSkeleton.jsx)

## Dependency Analysis
The layout system exhibits low coupling and high cohesion:
- AppShell depends on Sidebar, TopBar, PageHeader, and background components.
- Sidebar and TopBar are leaf components with minimal cross-dependencies.
- GlassCard and MetricCard are self-contained and reusable.
- Hooks are consumed by cards to provide dynamic behavior.

```mermaid
graph LR
AS["AppShell"] --> SB["Sidebar"]
AS --> TB["TopBar"]
AS --> PH["PageHeader"]
AS --> GC["GlassCard"]
AS --> MC["MetricCard"]
AS --> BE["BackgroundEffect"]
GC --> H1["useAnimatedCounter"]
MC --> H2["useApiData"]
DT["DataTable"] --> AIP["AIInsightsPanel"]
```

**Diagram sources**
- [AppShell.jsx](file://frontend/src/components/Layout/AppShell.jsx)
- [Sidebar.jsx](file://frontend/src/components/Layout/Sidebar.jsx)
- [TopBar.jsx](file://frontend/src/components/Layout/TopBar.jsx)
- [PageHeader.jsx](file://frontend/src/components/Layout/PageHeader.jsx)
- [GlassCard.jsx](file://frontend/src/components/Layout/GlassCard.jsx)
- [MetricCard.jsx](file://frontend/src/components/Layout/MetricCard.jsx)
- [BackgroundEffect.jsx](file://frontend/src/components/Layout/BackgroundEffect.jsx)
- [DataTable.jsx](file://frontend/src/components/Layout/DataTable.jsx)
- [AIInsightsPanel.jsx](file://frontend/src/components/AIInsightsPanel.jsx)
- [useAnimatedCounter.js](file://frontend/src/hooks/useAnimatedCounter.js)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)

**Section sources**
- [AppShell.jsx](file://frontend/src/components/Layout/AppShell.jsx)
- [Sidebar.jsx](file://frontend/src/components/Layout/Sidebar.jsx)
- [TopBar.jsx](file://frontend/src/components/Layout/TopBar.jsx)
- [PageHeader.jsx](file://frontend/src/components/Layout/PageHeader.jsx)
- [GlassCard.jsx](file://frontend/src/components/Layout/GlassCard.jsx)
- [MetricCard.jsx](file://frontend/src/components/Layout/MetricCard.jsx)
- [BackgroundEffect.jsx](file://frontend/src/components/Layout/BackgroundEffect.jsx)
- [DataTable.jsx](file://frontend/src/components/Layout/DataTable.jsx)
- [AIInsightsPanel.jsx](file://frontend/src/components/AIInsightsPanel.jsx)
- [useAnimatedCounter.js](file://frontend/src/hooks/useAnimatedCounter.js)
- [useApiData.js](file://frontend/src/hooks/useApiData.js)

## Performance Considerations
- Prefer lazy loading for heavy content cards and tables.
- Use CSS containment and contain: layout for isolated components to reduce layout recalculation.
- Minimize reflows by batching DOM updates in cards and tables.
- Optimize images and backgrounds in BackgroundEffect to avoid jank.
- Leverage Tailwind’s JIT compilation and purging for smaller bundles.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Blurry text on glass surfaces: adjust opacity or use texture overlays to improve readability.
- Sidebar not updating active state: ensure activeItem prop is synchronized with navigation callbacks.
- MetricCard not animating: verify useAnimatedCounter hook is invoked and value prop changes trigger updates.
- Notifications not visible: confirm notification count badge logic and TopBar accessibility labels.
- Responsive breakpoints: validate Tailwind breakpoints and ensure AppShell grid areas adapt to viewport sizes.

**Section sources**
- [GlassCard.jsx](file://frontend/src/components/Layout/GlassCard.jsx)
- [MetricCard.jsx](file://frontend/src/components/Layout/MetricCard.jsx)
- [Sidebar.jsx](file://frontend/src/components/Layout/Sidebar.jsx)
- [TopBar.jsx](file://frontend/src/components/Layout/TopBar.jsx)
- [tailwind.config.js](file://frontend/tailwind.config.js)

## Conclusion
The layout system delivers a cohesive, accessible, and responsive foundation for dashboard pages. AppShell coordinates Sidebar, TopBar, and PageHeader, while GlassCard and MetricCard provide consistent, customizable content containers. Tailwind CSS and modular hooks enable rapid iteration and maintainability across diverse page layouts.