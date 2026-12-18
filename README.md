# Aquarium Adventures

A mobile-first aquarium companion app. This GitHub project is the independent implementation/prototype track alongside the existing Base44 application.

## Project status
- Repository scaffold: in progress.
- Existing Base44 app: remains the current reference application and source of existing records.
- GitHub app: new implementation; no Base44 data has been imported.
- This scaffold is not yet a production-ready app.

## Product direction
- Android / Google Play first; iPhone later.
- Mobile-first responsive web app with a path to installable PWA and Android packaging (e.g. Capacitor) after architecture validation.
- Common names are the default labels; scientific names and synonyms must be searchable.
- Fish, shrimp and other crustaceans, snails, aquatic plants, species profiles, My Aquarium, and explainable compatibility tools are core areas.
- Marketplace must remain completely invisible and inaccessible to ordinary users until explicitly activated.

## Development
Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
npm run build
```

## Documentation
- [Master Register](docs/MASTER_REGISTER.md) — scope, requirements, statuses and acceptance criteria.
- [Architecture](docs/ARCHITECTURE.md) — proposed system design and migration principles.
- [Decisions & Open Questions](docs/DECISIONS.md) — confirmed decisions and items needing validation.
- [Implementation Status](docs/IMPLEMENTATION_STATUS.md) — what is built, what is not, and what still needs verification.
- [Reconciliation](docs/RECONCILIATION.md) — original v1.20 requirements reconciled with the current register.
- [Acceptance Tests](docs/ACCEPTANCE_TESTS.md) — test scenarios and evidence status.
- [Base44 Audit](docs/BASE44_AUDIT.md) — historical baseline and required audit checklist.
- [Migration Plan](docs/MIGRATION_PLAN.md) — safe migration and cutover gates.
- [Data Dictionary](docs/DATA_DICTIONARY.md) — vendor-neutral domain model.
- [Research Standards](docs/RESEARCH_STANDARDS.md) — evidence, identity and publication rules.
- [Roadmap](docs/ROADMAP.md) — phased GitHub build plan.

## Data integrity
The known Base44 baseline is 114 FishProfile records (all drafts; none published) and 12 admin-only shrimp CatalogueEntry research records, based on the last reported verification on 16 December 2026. These are different record types and must not be added together as published species profiles. The GitHub project currently contains no imported species data.

## Working rule
A feature is only marked verified when implemented and tested. Documentation, placeholders, research candidates, and UI mock-ups do not count as completed functionality.

## Current GitHub build checkpoint
The first navigation foundation has been started:
- Five homepage selections: Fish, Shrimp, Plants, Snails and Chemistry.
- My Aquarium and Fault Finding in global navigation, outside the five primary tiles.
- Fish water-type-first navigation; Plants and Snails water-type navigation.
- Crustaceans directory structure behind the Shrimp entry.
- Chemistry topic navigation and Marine organism coverage including Soft/LPS/SPS corals and separate anemones.
- AI Search entry point (not yet connected to live search).

These screens are structural foundations. Catalogue data, user accounts, saved tanks, AI search, compatibility calculations, Fault Finding logic, backend security and production integrations are not yet implemented or verified.

## Original requirements history
The original Master Change Register v1.20 is preserved at [docs/archive/MASTER_CHANGE_REGISTER_v1.20.md](docs/archive/MASTER_CHANGE_REGISTER_v1.20.md). The reconciliation between it and the current controlling register is documented in [docs/RECONCILIATION.md](docs/RECONCILIATION.md).
