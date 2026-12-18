# Initial Architecture

## Current implementation choice
The repository starts as a React + TypeScript + Vite client application. This is a deliberately lightweight prototype foundation, not a final backend or native-mobile decision.

## Proposed layers
1. **Presentation:** mobile-first React screens and accessible reusable components.
2. **Domain:** typed species, tank, compatibility, evidence and publication concepts; business rules should not live only inside UI components.
3. **Data access:** repository/service interfaces so the UI is not tied to one database vendor.
4. **Backend:** to be selected after inspecting Base44 capabilities and export options. Supabase is a candidate, not a decision.
5. **Mobile delivery:** validate installable PWA and Android packaging (potentially Capacitor); iOS remains a later target.

## Core domain entities (conceptual)
- Species: canonical taxonomic identity, common name, scientific name, rank and lifecycle state.
- SpeciesAlias: synonyms, historical names, common-name variants and spelling aliases linked to one Species.
- SpeciesProfile: reviewed husbandry, behaviour, habitat, breeding, health and conservation information.
- CatalogueEntry: research/candidate record, not automatically a SpeciesProfile or published species.
- EvidenceSource: source metadata, URL/identifier, publication date, access date, evidence notes and licence/rights metadata.
- Aquarium: owner, dimensions, units, calculated/declared volume and setup details.
- AquariumStock: aquarium, species, quantity, group/sex/age details and notes.
- CompatibilityAssessment: species pair, context, outcome, risk factors, rationale, evidence and uncertainty.
- User, Role and AuditEvent: identity, permissions and traceability.
- FeatureFlag: server-enforced release gates, especially Marketplace.

## Data integrity rules
- Stable canonical species IDs; aliases resolve to canonical IDs.
- Candidate/research records, draft profiles, reviewed profiles and published profiles are distinct states/entities.
- Never infer a profile is complete from a catalogue row existing.
- Preserve source provenance and image licence details.
- Keep Base44 IDs and source metadata during migration where feasible.
- Import through staged validation and duplicate detection; never overwrite the only source copy.
- Compatibility results are contextual and explainable, not an unqualified universal yes/no.

## Security principles
- Enforce authorisation on backend operations, not only by hiding buttons or routes.
- Users may access only their own aquarium records.
- Admin-only catalogue and moderation operations require server-side role checks.
- Marketplace disabled means public UI, routes, search and backend actions all deny access.
- Store secrets in environment configuration; never commit tokens or credentials.
- Minimise personal data and plan for POPIA compliance.

## Migration strategy
1. Audit Base44 entities, fields, relationships, workflows and access rules.
2. Obtain authorised exports and preserve immutable backups.
3. Map IDs and fields to the target model; record all transformations.
4. Validate counts, relationships, aliases, duplicates, nulls and publication states.
5. Import into a staging environment.
6. Compare record-level samples and aggregate counts.
7. Obtain approval before any production cutover.
8. Keep rollback and Base44 continuity until the new system is proven.

## Decisions still open
Backend, authentication, image storage, offline model, analytics, notifications, native packaging and deployment. These are recorded in [DECISIONS.md](DECISIONS.md).


## Implemented domain foundation (18 December 2026)
- `src/domain/taxonomy.ts` contains shared water-type and directory group constants, including the cross-category organism group matrix.
- `src/domain/catalogue.ts` defines vendor-neutral types for canonical organisms, aliases/evidence, lifecycle state, water suitability, difficulty assessments and image rights.
- `src/App.tsx` uses the shared taxonomy for its first navigation shell.
- These are application-layer foundations only. No production database, persistence, import pipeline, authentication or backend authorisation is connected yet.
- See `docs/IMPLEMENTATION_STATUS.md` for the verified/not-yet-verified boundary.
