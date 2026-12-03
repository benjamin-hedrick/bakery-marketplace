> **Status:** Ready · written 2026-12-02 at the lead's request: design search's target state (use cases, access patterns, target scale, costs) before deciding which release builds it; register 246 records the gap and its cause. The lead gave the target scale and the cost approach the same day (open points resolved). Numbered `ARCH-005` until 2026-12-02, an id the C4 component diagrams already had (register 249)

```
WI ID:                ARCH-006
Title:                Search and discovery: the target-state design and its low-cost local and MVP implementation
Type:                 Decision
Epic:                 EPIC-SEARCH
Shared with epic(s):  EPIC-CATALOG, EPIC-ADVERTISING
Hat/Owner:            Architect
Status:               Ready
Size:                 M
Verification class:   V0
ADRs and NFRs affected: ADR-0002, ADR-0004, ADR-0009, ADR-0014, ADR-0022; NFRs section 1; a new ADR
```

**Context / Why**
The lead, 2026-12-02: search must be designed to scale. The working assumption was to design the target state at a large company's scale and to build the local and MVP versions with free or very low cost alternatives behind the same interfaces, but search was never designed at all (register 246). The aim is first to close the gap in the design and to learn from it, and only then to decide the release; it is not a request to pull search into R3.

**What exists** (2026-12-02)
- `SRCH-001`: allergen and diet matching on the customer's own endpoints; the public browse is not personalized.
- `GET /catalog/listings`: the public browse, cacheable, reading one partition per vendor (register 28); the listing cache (`CAT-003`, ADR-0002, ADR-0014).
- The design: Search & Discovery is a core context in `catalog-service` (ADR-0009), fed by Catalog's listing feed, in partnership with Advertising for sponsored slots (`bounded-contexts.md`); tags as the basis of facets, synonyms and collections (ADR-0022's "Discovery"); `SRCH-002` and `SRCH-003` (sponsored blending and ranking) are catalog lines with no spec.
- The NFRs' MVP targets only (section 1); no search line in the budget.

**Requirements**
1. **Use cases**, by persona: the customer (keyword, dietary and tag filters, nearby vendors and pickup times, a vendor's own page, sorting), the vendor (their listings), the admin (moderation queries), and sponsored placement.
2. **Access patterns and data shape:** the queries, filters, facets, sort orders and geography; how fresh the results must be after a listing or stock change; where personalization stops (the public results stay unpersonalized, as now).
3. **Target scale, stated next to the MVP's:** vendors, listings, queries per second at peak, latency, freshness and availability, as assumptions with their reasoning.
4. **Options compared** at both scales, with costs and the budget: the data store's own query and search features with the cache, a managed search service, a self-hosted search engine, and anything the comparison finds; for each, the local stand-in (free), how the index is fed from Catalog's events, and how it fits the adapter, fallback and contract-test rule (an interface, a real and a fake implementation).
5. **A decision** recorded as an ADR: the target state, the MVP and local implementation, and the trigger that moves one to the other.
6. **Then the release:** which milestone builds what (`plan.md`).

**Out of scope**
- Building search.
- The general rule (design the target state, build cheaply) and the other contexts that may lack a target state: register 246 and register 244.

**Dependencies**
- Blocked by: nothing for the design.
- Blocks: `SRCH-002`, `SRCH-003` and any free-text search work.

**Definition of Done**
See `docs/process/definition-of-done.md`. Done when the ADR is accepted by the lead and the plan names the release that builds it.

**AI-agent suitability**
Partial: the use cases, access patterns and option comparison can be drafted (and the option research can be a bounded analysis packet); the target scale, the budget and the decision are the lead's.

**Open Points (working)**
- [x] The target scale's figures (the lead). **Resolved 2026-12-02 (the lead):** hundreds of thousands of listings across thousands of bakeries, and hundreds of searches a minute, up to tens or more a second.
- [x] The budget ceiling for search at MVP scale (the lead). **Resolved 2026-12-02 (the lead):** no hard budget. The design evaluates its options with estimated scale and cost for when it is built, and the lead selects from them. What matters is a reasonable path to scale without a painful redesign or migration; past some cost, a phased design with a migration plan is acceptable. The gap today is a design that can only say "that won't scale".
