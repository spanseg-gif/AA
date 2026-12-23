# Aquarium Adventures — Initial Data Dictionary

This is a vendor-neutral conceptual dictionary for the GitHub build. It is not yet a production database schema. Field types, constraints and relationships must be validated against the chosen backend and the Base44 audit.

## Catalogue identity

### CanonicalOrganism
| Field | Meaning |
|---|---|
| id | Stable canonical identity; never derive from a mutable common name |
| commonName | Primary display name |
| scientificName | Accepted scientific name where known |
| acceptedNameStatus | accepted / synonym / unresolved / trade_name_only |
| synonyms | Alternate scientific/common names |
| tradeNames | Supplier or commercial labels, retained separately |
| directoryGroups | Linked organism directory groups |
| waterSuitability | Per-water-type suitability records with evidence |
| lifecycle | candidate / draft / in_review / reviewed / published / retired |
| evidence | Research source references |
| createdAt / updatedAt | Audit timestamps |

### SpeciesAlias
- id
- canonicalOrganismId
- aliasText
- aliasType (common, scientific synonym, trade, spelling variant, historical)
- language/region where relevant
- confidence and review status
- evidence references

Aliases resolve to canonical identity. They do not create new species records.

### WaterSuitability
- canonicalOrganismId
- waterType (freshwater, brackish, marine, pond/specialist)
- suitabilityStatus (confirmed, conditional, unsupported, unknown)
- salinity range and units where relevant
- life-stage notes
- acclimation/context notes
- evidence references
- reviewer and review date

### SpeciesProfile
- canonicalOrganismId
- adult size, lifespan, tank footprint and minimum conditions
- temperature, pH, GH, KH and other relevant ranges
- habitat, behaviour, social/group needs and activity zone
- filtration, oxygenation, substrate, plants and cover
- diet and feeding
- breeding and juvenile care
- health and prevention
- compatibility notes
- conservation, legal and sourcing context
- difficulty assessment
- review state and date

Do not force irrelevant fields to contain generic text. Use explicit unknown/not-applicable states where suitable.

## Evidence and media

### EvidenceReference
- id, title, publisher/author, URL/DOI or stable identifier
- publication date and access date
- evidence type and quality
- relevant quotation/notes or claim mapping
- conflict notes and confidence
- regional applicability

### ImageRightsRecord
- asset ID and file path
- species/organism association
- source URL and creator
- licence name and licence URL
- attribution text
- commercial-use and modification permissions
- review date and reviewer

## My Aquarium

### Aquarium
- id, ownerUserId, name, waterType
- dimensions, units, declared volume and estimated usable volume
- location label (private to owner)
- substrate, hardscape, setup date and notes
- status and timestamps

### AquariumInhabitant
- id, aquariumId, canonicalOrganismId
- quantity, life stage, sex/ratio where known
- date added, source/identity confidence, notes
- status (present, removed, deceased, rehomed)

### AquariumPlant
Can share the inhabitant framework where appropriate, but must preserve plant-specific fields:
- variety/cultivar, quantity, planting location, planting date
- growth/health observations, propagation and notes

### WaterTestReading
- id, aquariumId, parameter, value, unit
- method/test kit, testedAt, notes
- source/enteredBy and validation metadata

### ChemicalAddition
- id, aquariumId, product/substance, amount, unit
- addedAt, reason, related event, notes
- Must remain distinct from a water-test reading.

### AquariumActivity
- id, aquariumId, eventType, occurredAt
- related entity ID, before/after details where appropriate
- notes and actor

## Compatibility

### CompatibilityAssessment
- species/organism pair or multi-species context
- water type and aquarium context
- outcome (suitable, precautions, not recommended, insufficient evidence)
- risk mechanisms and rationale
- size/age/sex/group/behaviour/food/zone/habitat considerations
- evidence references, uncertainty and review date
- distinguish general pairing assessment from user-specific tank assessment

## Administration and governance
- User, Role, Permission and AuditEvent.
- AuditEvent records actual actor, affected user/record, action, timestamp and before/after values.
- FeatureFlag controls release gates. Marketplace disabled must be enforced server-side.
- Never store plaintext passwords or secrets in application records or repository files.


## Canonical product knowledge

### Product (canonical)
- id, brand/manufacturer, exactName, variant/formula, packSize, productType, primaryFunction, secondaryFunctions, aliases/searchTerms
- activeIngredients/composition/guaranteedAnalysis, intendedUse, limitations, exclusions, targetWaterTypes, targetOrganisms, targetProblems/conditions
- labelDose, doseUnits, applicationMethod, frequency, duration, filtrationInstructions, monitoringInstructions, contraindications, interactions, livestockSensitivity, overdoseRisks
- manufacturerSources, independentEvidence, evidenceQuality, uncertainty, reviewer, reviewedAt, reviewDueAt, publicationStatus
- South African retailer listings (retailer, exact product URL, pack variant, price/dateChecked, stock/dateChecked)
- image source, owner, licence/permission, attribution, permittedUse, altText

