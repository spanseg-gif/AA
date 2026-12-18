# Aquarium Adventures — Master Product & Delivery Register

Last consolidated: 18 December 2026  
Purpose: single working register for the parallel GitHub implementation and later Base44 update.

## Status definitions
- **Existing in Base44 (reported):** previously verified or reported in the current Base44 app; must still be re-audited before migration.
- **Prototype in GitHub:** implemented only in this repository; not production-ready until tested.
- **Planned:** required but not yet implemented.
- **In progress:** active work.
- **Blocked / decision needed:** cannot responsibly complete until the missing evidence or decision is available.
- **Verified:** implemented and passed defined acceptance checks. A written requirement alone is never Verified.

## A. Platform, ownership and delivery

| ID | Requirement | Status | Acceptance / notes |
|---|---|---|---|
| PLAT-01 | Maintain Base44 and GitHub tracks in parallel | In progress | Base44 remains intact; GitHub is an independent build track. |
| PLAT-02 | Android app, Google Play first | Planned | Install, navigation, offline/error handling, permissions, privacy and store-readiness tested on Android devices. |
| PLAT-03 | iPhone support later | Planned | Architecture must not prevent later iOS packaging. |
| PLAT-04 | Mobile-first responsive experience | Prototype in GitHub | Core screens fit common phone widths; compact layout and accessible touch targets. |
| PLAT-05 | PWA / native packaging strategy | Decision needed | Validate PWA and Capacitor/native requirements before committing to release architecture. |
| PLAT-06 | Preserve and reconcile Base44 data | Planned | Inventory/export, field mapping, IDs, deduplication, validation and rollback plan required. No import has occurred. |
| PLAT-07 | Keep a traceable project register | In progress | This file is the master register; update statuses as work is actually completed. |
| PLAT-08 | Secure configuration and secrets | Planned | No secrets in source control; environment variables and least-privilege access. |
| PLAT-09 | Accessibility and usability | Planned | Keyboard support, labels, contrast, readable text and screen-reader semantics. |
| PLAT-10 | Quality gates | Planned | Build, tests, lint, security checks and documented release checklist. |

## B. Brand, homepage and navigation

| ID | Requirement | Status | Acceptance / notes |
|---|---|---|---|
| UX-01 | Aquarium Adventures identity and consistent visual system | Existing in Base44 (reported); GitHub prototype | Preserve recognisable brand while creating consistent typography, spacing, colour and components. |
| UX-02 | Compact mobile-first homepage | Prototype in GitHub | Key actions and useful information above the fold; avoid unnecessary scrolling. |
| UX-03 | Clear primary navigation | Prototype in GitHub | Direct routes/sections for core aquarium features; no dead links presented as finished. |
| UX-04 | Expandable sections where useful | Planned | Use progressive disclosure instead of long stacked pages. |
| UX-05 | Common names as default labels | Planned | Common name prominent in lists, dropdowns and My Aquarium. |
| UX-06 | Scientific names as supporting information | Planned | Display scientific name where useful without displacing common name. |

## C. Species catalogue and content

