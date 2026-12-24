# Aquarium Adventures — File Directory Guide

This document explains where project material belongs. The authoritative full requirements are in `docs/MASTER_REGISTER.md`.

## Repository map

```text
AA/
├── README.md
├── package.json
├── index.html
├── vite.config.ts
├── tsconfig*.json
├── .gitignore
├── .env.example
├── docs/
│   ├── archive/MASTER_CHANGE_REGISTER_v1.20.md
│   ├── audits/PR4_TRANSFORMATION_AUDIT_2026-12-19.md
│   └── audits/AUDIT_DISCREPANCY_REGISTER_2026-12-24.md
│   ├── MASTER_REGISTER.md
│   ├── FILE_DIRECTORY.md
│   ├── ARCHITECTURE.md
│   ├── DECISIONS.md
│   ├── ROADMAP.md
│   ├── ACCEPTANCE_TESTS.md
│   ├── DATA_DICTIONARY.md
│   ├── BASE44_AUDIT.md
│   ├── MIGRATION_PLAN.md
│   ├── IMPLEMENTATION_STATUS.md
│   ├── RECONCILIATION.md
│   ├── RESEARCH_STANDARDS.md
│   ├── audits/
│   └── archive/
├── research/
│   ├── catalogue/fish/                 # index + freshwater, brackish and marine research files
│   ├── catalogue/{shrimp,crustaceans,snails,plants,corals,anemones}/
│   ├── taxonomy/
│   ├── compatibility/
│   ├── chemistry/                      # includes SA_PRODUCT_IMAGE_REGISTER.md
│   ├── food/                           # includes SA_PRODUCT_IMAGE_REGISTER.md
│   ├── troubleshooting/
│   ├── health-breeding/
│   ├── south-africa/
│   └── sources/
├── public/
│   ├── images/{brand,categories,educational}/
│   └── icons/
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── styles/
│   ├── components/{navigation,cards,search,forms,badges,shared}/
│   ├── pages/{Home,Fish,Shrimp,Plants,Snails,Chemistry,MyAquarium,Search,FaultFinding,Learning,Account,Admin}/
│   ├── features/
│   │   ├── catalogue/
│   │   ├── ai-search/
│   │   ├── species-profiles/
│   │   ├── difficulty-labels/
│   │   ├── chemistry/
│   │   ├── beginner-setups/
│   │   ├── my-aquarium/
│   │   ├── compatibility/
│   │   ├── food/
│   │   ├── troubleshooting/
│   │   ├── health/
│   │   ├── breeding/
│   │   ├── marketplace/
│   │   └── administration/
│   ├── domain/{models,rules,validation,services}/
│   ├── data/
│   │   ├── fish-preview.ts             # seven sourced, unpublished freshwater test records
│   │   └── aquarium-products.ts        # food/chemistry product cards and source image metadata
│   ├── data/{repositories,adapters,fixtures}/
│   ├── integrations/{base44,ai,payments}/
│   ├── hooks/
│   ├── utils/
│   └── types/
├── tests/{unit,integration,e2e,accessibility,security,fixtures}/
└── scripts/{data-validation,migration,catalogue-import}/
```

## File ownership rules

| Location | Put this here | Do not put here |
|---|---|---|
| `docs/` | Product requirements, architecture, decisions, delivery plans, audits, acceptance tests | Raw species research or application source code |
| `research/catalogue/<group>/` | Species research records and profile evidence for that group | Unverified facts presented as approved profile content |
| `research/taxonomy/` | Accepted names, synonyms, aliases, category/subcategory hierarchy | UI components |
| `research/compatibility/` | Pairing evidence, context and conflicting findings | Unsupported universal yes/no rules |
| `research/chemistry/` | Water-type and parameter research, test interpretation | User-specific tank test logs |
| `research/food/` | Food-type research and South African product/retailer observations | Undated claims of current availability |
| `research/troubleshooting/` | Symptoms, diagnostic questions, possible causes, safe actions and follow-ups | Definitive diagnoses based only on a symptom |
| `research/south-africa/` | South African legal, sourcing, conservation and market evidence | Unverified legal claims |
| `public/images/` | Approved visual assets with recorded licence/attribution | Images copied without usage rights |
| `src/components/` | Reusable presentation components | Feature-specific business rules |
| `src/pages/` | Page-level composition and route screens | Direct database access scattered through UI |
| `src/features/` | Feature workflows: AI search, Chemistry, My Aquarium, Marketplace, etc. | Shared domain definitions duplicated in many features |
| `src/domain/` | Canonical models, validation and business rules | React-only presentation code |
| `src/data/` | Repositories, data adapters and development fixtures | Production secrets |
| `src/integrations/` | Base44, AI and approved external service adapters | Hard-coded credentials |
| `tests/` | Automated checks and controlled test fixtures | Live user data |
| `scripts/` | Repeatable validation, import and migration utilities | One-off undocumented destructive scripts |

## Naming and evidence conventions

- Use descriptive kebab-case names for folders and files where practical.
- Keep species research separate by major group and use canonical scientific identity in filenames or metadata to avoid duplicate common-name records.
- Store common name, scientific name, accepted name status, synonyms and trade/variety labels as structured fields—not only in filenames.
- Every research record should identify its source(s), access/review date, evidence quality, unresolved uncertainty and reviewer/status.
- Record image creator/source, licence, attribution and permitted use.
- South African product availability observations must include seller, exact product, observed date, price in ZAR if captured, and source.
- Never commit passwords, API keys, payment secrets, private user exports or personally identifying data.
- Keep example data synthetic and clearly labelled as fixtures.

