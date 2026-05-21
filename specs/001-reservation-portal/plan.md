# Implementation Plan: [FEATURE]

**Branch**: `[###-feature-name]` | **Date**: [DATE] | **Spec**: [link]

**Input**: Feature specification from `/specs/[###-feature-name]/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Add a Reservation Portal to facilitate the API exposed under `/reservation`. The UI will be a React single-page application built with Vite and packaged alongside the Quarkus backend using the Quinoa extension. It will provide a clean, premium, and responsive tiled experience for checking car availability and reserving cars.

## Technical Context

**Language/Version**: Java 25 (Backend), TypeScript/React (Frontend)

**Primary Dependencies**: Quarkus 3.35, Resteasy Reactive, Quarkus Quinoa, React, Vite, TailwindCSS (for premium layout)

**Storage**: N/A (Portal UI relies on backend API)

**Testing**: Web Vitals/Lighthouse for frontend, Vitest for React components, existing Quarkus `@QuarkusTest` for API integrations

**Target Platform**: Web Browsers (Mobile, Tablet, Desktop)

**Project Type**: Full-stack web application (Quarkus backend + React frontend via Quinoa)

**Performance Goals**: Lighthouse visual identity and performance score of 90+; fast load times (< 5s)

**Constraints**: Frontend must align with Hexagonal backend APIs; responsive on all viewports without horizontal scrolling.

**Scale/Scope**: Browsing and checkout flow for car reservations as a guest.

## Constitution Check

_GATE: Must pass before Phase 0 research. Re-check after Phase 1 design._

- [x] **I. Hexagonal Architecture**: N/A for frontend UI, but integration will respect backend ports/adapters.
- [x] **II. Domain-Driven Design**: UI components will map to bounded contexts (e.g., `CarCatalog`, `Reservation`).
- [x] **III. Java 25 & Quarkus Best Practices**: Utilizing Quinoa to seamlessly bundle the React frontend into Quarkus.
- [x] **IV. Zero-Compromise Observability**: OpenTelemetry web instrumentation to be integrated into React for frontend tracing.
- [x] **V. Frontend (React) Alignment**: Using React for UI, ensuring 1:1 mapping between TS interfaces and REST DTOs.

## Project Structure

### Documentation (this feature)

```text
specs/001-reservation-portal/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
# Web application (Quinoa integration)
src/
├── main/
│   ├── java/
│   │   └── org/doogleoss/reservation/ # Backend adapters/ports
│   └── webui/                        # React Frontend (Quinoa)
│       ├── src/
│       │   ├── components/           # UI Components (e.g. CarTile)
│       │   ├── pages/                # App views
│       │   ├── api/                  # API client & DTOs
│       │   └── instrumentation.ts    # OpenTelemetry setup
│       ├── package.json
│       ├── tailwind.config.js
│       └── vite.config.ts
└── test/
```

**Structure Decision**: Using Quarkus Quinoa with Vite+React. The frontend will be entirely contained within `src/main/webui`. This provides a unified developer experience where `mvn quarkus:dev` boots both frontend and backend and hot-reloads properly.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

_(No violations exist, the plan adheres strictly to the defined Constitution)._
