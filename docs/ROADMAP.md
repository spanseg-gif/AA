# Aquarium Adventures — GitHub Build Roadmap

This roadmap governs the GitHub `main` implementation, which is the sole active source of truth for application code, catalogue data, research, documentation and releases. Base44 is historical only and is not an active development or migration dependency.

## Phase 0 — Requirements and source preservation
- [x] Archive original Master Change Register v1.20.
- [x] Establish reconciliation rules between v1.20 and current Master Register v2.0.
- [x] Begin implementation of the homepage navigation; the current user-approved structure is three water-type entry points (24 Dec 2026).
- [ ] Complete supporting register reconciliation.
- [ ] Recover exact separately requested page P-037.

## Phase 1 — App shell and navigation
- [x] Three water-type homepage entry points: Fresh Water, Marine Water and Brackish Water.
- [x] Keep Food as a separate South African food section and Chemistry as a separate knowledge/tool area.
- [x] Keep My Aquarium outside the three water-type homepage entry points.
- [x] Place Beginner Setups conceptually under My Aquarium.
- [x] Add global Fault Finding entry.
- [x] Add water-type-first navigation for Fish.
- [x] Add water-type navigation views for Plants and Snails (cross-classified catalogue data and verified coverage remain incomplete).
- [x] Preserve Crustaceans as the wider directory behind the Shrimp homepage entry.
- [x] Include marine coral groups and separate anemones in Marine navigation.
- [ ] Add proper route handling and browser history.
- [x] Publish a public development preview on GitHub Pages; preview must be clearly labelled as work in progress. (Deployment is commit-specific; latest run must be checked before claiming the newest source is live.)
- [ ] Add responsive/accessibility checks and automated UI tests.
- [ ] Replace remaining decorative/illustrative art with approved licensed assets when assets are available.

## Phase 2 — Domain and data foundations
- [ ] Define canonical taxonomy and water-type many-to-many mapping.
- [ ] Define species, alias, profile, candidate, evidence and image-rights models.
- [ ] Define publication lifecycle and review permissions.
- [ ] Define Aquarium, Tank, inhabitant, plant, measurement, additive and activity models.
- [ ] Define repository/service interfaces.
- [ ] Select the backend from the GitHub architecture and approved product requirements; no Base44 audit is a prerequisite.
- [ ] Add schema validation and duplicate detection.
- [ ] Add test fixtures clearly marked as synthetic.

## Phase 3 — Catalogue and research pipeline
- [ ] Reconcile all historical user-supplied and supplier source batches against GitHub `main`; continue until every in-scope item has a traceable status.
- [ ] Reconcile preserved source/intake records against actual GitHub `main` data; historical Base44 records do not count as GitHub completion.
- [ ] Build import preview, alias matching and duplicate review.
- [ ] Populate verified species records progressively.
- [ ] Add plant, snail, marine, coral, anemone and other organism coverage.
- [ ] Keep release readiness separate from indefinite research.
- [ ] Add source provenance and image licensing review.

## Phase 4 — Core user features
- [ ] Species directory, category cards and species profiles.
- [ ] Common-name-first AI-assisted search with scientific names, synonyms and spelling variants.
- [ ] Chemistry learning pages and water-test guidance.
- [ ] My Aquarium multi-tank workspaces and tank-specific records.
- [ ] Beginner Setups under My Aquarium.
- [ ] Public compatibility checker.
- [ ] Personalised tank compatibility checker.
- [ ] Observation-led Fault Finding.
- [ ] Food directory and dated South African product research.

## Phase 5 — Administration, security and data operations
- [ ] Admin catalogue and review queue.
- [ ] Role-based server-side access control.
- [ ] User account registration, login/logout and secure session handling.
- [ ] User account recovery and privacy controls.
- [ ] Audit events for admin actions.
- [ ] Data export, backup and restore.
- [ ] Security testing and tenant-isolation tests.
- [ ] Marketplace remains disabled and denied server-side.

## Phase 6 — Marketplace (private development only)
- [ ] Build Marketplace privately as a separate, feature-gated area while keeping all public navigation, pages, search results and API actions hidden/denied.
- [ ] Build seller and listing workflows behind server-side feature gates.
- [ ] Build supplier document intake and human confirmation workflow.
- [ ] Implement seller contact preferences and WhatsApp link generation.
- [ ] Resolve open pricing, billing, AA Inbox and legal decisions.
- [ ] Perform privacy/security/legal review.
- [ ] Do not activate public Marketplace without explicit user approval.

## Phase 7 — Release readiness
- [ ] Acceptance tests pass on supported mobile and desktop viewports.
- [ ] Accessibility and security checks pass.
- [ ] Catalogue release-readiness criteria are met for the agreed initial scope.
- [ ] Research intake remains open after release.
- [ ] Backups, monitoring, incident response and rollback are documented.
- [ ] Android/PWA release plan is validated; iPhone remains a later target unless changed.


## 20 December 2026 — roadmap status correction

The current user-approved homepage requirement is exactly three water-type entry points: Fresh Water, Marine Water and Brackish Water. Food is a separate South African food section; Chemistry is a separate knowledge/tool area and is not part of cycling. Marine includes corals. Water-type navigation foundations exist, but full many-to-many classification and evidence-verified organism placement remain incomplete. The public GitHub Pages development preview exists; each new commit still requires its own successful deployment and browser/device acceptance testing.
