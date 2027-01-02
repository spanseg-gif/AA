# Aquarium Adventures — Central Aquarium Product Register

**Register ID:** AA-CPR-001  
**Version:** 1.0  
**Created:** 18 December 2026  
**Status:** Requirements and research register; product research and app integration are not yet complete.  
**Canonical location:** `research/chemistry/product-register.md`

## 1. Purpose and controlling rule

Maintain one central, canonical record for each aquarium chemical, treatment, medication, supplement, test product or other relevant product. The same record may be discovered from several app sections, but must never be copied into separate product records just because it is relevant to more than one organism or task.

**Contextual discovery and detailed reference are separate:**
- Users may discover a product in Plants, Fish Nutrition, Fish Health, Shrimp/Invertebrate Health, Water Preparation, Water Clarity, Algae Control or another relevant section.
- The canonical product identity is maintained once. Water-care, water-parameter and test products are discovered under **Chemistry**; fish medicines are discovered under **Medical Care** alongside the relevant disease guidance.
- Contextual sections show a concise explanation and a link to the same canonical product record.
- A product can have multiple context links. Updating the canonical record updates all its appearances.
- Do not create a second product record for a second brand, pack size, formula or regional version when it is genuinely the same product identity; use variants/pack-size records where formulation or label differences matter. Different formulations must not be silently merged.

This is a requirements register, not proof that the product library or all its pages have been implemented.

## 2. Product library taxonomy

The Chemistry product library covers water preparation, water chemistry, clarity, filtration support and testing. It must be searchable by function, product type, target problem, water type, active ingredient and brand. Fish medicines are excluded from Chemistry and surfaced in Medical Care.

### 2.1 Water preparation and conditioning
- Dechlorinators and chloramine conditioners.
- Tap/source-water conditioners and detoxification claims.
- Mineralisation, remineralisation and RO/DI preparation products.
- Sludge, organic-waste and other water-preparation products.
- Record exactly what each product does and does not neutralise; do not assume all conditioners are interchangeable.

### 2.2 Water chemistry and parameter adjustment
- pH buffers and regulators.
- KH/alkalinity, GH, calcium and magnesium products.
- Potassium, iron, trace elements, nitrogen, phosphorus and other nutrient supplements.
- CO2-related products and systems where applicable.
- TDS/conductivity and salinity-related products.
- Explain parameter interactions and warn against chasing readings or making abrupt changes.

### 2.3 Plant nutrition and plant care
- Complete/multi-nutrient fertilisers.
- Potassium, iron, trace-element and macro-nutrient supplements.
- Root tabs and substrate fertilisers.
- Growth supplements and plant conditioners.
- Algae-control products and plant-health treatments.
- Connect to Plants, plant profiles, deficiency guides and planted-tank guidance.
- Clearly distinguish plant fertiliser from water conditioner, pH buffer, algaecide and medication.

### 2.4 Water clarity and filtration support
- Clarifiers/flocculants and cloudiness removers.
- Filter media, adsorbents and resins where product references are in scope.
- Bacterial products and biological-support claims.
- Explain whether a product clumps particles, adsorbs substances, changes filtration demand or claims biological action. Never imply that a clarifier fixes the underlying cause of cloudy water.

### 2.5 Fish nutrition supplements and food enrichment
- General tonics (classification must be based on exact product label, not marketing name).
- Vitamins and vitamin blends.
- Minerals, amino acids and essential fatty-acid supplements.
- Immune-support or recovery-support products (manufacturer claims must be clearly labelled and evidence-checked).
- Food soaks, appetite support and food enrichment.
- Connect to Food → Fish Nutrition, species diet profiles and relevant Fish Health guidance.
- Distinguish a nutritional supplement from a medicine. A product marketed as a “tonic” may actually be a medication; classify by active ingredients, intended use and label, not the word tonic.

### 2.6 Fish medications and disease treatments — Medical Care
- Protozoan/ectoparasite treatments, including freshwater Ich/white spot and marine Cryptocaryon treatments.
- Flukes and other external parasites.
- Internal parasites and worms.
- Bacterial disease treatments.
- Fungal treatments.
- Velvet and other disease-specific treatments.
- Wound/external treatments and other label-supported indications.
- Quarantine and supportive-care products, classified separately from medicines where appropriate.
- Connect to Medical Care disease entries, species profiles and tank treatment history. Keep the medicine reference in Medical Care, not Chemistry.
- Never diagnose Ich from white spots alone. Distinguish freshwater `Ichthyophthirius multifiliis` from marine `Cryptocaryon irritans`; never imply that a freshwater treatment is suitable for marine disease or vice versa without explicit label/evidence support.

