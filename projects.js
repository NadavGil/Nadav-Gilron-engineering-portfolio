window.PORTFOLIO_PERSON={"name":"Nadav Gilron","alias":"ngilron"};
window.PORTFOLIO_PROJECTS=[
  {
    "id": "objectives-runtime",
    "category": "Managed package / Apex + metadata",
    "title": "Scheduling Objectives from Metadata to Runtime",
    "role": "End-to-end feature implementer",
    "summary": "Extended configurable scheduling objectives through schema, permissions, validation, data preparation, serialization, and tests.",
    "lesson": "Metadata becomes runtime behavior only when object fields, layouts, access, triggers, queries, and outbound contracts move together.",
    "contributions": [
      "Service-goal schema and trigger validation",
      "Skill-preference configuration and tests",
      "Same-site objective parameters",
      "Permission and installation coverage"
    ],
    "color": "#52e0ad"
  },
  {
    "id": "routing",
    "category": "Managed package / routing",
    "title": "Routing, Geospatial Validation & Predictive Travel",
    "role": "Feature and reliability contributor",
    "summary": "Improved routing preparation and predictive-travel selection across provider modes, time boundaries, overlapping slots, and invalid coordinates.",
    "lesson": "Routing correctness sits at the intersection of geospatial validity, provider configuration, and temporal slot selection.",
    "contributions": [
      "Provider-aware data preparation",
      "Predictive-slot fallback behavior",
      "Stable-timezone comparisons",
      "Coordinate normalization and tests"
    ],
    "color": "#61c7eb"
  },
  {
    "id": "observability",
    "category": "Managed package / operations",
    "title": "Service Metrics & Failure Classification",
    "role": "Observability contributor",
    "summary": "Added and refined metrics and diagnostic context across scheduling entry points so availability signals reflected real service health.",
    "lesson": "Expected customer errors and platform failures need different operational outcomes, while both must close timing metrics reliably.",
    "contributions": [
      "Broad entry-point instrumentation",
      "Controlled client-error classification",
      "Availability graph corrections",
      "Exception source context"
    ],
    "color": "#8198ff"
  },
  {
    "id": "rules",
    "category": "Managed package / rule engine",
    "title": "Rule Validation & Scheduling Edge Cases",
    "role": "Recurring domain bug-fix contributor",
    "summary": "Fixed gap-rule overlap, territory boundaries, skill violations, booking precision, duplicate violations, and priority propagation.",
    "lesson": "The reliable pattern was to isolate the exact boundary, encode it in a focused test, then make the smallest domain correction.",
    "contributions": [
      "Gap-rule overlap regression",
      "Exact territory-boundary tests",
      "Booking-duration rounding",
      "Priority and violation correctness"
    ],
    "color": "#bd8df2"
  },
  {
    "id": "availability",
    "category": "Java services / temporal correctness",
    "title": "Resource Availability, Shifts & Breaks",
    "role": "Implementer across several availability features",
    "summary": "Handled overlapping shifts, soft breaks, absences, overtime, continuous availability, and horizon boundaries.",
    "lesson": "Temporal correctness is a domain problem: overlap semantics, breaks, overtime, and continuous windows interact.",
    "contributions": [
      "Cross-boundary shift merging",
      "Soft-break trimming",
      "Continuous 24/7 availability",
      "Feature-gated overtime behavior"
    ],
    "color": "#ff8a70"
  },
  {
    "id": "relocation",
    "category": "Java services / relocation",
    "title": "Relocation & Territory Membership",
    "role": "Feature implementer and defect owner",
    "summary": "Made relocation deterministic by splitting temporal membership windows while preserving resource identity and valid secondary behavior.",
    "lesson": "Canonical temporal windows prevent stale or contradictory territory context from leaking into optimization.",
    "contributions": [
      "Relocation preprocessing",
      "Split-record identity",
      "Cache correction",
      "Broad regression matrix"
    ],
    "color": "#f2c75c"
  },
  {
    "id": "horizons",
    "category": "Cross-service scheduling",
    "title": "Optimization Horizon Across Request Types",
    "role": "Cross-repository implementation contributor",
    "summary": "Implemented horizon changes across booking, resource scheduling, rule validation, long-running flows, and upstream data preparation.",
    "lesson": "One boundary meaning must survive timezone conversion and every synchronous or asynchronous request path.",
    "contributions": [
      "Shared horizon contract",
      "Timezone normalization",
      "Controlled rollout",
      "Invoked-work inheritance"
    ],
    "color": "#52e0ad"
  },
  {
    "id": "infeasibility",
    "category": "Response correctness",
    "title": "Infeasibility Recovery & Complex Work",
    "role": "Recurring defect investigator",
    "summary": "Repaired stale assignments, detected infeasible chains, bounded travel traversal, and surfaced actionable failures.",
    "lesson": "An optimizer's partial result must become a correct domain state rather than leaving stale work behind.",
    "contributions": [
      "Stale-task correction",
      "Complex-chain analysis",
      "Bounded travel linkage",
      "Customer-facing failures"
    ],
    "color": "#61c7eb"
  },
  {
    "id": "toggles",
    "category": "Shared infrastructure",
    "title": "Feature Toggle Infrastructure",
    "role": "Shared-infrastructure implementer",
    "summary": "Built shared rollout evaluation and helped move configuration and initialization out of individual translation paths.",
    "lesson": "Central rollout controls let risky behavior change safely without duplicating decisions in every service.",
    "contributions": [
      "Shared evaluator and predicates",
      "Safe request-context lookup",
      "Configuration relocation",
      "Enabled/disabled verification"
    ],
    "color": "#8198ff"
  },
  {
    "id": "policy-model",
    "category": "Shared contracts",
    "title": "Generic Scheduling Policy Model",
    "role": "Data-model and adaptor implementer",
    "summary": "Introduced typed policies, rules, objectives, parameters, schema generation, serialization tests, and service adaptation.",
    "lesson": "Generated contracts are safest when schema, typed classes, serialization, and adaptors change as one unit.",
    "contributions": [
      "Typed policy hierarchy",
      "Schema-led generation",
      "Nested serialization tests",
      "Objective adaptor mapping"
    ],
    "color": "#bd8df2"
  }
];
