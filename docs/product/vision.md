# Vision

> **Status:** Current · rewritten 2026-12-02 as a high-level, stable statement (the lead: a vision, a mission and an "about", with no current state or plan). The problem, the users, the value and the principles are the September 2026 originals, lightly trimmed; principle 4's last sentence added 2026-12-03 (register 246). What is built and what is next is in the [plan](plan.md).

## Vision

Anyone with a food allergy or dietary need can order from the small bakery or coffee shop around the corner as confidently as from a big chain.

## Mission

A pickup-first marketplace that puts dietary safety at the centre of discovery, and gives small shops and home-based makers a simple, verified way to sell and run their orders.

## About

A marketplace connecting customers with local bakeries and coffee shops and with independent or homemade vendors: dietary preference matching, order customization, a live order queue for the vendor, and sponsored placement in search. Customers order ahead and pick up; delivery can be added later without reworking the core.

## Problem

Generic delivery marketplaces optimize for speed and coverage, not for trust and discovery. Customers with allergies or specific dietary preferences face real friction, and real risk, ordering from small local bakeries and coffee shops that don't run sophisticated systems. Meanwhile, small shops and home-based food makers have no accessible path to reach these customers online without adopting a heavyweight point-of-sale or delivery-platform stack built for a different problem.

## Who it's for

- **Customers with dietary constraints** (allergies, preferences) who want to discover and order from local bakeries and coffee shops safely and confidently.
- **Small shops** (bakeries, coffee shops) who want a simple digital storefront, ordering and pickup management without enterprise point-of-sale tooling.
- **Independent and home-based vendors** who want a legitimate, verified path to list and sell niche or homemade goods.

## Value proposition

A pickup-first marketplace that puts dietary safety and preference matching at the centre of discovery, gives small and home-based vendors a low-friction path to real customers, and gives shop owners real-time order visibility without heavyweight tooling.

## What success looks like

The measures behind the [OKRs](okrs.md):
- Time to first order for a newly onboarded vendor.
- Share of orders with zero allergy-related incidents: the north-star safety measure.
- Order cycle time, from placed to ready for pickup.
- Vendor retention and repeat listing.

## Guiding principles

1. **Dietary safety is first-class, not an afterthought.** Allergy and preference data is surfaced at browse, at customization and at cart, not buried in a profile page.
2. **Extensible by design.** Fulfillment, ranking and payments are modelled so delivery, ad auctions and other later capabilities can be added without reworking the core domain.
3. **Small and home-based vendors are first-class actors,** not an edge case bolted onto a shop-centric model.
4. **Ship a small, real thing before a big, theoretical one.** A deliberate MVP line beats speculative generality. The line limits what is built, not how well: what is built is designed for its target state and built to a professional standard ([tech stack, principle 6](../architecture/tech-stack.md)).
5. **Zero trust: no security decision relies on network position alone.** Every service validates its own authentication and authorization, whatever sits in front of it ([ADR-0006](../architecture/adr/0006-auth-authz-model.md), [ADR-0008](../architecture/adr/0008-api-gateway.md)).

## Non-goals, for now

Delivery and dispatch, a business-to-business ingredient-supplier flow, a full ad-bidding platform, and multi-region scale. Each is a deferred decision recorded in the ADRs, not an omission.