### 2.7 Shrimp, snail, coral and other invertebrate products
- Invertebrate-specific nutrition/mineral products.
- Treatments specifically labelled for the relevant invertebrate group.
- Products with known or suspected sensitivity risks.
- Copper-containing and other potentially hazardous ingredients must receive prominent species-specific warnings. Never infer safety from a generic “aquarium safe” claim.

### 2.8 Test kits and measurement products
- Liquid and strip test kits, calibration solutions, meters and probes.
- Record parameter, range, units, method, expiry/calibration and limitations.
- Test kits are not treatments; keep them distinct in filters and explanations.

## 3. Canonical product record — required fields

Each product record should include the following fields. Unknown information must be marked **Not verified** or **Not stated by manufacturer**, not guessed.

### Identity and classification
- Stable canonical product ID.
- Brand/manufacturer.
- Exact product name and variant/formula.
- Product type and primary function.
- Related secondary functions (only if evidence supports them).
- Active ingredients, composition or guaranteed analysis, with exact source.
- Pack sizes/variants and regional label differences.
- Synonyms/search terms and common misspellings.

### Intended use and context links
- Intended purpose in plain language.
- What it does and what it does not do.
- Target water type: freshwater, brackish, marine, pond or restricted context.
- Target organism/context: plants, fish, shrimp, snails, corals, other invertebrates, filter/biofilter or water.
- Context links to app areas (many-to-many): Plants, Food/Fish Nutrition, Fish Health, Shrimp/Invertebrate Health, Chemistry topics, Fault Finding, My Aquarium.
- Relevant problem, symptom, disease, nutrient deficiency or parameter.
- Suitability limits and exclusions.

### Directions and safety
- Exact manufacturer dosage and units, copied only from the relevant current label/instructions.
- Application method: aquarium water, pre-treated replacement water, food soak, direct food inclusion or other.
- Frequency, duration and course-completion instructions.
- Whether removal/adjustment of carbon, UV, skimmer or other filtration is required, only where label/evidence says so.
- Water changes, aeration, monitoring and retesting instructions.
- Sensitive livestock and plant warnings, including shrimp, snails, corals, fry, scaleless fish and biofilter where relevant.
- Contraindications, interactions, overdose risks and adverse effects.
- Emergency/overdose response, only where reliable instructions exist.
- Clear notice that label directions and species-specific safety take precedence over generic advice.

### Evidence, images and South African availability
- Manufacturer product page and current label/SDS/instructions where available.
- Independent scientific/veterinary evidence for mechanism and efficacy; separate this from manufacturer marketing claims.
- Evidence quality, disagreements, uncertainties and review notes.
- South African retailer name and exact product listing URL.
- Price and stock status only with date checked; no undated/current-stock claims.
- Pack size and exact variant shown by retailer.
- Product photo URL/source, image owner, permission/licence status, attribution and permitted usage.
- Never reuse a retailer/manufacturer image in the app without a clear licence or written permission. If rights are not cleared, link to the exact retailer listing and show a neutral text card or approved placeholder; never substitute an unrelated or AI-generated product packshot.
- Last checked/reviewed date, reviewer, record status and next review date.

## 4. Required user-facing product page layout

Every published product page must answer, in beginner-friendly language first:

1. **What is it?** Product type and plain-language description.
2. **What does it do?** Actual function, not just marketing wording.
3. **What does it not do?** Common misunderstandings and limitations.
4. **When would I use it?** Suitable situations and evidence needed first.
5. **When should I not use it?** Unsuitable water types, organisms, symptoms or conditions.
6. **How do I use it?** Exact label-based dose, method, duration and monitoring, with variant/label identity.
7. **What can it affect?** Plants, fish, shrimp, snails, corals, biofilter, water parameters and filtration.
8. **What are the risks?** Overdose, interactions, livestock sensitivity and uncertainty.
9. **What are the alternatives?** Other verified products or non-product husbandry actions, without paid-placement bias.
10. **Where can I find it in South Africa?** Dated retailer listings, exact pack size and availability caveat.
11. **Evidence and sources.** Manufacturer label, independent references, evidence strength and review date.

Use expandable sections for advanced chemistry and technical details so the mobile beginner view stays readable.

## 5. Seed intake — products already raised by the user

These are intake entries, not fully researched or approved product recommendations. Confirm exact product identity, current formula/label, use, risks, South African listing and image rights before publishing technical advice.