| ID | Requirement | Status | Acceptance / notes |
|---|---|---|---|
| CAT-01 | Fish catalogue | Existing in Base44 (reported) | Last reported Base44 baseline: 114 FishProfile records, all drafts, none published. Re-audit before migration. |
| CAT-02 | Distinguish profiles from research candidates | Existing in Base44 (reported) | FishProfile, CatalogueEntry candidates and published profiles remain separate counts and states. |
| CAT-03 | Maintain an explicit research catalogue inventory | In progress | Candidate discoveries must be recorded and traceable; never imply they are already profile records. |
| CAT-04 | Shrimp / freshwater crustacean catalogue | Existing in Base44 (reported) | 12 admin-only shrimp CatalogueEntry research records reportedly seeded; candidates are not published profiles. |
| CAT-05 | Other crustaceans | Planned | Build a properly organised crustacean catalogue with meaningful subcategories; the current Base44 Crustaceans tab has no subcategories. |
| CAT-06 | Snail catalogue | Planned; Base44 issue reported | Snails tab was observed empty. Populate only with researched and validated species entries. |
| CAT-07 | Aquatic plant catalogue | Planned; Base44 issue reported | Plants tab was observed empty. Include suitable plant profiles and care information. |
| CAT-08 | Broader aquatic species scope | Planned | Whole aquarium scope, not shrimp-only: fish, invertebrates, plants and relevant aquatic organisms. |
| CAT-09 | Taxonomy and identification | Planned | Accepted names, synonyms, spelling variants, identification cautions and source traceability. |
| CAT-10 | No duplicate species from synonyms | Planned | Canonical species identity with aliases/synonyms and reviewed merges. |
| CAT-11 | Species images and licensing | Planned | Record image source, creator, licence, attribution and usage rights; do not assume images are reusable. |
| CAT-12 | South African legality and sourcing | Planned | Research legal restrictions, invasive status, conservation status and responsible sourcing; distinguish legal facts from advice and uncertainty. |
| CAT-13 | Main categories and subcategories across the whole catalogue | Planned | Organise every relevant catalogue area—not only fish—into clear main categories with useful subcategories grouped inside. Cover fish (e.g. Catfish → Corydoras, Aspidoras, Plecos, Bristlenose, Whiptails; Cichlids → African, South American, Central American, Dwarf, Hybrid & Ornamental), crustaceans, snails and aquatic plants. Subcategory lists must be researched, expandable and maintainable; do not leave category tabs as flat lists or empty placeholders. |

### Category and subcategory navigation requirements
- The catalogue must have a deliberate hierarchy: main category → subcategory → species/profile.
- Fish must be organised into recognisable groups and subgroups, including the user-requested Catfish and Cichlid examples, plus other appropriate groups such as Tetras, Livebearers and Marine Fish.
- Crustaceans, snails and aquatic plants must also have meaningful subcategories appropriate to each group; they must not be left as one undifferentiated list.
- Subcategory selection should filter/show the relevant species, display useful counts or clear empty states, and support search across the hierarchy.
- Do not invent a complete taxonomy prematurely. Research and validate the subcategory structure, allow it to grow, and avoid duplicate or misleading groupings.
- This hierarchy is a required product feature. It is not implemented by the current GitHub prototype, whose category pages are still empty-state placeholders.

## D. Species information profiles

| ID | Requirement | Status | Acceptance / notes |
|---|---|---|---|
| PROF-01 | Species profile pages | Existing in Base44 (reported); GitHub planned | Structured, readable profile with common and scientific names. |
| PROF-02 | Identification and taxonomy | Planned | Include distinguishing features, lookalikes and confidence/caveats. |
| PROF-03 | Care and husbandry | Planned | Tank size/footprint, water parameters, temperature, filtration, flow, diet, habitat and maintenance. |
| PROF-04 | Behaviour and adult size | Planned | Include activity, temperament, social structure and adult—not just juvenile—size. |
| PROF-05 | Habitat and environment | Planned | Natural habitat, water conditions, substrate, planting, cover and swimming zones. |
| PROF-06 | Grouping and sexing | Planned | Minimum group guidance, sex differences and limitations where uncertain. |
| PROF-07 | Breeding and life cycle | Planned | Reproduction, breeding conditions, offspring care and difficulty. |
| PROF-08 | Health and disease | Planned | Symptoms, prevention, welfare-first guidance and escalation cautions. |
| PROF-09 | Conservation and responsible ownership | Planned | Conservation status, wild collection concerns and ethical sourcing. |
| PROF-10 | Evidence and source references | Planned | Show reliable references, source dates and conflicting evidence where relevant. |

## E. Search and discovery

