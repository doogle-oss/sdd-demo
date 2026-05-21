# Phase 0: Research & Technical Decisions

## 1. Frontend Framework and Build Tool

**Decision**: React + Vite
**Rationale**: The constitution mandates "Frontend (React) Alignment". The project already uses Vite via `package.json` in `src/main/webui`. React can be easily added to Vite. This aligns with Quinoa's capability to build standard NPM web apps.
**Alternatives considered**: Angular, Vue, or Vanilla JS. Rejected due to the constitution requirement specifically stating React alignment.

## 2. UI Styling & Component Library

**Decision**: TailwindCSS
**Rationale**: The spec requires a "premium, responsive tiled layout that adapts to desktop, tablet, and mobile screens" and must achieve a 90+ Lighthouse score. TailwindCSS provides zero-runtime CSS with excellent responsive design utilities without bloating the bundle.
**Alternatives considered**: Material-UI (heavier, pre-styled look may not fit a custom premium feel), pure CSS (slower to develop).

## 3. Frontend Observability

**Decision**: `@opentelemetry/api` + `@opentelemetry/auto-instrumentations-web`
**Rationale**: The constitution requires "OpenTelemetry web instrumentation for user-action tracking and capture core web vitals natively." OpenTelemetry provides standard JS libraries that can be initialized in the main React entry point to capture web vitals and send traces back to a collector.
**Alternatives considered**: Custom analytics or distinct tools like Google Analytics. Rejected as OpenTelemetry is explicitly mandated.

## 4. API Communication

**Decision**: Fetch API or Axios
**Rationale**: The app will connect directly to the Quarkus backend endpoints exposed under the same domain (e.g. `/reservation`). Simple `fetch` or a lightweight `axios` wrapper is sufficient. For state management, standard React hooks (`useEffect`) or lightweight data fetchers like React Query/SWR can be used if complexity grows.
**Alternatives considered**: Relay (GraphQL) - rejected as we are dealing with standard REST endpoints.
