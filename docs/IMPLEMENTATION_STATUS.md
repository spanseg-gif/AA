# Aquarium Adventures — GitHub Implementation Status

**Checkpoint:** 18 December 2026  
**Branch:** `main`  
**Scope:** Independent GitHub build only. This does not change or replace the existing Base44 app.

## Implemented in the repository

### Product/navigation foundation
- [x] Five homepage primary selections: Fresh Water, Marine Water, Brackish Water, Chemistry and Food.
- [x] Water-first navigation: each water type opens organism categories and then subcategories.
- [x] Freshwater, brackish and marine organism groups are represented in the shared taxonomy, including coral groups and separate anemones.
- [x] Global navigation includes My Aquarium, Fault Finding, AI Search and the public Compatibility Checker.
- [x] Food directory navigation shell.
- [x] Public Compatibility Checker requirement/interface shell with explanatory risk dimensions; no species selection or live compatibility engine yet.
- [x] Separate personalised compatibility checker requirement recorded for each individual tank; not implemented.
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
- Database/backend, authentication, account registration/login and account recovery.
- Persistent My Aquarium data and tank isolation.
- Chemistry explanations and test interpretation.
- Live AI Search and external research integration.
- Public and tank-specific compatibility logic (the public navigation/scope shell exists; no live compatibility calculations or evidence explanations are connected).
- Fault Finding diagnostic engine.
- Food/product directory and South African availability research.
- Admin review/publishing workflows.
- Server-side permissions and security tests.
- Marketplace implementation. Private development is planned, but it must remain hidden and inaccessible to ordinary users until explicitly activated.
- Production deployment and Android packaging.

## Open requirements and dependencies
- P-037: exact description of the separately requested page is still required; keep open.
- Base44 audit: do not call Base44 tools until the user confirms credits have renewed or been added, as recorded in original v1.20.
- Five original research batches: not yet reconciled.
- Current Base44 record totals: historical figures only; require fresh audit.
- Backend and migration decisions: pending Base44 audit and documented evaluation.

## Completion rule
A checkbox moves to verified only after implementation, execution of its acceptance tests, and retained evidence. Documentation and navigation shells are not proof of full feature completion.