| ID | Requirement | Status | Acceptance / notes |
|---|---|---|---|
| SEARCH-01 | Search by common name | Planned | Primary user-facing search. |
| SEARCH-02 | Search by scientific name | Planned | Scientific name resolves to the same canonical species. |
| SEARCH-03 | Search by synonyms and spelling variants | Planned | Alias matching without duplicate records. |
| SEARCH-04 | AI-assisted species search | Planned | AI may interpret queries but must resolve to reviewed catalogue records; no fabricated profile facts. |
| SEARCH-05 | Search result identity display | Planned | Common name prominent; scientific name supporting. |
| SEARCH-06 | Search across fish, crustaceans, snails and plants | Planned | Type-aware filters and useful empty states. |

## F. My Aquarium

| ID | Requirement | Status | Acceptance / notes |
|---|---|---|---|
| AQUA-01 | User can create and manage aquarium/tank records | Planned | Multiple tanks supported unless product decision changes. |
| AQUA-02 | Record tank dimensions and volume | Planned | Store units and distinguish nominal volume from usable volume. |
| AQUA-03 | Add species to a tank | Planned | Select canonical species; prevent alias duplicates. |
| AQUA-04 | Record quantities and relevant details | Planned | Counts, groups, age/sex where known, notes and acquisition details. |
| AQUA-05 | Personalised compatibility assessment | Planned | Uses actual tank and livestock context; explain warnings and uncertainty. |
| AQUA-06 | Care and maintenance tracking | Planned | Scope and reminder model to be defined. |
| AQUA-07 | User privacy and access controls | Planned | Users can only access their own tanks unless explicitly shared. |

## G. Compatibility tools — high-priority domain logic

| ID | Requirement | Status | Acceptance / notes |
|---|---|---|---|
| COMP-01 | Public/general compatibility checker on species information pages | Planned | Usable without sign-in or My Aquarium setup. |
| COMP-02 | Personalised My Aquarium compatibility checker | Planned | Evaluates species against tank conditions, existing inhabitants and group sizes. |
| COMP-03 | Explain reasons, not just yes/no | Planned | Each result includes mechanisms, evidence, severity and caveats. |
| COMP-04 | Evaluate predation and size differences | Planned | Include adult/juvenile size, mouth gape and vulnerable life stages where evidence exists. |
| COMP-05 | Evaluate aggression, territoriality and fin-nipping | Planned | Species-specific behaviour and individual variation. |
| COMP-06 | Evaluate food and habitat-zone competition | Planned | Include feeding mode, swimming zone and resource overlap. |
| COMP-07 | Evaluate tank size, footprint and layout | Planned | Volume alone is insufficient; consider territory, structure and swimming space. |
| COMP-08 | Evaluate group size, age and sex | Planned | Include shoaling needs, sex ratios, breeding and social dynamics. |
| COMP-09 | Evaluate water parameter overlap | Planned | Temperature, pH, hardness, flow and other material needs. |
| COMP-10 | Explain context-dependent or conflicting evidence | Planned | State why sources/outcomes differ; avoid false certainty. |
| COMP-11 | Include likely mechanisms behind injuries/losses | Planned | Explain plausible mechanisms only when supported; do not diagnose a specific incident without evidence. |
| COMP-12 | Distinguish evidence strength | Planned | Label established evidence, limited reports and inference. |

## H. Breeding, health and learning

| ID | Requirement | Status | Acceptance / notes |
|---|---|---|---|
| CARE-01 | Breeding guides | Planned | Species-specific, evidence-backed and welfare-aware. |
| CARE-02 | Fry/juvenile/offspring care | Planned | Feeding, housing, water quality and growth. |
| CARE-03 | Health and disease library | Planned | Prevention, signs, likely causes and safe next steps. |
| CARE-04 | Emergency and veterinary escalation guidance | Planned | Avoid unsafe medication/dosing claims; prompt qualified aquatic veterinary help when needed. |
| CARE-05 | Educational content | Planned | Clear beginner-to-advanced learning resources. |

