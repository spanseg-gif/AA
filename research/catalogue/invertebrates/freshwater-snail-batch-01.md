# Freshwater snail research intake — Batch 01 (Catalogue Batch 96)

**Review date:** 31 December 2026  
**Authorised project source:** Aquarium Adventures GitHub repository only.  
**Scope:** South African freshwater aquarium-snail leads; identity, practical aquarium relevance, image rights and pre-add legal screening.

## Added to the active research catalogue

### Military Helmet Nerite — *Neritina pulligera*

- Added as a species-level Freshwater research candidate.
- McMerwe lists the exact scientific name *Neritina pulligera* under Military Helmet Nerite Snail. The category page showed it as available during this review.
- The Water Research Commission's Freshwater Invertebrate Guide 6 records the species from shallow coastal streams in Mozambique and KwaZulu-Natal as far south as Durban. It reports a shell size up to about 22.5 × 29.9 mm.
- Fishipedia gives 18–30°C and pH 6.8–7.2, but these are single-source aquarium values and are not treated as a multi-source consensus.
- A live exact-species Wikimedia Commons image was attached as a candidate (Kacper Aleksander, CC BY-SA 4.0); final in-app visual review remains pending.
- Adult freshwater habitat is recorded. Neritid larval development may require different salinity conditions; species-specific breeding and larval salinity remain unresolved.

### Zebra Nerite — *Vittina natalensis*

- Added as a separate species-level Freshwater research candidate.
- McMerwe lists Zebra Nerite under the former combination *Neritina natalensis*, matching the accepted combination *Vittina natalensis*. This is a species-specific South African shop lead, not an inference from a mixed nerite assortment.
- The Water Research Commission records the former combination from coastal lowlands of Mozambique and KwaZulu-Natal south to the Umzimkulu River.
- AquaInfo gives cautious aquarium guidance of approximately 2–3 cm, 22–26°C and pH 7–8, while explicitly noting that reliable long-term species-specific care and breeding information is limited.
- A live image captioned *Neritina natalensis* was attached as an exact-taxon candidate under the accepted name *Vittina natalensis* (TakisA1, CC BY-SA 4.0); final in-app visual review remains pending.
- Other assorted nerite products remain mixed-species listings and must not be assigned to *V. natalensis*.

### Mystery Snail / Spike-topped Apple Snail — *Pomacea diffusa*

- Added as a separate species-level Freshwater research candidate.
- McMerwe lists Assorted Apple Snails under the scientific name *Pomacea diffusa*. The listing was out of stock at the time of review, so it confirms a South African shop listing but not current stock.
- The retailer reports 5–7 cm adult size, 18–28°C, pH 7–8 and egg clutches above the waterline. These remain single-retailer values pending broader husbandry verification.
- The Water Research Commission notes that *Pomacea* species entered South Africa through the aquarium trade and warns of potential invasion risk if they reach natural waters.
- The 2025 USFWS ecological risk screening summary cites Appleton and Miranda (2015) for *P. diffusa* as introduced but not invasive in South Africa. This species-specific report is not legal clearance and does not remove the need for containment.
- An exact-species Wikimedia Commons image was attached (CHUCAO, CC BY-SA 3.0); final in-app visual review remains pending.
- Do not confuse *P. diffusa* with other apple snails. Generic “Golden Apple Snail” labels are not enough to identify a species. Prevent escape and never release snails, eggs or aquarium water into natural waters.

## Existing freshwater snail records corrected

- **Crown Nerite — *Clithon corona*:** kept under Freshwater only. Brackish compatibility is noted in the profile; reports of occurrence at stream mouths or in seawater are not treated as evidence for a marine aquarium category.
- **Black Devil Snail — *Faunus ater*:** kept under Freshwater only. Brackish compatibility is noted in the profile; possible brackish/marine larval requirements remain separate from adult aquarium placement.

## Held out — no unsupported species additions