### ProductContextLink (many-to-many)
- id, productId, appContext (Plants, Food/Fish Nutrition, Fish Health, Invertebrate Health, Water Preparation, Water Clarity, Algae Control, Chemistry, Fault Finding, My Aquarium), contextTopic, displaySummary, relevanceEvidence
- A product has one canonical Product identity and zero or more context links. Context links never create duplicate product records.

### ProductVariant (only where needed)
- id, productId, exactVariantName, formula/strength, packSize, regionalLabel, labelSource, variantStatus
- Use a separate variant when formula, strength, directions or regional label differ materially; do not merge variant-specific dosing/safety.

### ProductRetailerListing
- id, productId, variantId, retailer, exactListingUrl, packSize, observedPriceZAR, priceCheckedAt, stockStatus, stockCheckedAt
- Retailer listing and availability are dated observations, not permanent product facts.

### ProductEvidence
- id, productId, sourceType (manufacturer label, manufacturer page, SDS, independent study, veterinary reference, retailer listing), sourceUrl, publicationDate, accessedAt, evidenceStrength, claimSupported, limitations
- Separate manufacturer marketing claims from independent evidence and AA interpretation.

### ProductImageRights
- id, productId, imageUrl, sourceOwner, licenceOrPermission, permissionEvidence, attribution, allowedUse, checkedAt
- Do not embed retailer/manufacturer product images without verified permission/licence; use exact listing links and neutral placeholders until cleared.

### ProductSafetyReview
- id, productId, variantId, targetWaterType, targetOrganism, risk, contraindication, biofilterImpact, plantImpact, invertebrateImpact, evidence, reviewer, reviewedAt
- Medicine dosing and safety must be variant/label-specific. Freshwater Ich and marine Cryptocaryon remain distinct treatment contexts.

Product identity, variants, context links, retailer listings, evidence, image rights and safety review must remain separate so changes can be audited without duplicating the product.


## My Aquarium — optional fields and local-only personal data (18 December 2026)

### TankRecord
- id, user-local tank name, optional photo, optional waterType, optional setupDate
- optional dimensionsLength, dimensionsWidth, dimensionsHeight, dimensionUnit
- optional grossVolumeEstimate (derived only from complete dimensions; labelled estimate), optional userEnteredUsableVolume
- optional temperature, pH, GH, KH, TDS/conductivity, salinity and other water readings
- optional equipment, substrate, hardscape, lighting, filtration, plants, inhabitants and quantities
- optional setup/cycling details and maintenance history
- All fields nullable/optional; missing is not zero and must not be replaced by a guessed default.

### TankReading
- id, tankId, parameter, value, unit, measuredAt, optional method/testKit, optional userNote
- Distinguish measured readings from estimates/imported values. Readings and notes remain local to the device.

### TankJournalNote
- id, tankId, optional relatedRecordType/relatedRecordId, noteText, createdAt, updatedAt
- Free-form private note; no mandatory structured fields. Owner can edit/delete.

### FaultFindingInvestigation
- id, tankId, tankNameSnapshot, waterType, concern, reported symptoms/affected organisms, onset, progression and recent changes
- Optional keeper-reported readings by parameter, each with a validated numeric value and explicit unit
- Optional free-text additional readings, test method/kit and measurement notes; these are displayed as keeper-reported and are not parsed for urgency
- Reported urgent signs, createdAt
- A saved Action Plan references both this investigation ID and the tank ID

### FaultFindingActionPlan
- id, tankId, investigationId, createdAt
- suspected causes with the evidence/rationale that makes each one possible; never treat a suspected cause as a confirmed diagnosis
- ordered actions with priority, safe instructions, rationale and individual status (not_started, in_progress, completed, not_applicable)
- append-only progress entries for action-status changes and reassessments (outcome, note, timestamp)
- Keep prior plans and progress entries; a new investigation creates a new plan rather than replacing an earlier one
- If its tank is removed or its active ID is ambiguous, keep the plan visible in an archive under the original tank name/ID; never relink by tank name

### Local storage/privacy constraint
- TankRecord, TankReading, TankJournalNote, FaultFindingInvestigation, FaultFindingActionPlan, livestock/plant/equipment/treatment/maintenance records and related personal photos are local-device data only.
- No server persistence, cloud sync, analytics transmission, AI transmission or public/admin visibility.
- Any future export/import must be user-initiated and local unless a new explicit privacy requirement is approved.
- Clearing browser/app data or losing the device can lose data; do not represent local browser storage as backup or cross-device sync.