| Intake ID | Product as named | Initial research classification | Context links | Status |
|---|---|---|---|---|
| CPR-0001 | Seachem Flourish Advance | Plant growth supplement/plant-care product; verify manufacturer claims and exact use | Plants; Chemistry → Plant Nutrition | Research pending |
| CPR-0002 | Seachem Flourish Potassium | Potassium/nutrient supplement | Plants; Chemistry → Water Chemistry / Plant Nutrients | Research pending |
| CPR-0003 | Seachem Prime | Water conditioner/dechlorinator; verify exact claims and dose | Water Preparation; Chemistry | Research pending |
| CPR-0004 | Daro Aqua Chlor | Water conditioner/dechlorinator candidate; exact formulation and label must be verified | Water Preparation; Chemistry | Identity/formula verification required |
| CPR-0005 | Seachem Neutral Regulator | pH buffer/regulator; verify composition, water context and interactions | Water Chemistry; Chemistry | Research pending |
| CPR-0006 | Dolphin Cloudiness Remover Special | Clarifier/cloudiness product candidate; exact name/formula and mechanism must be verified | Water Clarity; Chemistry; Fault Finding | Identity/formula verification required |
| CPR-0007 | General tonics (product-specific intake) | Unclassified until exact brand/product/label known; could be supplement or medicine | Food → Fish Nutrition; Chemistry; possibly Fish Health | Exact product identity required |
| CPR-0008 | Ich / white-spot treatments (product-specific intake) | Disease-treatment category; split freshwater Ich and marine Cryptocaryon | Medical Care → Fish Medications | Category established; products research pending |

Add further products as separate canonical entries after duplicate and variant checks. Do not create a fictitious generic “General Tonic” brand record or generic Ich medicine record.

## 6. Research and publication workflow

1. Intake the exact product name, brand, variant and pack size.
2. Resolve identity against manufacturer catalogue and label; retain aliases and spelling variants.
3. Determine primary classification from composition, intended use and label—not retailer category alone.
4. Research manufacturer directions and independent evidence separately.
5. Verify water type, target organisms, exclusions and interactions.
6. Verify South African retail listings and date-check availability.
7. Review product image rights; obtain permission/licence or use link-only presentation.
8. Create/update one canonical record and connect all relevant app contexts.
9. Independent review of safety-critical medicine/dosing content before publication.
10. Publish only when mandatory fields and evidence requirements pass; otherwise keep as research-pending and show no dosing instruction.

Statuses: Intake → Identity verified → Research in progress → Safety review → Ready for publication → Published → Review due / Withdrawn. A status change must retain history and source provenance.

## 7. Safety and editorial rules

- Never recommend medication solely from one symptom or an unverified diagnosis.
- Distinguish freshwater Ich and marine Cryptocaryon.
- Do not provide one universal dose across brands, formulas, strengths or pack sizes.
- Do not copy dosing from a retailer description if the current manufacturer label is available.
- Do not assume a product is safe for shrimp, snails, corals, plants, fry or biofilters.
- Do not state that “tonic”, “natural”, “reef safe”, “plant safe” or “aquarium safe” proves efficacy or safety.
- Clearly distinguish manufacturer claims, independent evidence, common hobby practice and AA interpretation.
- Include non-chemical corrective actions where appropriate; avoid unnecessary product use.
- Never allow retailer sponsorship, commission or product availability to influence health/safety guidance.
- If evidence conflicts or is insufficient, say so plainly and keep the record pending where necessary.

## 8. Acceptance criteria

- One canonical product record can be linked from multiple app areas without duplication.
- Search by brand, exact product name, common name, function, active ingredient and known spelling variants returns the same record.
- Plants can surface relevant plant products; Food can surface fish nutrition products; Fish Health can surface relevant medicines; all link to the central detailed product page in Chemistry.
- Chemistry can filter and search the complete central product library by product class, function, water type, target organism and problem.
- Product cards distinguish supplements, conditioners, chemistry adjusters, clarifiers, test kits and medicines.
- Every published medicine has exact label-backed directions and safety review; pending entries do not show invented doses.
- Freshwater Ich and marine Cryptocaryon remain distinct disease/treatment paths.
- Product photo rights are checked and recorded; unapproved images are not embedded.
- Retail links resolve to the exact product/variant; price and stock claims are dated.
- Product data changes appear consistently in every linked context.
- Mobile users can find a product without scrolling through a long unfiltered list.

## 9. Initial research queue

Priority order:
1. Confirm and research the six named products CPR-0001 through CPR-0006.
2. Build a real product-specific fish tonic/supplement shortlist from South African brands and exact labels.
3. Build freshwater Ich medication comparison and separately research marine Cryptocaryon treatment.
4. Expand medication classes, including parasite, bacterial and fungal products, with careful evidence and safety review.
5. Add shrimp/snail/coral sensitivity matrix and test-kit library.
6. Continue South African retailer coverage, image permissions and dated availability checks.

**Current completion:** Register structure and eight intake rows created. No product in this intake table is thereby approved, fully researched, safety-reviewed or published.
