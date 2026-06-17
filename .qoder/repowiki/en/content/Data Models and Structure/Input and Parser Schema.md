# Input and Parser Schema

<cite>
**Referenced Files in This Document**
- [api.py](file://api.py)
- [app.py](file://app.py)
- [input_file_summary.csv](file://dashboard_data/input_file_summary.csv)
- [parser_capability_summary.csv](file://dashboard_data/parser_capability_summary.csv)
- [ExecutiveSummary.jsx](file://frontend/src/pages/ExecutiveSummary.jsx)
- [endpoints.js](file://frontend/src/api/endpoints.js)
- [Untitled.ipynb](file://Untitled.ipynb)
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
This document describes the data schemas and workflows for input file processing and parser capability reporting. It focuses on:
- Input file summary schema: metadata, processing status, error logs, and validation results
- Parser capability summary schema: supported formats, accuracy metrics, feature extraction, and compatibility
- Tracking, monitoring, and QA workflows for input data quality and downstream analytics reliability
- Validation rules, business logic, and practical examples of processing workflows

## Project Structure
The system exposes two primary datasets via a backend API and renders them in the frontend:
- Backend API endpoints serve CSV datasets as JSON for dashboards
- Frontend pages consume these endpoints to present input file processing and parser capability summaries

```mermaid
graph TB
FE["Frontend Pages<br/>ExecutiveSummary.jsx"] --> API["API Endpoints<br/>api.py"]
API --> DS["Dashboard Data CSVs<br/>input_file_summary.csv<br/>parser_capability_summary.csv"]
APP["App Entrypoint<br/>app.py"] --> API
```

**Diagram sources**
- [api.py:307-316](file://api.py#L307-L316)
- [app.py:1-50](file://app.py#L1-L50)
- [ExecutiveSummary.jsx:185-196](file://frontend/src/pages/ExecutiveSummary.jsx#L185-L196)

**Section sources**
- [api.py:307-316](file://api.py#L307-L316)
- [app.py:1-50](file://app.py#L1-L50)
- [ExecutiveSummary.jsx:185-196](file://frontend/src/pages/ExecutiveSummary.jsx#L185-L196)

## Core Components
- Input file summary dataset: captures per-input-file processing metadata, status, counts, and outcomes
- Parser capability summary dataset: documents parser features, statuses, and outputs
- API endpoints: expose these datasets to the frontend
- Frontend consumers: render summaries and drive QA workflows

Key responsibilities:
- Input file summary: track ingestion, validation, parsing stages, and errors
- Parser capability summary: enumerate supported formats, extraction capabilities, and compatibility
- Monitoring: enable dashboards to assess quality and downstream impact

**Section sources**
- [api.py:307-316](file://api.py#L307-L316)
- [ExecutiveSummary.jsx:185-196](file://frontend/src/pages/ExecutiveSummary.jsx#L185-L196)

## Architecture Overview
End-to-end flow from data generation to visualization:

```mermaid
sequenceDiagram
participant Gen as "Data Generator<br/>Notebook/Scripts"
participant FS as "CSV Storage<br/>dashboard_data/*.csv"
participant API as "API Server<br/>api.py"
participant FE as "Frontend<br/>ExecutiveSummary.jsx"
participant EP as "Endpoints<br/>endpoints.js"
Gen->>FS : Write input_file_summary.csv<br/>Write parser_capability_summary.csv
API->>FS : Load CSV on demand
FE->>EP : fetchInputFiles(), fetchParserCapabilities()
EP->>API : GET /api/input-files<br/>GET /api/parser-capabilities
API-->>FE : JSON {data : [], count}
FE-->>FE : Render summaries and charts
```

**Diagram sources**
- [api.py:307-316](file://api.py#L307-L316)
- [endpoints.js:22-23](file://frontend/src/api/endpoints.js#L22-L23)
- [ExecutiveSummary.jsx:185-196](file://frontend/src/pages/ExecutiveSummary.jsx#L185-L196)

## Detailed Component Analysis

### Input File Summary Schema
Purpose: Provide a consolidated view of each input file’s processing lifecycle and outcomes.

Fields and definitions:
- identifier: Unique input file identifier or name
- ingestion_timestamp: Timestamp when the file was ingested
- size_bytes: File size for quick validation
- format_hint: Detected or expected format (e.g., SPF, STIL, WGL)
- validation_rules: Applied validation policies (e.g., required sections, syntax checks)
- validation_passed: Boolean-like pass/fail outcome
- validation_errors: Aggregated list of validation failures
- parsing_status: Parsing stage or outcome (e.g., queued, parsing, parsed, failed)
- parsing_errors: Errors encountered during parsing
- records_extracted: Count of extracted logical records (e.g., vectors, channels)
- main_output: Description of primary parsed artifacts
- processing_duration_ms: Duration of processing pipeline
- quality_score: Aggregate quality metric derived from validation and parsing results
- downstream_impact: Notes on how quality affects analytics accuracy

Validation rules and business logic:
- Size validation: Ensure non-zero, within acceptable bounds
- Format detection: Cross-check detected format against expectations
- Structural validation: Verify required sections exist and conform to schema
- Parsing resilience: Capture errors without failing the whole pipeline
- Quality scoring: Combine validation and parsing outcomes into a single score
- Downstream impact: Flag low-quality inputs that may degrade analytics

Common processing scenarios:
- Successful parse: validation passed, parsing succeeded, records extracted, quality high
- Partial parse: validation passed, parsing partially successful, records extracted, quality medium
- Validation failure: validation failed, parsing skipped, errors recorded, quality low
- Parsing error: validation passed, parsing failed, errors recorded, quality low

Relationship to downstream analytics:
- Higher quality scores correlate with more accurate anomaly localization and recommendation generation
- Parsing errors propagate into missing features, reducing AI model signal strength

**Section sources**
- [api.py:307-310](file://api.py#L307-L310)
- [ExecutiveSummary.jsx:185-196](file://frontend/src/pages/ExecutiveSummary.jsx#L185-L196)
- [Untitled.ipynb:12973-13007](file://Untitled.ipynb#L12973-L13007)

### Parser Capability Summary Schema
Purpose: Document parser capabilities, statuses, and outputs for supported formats.

Fields and definitions:
- capability: Capability descriptor (e.g., “SPF structural parsing”, “STIL vector parsing”)
- status: Current status (e.g., “done”, “done for toy SPF”, “in progress”)
- output: Description of parsed artifacts (e.g., “scan chains, scan_in, scan_out, flop order”)

Assessment criteria:
- Supported formats: Enumerate accepted input formats
- Extraction completeness: Track number of artifacts extracted
- Accuracy metrics: Optional; if available, include precision/recall or error rates
- Compatibility matrix: Map format → capability coverage
- Feature extraction: List extracted entities (e.g., scan channels, vectors, patterns)

Quality assurance workflows:
- Capability verification: Compare expected outputs against actual parsed artifacts
- Regression testing: Validate capability after parser updates
- Coverage tracking: Monitor gaps in format support

**Section sources**
- [api.py:313-316](file://api.py#L313-L316)
- [Untitled.ipynb:12984-13007](file://Untitled.ipynb#L12984-L13007)

### Data Tracking, Monitoring, and QA Workflows
Tracking:
- Per-input tracking: Maintain per-row entries in input_file_summary.csv
- Capability tracking: Maintain per-capability entries in parser_capability_summary.csv

Monitoring:
- Dashboard rendering: ExecutiveSummary.jsx consumes both datasets to show summaries
- Endpoint exposure: API endpoints return structured JSON for frontend consumption

QA workflows:
- Validation-first: Enforce validation before parsing
- Error logging: Capture and categorize errors for triage
- Score-based prioritization: Use quality_score to flag problematic inputs
- Capability coverage: Ensure parser supports required formats for target designs

**Section sources**
- [ExecutiveSummary.jsx:185-196](file://frontend/src/pages/ExecutiveSummary.jsx#L185-L196)
- [api.py:307-316](file://api.py#L307-L316)
- [endpoints.js:22-23](file://frontend/src/api/endpoints.js#L22-L23)

## Dependency Analysis
- Frontend depends on API endpoints for data
- API depends on CSV files under dashboard_data
- ExecutiveSummary.jsx renders summaries and integrates with charts

```mermaid
graph LR
Endpoints["endpoints.js"] --> API["api.py"]
API --> CSV_IFS["input_file_summary.csv"]
API --> CSV_PCS["parser_capability_summary.csv"]
FEPage["ExecutiveSummary.jsx"] --> Endpoints
FEPage --> API
```

**Diagram sources**
- [endpoints.js:22-23](file://frontend/src/api/endpoints.js#L22-L23)
- [api.py:307-316](file://api.py#L307-L316)
- [ExecutiveSummary.jsx:185-196](file://frontend/src/pages/ExecutiveSummary.jsx#L185-L196)

**Section sources**
- [endpoints.js:22-23](file://frontend/src/api/endpoints.js#L22-L23)
- [api.py:307-316](file://api.py#L307-L316)
- [ExecutiveSummary.jsx:185-196](file://frontend/src/pages/ExecutiveSummary.jsx#L185-L196)

## Performance Considerations
- CSV loading: Keep datasets lean; avoid unnecessary columns
- Endpoint caching: Consider caching static summaries at the API layer
- Pagination: For large datasets, implement pagination in endpoints
- Frontend rendering: Virtualize large tables to improve responsiveness

## Troubleshooting Guide
Common issues and resolutions:
- Empty or missing datasets:
  - Verify CSV files exist under dashboard_data and are readable
  - Confirm API endpoint paths match filenames
- Frontend not rendering:
  - Check endpoint URLs and CORS configuration
  - Validate returned JSON shape matches frontend expectations
- Quality anomalies:
  - Investigate validation_errors and parsing_errors
  - Recalculate quality_score using documented rules
- Capability gaps:
  - Review parser_capability_summary.csv for unsupported formats
  - Add new capability entries and re-run tests

**Section sources**
- [api.py:307-316](file://api.py#L307-L316)
- [ExecutiveSummary.jsx:185-196](file://frontend/src/pages/ExecutiveSummary.jsx#L185-L196)

## Conclusion
The input file summary and parser capability schemas provide a structured foundation for tracking data quality and parser readiness. By enforcing validation, capturing errors, and exposing capability coverage, the system enables reliable downstream analytics and actionable insights.

## Appendices

### Appendix A: Example Workflows
- Workflow 1: Successful input processing
  - Ingest input file
  - Apply validation rules
  - Parse and extract records
  - Compute quality score
  - Publish to input_file_summary.csv
  - Visualize in ExecutiveSummary.jsx
- Workflow 2: Parser capability assessment
  - Define capability and expected outputs
  - Execute parser on representative inputs
  - Record status and outputs in parser_capability_summary.csv
  - Update frontend dashboard

**Section sources**
- [api.py:307-316](file://api.py#L307-L316)
- [ExecutiveSummary.jsx:185-196](file://frontend/src/pages/ExecutiveSummary.jsx#L185-L196)
- [Untitled.ipynb:12973-13007](file://Untitled.ipynb#L12973-L13007)