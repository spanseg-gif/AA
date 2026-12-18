# Aquarium Adventures — GitHub Implementation Status

**Checkpoint:** 18 December 2026  
**Branch:** `main`  
**Scope:** Independent GitHub build only. This does not change or replace the existing Base44 app.

## Implemented in the repository

### Product/navigation foundation
- [x] Five homepage primary selections: Fish, Shrimp, Plants, Snails, Chemistry.
- [x] My Aquarium and Fault Finding are global navigation destinations, not extra homepage category tiles.
- [x] AI Search entry point and input shell.
- [x] Fish water-type-first directory navigation: Freshwater, Brackish, Marine/Saltwater.
- [x] Plants and Snails water-type directory navigation.
- [x] Shrimp homepage entry opens the wider Crustaceans grouping: Shrimp, Crayfish, Crabs, Other Crustaceans.
- [x] Chemistry navigation for water environments and parameter topics.
- [x] Water-type organism matrix includes freshwater, brackish and marine groups; Marine includes Soft, LPS, SPS and other validated coral groups, with anemones separate.
- [x] Shared taxonomy constants in `src/domain/taxonomy.ts`.
- [x] Vendor-neutral catalogue types in `src/domain/catalogue.ts`.

### Project governance and documents
- [x] Original Master Change Register v1.20 archived verbatim.
- [x] Reconciliation document between original v1.20 and controlling Master Register v2.0.
- [x] Roadmap and acceptance test register.
- [x] Water type × organism matrix.
- [x] Base44 audit checklist and historical checkpoint.
- [x] Data dictionary, research standards and migration plan.
- [x] GitHub Actions build workflow added.

## Implemented but not yet verified
- [ ] Browser test of all navigation paths and mobile layouts.
- [x] TypeScript/Vite build passed in GitHub Actions on commit `f175d94e47deb67b31a18c765dfbd61c762205a1` (run #8; 18 December 2026).
- [ ] Accessibility and keyboard navigation checks.
- [ ] Direct-route and browser-history behaviour.

GitHub Actions run #8 completed successfully: dependency installation and `npm run build` (TypeScript project build + Vite production build) both passed. Browser interaction, responsive layout and accessibility still require separate testing.

## Not yet implemented
- Species/coral/anemone/plant/snail catalogue records connected to the UI.
- Catalogue import, alias resolution and duplicate detection.
- Database/backend, authentication and account recovery.
- Persistent My Aquarium data and tank isolation.
- Chemistry explanations and test interpretation.
- Live AI Search and external research integration.
- Public and tank-specific compatibility logic.
- Fault Finding diagnostic engine.
- Food/product directory and South African availability research.
- Admin review/publishing workflows.
- Server-side permissions and security tests.
- Marketplace implementation. It must remain hidden and inaccessible to ordinary users.
- Production deployment and Android packaging.

## Open requirements and dependencies
- P-037: exact description of the separately requested page is still required; keep open.
- Base44 audit: do not call Base44 tools until the user confirms credits have renewed or been added, as recorded in original v1.20.
- Five original research batches: not yet reconciled.
- Current Base44 record totals: historical figures only; require fresh audit.
- Backend and migration decisions: pending Base44 audit and documented evaluation.

## Completion rule
A checkbox moves to verified only after implementation, execution of its acceptance tests, and retained evidence. Documentation and navigation shells are not proof of full feature completion.