## I. Administration and publishing

| ID | Requirement | Status | Acceptance / notes |
|---|---|---|---|
| ADMIN-01 | Admin-only research catalogue | Existing in Base44 (reported) | CatalogueEntry research candidates remain private to authorised admins. |
| ADMIN-02 | Manage profile review and publication | Planned | Draft → reviewed → published workflow with audit history. |
| ADMIN-03 | Source and licence review | Planned | Publication checks for factual sources and image rights. |
| ADMIN-04 | Role-based admin permissions | Planned | Server-side enforcement, not UI-only hiding. |
| ADMIN-05 | Catalogue completeness monitoring | Planned | Show counts by entity type and status; avoid misleading aggregate totals. |

## J. Marketplace — explicitly gated

| ID | Requirement | Status | Acceptance / notes |
|---|---|---|---|
| MKT-01 | Marketplace may be developed internally for future release | Planned | Admin-only/internal development permitted. |
| MKT-02 | Marketplace inactive by default | Planned | Feature flag defaults OFF. |
| MKT-03 | No public trace while inactive | Planned | No public navigation, homepage section, placeholder, search result, seller link or public page. |
| MKT-04 | Direct routes and backend/API inaccessible to ordinary users | Planned | Enforce on server/API and route access; UI hiding alone is insufficient. |
| MKT-05 | Deliberate activation process | Planned | Explicit authorised release decision and security review required. |

## K. Quality, privacy and operations

| ID | Requirement | Status | Acceptance / notes |
|---|---|---|---|
| OPS-01 | Authentication and account lifecycle | Planned | Secure sign-up, sign-in, recovery and deletion. |
| OPS-02 | Data backup and recovery | Planned | Document retention, export and restore tests. |
| OPS-03 | Privacy and POPIA review | Planned | South African privacy obligations assessed before release. |
| OPS-04 | Error logging and monitoring | Planned | Avoid logging passwords, tokens or unnecessary personal data. |
| OPS-05 | Performance | Planned | Fast mobile loading, pagination and optimised images. |
| OPS-06 | Offline/poor-network behaviour | Planned | Decide which reference content can be cached safely. |
| OPS-07 | Automated tests | Planned | Unit, integration and end-to-end coverage for critical workflows. |
| OPS-08 | Release checklist | Planned | Android store assets, privacy policy, permissions, support contact and QA sign-off. |


## L. Aquarium troubleshooting and fault-finding system

This is a distinct core feature area. It is not limited to the health/disease library: users must be able to investigate problems with the aquarium system, water, equipment, plants and livestock. The app must guide users through evidence gathering and safe checks rather than guess at a cause.

