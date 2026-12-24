# Aquarium Adventures

A mobile-first aquarium companion app. The GitHub repository is the active project source of truth for application code, research, documentation and releases.

## Project status
- Repository scaffold: in progress.
- GitHub repository: sole active development and documentation source.
- The application remains under active implementation; do not treat prototype screens as completed production features.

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

## Existing 114 profile inventory
The original 114-row FishProfile reconciliation is preserved in six files under `research/catalogue/fish/` (batches 01–06). These contain all 114 supplier/profile labels and their reuse, merge, new-candidate or unresolved-hold decisions. They are migration/research records, not 114 completed app dossiers. See [the catalogue population tracker](docs/CATALOGUE_POPULATION_STATUS.md) for verified counts and remaining work.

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
- [GitHub main audit](docs/GITHUB_MAIN_AUDIT_2026-12-20.md) — authoritative catalogue counts, source-of-truth correction and remaining work.
- [Recovered PR #4 transformation audit](docs/audits/PR4_TRANSFORMATION_AUDIT_2026-12-19.md) — two audit comments preserved verbatim; not Audit 02 or Audit 03.
- [Audit discrepancy register](docs/audits/AUDIT_DISCREPANCY_REGISTER_2026-12-24.md) — recovered evidence, unresolved discrepancies and audit-repair status.

## Data integrity
Historical migration figures (114 FishProfile drafts and 12 admin-only shrimp research records, last reported 16 December 2026) are not current GitHub catalogue counts and must not be represented as published species profiles. GitHub research candidates, preview records and published profiles are tracked separately.

## Working rule
A feature is only marked verified when implemented and tested. Documentation, placeholders, research candidates, and UI mock-ups do not count as completed functionality.

## Current GitHub build checkpoint
The first navigation foundation has been started:
- Exactly three water-type homepage entry points: Fresh Water, Marine Water and Brackish Water.
- Food is a separate South African food section; Chemistry is a separate knowledge/tool area, not part of cycling.
- Marine includes corals. My Aquarium and Fault Finding remain accessible through global navigation.
- Fish water-type-first navigation; Plants and Snails water-type navigation.
- Crustaceans directory structure behind the Shrimp entry.
- Chemistry topic navigation and Marine organism coverage including Soft/LPS/SPS corals and separate anemones.
- AI Search entry point (not yet connected to live search).

These screens are structural foundations. Catalogue data, user accounts, saved tanks, AI search, compatibility calculations, Fault Finding logic, backend security and production integrations are not yet implemented or verified.

## Original requirements history
The original Master Change Register v1.20 is preserved as historical project material at [docs/archive/MASTER_CHANGE_REGISTER_v1.20.md](docs/archive/MASTER_CHANGE_REGISTER_v1.20.md). The reconciliation between it and the current controlling register is documented in [docs/RECONCILIATION.md](docs/RECONCILIATION.md).
