# Tasks: Reservation Portal

**Input**: Design documents from `/specs/001-reservation-portal/`

**Prerequisites**: plan.md, spec.md, data-model.md, contracts/, research.md

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Initialize React project with Vite basic structure in `src/main/webui/` (Update existing package.json/vite.config.ts)
- [x] T002 [P] Install and configure TailwindCSS in `src/main/webui/tailwind.config.js` and `src/main/webui/src/index.css`
- [x] T003 [P] Set up OpenTelemetry web instrumentation in `src/main/webui/src/instrumentation.ts`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T004 Define strict TypeScript interfaces for Data Models (Car, CustomerDetails, etc.) in `src/main/webui/src/api/models.ts`
- [x] T005 [P] Create base API client utility (using fetch) for generic API communication in `src/main/webui/src/api/client.ts`
- [x] T006 Setup base App component with routing and premium layout wrapper in `src/main/webui/src/App.tsx`

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - View Available Cars (Priority: P1) 🎯 MVP

**Goal**: As a potential customer, I want to see a tiled view of all available cars so that I can browse my options before making a reservation.

**Independent Test**: Load the portal homepage and verify that expected available cars are fetched and displayed in a responsive grid.

### Implementation for User Story 1

- [x] T007 [P] [US1] Create UI Component `CarTile.tsx` to display car details in `src/main/webui/src/components/CarTile.tsx`
- [x] T008 [P] [US1] Create UI Component `CarGrid.tsx` to handle responsive layout of multiple tiles in `src/main/webui/src/components/CarGrid.tsx`
- [x] T009 [P] [US1] Implement `getCars` API call in `src/main/webui/src/api/client.ts`
- [x] T010 [US1] Integrate `CarGrid` with real data fetch in `src/main/webui/src/pages/CatalogPage.tsx`

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - Check Specific Car Availability (Priority: P2)

**Goal**: As a potential customer, I want to check the availability of a specific car for my desired dates so that I know if I can reserve it.

**Independent Test**: Select dates for a specific car and verify the system correctly indicates whether it is available or taken.

### Implementation for User Story 2

- [x] T011 [P] [US2] Create DatePicker UI component for check-in/out selection in `src/main/webui/src/components/DateSelector.tsx`
- [x] T012 [P] [US2] Implement `checkAvailability` API call in `src/main/webui/src/api/client.ts`
- [x] T013 [US2] Create Car details view/modal incorporating `DateSelector` in `src/main/webui/src/components/CarAvailabilityModal.tsx`
- [x] T014 [US2] Show dynamic availability status (Available/Taken) based on selected dates in `src/main/webui/src/components/CarAvailabilityModal.tsx`

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Create a Reservation (Priority: P1)

**Goal**: As a potential customer, I want to complete a reservation for a selected car so that I can secure my rental.

**Independent Test**: Submit a reservation request as a guest for an available car and verify the reservation is successful.

### Implementation for User Story 3

- [x] T015 [P] [US3] Create Guest Checkout form component capturing Name, Email, Phone in `src/main/webui/src/components/ReservationForm.tsx`
- [x] T016 [P] [US3] Implement `createReservation` API call wrapper in `src/main/webui/src/api/client.ts`
- [x] T017 [US3] Integrate checkout form with the reservation API in `src/main/webui/src/pages/CheckoutPage.tsx`
- [x] T018 [US3] Create Success/Confirmation screen in `src/main/webui/src/components/ConfirmationView.tsx`

**Checkpoint**: All user stories should now be independently functional

---

## Phase N: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T019 [P] Run Google Lighthouse and optimize layout/assets for 90+ Score
- [ ] T020 Validate and fix responsiveness across mobile, tablet, and desktop breakpoints
- [x] T021 Hook up OpenTelemetry user-action spans across critical paths in `src/main/webui/src/instrumentation.ts`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational phase is completed.
- **User Story 2 (P2)**: Integrates into US1 UI workflow (clicking a car in the grid).
- **User Story 3 (P1)**: Natural continuation after checking availability. Depends on Check Availability logic routing to Checkout page.

### Parallel Opportunities

- OpenTelemetry setup (T003), Tailwind Installation (T002) can run concurrently.
- TypeScript Models (T004) and Base API client (T005) can be created simultaneously.
- UI components without business logic (`CarTile.tsx`, `DateSelector.tsx`, `ReservationForm.tsx`) are completely independent chunks that can be mocked out before the API routing is attached.