| ID | Requirement | Status | Acceptance / notes |
|---|---|---|---|
| TROUBLE-01 | Guided aquarium problem finder | Planned | User selects or describes a problem and is guided through relevant questions and observations. |
| TROUBLE-02 | Fish behaviour and appearance troubleshooting | Planned | Cover symptoms such as gasping, hiding, clamped fins, flashing, abnormal swimming, loss of appetite, spots, lesions and unexplained deaths; distinguish signs from diagnoses. |
| TROUBLE-03 | Water-quality fault finding | Planned | Guide testing and interpretation of ammonia, nitrite, nitrate, pH, temperature, hardness and other relevant parameters; account for test units and kit limitations. |
| TROUBLE-04 | Equipment and system fault finding | Planned | Troubleshoot filters, pumps, heaters, lighting, air pumps, leaks and flow; include safe power isolation and electrical safety. |
| TROUBLE-05 | Aquarium-cycle and biological filtration problems | Planned | Investigate new-tank syndrome, cycle disruption, filter cleaning mistakes, overstocking and sudden parameter changes. |
| TROUBLE-06 | Plant health troubleshooting | Planned | Investigate melting, yellowing, holes, algae, poor growth and nutrient/light/CO2 balance without assuming a single cause. |
| TROUBLE-07 | Algae identification and control | Planned | Help distinguish common algae types and investigate contributing conditions; avoid one-size-fits-all chemical fixes. |
| TROUBLE-08 | Invertebrate and snail problems | Planned | Include shrimp/snail deaths, failed moults, shell erosion, inactivity and water-parameter sensitivity. |
| TROUBLE-09 | Diagnostic decision paths | Planned | Ask targeted follow-up questions, explain why each observation/test matters, and narrow possible causes transparently. |
| TROUBLE-10 | Prioritised possible causes | Planned | Rank possibilities only when evidence supports it; separate confirmed observations, plausible causes and unknowns. |
| TROUBLE-11 | Immediate risk and emergency guidance | Planned | Flag urgent actions for suspected toxins, oxygen shortage, heater malfunction, electrical hazards or rapid livestock distress. |
| TROUBLE-12 | Safe step-by-step corrective actions | Planned | Recommend measured, reversible actions first; warn against abrupt parameter changes and unsafe chemical/medication combinations. |
| TROUBLE-13 | Retesting and follow-up | Planned | Tell users what to recheck, when to recheck and what result would change the next step. |
| TROUBLE-14 | Incident history and trend tracking | Planned | Allow users to record test results, symptoms, equipment changes, treatments and outcomes over time. |
| TROUBLE-15 | Photo/video-assisted assessment | Planned | Where supported, use media to help identify visible signs while clearly stating limits; never treat an image alone as a definitive diagnosis. |
| TROUBLE-16 | Species- and tank-aware troubleshooting | Planned | Use livestock species, tank age, volume/footprint, setup, equipment and recorded water tests to tailor questions and risk warnings. |
| TROUBLE-17 | Evidence, uncertainty and escalation | Planned | Show sources and confidence limits; recommend an aquatic veterinarian or qualified specialist when warranted. |
| TROUBLE-18 | Prevention and root-cause learning | Planned | Explain how to reduce recurrence after the immediate issue is stabilised. |

### Troubleshooting design principles
- Do not jump directly from a symptom to a definitive diagnosis.
- Start with urgent safety and livestock-welfare checks, then gather the minimum useful observations and test results.
- Ask for actual measurements, units, test method and timing where relevant; do not invent missing values.
- Distinguish symptoms, observations, test results, likely causes and confirmed causes.
- Explain competing explanations and what evidence would distinguish them.
- Avoid recommending medication, algaecides or chemical treatments without checking species/invertebrate sensitivity, diagnosis uncertainty and product directions.
- Include electrical safety for aquarium equipment and advise disconnecting power safely before handling wet electrical equipment.
- Keep a record of actions and subsequent results so the user can see whether the intervention helped.


## Current verified baseline and cautions
1. Last reported Base44 verification (16 Dec 2026): 114 FishProfile records; all were drafts; none published.
2. Separately, 12 shrimp research candidates were seeded into admin-only CatalogueEntry.
3. These counts must not be combined as if they represent 126 completed/published species profiles.
4. Base44 Plants and Snails tabs were reported empty by the user and need correction/audit.
5. This GitHub repository was empty at project start. No Base44 source code, database export or species dataset has yet been imported.
6. The current GitHub scaffold is only a starting point; features remain planned until implemented and tested.

## Next delivery milestones
1. Repository scaffold and register.
2. Core mobile-first shell and navigation.
3. Data model and catalogue ingestion workflow.
4. Species search, identity resolution and profile pages.
5. My Aquarium data and privacy.
6. Evidence-backed general and personalised compatibility engines.
7. Snails, plants and crustacean catalogue completeness.
8. Admin review/publishing workflow.
9. Marketplace security gate (inactive by default).
10. Android packaging, device QA and release preparation.
11. Base44 audit, data reconciliation and coordinated update.