- **Horn / Diadem Nerite — *Clithon diadema*:** supplier label remains unresolved. “Horned nerite” is used for several *Clithon* species; a reliable species-specific account and specimen-level identification were not established. Do not merge with *Clithon corona*.
- **Tiger / Olive Nerite:** unresolved trade wording, not a species. Do not create a genus-only record.
- **Assorted Nerite / Striped Pumpkin Nerite:** supplier leads only. Mixed or trade-pattern labels are not proof of *Vittina natalensis*, *Clithon* or *Neritina* identity.

## Pre-add South African legal and exclusion screen

The accepted names and recorded former combinations for the three new candidates were checked before insertion against:

1. The AA South African aquarium legal-exclusion register.
2. NEMBA 2020 List 9 — National List of Invasive Fresh-water Invertebrate Species.
3. Relevant province-specific invertebrate provisions already recorded in the AA legal audit.
4. CITES Appendices I, II and III valid from 5 March 2026 and the official CITES Checklist, searched by accepted names, recorded former combinations and relevant higher taxa.

No exact match for *Neritina pulligera*, *Vittina natalensis* or *Pomacea diffusa* was found in NEMBA List 9. The 12 listed taxa include *Aplexa marmorata*, *Lymnaea columella* and *Tarebia granifera*; none of the three candidates is one of those listed species. Absence from List 9 is not blanket legal permission. The CITES search did not identify an exact species or applicable higher-taxon listing for the three candidates; CITES controls international trade and is not a South African home-keeping clearance.

Important distinctions:
- *N. pulligera* and *V. natalensis* are recorded in the South African coastal freshwater fauna by the Water Research Commission.
- *P. diffusa* is an introduced South African aquarium-trade species. The WRC warns of potential risk at the *Pomacea* genus level; the USFWS report describes *P. diffusa* as introduced but not invasive in South Africa. Keep the uncertainty visible and prohibit release.
- Provincial rules differ. The app retains the existing province-specific caution text. Home keeping is not promoted as universally permitted; import, transport, sale, collection and release remain separate questions.
- No marine-invertebrate MLRA permit note is applied to these Freshwater-only records.

## Implementation result

- Added three unique records to `src/data/catalogue-research.ts` under Batch 96.
- Corrected `Clithon corona` and `Faunus ater` water assignment to Freshwater only, retaining brackish compatibility in plain-language cautions.
- Attached three exact-species image candidates with licence and attribution metadata; all remain `needs_review`.
- The research candidates remain research-only and are not stocking or legal approvals.
- Build, deployment and live browser verification are still required after this source update.

## References

- Water Research Commission, *Freshwater Invertebrate Guide 6*: https://www.wrc.org.za/wp-content/uploads/mdocs/TT-182-02.pdf
- McMerwe, Military Helmet Nerite / Zebra Nerite listings: https://mcmerwe.co.za/product-category/livestock/freshwater-livestock/algae-eater-livestock/ and https://mcmerwe.co.za/product-category/livestock/browse-livestock-by-use/algae-eater-livestock/?per_page=35
- McMerwe, Assorted Apple Snails: https://mcmerwe.co.za/shop/golden-apple-snails/
- Fishipedia, *Neritina pulligera*: https://www.fishi-pedia.com/molluscs/neritina-pulligera
- AquaInfo, *Vittina natalensis*: https://aquainfo.nl/en/article/vittina-natalensis-zebra-nerite-snail/
- USFWS, *Pomacea diffusa* Ecological Risk Screening Summary (2025): https://www.fws.gov/sites/default/files/documents/2025-04/ecological-risk-screening-summary-spike-topped-applesnail.pdf
- DFFE, NEMBA 2020 invasive species lists, List 9: https://www.dffe.gov.za/sites/default/files/gazetted_notices/nemba_invasivespecieslist_g43726gon1003.pdf
- Wikimedia Commons: https://commons.wikimedia.org/wiki/File:Neritina_pulligera.jpg ; https://commons.wikimedia.org/wiki/File:Neritina_natalensis.jpg ; https://commons.wikimedia.org/wiki/File:Pomacea_diffusa_(2).JPG
