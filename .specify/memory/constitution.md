<!-- SYNC IMPACT REPORT
Version: Initial Draft -> 1.0.0
Modified Principles:
- Hexagonal Architecture (Ports & Adapters)
- Domain-Driven Design (DDD)
- Java 25 & Quarkus Best Practices
- Zero-Compromise Observability (Built-in by Default)
- Frontend (React) Alignment
Added Sections:
- Code Generation & Review Instructions
Removed Sections: None
Templates requiring updates:
- .specify/templates/plan-template.md (⚠ pending)
- .specify/templates/spec-template.md (⚠ pending)
- .specify/templates/tasks-template.md (⚠ pending)
-->
# SDD-Demo Constitution

## Core Principles

### I. Hexagonal Architecture (Ports & Adapters)
We strictly decouple business logic from framework, database, and UI dependencies. Code must be organized into three distinct layers:
1. **Domain Layer (Core):** Pure business logic, Entities, Value Objects, and Aggregates. It MUST NOT import anything from Quarkus, Hibernate/Panache, Jackson, or external libraries. It uses standard Java 25 constructs only.
2. **Ports (Interfaces):** Located within the core or an inner boundary. 
   - *Inbound Ports:* Use cases/interfaces called by the outside world (e.g., UI, REST).
   - *Outbound Ports:* SPIs/interfaces the domain uses to talk to the outside world (e.g., Repositories, External APIs).
3. **Adapters (Infrastructure):** Driven by frameworks.
   - *Primary Adapters:* Quarkus RESTEasy Reactive endpoints, event consumers. They call Inbound Ports.
   - *Secondary Adapters:* Hibernate Reactive / Panache repositories, Kafka producers, REST clients. They implement Outbound Ports.

### II. Domain-Driven Design (DDD)
- Code must be grouped by **Bounded Contexts**, not by technical layers (do not create a global `controllers` or `models` folder). Inside a bounded context, use sub-packages for `domain`, `ports`, and `adapters`.
- Enforce encapsulation: Use Java packages to restrict visibility. Keep implementation classes `package-private` where possible, exposing only Ports.
- Map data strictly at boundaries. Do not leak Database Entities or UI DTOs into the Domain Layer. Use explicit mappers at the Adapter level.

### III. Java 25 & Quarkus Best Practices
- **Modern Java:** Lean heavily on Java 25 features. Use `records` for immutable Domain Value Objects and DTOs. Use sealed interfaces and advanced pattern matching for switch statements to handle domain states natively.
- **Concurrency:** Prefer Virtual Threads (`@RunOnVirtualThread` in Quarkus) for blocking I/O operations instead of standard thread pools.
- **Quarkus Native:** Code must be compatible with GraalVM native compilation. Avoid arbitrary reflection; use Quarkus-native patterns or explicit `@RegisterForReflection` annotations if dynamic mapping is absolutely necessary.

### IV. Zero-Compromise Observability (Built-in by Default)
Observability is a first-class citizen. No logic is complete without metrics and tracing.
- **Distributed Tracing:** Every Primary Adapter (REST/Event entry point) must be traced using OpenTelemetry (`@WithSpan`).
- **Structured Logging:** Use Quarkus JBoss Logging with structural Mapped Diagnostic Context (MDC) injection. Log business outcomes, not just technical steps.
- **Metrics:** Inject MicroProfile Metrics / Micrometer. Track domain-specific indicators (e.g., `order_processed_total`) alongside standard system metrics.
- **Health Checks:** Every secondary adapter interacting with an infrastructure dependency (DB, Cache, Third-Party API) must expose a SmallRye Liveness/Readiness health check.

### V. Frontend (React) Alignment
- **Feature-First Structure:** Group by domain feature, matching the backend's Bounded Contexts.
- **Type Safety:** Maintain a strict 1:1 mapping between React TypeScript interfaces and Quarkus REST DTOs.
- **Observability in UI:** Embed OpenTelemetry web instrumentation for user-action tracking and capture core web vitals natively.

## Code Generation & Review Instructions

When generating or reviewing code for this project, validate it against the following rules:
1. **Check Dependencies:** If a class in the `domain` package imports `jakarta.*`, `io.quarkus.*`, or `org.hibernate.*`, fail immediately and rewrite it.
2. **Check Ports:** Ensure the REST Endpoint calls an Inbound Port (Use Case interface), *never* a direct Service implementation or a Repository.
3. **Check Observability:** Ensure error paths log structured exceptions and increments failure metrics. Ensure success paths map tracing contexts correctly.
4. **Style:** Write clean, self-documenting Java 25 and modern TypeScript. Prefer functional paradigms, streams, and immutability.

## Governance
This Constitution supersedes all other practices.
- All Pull Requests and Code Reviews MUST verify compliance with the Core Principles.
- Amendments to this constitution require documentation, rationale, and a version bump.
- Versioning policy:
  - MAJOR: Backward incompatible governance/principle removals or redefinitions.
  - MINOR: New principle/section added or materially expanded guidance.
  - PATCH: Clarifications, wording, typo fixes, non-semantic refinements.

**Version**: 1.0.0 | **Ratified**: 2026-05-21 | **Last Amended**: 2026-05-21