## Implementation rule

This is the target directory map, not a claim that every folder already exists. Create folders/files as real work begins. Do not create empty placeholder folders or files and count the feature as implemented. Update this guide when the architecture changes, and keep it aligned with the master register.


## Current fish and product research files

Implemented in the repository: \`research/catalogue/fish/README.md\`, \`freshwater-preview-research.md\`, \`brackish-research-queue.md\`, and \`marine-research-queue.md\`. The GitHub preview data is in \`src/data/fish-preview.ts\`; it contains seven limited freshwater test profiles only. Product evidence and image registers are in \`research/food/SA_PRODUCT_IMAGE_REGISTER.md\` and \`research/chemistry/SA_PRODUCT_IMAGE_REGISTER.md\`, with test card data in \`src/data/aquarium-products.ts\`.

The marine and brackish fish files currently document research scope and gaps; they do not represent populated or published species directories. Product images currently link to retailer/manufacturer-hosted assets; image reuse rights must be cleared before production.

## Cross-classification data storage

Add/maintain a canonical taxonomy and classification register under `research/taxonomy/` (for example `WATER_TYPE_ORGANISM_MATRIX.md`). It must map each canonical organism record to one or more applicable water environments and directory groups. Keep the same record ID across all views; do not duplicate records to make an item appear under Freshwater, Brackish, Marine or Pond.

Ensure dedicated research folders exist in the target structure for `research/catalogue/corals/` and `research/catalogue/anemones/`, plus appropriate marine plants/algae and marine molluscs/invertebrates. These are target locations until verified in the actual repository tree. Update this guide when created.

Research intake remains ongoing after release. Keep raw source batches, dated evidence and candidate records separate from approved public profiles. Release-readiness checks are finite and testable; research completion is not.


## Historical and reconciliation documents

- `docs/archive/MASTER_CHANGE_REGISTER_v1.20.md`: archived original requirements register; original v1.20 text is unchanged and must not be overwritten. Part S (§71) is a labelled audit-reconciliation addendum added 24 December 2026.
- Audit documents: `docs/GITHUB_MAIN_AUDIT_2026-12-20.md`, `docs/RESEARCH_REUSE_AUDIT_2026-12-23.md`, `docs/BASE44_TRANSFER_AUDIT.md`, `docs/BASE44_18_SOURCE_ONLY_RECOVERY.md`, `docs/PREVIEW_REVIEW_2026-12-18.md`, `docs/VERIFICATION_FIX_RUN_852.md`, `docs/IMAGE_VERIFICATION_STAGE_1_FIX.md`, `docs/CATALOGUE_POPULATION_STATUS.md` and `docs/IMPLEMENTATION_STATUS.md` (24 Dec 2026 deep-audit sections), `docs/audits/PR4_TRANSFORMATION_AUDIT_2026-12-19.md` and `docs/audits/AUDIT_DISCREPANCY_REGISTER_2026-12-24.md`. Audit 02, Audit 03 and the Audit 03 verification report are not recovered.
- `docs/RECONCILIATION.md`: records retained, superseded, unresolved and newly added requirements across register versions.
- `docs/ROADMAP.md`: phased GitHub implementation plan.
- `docs/ACCEPTANCE_TESTS.md`: test scenarios and evidence/status register.
- `research/taxonomy/WATER_TYPE_ORGANISM_MATRIX.md`: canonical water-type ↔ organism planning matrix, including marine corals and anemones.

The original register is historical evidence. The current Master Register controls active requirements, with later explicit user instructions superseding earlier conflicts. Supporting documents must remain aligned.


## Freshwater fish research register
- `research/catalogue/fish/freshwater-master-register.md` — master candidate inventory, existing preview distinction, first priority batch, group queues, research dossier checklist and source register.
- `research/catalogue/supplier-candidate-quick-lookup.md` — recovered supplier candidate names, first-pass fish/invertebrate research, morph handling and unresolved source gaps.
- `research/catalogue/supplier/azoo-taiwan-december-shipping-quick-lookup.md` — AZOO Taiwan December shipping sheet transcription and first-pass research for fish, shrimp, clownfish variants and plants.

| `research/catalogue/supplier/aqua-marindo-vs-qps-thailand-difference-register.md` | First-pass scientific-name comparison of Aqua Marindo March and QPS Thailand February supplier lists; shared and list-specific candidate taxa. |


## Master catalogue intake register

- `research/catalogue/MASTER_CATALOGUE_INTAKE_REGISTER.md` — central intake index for all aquatic organism candidates discovered through supplier lists and prior research. Supplier lists are discovery sources, not the limits of AA's catalogue; entries remain research candidates until fully investigated and approved. The register links the detailed supplier and group registers, defines canonical identity/duplicate rules, and tracks reconciliation.


## Central product register

- `research/chemistry/product-register.md` — canonical product intake and research register for water conditioners, water chemistry products, plant nutrients/fertilisers, clarifiers, fish nutrition supplements/tonics, fish medications, invertebrate products and test kits. It defines one canonical product identity with multiple app-context links, evidence, label/safety requirements, South African retailer observations and image-rights review.
- Product-specific research dossiers should be stored under `research/chemistry/products/<brand-or-product-slug>/` (create folders/files as dossiers are researched); include manufacturer label, source log, safety matrix and dated South African listings.
- Product/food image-rights research belongs alongside the relevant product dossier and is summarised in the register; do not treat a retailer image URL as permission to reuse it.
- `src/data/aquarium-products.ts` remains prototype display data, not the authoritative product research register or a production database.
