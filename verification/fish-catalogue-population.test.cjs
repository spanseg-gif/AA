const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = process.cwd();
const register = fs.readFileSync(path.join(root, 'docs/FISH_PROFILE_CLEARANCE_REGISTER_2026-12-26.md'), 'utf8');
const legalExclusions = fs.readFileSync(path.join(root, 'docs/SA_AQUARIUM_LEGAL_EXCLUSIONS.md'), 'utf8');
const catalogue = fs.readFileSync(path.join(root, 'src/data/aquarium-catalog.ts'), 'utf8');
const researchCatalogue = fs.readFileSync(path.join(root, 'src/data/catalogue-research.ts'), 'utf8');
const catalogueProfiles = fs.readFileSync(path.join(root, 'src/data/catalogue-profiles.ts'), 'utf8');
const app = fs.readFileSync(path.join(root, 'src/App.tsx'), 'utf8');
const taxonomy = fs.readFileSync(path.join(root, 'src/domain/taxonomy.ts'), 'utf8');
const deploy = fs.readFileSync(path.join(root, '.github/workflows/deploy.yml'), 'utf8');
const data = fs.readFileSync(path.join(root, 'src/data/fish-research-profiles.ts'), 'utf8');
const freshwaterBatch03 = fs.readFileSync(path.join(root, 'src/data/freshwater-fish-research-batch-03.ts'), 'utf8');
const brackishBatch02 = fs.readFileSync(path.join(root, 'src/data/brackish-fish-research-batch-02.ts'), 'utf8');
const brackishBatch03 = fs.readFileSync(path.join(root, 'src/data/brackish-fish-research-batch-03.ts'), 'utf8');
const brackishBatch05 = fs.readFileSync(path.join(root, 'src/data/brackish-fish-research-batch-05.ts'), 'utf8');
const brackishBatch06 = fs.readFileSync(path.join(root, 'src/data/brackish-fish-research-batch-06.ts'), 'utf8');
const brackishBatch07 = fs.readFileSync(path.join(root, 'src/data/brackish-fish-research-batch-07.ts'), 'utf8');
const brackishBatch08 = fs.readFileSync(path.join(root, 'src/data/brackish-fish-research-batch-08.ts'), 'utf8');
const brackishBatch09 = fs.readFileSync(path.join(root, 'src/data/brackish-fish-research-batch-09.ts'), 'utf8');
const brackishBatch10 = fs.readFileSync(path.join(root, 'src/data/brackish-fish-research-batch-10.ts'), 'utf8');
const brackishBatch11 = fs.readFileSync(path.join(root, 'src/data/brackish-fish-research-batch-11.ts'), 'utf8');
const brackishBatch14 = fs.readFileSync(path.join(root, 'src/data/brackish-fish-research-batch-14.ts'), 'utf8');
const brackishBatch13 = fs.readFileSync(path.join(root, 'src/data/brackish-fish-research-batch-13.ts'), 'utf8');
const brackishBatch15 = fs.readFileSync(path.join(root, 'src/data/brackish-fish-research-batch-15.ts'), 'utf8');
const marineBatch01 = fs.readFileSync(path.join(root, 'research/catalogue/fish/marine-batch-01.md'), 'utf8');
const freshwaterBatch02 = fs.readFileSync(path.join(root, 'src/data/freshwater-fish-research-batch-02.ts'), 'utf8');
const css = fs.readFileSync(path.join(root, 'src/styles.css'), 'utf8');

const inventoryStart = register.indexOf('## Complete fish inventory');
const inventoryEnd = register.indexOf('## Verification status', inventoryStart);
assert.ok(inventoryStart >= 0 && inventoryEnd > inventoryStart, 'Canonical fish inventory section must be present');
const canonicalRegister = register.slice(inventoryStart, inventoryEnd);
const entryPattern = /^- \*\*(.+?)\*\* — \*(.+?)\* · (.+?) · (Freshwater(?:, Brackish)?(?:, Marine)?|Brackish(?:, Marine)?|Marine|Water type to confirm) · \`([^\`]+)\`$/gm;
const entries = [...canonicalRegister.matchAll(entryPattern)].map(match => ({
  name: match[1],
  scientificName: match[2],
  group: match[3],
  water: match[4],
  id: match[5],
}));

test('fish register contains 923 unique canonical listings', () => {
  assert.equal(entries.length, 923);
  assert.equal(new Set(entries.map(entry => entry.id)).size, 923);
  assert.equal(new Set(entries.map(entry => entry.name)).size, 923);
  assert.ok(catalogue.includes('fishRegisterEntries.length !== 923') && catalogue.includes('fishRegisterUniqueIdCount !== 923') && catalogue.includes('fishRegisterUniqueNameCount !== 923') && catalogue.includes('expected 923 unique canonical fish listings'), 'Runtime inventory validation must use the same canonical count as the register');
});



test('unreviewed fish do not receive an assumed South African home-keeping clearance', () => {
  assert.match(catalogueProfiles, /southAfricaStatus: 'NOT YET CHECKED — no species-specific South African home-keeping decision has been verified/);
  assert.match(catalogueProfiles, /southAfricaStatus: 'NOT YET CHECKED/);
});

test('Excluded Knysna Seahorse records its separate CITES Appendix II trade control', () => {
  assert.ok(legalExclusions.includes('The **Knysna Seahorse** (*Hippocampus capensis*) is also covered by the current CITES Appendix II listing for *Hippocampus* spp.'));
});

test('the 15 marine-only Batch 01 profiles carry the national no-match screen and DFFE home-keeping hold', () => {
  const marineProfiles = fs.readFileSync(path.join(root, 'src/data/marine-fish-research-batch-01.ts'), 'utf8');
  assert.ok(catalogue.includes('MARINE_FISH_RESEARCH_BATCH_01'), 'Marine Batch 01 profiles must be connected to the canonical fish catalogue');
  assert.ok(marineProfiles.includes('2026 CITES Appendices'));
  assert.ok(marineProfiles.includes('2020 NEMBA List 7'));
  assert.ok(marineProfiles.includes('2017 Marine TOPS schedule'));
  assert.ok(marineProfiles.includes('Marine Living Resources Regulations Annexures 9–10'));
  assert.ok(marineProfiles.includes('HOME KEEPING: NOT YET CHECKED'));
  assert.ok(marineProfiles.includes('Regulation 24(1)(a)'));
  assert.ok(marineProfiles.includes('accessible eFishing permit menu (UAT copy)'));
  assert.ok(marineProfiles.includes('DFFE recreational permit guide lists a Marine Aquarium permit'));
  assert.ok(marineProfiles.includes('no more than 10 aquarium fish may be collected per day in total'));
  assert.ok(marineProfiles.includes('five fish per species or the lower Annexure 7 bag limit'));
  assert.ok(marineProfiles.includes('separate veterinary import permit'));
});

test('Current legal audit remains aquarium-only and excludes amphibians and spiders', () => {
  assert.ok(legalExclusions.includes('This legal audit covers aquarium fish, aquarium invertebrates and aquarium plants only'));
  assert.ok(legalExclusions.includes('Amphibians (including axolotls), spiders and other non-aquarium organisms are out of scope'));
  assert.ok(legalExclusions.includes('historical carry-over'));
  assert.ok(!researchCatalogue.includes('Ambystoma mexicanum'), 'Axolotl must not enter the active aquarium research catalogue');
});

test('Limnophila sessiliflora is not mislabelled as a current NEMBA listing while import remains unverified', () => {
  const plantSource = fs.readFileSync(path.join(root, 'src/data/plant-catalogue.ts'), 'utf8');
  const start = plantSource.indexOf("id: 'limnophila-sessiliflora'");
  const end = plantSource.indexOf("\n  },", start);
  const record = plantSource.slice(start, end);
  assert.match(record, /current 2020 NEMBA lists do not name Limnophila sessiliflora or its synonym Hottonia sessiliflora/);
  assert.match(record, /NOT YET CHECKED — ADMIN-ONLY IMPORT \/ BIOSECURITY HOLD/);
  assert.match(record, /not a current 2020 NEMBA listing/);
  assert.ok(legalExclusions.includes('Import status: NOT YET CHECKED'));
});

test('all 340 plant records show the Limpopo section 57 species-list uncertainty', () => {
  const plantSource = fs.readFileSync(path.join(root, 'src/data/plant-catalogue.ts'), 'utf8');
  const appSource = fs.readFileSync(path.join(root, 'src/App.tsx'), 'utf8');
  const researchSource = fs.readFileSync(path.join(root, 'src/data/catalogue-research.ts'), 'utf8');
  assert.equal((plantSource.match(/LIMPOPO — Section 57\(1\)\(c\) of the Limpopo Environmental Management Act/g) || []).length, 340);
  assert.ok(appSource.includes('Section 102 annual Gazette notices concern exemptions granted to specific people'));
  assert.ok(researchSource.includes('Section 102 annual Gazette notices concern person-specific exemptions'));
  assert.ok(legalExclusions.includes('The section 57(1)(c) species-list issue is now displayed in the app for fish, invertebrates and all 340 freshwater/brackish plant records'));
});

test('all 340 freshwater/brackish plant records display the NPPOZA phytosanitary import check', () => {
  const plantSource = fs.readFileSync(path.join(root, 'src/data/plant-catalogue.ts'), 'utf8');
  assert.equal((plantSource.match(/INTERNATIONAL IMPORT — Before importing a live plant or plant material into South Africa/g) || []).length, 340);
  assert.ok(legalExclusions.includes('The general import warning is now attached to all 340 freshwater/brackish plant records'));
});

test('all 340 freshwater/brackish plant records carry the completed 2026 CITES screen without clearing other laws', () => {
  const plantSource = fs.readFileSync(path.join(root, 'src/data/plant-catalogue.ts'), 'utf8');
  assert.equal((plantSource.match(/CITES Appendices I–III valid from 5 March 2026 were also checked/g) || []).length, 340);
  assert.ok(legalExclusions.includes('No exact CITES-listed species or genus match was found among the 340 plant records'));
  assert.ok(legalExclusions.includes('111 unique genera and synonym genera'));
  assert.ok(plantSource.includes('HIGH-PRIORITY LEGAL REVIEW'));
  assert.ok(plantSource.includes('HIGH-RISK REGULATORY HOLD'));
});

test('public fish profiles hide internal research completion labels and show current inventory progress', () => {
  assert.doesNotMatch(app, /RESEARCH INCOMPLETE · OPEN ITEMS SHOWN|RESEARCHED DRAFT · REVIEW STILL OPEN/);
  assert.match(app, /870 unique listings across 47 populated groups/);
  assert.match(app, /Freshwater has 814 assignments, Brackish has 126 habitat tags but 41 Brackish-primary fish across 13 populated groups, and Marine has 88 assignments/);
});

test('current CITES fish appendices match only the active Zebra Pleco record', () => {
  const citesFishMatches = entries.filter(entry => entry.scientificName === 'Hypancistrus zebra');
  assert.deepEqual(citesFishMatches.map(entry => entry.id), ['hypancistrus-zebra']);
  assert.ok(data.includes('CITES Appendix II, annotation A20'), 'Zebra Pleco must show current CITES Appendix II annotation A20');
  assert.ok(legalExclusions.includes('One active AA fish matched'), 'CITES fish audit must record the exact match count');
  assert.ok(legalExclusions.includes('valid from **5 March 2026**'), 'CITES review must identify the current appendices version');
});

test('Free State Regulation 12 captivity list and Regulation 14 aquatic-animal rules remain visible', () => {
  assert.ok(catalogue.includes('freeStateFishRulesNotice'), 'All active fish profiles must show the unresolved Regulation 12 list check');
  assert.ok(catalogue.includes('freeStateNatureConservationRegulationsSource'), 'Free State regulations must be linked on fish profiles');
  assert.ok(app.includes('Regulation 12 also requires a permit to keep in captivity'), 'Free State captivity restrictions must not be omitted');
  assert.ok(app.includes('The exact list was not located'), 'The old Department of Agriculture list must remain explicitly unresolved');
  assert.ok(app.includes('Regulation 14 separately requires a permit to import, sell alive or release aquatic animals other than fish'), 'Free State aquatic-animal rules must be distinguished from fish rules');
  assert.ok(researchCatalogue.includes('FREE STATE — Home keeping: NOT YET CHECKED'), 'Research fish candidates must show unresolved Regulation 12 status');
  assert.ok(researchCatalogue.includes('FREE STATE — AQUATIC ANIMAL OTHER THAN FISH'), 'Invertebrate research candidates must show Regulation 14 activity permits');
  assert.ok(legalExclusions.includes('Free State: prohibited fish list and aquatic-animal regulations'), 'Legal register must record the Free State list and aquatic-animal audit');
});

test('Gauteng fish rules distinguish home possession from import, sale and release', () => {
  assert.ok(catalogue.includes('gautengLiveFishRulesNotice'), 'Gauteng legal note must be applied to active fish profiles');
  assert.ok(catalogue.includes('gautengNatureConservationOrdinanceSource'), 'Gauteng Ordinance source must be attached to fish profiles');
  assert.ok(app.includes('do not create a general permit requirement to keep a lawfully sourced aquarium fish at home'), 'Gauteng must not be mislabelled as a general home-possession permit province');
  assert.ok(app.includes('Section 83 is a sourcing rule'), 'Gauteng unlawful-capture and source-proof rule must be distinguished');
  assert.ok(researchCatalogue.includes('GAUTENG — Sections 79–81 of Ordinance 12 of 1983'), 'Research-candidate fish must show Gauteng activity rules');
  assert.ok(legalExclusions.includes('Gauteng: lawful home keeping versus import, sale and release'), 'Legal register must record the Gauteng activity-by-activity audit');
});

test('Ekurhuleni fish rules preserve the Public Health By-law and livestock-policy distinction', () => {
  assert.ok(app.includes('The definition of pet does not list fish'), 'Ekurhuleni pet definition must not be treated as expressly including fish');
  assert.ok(app.includes('A separate Ekurhuleni Policy for the Keeping of Livestock defines wild animal to exclude fish'), 'The livestock policy fish exclusion must be disclosed separately');
  assert.ok(app.includes('The two municipal documents therefore leave the treatment of aquarium fish unclear'), 'Municipal interpretation must remain unresolved');
  assert.ok(app.includes('Mark Ekurhuleni as NOT YET CHECKED'), 'Do not label aquarium fish permitted or prohibited without City confirmation');
  assert.ok(legalExclusions.includes('Additional Ekurhuleni policy context — fish exclusion'), 'Legal register must preserve the separate policy context');
});

test('Northern Cape section 43 and Schedule 6 rules are applied to all active fish', () => {
  const schedule6Fish = [
    'Clarias batrachus','Ctenopharyngodon idella','Cyprinus carpio','Gambusia affinis',
    'Hypophthalmichthys molitrix','Lates niloticus','Lepomis macrochirus','Micropterus dolomieu',
    'Micropterus salmoides','Oncorhynchus mykiss','Oreochromis aureus','Oreochromis mossambicus',
    'Perca fluviatilis','Salmo trutta','Salvelinus fontinalis','Tinca tinca'
  ];
  const schedule6Matches = entries.filter(entry => schedule6Fish.includes(entry.scientificName));
  assert.deepEqual(schedule6Matches.map(entry => entry.id), ['cyprinus-carpio'], 'Common Carp must be the only active Schedule 6 fish match');
  assert.ok(catalogue.includes("const northernCapeNote = entry.id === 'cyprinus-carpio'") && catalogue.includes('northernCapeCommonCarpNotice') && catalogue.includes('northernCapeLiveFishPermitNotice'), 'All active fish must receive the correct Northern Cape branch');
  assert.ok(catalogue.includes('limpopoLiveAquaticBiotaNotice || northernCapeNote || marineScopeNote || minimumSizeNote'), 'Limpopo and Northern Cape notes must be applied to every active fish profile, not only marine fish');
  assert.ok(catalogue.includes('northernCapeBandedTilapiaTradeNote'), 'Banded Tilapia must receive the separate section 44 trade note');
  assert.ok(catalogue.includes('Northern Cape Nature Conservation Act 9 of 2009'), 'Northern Cape Act source must be linked on fish profiles');
  assert.ok(app.includes('The other 870 active fish require a section 43 permit'), 'App must show the 870 non-Schedule-6 permit cases');
  assert.ok(legalExclusions.includes('870 fish are not listed in Schedule 6'), 'Legal register must record the exact Schedule 6 comparison');
  assert.ok(legalExclusions.includes('NO ordinary home possession'), 'Common Carp must not be presented as permit-only in the Northern Cape');
  assert.ok(legalExclusions.includes('Koi home-keeping status is **NOT YET CHECKED**'), 'Koi Schedule 5 and Schedule 6 overlap must remain unresolved');
  assert.ok(legalExclusions.includes('Section 44 requires a permit to buy or sell live carp, bluegill sunfish, trout, black bass or banded tilapia'), 'Separate section 44 trade permits must be recorded');
});

test('Limpopo live aquatic biota controls are shown without turning them into a home-possession ban', () => {
  assert.ok(catalogue.includes('LIMPOPO — Home keeping: section 57(1)(c) does not list simple possession as a restricted activity'), 'Limpopo possession must be distinguished from buying and movement');
  assert.ok(catalogue.includes('limpopoLiveAquaticBiotaNotice'), 'Limpopo transaction and release restrictions must be applied to fish profiles');
  assert.ok(catalogue.includes('limpopoEnvironmentalManagementActSource'), 'The Limpopo Act must be included as a profile source');
  assert.ok(catalogue.includes('including fish, invertebrates and aquatic plants'), 'Limpopo section 57 must apply to all aquatic biota, not only fish');
  assert.ok(catalogue.includes('sourceRecord: { ...record, southAfricaRegulatoryReview: [record.southAfricaRegulatoryReview, limpopoLiveAquaticBiotaNotice]'), 'All plant profiles must carry the Limpopo aquatic-biota note');
  assert.ok(researchCatalogue.includes('LIMPOPO — Section 57 applies to live aquatic biota, including fish, invertebrates and aquatic plants'), 'Fish and invertebrate research candidates must show Limpopo transaction and movement controls');
  assert.ok(app.includes('Section 57(1)(d) separately controls possession, cultivation'), 'Schedule 9 plant possession rules must remain distinct from section 57(1)(c)');
  assert.ok(app.includes('Section 57(1)(a) requires a permit to establish or operate an aquaculture process'), 'Managed aquaculture or breeding must not be omitted');
  assert.ok(legalExclusions.includes('Current exemption list'), 'The unresolved MEC exemption-list search must be recorded');
  assert.ok(legalExclusions.includes('The current species list was not located in the Gazette and official sources searched'), 'Unverified MEC exemptions must remain explicitly unresolved');
});

test('marine aquarium permit uncertainty and Annexure 10 size limits are visible in affected fish profiles', () => {
  const marineEntries = entries.filter(entry => entry.water.split(', ').includes('Marine'));
  assert.equal(marineEntries.length, 88, 'All Marine-tagged fish must be counted for the regulation 24 review');
  assert.ok(catalogue.includes("entry.waterTypes.includes('Marine') ? marineAquariumLegalNotice : ''"), 'Marine-tagged fish must receive the regulation 24 legal note');
  assert.ok(catalogue.includes('written DFFE clarification is still needed'), 'Unresolved captive-bred and retail-stock scope must not be presented as settled');
  const sizeLimitedIds = [
    'rhabdosargus-holubi','diplodus-capensis','pomadasys-commersonnii','acanthopagrus-berda',
    'lutjanus-argentimaculatus','lithognathus-lithognathus','ambassis-gymnocephalus',
    'ambassis-nalua','ambassis-macracanthus','ambassis-natalensis','ambassis-ambassis',
    'ambassis-marianus','ambassis-buruensis','ambassis-urotaenia','ambassis-miops','ambassis-interrupta'
  ];
  for (const id of sizeLimitedIds) assert.ok(catalogue.includes("'" + id + "':"), 'Annexure 10 minimum-size note missing for ' + id);
  assert.ok(legalExclusions.includes('88 active fish records carrying a Marine habitat tag show **NOT YET CHECKED**'), 'Legal register must preserve unresolved marine home-keeping scope');
  assert.ok(legalExclusions.includes('following 16 active AA fish records match Annexure 10'), 'Legal register must document all Annexure 10 matches');
});

test('Marine Batch 01 is screened against prohibited-species records before catalogue integration', () => {
  const candidates = [...marineBatch01.matchAll(/^\\|\\s*\\d+\\s*\\|\\s*([^|]+)\\s*\\|\\s*\\*([^*]+)\\*\\s*\\|/gm)]
    .map(match => ({ name: match[1].trim(), scientificName: match[2].trim() }));
  assert.equal(candidates.length, 15, 'Marine Batch 01 must contain exactly fifteen candidate species');
  assert.ok(marineBatch01.includes('Marine Living Resources Regulations, Annexure 9'), 'Batch must record the official prohibited aquarium fish list check');
  assert.ok(marineBatch01.includes('Marine TOPS, Government Gazette 40875'), 'Batch must record the marine TOPS species-list check');
  assert.ok(marineBatch01.includes('CITES 2026 Appendices I–III'), 'Batch must record the current CITES appendices check');
  assert.ok(marineBatch01.includes('Repository exclusion register'), 'Batch must be compared with AA’s prohibited/excluded-species register');
  for (const candidate of candidates) {
    assert.equal(entries.filter(entry => entry.scientificName === candidate.scientificName).length, 1, 'Exactly one canonical row for ' + candidate.name);
    assert.ok(!legalExclusions.toLowerCase().includes(candidate.scientificName.toLowerCase()), candidate.name + ' appears in the AA legal-exclusion register');
  }
  for (const id of ['blue-green-chromis','pterapogon-kauderni','sphaeramia-nematoptera','gramma-loreto','nemateleotris-magnifica','cryptocentrus-cinctus','zebrasoma-flavescens','paracanthurus-hepatus','salarias-fasciatus','ecsenius-bicolor','pseudocheilinus-hexataenia','siganus-vulpinus','centropyge-bispinosa','ptereleotris-zebra','synchiropus-splendidus']) {
    assert.equal(entries.filter(entry => entry.id === id).length, 1, 'Marine Batch 01 canonical ID must occur once: ' + id);
  }
  assert.ok(catalogue.includes("import { MARINE_FISH_RESEARCH_BATCH_01 }"), 'Marine Batch 01 profiles must be wired into the canonical catalogue');
  assert.ok(catalogue.includes('MARINE_FISH_RESEARCH_BATCH_01);'), 'Marine Batch 01 profiles must be applied to the shared profile map');
});

test('Brackish Batch 15 adds thirteen existing-row profiles and merges the Ambassis synonym without a duplicate', () => {
  const ids = ['dawkinsia-filamentosa','brachygobius-sp','giuris-margaritacea','epiplatys-annulatus','cyprinus-carpio','monodactylus-falciformis','galeichthys-feliceps','chelon-richardsonii','liza-tricuspidens','gerres-methueni','pomadasys-commersonnii','rhabdosargus-holubi','acanthopagrus-berda'];
  for (const id of ids) {
    assert.equal(entries.filter(entry => entry.id === id).length, 1, 'Exactly one canonical row for ' + id);
    assert.ok(brackishBatch15.includes("'" + id + "': profile({"), 'Missing Batch 15 profile ' + id);
  }
  assert.ok(catalogue.includes("import { BRACKISH_FISH_RESEARCH_BATCH_15 }"), 'Batch 15 must be connected to the canonical catalogue read model');
  assert.ok(catalogue.includes('Object.assign(FISH_RESEARCH_PROFILES, BRACKISH_FISH_RESEARCH_BATCH_15)'), 'Batch 15 profiles must be applied to the shared profile map');
  assert.equal(entries.filter(entry => entry.id === 'ambassis-productus').length, 0, 'Ambassis productus must not remain a duplicate canonical row');
  assert.equal(entries.filter(entry => entry.id === 'ambassis-ambassis').length, 1, 'Commerson’s Glassy must remain one canonical row');
  assert.ok(catalogue.includes("'ambassis-ambassis': ['Longspine Glassy', 'Ambassis productus']"), 'Former Longspine Glassy label and synonym must remain searchable aliases');
  assert.ok(!canonicalRegister.includes('Longspine Glassy'), 'Longspine Glassy must not remain a separate canonical fish');
  assert.ok(entries.some(entry => entry.id === 'giuris-margaritacea' && entry.scientificName === 'Giuris margaritaceus'), 'Snakehead gudgeon spelling must use the researched species combination');
  for (const label of ['Adult feeding frequency:','Juvenile feeding frequency:','Fry feeding frequency:','Suitable food types:','Feeding behaviour and method:','Portion sizes:','Feeding access in community aquariums:','Leftover food and removal:','Signs of underfeeding:','Signs of overfeeding:']) assert.ok(brackishBatch15.includes(label), 'Missing Batch 15 feeding field ' + label);
  for (const section of ['1. Fish identification','2. Physical characteristics','3. Aquarium size and environment','4. Water parameters','5. Substrate and aquarium layout','6. Feeding and nutrition','7. Behaviour and temperament','8. Tankmates and compatibility','9. Breeding and reproduction','10. Health and common problems','11. Special considerations','12. Overall care assessment']) assert.ok(brackishBatch15.includes(section), 'Missing Batch 15 research section ' + section);
  assert.ok(brackishBatch15.includes("verdict: 'Not assessed'"), 'Genus-level Brachygobius record must not receive invented species-specific compatibility');
});
test('Brackish Batch 14 connects nine profiles and nine individually attributed image candidates without duplicate IDs', () => {
  const ids = ['catathyridium-jenynsii','cyclopsetta-sp-colombia','datnioides-campbelli','datnioides-microlepis','datnioides-undecimradiatus','megalops-atlanticus','omobranchus-zebra','platycephalus-indicus','gymnothorax-polyuranodon'];
  for (const id of ids) {
    assert.equal(entries.filter(entry => entry.id === id).length, 1, 'Exactly one canonical fish row for ' + id);
    assert.ok(brackishBatch14.includes("'" + id + "': profile({"), 'Missing research profile ' + id);
    assert.ok(data.includes("import { BRACKISH_FISH_RESEARCH_BATCH_14 }"), 'Batch 14 must be imported into the profile aggregator');
    const image = imageCandidates[id];
    assert.ok(image && image.imageUrl && image.imageSourceUrl && image.imageCredit && image.imageLicense, 'Missing image attribution for ' + id);
    assert.equal(image.imageTargetId, id);
  }
  for (const id of ['cyclopsetta-sp-colombia','omobranchus-zebra','gymnothorax-polyuranodon']) {
    assert.equal(imageCandidates[id].imageMatchType, 'lookalike');
    assert.equal(imageCandidates[id].imageStatus, 'lookalike_pending_authorisation');
  }
  for (const label of ['Adult feeding frequency:','Juvenile feeding frequency:','Fry feeding frequency:','Suitable food types:','Feeding behaviour and method:','Portion sizes:','Feeding access in community aquariums:','Leftover food and removal:','Signs of underfeeding:','Signs of overfeeding:']) assert.ok(brackishBatch14.includes(label), 'Missing Batch 14 feeding field ' + label);
  assert.ok(brackishBatch14.includes('researchChecklist: batch14ResearchChecklist'), 'All batch 14 profiles must render the standard 12-section template');
  for (const label of [
    "return 'Adult feeding frequency'",
    "return 'Juvenile feeding frequency'",
    "return 'Fry feeding frequency and first foods'",
    "return 'Breeding and recovery feeding'",
    "return 'Portion sizes and signs of inadequate or excessive feeding'",
    "return 'Food variety, suitable food types, rotation and nutritional balance'",
    "return 'Food size, preparation and suitable prepared foods'",
    "return 'Natural diet, feeding classification and feeding adaptations'",
    "return 'Feeding behaviour, food access and feeding management'"
  ]) assert.ok(app.includes(label), 'App must route evidence into an approved Feeding category: ' + label);
});

test('Brackish Batch 11 connects eight unique research-incomplete profiles', () => {
  const ids = ['clinus-spatulatus','caffrogobius-natalensis','caffrogobius-nudiceps','favonigobius-melanobranchus','favonigobius-reichei','oxyurichthys-ophthalmonema','yongeichthys-nebulosus','trypauchenopsis-intermedia'];
  for (const id of ids) {
    assert.ok(brackishBatch11.includes("'" + id + "': profile('" + id + "'"), 'Missing Batch 11 profile ' + id);
    assert.ok(entries.some(entry => entry.id === id), 'Missing Batch 11 register row ' + id);
  }
  for (const label of ['Adult feeding frequency:','Juvenile feeding frequency:','Fry feeding frequency:','Suitable food types:','Feeding behaviour and method:','Portion sizes:','Feeding access in community aquariums:','Leftover food and removal:','Signs of underfeeding:','Signs of overfeeding:']) assert.ok(brackishBatch11.includes(label), 'Missing Batch 11 feeding field ' + label);
});


test('760-row historical inventory reconciles to 762 after nine duplicate allocations are consolidated and L233 is restored separately', () => {
  for (const id of ['pleco-l385', 'pleco-l007', 'pleco-l413', 'pleco-l240', 'pleco-l218', 'pleco-l211', 'pleco-l221', 'pleco-l140', 'pleco-l233', 'pleco-l224']) {
    assert.ok(entries.some(entry => entry.id === id), `Missing retained canonical listing ${id}`);
  }
  assert.ok(entries.some(entry => entry.id === 'pleco-l233' && entry.name.includes('L233')));
  assert.ok(entries.some(entry => entry.id === 'pleco-l224' && entry.name === 'Cuiabá Hypostomus (L224 / L388)' && entry.scientificName === 'Hypostomus latirostris'));
  assert.ok(!entries.some(entry => entry.id === 'pleco-l388'), 'L388 must be a searchable alias, not a separate catalogue row');
  assert.ok(catalogue.includes("'pleco-l007': ['Galaxy Pleco', 'Galaxy Vampire Pleco', 'Tusken Pleco', 'L007', 'L029']"));
  assert.ok(catalogue.includes("'pleco-l385': ['Green Flyer Pleco', 'Branquinho Green Flyer Pleco', 'L385', 'L492']"));
  assert.ok(catalogue.includes("'pleco-l413': ['Oriental Rubbernose Pleco', 'Maicuru Rubbernose Pleco', 'Xingu Rubbernose Pleco', 'L413', 'L416']"));
  assert.ok(catalogue.includes("'pleco-l240': ['Orinoco Vampire Pleco', 'L240', 'L241']"));
  assert.ok(catalogue.includes("'pleco-l219': ['Baryancistrus Hadrostomus', 'L219', 'L323', 'L324']"), 'L323/L324 must be searchable aliases of canonical L219');
  assert.ok(catalogue.includes("'pleco-l319': ['Small-spotted Snowball Pleco', 'L319']"), 'L319 must be separately searchable as Baryancistrus micropunctatus');
  assert.ok(canonicalRegister.includes('Small-spotted Snowball Pleco (L319)'), 'L319 must have its own canonical catalogue row');
  assert.ok(!canonicalRegister.includes('`pleco-l323`') && !canonicalRegister.includes('`pleco-l324`'), 'L323/L324 must not remain duplicate canonical catalogue rows');
  assert.ok(catalogue.includes("'pleco-l218': ['Trombetas Rapids Peckoltia', 'L218', 'L247']"));
  assert.ok(catalogue.includes("'pleco-l211': ['Rondônia Tiger Peckoltia', 'Tiger Rondonia', 'L211', 'L295']"));
  assert.ok(catalogue.includes("'pleco-l221': ['Paru Flathead Pleco', 'L221', 'L223']"));
  assert.ok(catalogue.includes("'pleco-l140': ['White Tiger Peckoltia', 'L140', 'LDA61', 'LDA62']"));
});

test('water-type assignments and pending identities remain explicit', () => {
  const pending = entries.filter(entry => entry.water === 'Water type to confirm');
  const freshwater = entries.filter(entry => entry.water.split(', ').includes('Freshwater'));
  const brackish = entries.filter(entry => entry.water.split(', ').includes('Brackish'));
  const marine = entries.filter(entry => entry.water.split(', ').includes('Marine'));
  assert.equal(pending.length, 0);
  assert.equal(freshwater.length, 814);
  assert.equal(brackish.length, 125);
  assert.equal(marine.length, 72);
  assert.equal(freshwater.length + pending.length, 814, 'Freshwater review directory includes pending entries without treating them as confirmed freshwater');
  assert.equal(brackish.length, 126);
  assert.equal(marine.length, 73);
  assert.equal(new Set(entries.map(entry => entry.group)).size, 42, 'All canonical fish groups must remain represented after the Brackish subcategory audit');
  assert.equal(entries.filter(entry => entry.group === 'Plecos & suckermouth catfish').length, 518, 'Pleco directory count must match the canonical register after whiptail reclassification');
  assert.ok(entries.some(entry => entry.id === 'pleco-l062' && entry.group === 'Whiptails & twig catfish'), 'L062 must remain in the Whiptails group');
  assert.ok(entries.some(entry => entry.id === 'pleco-l010' && entry.group === 'Whiptails & twig catfish'), 'L010 Loricaria must be grouped with whiptails');
  assert.ok(entries.some(entry => entry.id === 'pleco-l040' && entry.group === 'Whiptails & twig catfish'), 'L040 Harttia must be grouped with whiptails');
  assert.equal(entries.filter(entry => entry.group === 'Whiptails & twig catfish').length, 20, 'Whiptail directory must include L010, L040 and L062');
  assert.match(catalogue, /waterTypeAssignmentPending: entry\.waterTypes\.length === 0/);
  assert.match(app, /record\.mainCategory === 'Fish' && record\.waterTypeAssignmentPending === true && waterType === 'Freshwater'/);
});


test('Brackish directory has 40 fish in populated, correctly classified subcategories', () => {
  const brackishPrimary = entries.filter(entry => entry.water.startsWith('Brackish') && !entry.water.includes('Freshwater'));
  assert.equal(brackishPrimary.length, 40);
  const counts = Object.fromEntries([...new Set(brackishPrimary.map(entry => entry.group))].map(group => [group, brackishPrimary.filter(entry => entry.group === group).length]));
  assert.deepEqual(counts, {
    'Archerfish': 1, 'Scats and monos': 2, 'Blennies and klipfish': 4, 'Waspfish': 1,
    'Gobies': 16, 'Killifish': 2, 'Halfbeaks': 1,
    'Catfish': 2, 'Mullets': 2, 'Seabreams': 6, 'Grunters': 1, 'Toadfish': 1,
    'Flatheads and flounders': 2
  });
  assert.ok(!canonicalRegister.includes(' · Puffers · '), 'Empty Puffers subcategory must be removed');
  assert.ok(!canonicalRegister.includes(' · Other brackish fish · '), 'Empty Other brackish fish subcategory must be removed');
  assert.match(app, /populatedFishGroups/);
});

test('Pleco research-profile map count reconciles to canonical Pleco IDs', () => {
  const profileObjectStart = data.indexOf('export const FISH_RESEARCH_PROFILES:');
  const profileObjectEnd = data.indexOf('\n};', profileObjectStart);
  assert.ok(profileObjectStart >= 0 && profileObjectEnd > profileObjectStart, 'Research profile map must be present');
  const initialProfileIds = [...data.slice(profileObjectStart, profileObjectEnd).matchAll(/^  ["']([^"']+)["']:\s*/gm)].map(match => match[1]);
  const assignedProfileIds = [...data.matchAll(/FISH_RESEARCH_PROFILES\[\s*["']([^"']+)["']\s*\]\s*=/g)].map(match => match[1]);
  const profileIds = new Set([...initialProfileIds, ...assignedProfileIds]);
  const plecoEntries = entries.filter(entry => entry.group === 'Plecos & suckermouth catfish');
  const profiledPlecos = plecoEntries.filter(entry => profileIds.has(entry.id));
  assert.equal(plecoEntries.length, 517);
  assert.equal(profiledPlecos.length, 265, 'Count only explicit profile IDs connected to the current canonical Pleco group');
  assert.equal(plecoEntries.length - profiledPlecos.length, 252, 'Remaining canonical Pleco records still need a research profile');
});

test('Adonis Pleco is excluded from the active aquarium inventory while L407 remains a separate specialist record', () => {
  assert.ok(!entries.some(entry => entry.id === 'acanthicus-adonis'), 'Adonis Pleco must remain excluded from active home-aquarium listings');
  assert.ok(entries.some(entry => entry.id === 'pleco-l407'), 'Do not remove L407 as part of the separate Adonis exclusion');
});

test('L062 remains an Amapá Grande Whiptail and is excluded from the Pleco group', () => {
  const l062 = entries.find(entry => entry.id === 'pleco-l062');
  assert.ok(l062, 'L062 canonical record must remain present');
  assert.equal(l062.name, 'Amapá Grande Whiptail');
  assert.equal(l062.scientificName, 'Loricaria sp.');
  assert.equal(l062.group, 'Whiptails & twig catfish');
  assert.match(researchCatalogue, /CITES 2026 — the current 34-candidate invertebrate set/);
  assert.match(researchCatalogue, /No exact CITES match was found/);
  assert.match(researchCatalogue, /id: 'pleco-l062',[\s\S]*?commonName: 'Amapá Grande Whiptail',[\s\S]*?scientificName: 'Loricaria sp\.',[\s\S]*?subcategory: 'Whiptails & twig catfish'/);
  assert.match(data, /^  ['"]pleco-l062['"]:\s*createPlecoResearchDraft/m);
});

test('water-type directory counts distinguish assigned fish from freshwater review entries', () => {
  assert.match(app, /function fishDirectoryCountLabel\(records: CanonicalCatalogueRecord\[\]\)/);
  assert.match(app, /const visibleWaterTypeFishRecords = FISH_CATALOGUE_RECORDS\.filter\(/);
  assert.match(app, /fishDirectoryCountLabel\(visibleWaterTypeFishRecords\)/);
  assert.match(app, /fishDirectoryCountLabel\(visibleFishGroupRecords\)/);
  assert.match(app, /Freshwater entries awaiting water-type confirmation are shown separately and marked in each listing/);
});

test('confirmed duplicate allocations remain searchable aliases on canonical records', () => {
  const requiredAliases = [
    "'pleco-l142': ['Big White-spot Pleco', 'L142', 'LDA033', 'LDA33']",
    "'pleco-l213': ['Ancistrus Pleco (L213)', 'Tapajós Ancistrus (L370)', 'L370']",
    "'pleco-l289': ['Curuá-Una Bristlenose', 'L485']",
    "'pleco-l224': ['Cuiabá Hypostomus', 'L224', 'L388', 'Hypostomus latirostris']",
    "'pleco-l290': ['Mega Cupu Pleco', 'L290', 'L291']",
    "'pleco-l037': ['Hypostomus Honeycomb Pleco (L161)', 'L161', 'L037', 'L37']",
    "'pleco-l187b': ['Formosa Rubbernose Pleco (L444)', 'L444', 'L187B']",
    "'pleco-l455': ['Sacramento Rubbernose Pleco', 'L455', 'L456', 'L457', 'Tiger', 'Pisqui', 'Tingo Red', 'Cuzco', 'Zebra', 'Ornate Rubbernose Pleco', 'Chaetostoma sp. Tiger', 'Chaetostoma sp. Pisqui', 'Chaetostoma sp. Tingo Red']",
    "'pleco-l004': ['Angelicus Pleco', 'Tocantins Angelicus Pleco', 'L004', 'L005']",
    "'pleco-l028': ['Guamá Angelicus Pleco', 'L028']",
    "'pleco-l073': ['Portel Angelicus Pleco', 'L073']",
    "'pleco-l018': ['Gold Nugget Pleco', 'L018', 'L081', 'L085', 'L177', 'LDA60', 'LDA060']",
    "'pleco-l031': ['Peppermint Pleco', 'L031', 'L31', 'L176', 'L300', 'LDA04', 'LDA004', 'LDA48']",
    "'pleco-l075': ['Para Pleco', 'L075', 'L124', 'L301', 'LDA02']",
    "'pleco-l092': ['Woodeating Lasiancistrus', 'L092', 'L194']",
    "'pleco-l093': ['Blue-fin Thresher Pleco', 'L093', 'L195']",
    "'pleco-l094': ['Cute Pleco', 'L094', 'L123']",
    "'pleco-l107': ['Brilliant Bristlenose', 'L107', 'L184', 'LDA003', 'Black-and-white Bristlenose']",
    "'pleco-l340': ['Mega Clown Pleco', 'Red Zebra Pleco', 'L340', 'LDA19']",
    "'pleco-l002': ['Tiger Pleco', 'Tiger Peckoltia', 'Tiger Panaque', 'L002', 'L074']",
    "'hypancistrus-seideli-l333': ['King Tiger Pleco', 'L66', 'L066', 'L236', 'L287', 'L333', 'L399', 'L400']",
    "'pleco-l009': ['Smoky Peckoltia', 'L009']",
    "'pleco-l011': ['Red-fin Thresher Pleco', 'Thresher Pleco', 'L011', 'L035', 'L108', 'L116', 'L131']",
    "'pleco-l014': ['Goldie Pleco', 'Sunshine Pleco', 'L014']",
    "'pleco-l015': ['Candy Stripe Peckoltia', 'Candy Stripe Pleco', 'L015']",
    "'pleco-l016': ['Blue-spotted Pleco', 'Peppermint Pleco (L016)', 'L016', 'L030']",
    "'pleco-l017': ['Wolverine Pleco', 'L017', 'LDA15']",
    "'pleco-l019': ['Xingu Baryancistrus', 'L019']",
    "'pleco-l020': ['Polka-dot Pleco', 'Brick Pleco', 'L020', 'L20', 'L354']",
    "'pleco-l024': ['Red-fin Cactus Pleco', 'Flame Pleco', 'L024', 'LDA118']",
    "'pleco-l025': ['Scarlet Cactus Pleco', 'Scarlet Pleco', 'L025']",
    "'pleco-l007': ['Galaxy Pleco', 'Galaxy Vampire Pleco', 'Tusken Pleco', 'L007', 'L029']",
    "'pleco-l385': ['Green Flyer Pleco', 'Branquinho Green Flyer Pleco', 'L385', 'L492']",
    "'pleco-l413': ['Oriental Rubbernose Pleco', 'Maicuru Rubbernose Pleco', 'Xingu Rubbernose Pleco', 'L413', 'L416']",
    "'pleco-l240': ['Orinoco Vampire Pleco', 'L240', 'L241']",
    "'pleco-l218': ['Trombetas Rapids Peckoltia', 'L218', 'L247']",
    "'pleco-l211': ['Rondônia Tiger Peckoltia', 'Tiger Rondonia', 'L211', 'L295']",
    "'pleco-l221': ['Paru Flathead Pleco', 'L221', 'L223']",
    "'pleco-l140': ['White Tiger Peckoltia', 'L140', 'LDA61', 'LDA62']",
    "'pleco-l057': ['Araguari Baryancistrus', 'L057']",
    "'pleco-l084': ['Nova Marabá Baryancistrus', 'L084']",
    "'pleco-l297': ['Aripuanã Hypancistrus', 'L297']",
    "'pleco-l054': ['Araguari Hypostomus', 'L054']",
    "'pleco-l060': ['Filament Pleco', 'Filament Hypostomus', 'L060']",
    "'pleco-l052': ['Atabapo Butterfly Pleco', 'Butterfly Pleco', 'Flounder Pleco', 'L052']",
    "'pleco-l168': ['Rio Negro Butterfly Pleco', 'Butterfly Plec', 'Chameleon Plec', 'L168']",
    "'pleco-l154': ['Orinoco Sailfin Pleco', 'Orinoco Sailfin Catfish', 'Sailfin Pleco', 'L154']",
    "'pleco-l197': ['Pineapple Pleco', 'Non-spot Pleco', 'L197']",
    "'pleco-l269': ['Pineapple Pleco', 'Non-spot Pleco', 'L269']",
    "'pleco-l078': ['Parnaíba Hypostomus', 'L078']",
    "'pleco-l117': ['Guyana Hypostomus', 'L117']",
    "'pleco-l118': ['Guyana Hypostomus', 'L118']",
    "'pleco-l119': ['Guyana Hypostomus', 'L119']",
    "'pleco-l130': ['Itaituba Pleco', 'Itaituba Hypostomus', 'L130']",
    "'pleco-l132': ['Cupari Pleco', 'Cupari Hypostomus', 'L132']",
    "'pleco-l139': ['Itaituba Cochliodon', 'L139']",
    "'pleco-l192': ['Guárico Hypostomus', 'L192']",
    "'pleco-l298': ['Aripuanã Hypostomus (L298)', 'Aripuanã Hypostomus', 'L298']",
    "'pleco-l331': ['Magdalena Hypostomus', 'L331']",
    "'pleco-l356': ['Marajó Hypostomus', 'L356']",
    "'pleco-l358': ['Jamanxim Peckoltia', 'L358']",
    "'pleco-l033': ['Lasiancistrus Pleco', 'L033']",
    "'pleco-l143': ['Altamira Pseudancistrus', 'L143']",
    "'pleco-l337': ['Lajeado Lasiancistrus', 'L337']",
    "'pleco-l105': ['Orinoco Clown Pleco', 'Orinoco Clown Panaqolus', 'L105']",
    "'pleco-l296': ['Aripuanã Panaqolus', 'L296']",
    "'pleco-l341': ['Tarapoto Panaqolus', 'L341']",
    "'pleco-l332': ['White-rimmed Broadhead Pleco', 'Xingu Broadhead Pleco', 'L332']",
    "'pleco-l055': ['Araguari Peckoltia', 'L055']",
    "'pleco-l061': ['Pantanari Peckoltia', 'L061']",
    "'pleco-l080': ['Tiger Dwarf Pleco', 'Tiger Peckoltia', 'L080']",
    "'pleco-l099': ['Anapu Peckoltia', 'L099']",
    "'pleco-l170': ['Abacaxis Peckoltia', 'L170']",
    "'pleco-l205': ['Ucayali Peckoltia', 'L205']",
    "'pleco-l079': ['Tocantins Cactus Pleco', 'L079']",
    "'pleco-l179': ['Tocantins Cactus Pleco', 'L179']",
    "'pleco-l175': ['Xingu Oligancistrus', 'L175']",
    "'pleco-l110': ['Red-spotted Bristlenose', 'Red spot bristlenose', 'Ancistrus maximus', 'L110', 'L157']",
    "'pleco-l121': ['Worm-line Dwarf Pleco', 'Worm-line Peckoltia', 'Wormline Dwarf Pleco', 'L121']",
    "'pleco-l208': ['Orange-fin False Shield Pleco', 'Orange-fin Pleco', 'L208']",
    "'pleco-l210': ['Rondônia False Shield Pleco', 'Rondonia False Shield Pleco', 'L210']"
  ];
  for (const alias of requiredAliases) assert.ok(catalogue.includes(alias), `Missing alias mapping: ${alias}`);
  assert.ok(entries.some(entry => entry.id === 'pleco-l011' && entry.name === 'Red-fin Thresher Pleco (L011 / L035 / L108 / L116 / L131)' && entry.scientificName === 'Aphanotorulus cf. emarginatus'));
  assert.ok(entries.some(entry => entry.id === 'pleco-l110' && entry.name === 'Red-spotted Bristlenose (L110 / L157)' && entry.scientificName === 'Ancistrus maximus'));
  assert.ok(entries.some(entry => entry.id === 'pleco-l121' && entry.name === 'Worm-line Dwarf Pleco (L121)' && entry.scientificName === 'Peckoltia sp.'));
  assert.ok(entries.some(entry => entry.id === 'pleco-l208' && entry.name === 'Orange-fin False Shield Pleco (L208)'));
  assert.ok(entries.some(entry => entry.id === 'pleco-l210' && entry.name === 'Rondônia False Shield Pleco (L210)'));
  assert.ok(entries.some(entry => entry.id === 'pleco-l060' && entry.name === 'Filament Pleco' && entry.scientificName === 'Hypostomus cf. nematopterus'));
  assert.ok(entries.some(entry => entry.id === 'pleco-l130' && entry.name === 'Itaituba Pleco'));
  assert.ok(entries.some(entry => entry.id === 'pleco-l132' && entry.name === 'Cupari Pleco'));
  assert.ok(entries.some(entry => entry.id === 'pleco-l139' && entry.name === 'Itaituba Cochliodon' && entry.scientificName === 'Cochliodon sp.'));
  assert.ok(entries.some(entry => entry.id === 'pleco-l143' && entry.name === 'Altamira Pseudancistrus' && entry.scientificName === 'Pseudancistrus sp.'));
  assert.ok(entries.some(entry => entry.id === 'pleco-l175' && entry.name === 'Xingu Oligancistrus' && entry.scientificName === 'Oligancistrus sp.'));
  assert.ok(entries.some(entry => entry.id === 'pleco-l105' && entry.name === 'Orinoco Clown Pleco' && entry.scientificName === 'Panaqolus cf. maccus'));
  assert.ok(entries.some(entry => entry.id === 'pleco-l332' && entry.name === 'White-rimmed Broadhead Pleco'));
  assert.ok(entries.some(entry => entry.id === 'pleco-l298' && entry.name === 'Aripuanã Hypostomus (L298)'));
  assert.ok(entries.some(entry => entry.id === 'pleco-l358' && entry.name === 'Jamanxim Peckoltia (L358)'));
  assert.ok(entries.some(entry => entry.id === 'pleco-l052' && entry.name === 'Atabapo Butterfly Pleco (L052)' && entry.scientificName === 'Dekeyseria picta'));
  assert.ok(entries.some(entry => entry.id === 'pleco-l168' && entry.name === 'Rio Negro Butterfly Pleco (L168)' && entry.scientificName === 'Dekeyseria picta'));
  assert.ok(entries.some(entry => entry.id === 'pleco-l154' && entry.name === 'Orinoco Sailfin Pleco (L154)' && entry.scientificName === 'Pterygoplichthys multiradiatus'));
  assert.ok(entries.some(entry => entry.id === 'pleco-l197' && entry.name === 'Pineapple Pleco (L197)' && entry.scientificName === 'Ancistrini sp.'));
  assert.ok(entries.some(entry => entry.id === 'pleco-l269' && entry.name === 'Pineapple Pleco (L269)'));

  assert.ok(!catalogue.includes("'pleco-l121': ['Worm-line Dwarf Pleco', 'Worm-line Peckoltia', 'Wormline Dwarf Pleco', 'L121', 'L135', 'L305']"), 'L121 must not absorb the distinct L135/L305 locality/species records');
  assert.ok(!entries.some(entry => entry.id === 'pleco-l131'), 'L131 must be an alias of the Red-fin Thresher locality-form record');
  for (const removedId of ['pleco-l172', 'pleco-l370', 'pleco-l485', 'pleco-l291', 'pleco-l161', 'pleco-l444', 'pleco-l456', 'pleco-l457', 'pleco-l492', 'pleco-l029', 'pleco-l416', 'pleco-l241', 'pleco-l247', 'pleco-l295', 'pleco-l223', 'pleco-lda61', 'pleco-lda62']) {
    assert.ok(!entries.some(entry => entry.id === removedId), `Duplicate ID still listed: ${removedId}`);
  }
  assert.match(app, /\[record\.commonName, record\.scientificName \|\| '', \.\.\.record\.aliases\]/);
});

test('L001 and L002 pleco research drafts apply the full 12-section checklist and approved feeding structure', () => {
  const profiles = fs.readFileSync(path.join(root, 'src/data/fish-research-profiles.ts'), 'utf8');
  for (const id of ['pleco-l001', 'pleco-l002']) {
    assert.match(profiles, new RegExp("'" + id + "': \\{"));
  }
  const l001Start = profiles.indexOf("'pleco-l001': {");
  const l002Start = profiles.indexOf("'pleco-l002': {", l001Start);
  const l001 = profiles.slice(l001Start, l002Start);
  const approvedL001FeedingLabels = [
    'Adult feeding frequency:',
    'Juvenile feeding frequency:',
    'Fry feeding frequency and first foods:',
    'Breeding and recovery feeding:',
    'Portion sizes and signs of inadequate or excessive feeding:',
    'Food variety, suitable food types, rotation and nutritional balance:',
    'Food size, preparation and suitable prepared foods:',
    'Natural diet, feeding classification and feeding adaptations:',
    'Feeding behaviour, food access and feeding management:',
  ];
  for (const label of approvedL001FeedingLabels) {
    assert.ok(l001.includes(label), 'Missing approved L001 feeding category: ' + label);
  }
  const l002 = profiles.slice(l002Start);
  for (const label of [
    'Adult feeding frequency:',
    'Juvenile feeding frequency:',
    'Fry feeding frequency and first foods:',
    'Suitable food types:',
    'Feeding behaviour and method:',
    'Portion sizes:',
    'Feeding access in community aquariums:',
    'Leftover food and removal:',
    'Signs of underfeeding:',
    'Signs of overfeeding:',
  ]) assert.ok(l002.includes(label), 'Missing L002 feeding field: ' + label);
  assert.ok(l001.includes("section: '12. Overall care assessment'"), 'L001 must retain section 12');
});
test('L001 Gold Spot Pleco uses exactly the nine approved feeding categories', () => {
  const profiles = fs.readFileSync(path.join(root, 'src/data/fish-research-profiles.ts'), 'utf8');
  const profileStart = profiles.indexOf("'pleco-l001': {");
  const profileEnd = profiles.indexOf("'pleco-l002': {", profileStart);
  assert.ok(profileStart >= 0 && profileEnd > profileStart, 'L001 profile block must exist');
  const profile = profiles.slice(profileStart, profileEnd);
  for (const section of [
    '1. Fish identification', '2. Physical characteristics',
    '3. Aquarium size and environment', '4. Water parameters',
    '5. Substrate and aquarium layout', '6. Feeding and nutrition',
    '7. Behaviour and temperament', '8. Tankmates and compatibility',
    '9. Breeding and reproduction', '10. Health and common problems',
    '11. Special considerations', '12. Overall care assessment'
  ]) assert.ok(profile.includes(section), 'L001 missing research section ' + section);
  const feedingStart = profile.indexOf("{ section: '6. Feeding and nutrition', notes: [");
  const feedingEnd = profile.indexOf("\n      ] },", feedingStart);
  assert.ok(feedingStart >= 0 && feedingEnd > feedingStart, 'L001 feeding section must exist');
  const feeding = profile.slice(feedingStart, feedingEnd).split('\n').slice(1).join('\n');
  const approved = [
    'Adult feeding frequency:',
    'Juvenile feeding frequency:',
    'Fry feeding frequency and first foods:',
    'Breeding and recovery feeding:',
    'Portion sizes and signs of inadequate or excessive feeding:',
    'Food variety, suitable food types, rotation and nutritional balance:',
    'Food size, preparation and suitable prepared foods:',
    'Natural diet, feeding classification and feeding adaptations:',
    'Feeding behaviour, food access and feeding management:'
  ];
  for (const label of approved) assert.ok(feeding.includes(label), 'L001 missing approved feeding category ' + label);
  assert.equal((feeding.match(/^\s*'[^']+:/gm) || []).length, 9, 'L001 must contain exactly nine feeding notes');
});

test('L002 Tiger Pleco uses exactly the nine approved feeding categories', () => {
  const profiles = fs.readFileSync(path.join(root, 'src/data/fish-research-profiles.ts'), 'utf8');
  const profileStart = profiles.indexOf("'pleco-l002': {");
  const profileEnd = profiles.indexOf("'pleco-l003': {", profileStart);
  assert.ok(profileStart >= 0 && profileEnd > profileStart, 'L002 profile block must exist');
  const profile = profiles.slice(profileStart, profileEnd);
  for (const section of [
    '1. Fish identification', '2. Physical characteristics',
    '3. Aquarium size and environment', '4. Water parameters',
    '5. Substrate and aquarium layout', '6. Feeding and nutrition',
    '7. Behaviour and temperament', '8. Tankmates and compatibility',
    '9. Breeding and reproduction', '10. Health and common problems',
    '11. Special considerations', '12. Overall care assessment'
  ]) assert.ok(profile.includes(section), 'L002 missing research section ' + section);
  const feedingStart = profile.indexOf("{ section: '6. Feeding and nutrition', notes: [");
  const feedingEnd = profile.indexOf("\n      ] },", feedingStart);
  assert.ok(feedingStart >= 0 && feedingEnd > feedingStart, 'L002 feeding section must exist');
  const feeding = profile.slice(feedingStart, feedingEnd);
  const approved = [
    'Adult feeding frequency:',
    'Juvenile feeding frequency:',
    'Fry feeding frequency and first foods:',
    'Breeding and recovery feeding:',
    'Portion sizes and signs of inadequate or excessive feeding:',
    'Food variety, suitable food types, rotation and nutritional balance:',
    'Food size, preparation and suitable prepared foods:',
    'Natural diet, feeding classification and feeding adaptations:',
    'Feeding behaviour, food access and feeding management:'
  ];
  for (const label of approved) assert.ok(feeding.includes(label), 'L002 missing approved feeding category ' + label);
  assert.equal((feeding.match(/^\s*'[^']+:/gm) || []).length, 9, 'L002 must contain exactly nine feeding notes');
});

test('L003 Kieser Pleco uses exactly the nine approved feeding categories', () => {
  const profiles = fs.readFileSync(path.join(root, 'src/data/fish-research-profiles.ts'), 'utf8');
  const profileStart = profiles.indexOf("'pleco-l003': {");
  const profileEnd = profiles.indexOf("'pleco-l004': {", profileStart);
  assert.ok(profileStart >= 0 && profileEnd > profileStart, 'L003 profile block must exist');
  const profile = profiles.slice(profileStart, profileEnd);
  for (const section of [
    '1. Fish identification', '2. Physical characteristics',
    '3. Aquarium size and environment', '4. Water parameters',
    '5. Substrate and aquarium layout', '6. Feeding and nutrition',
    '7. Behaviour and temperament', '8. Tankmates and compatibility',
    '9. Breeding and reproduction', '10. Health and common problems',
    '11. Special considerations', '12. Overall care assessment'
  ]) assert.ok(profile.includes(section), 'L003 missing research section ' + section);
  const feedingStart = profile.indexOf("{ section: '6. Feeding and nutrition', notes: [");
  const feedingEnd = profile.indexOf("\n      ] },", feedingStart);
  assert.ok(feedingStart >= 0 && feedingEnd > feedingStart, 'L003 feeding section must exist');
  const feeding = profile.slice(feedingStart, feedingEnd);
  const approved = [
    'Adult feeding frequency:',
    'Juvenile feeding frequency:',
    'Fry feeding frequency and first foods:',
    'Breeding and recovery feeding:',
    'Portion sizes and signs of inadequate or excessive feeding:',
    'Food variety, suitable food types, rotation and nutritional balance:',
    'Food size, preparation and suitable prepared foods:',
    'Natural diet, feeding classification and feeding adaptations:',
    'Feeding behaviour, food access and feeding management:'
  ];
  for (const label of approved) assert.ok(feeding.includes(label), 'L003 missing approved feeding category ' + label);
  assert.equal((feeding.match(/^\s*'[^']+:/gm) || []).length, 9, 'L003 must contain exactly nine feeding notes');
});

test('L003 Kieser Pleco uses exactly the nine approved feeding categories', () => {
  const profiles = fs.readFileSync(path.join(root, 'src/data/fish-research-profiles.ts'), 'utf8');
  const profileStart = profiles.indexOf("'pleco-l003': {");
  const profileEnd = profiles.indexOf("'pleco-l004': {", profileStart);
  assert.ok(profileStart >= 0 && profileEnd > profileStart, 'L003 profile block must exist');
  const profile = profiles.slice(profileStart, profileEnd);
  for (const section of [
    '1. Fish identification', '2. Physical characteristics',
    '3. Aquarium size and environment', '4. Water parameters',
    '5. Substrate and aquarium layout', '6. Feeding and nutrition',
    '7. Behaviour and temperament', '8. Tankmates and compatibility',
    '9. Breeding and reproduction', '10. Health and common problems',
    '11. Special considerations', '12. Overall care assessment'
  ]) assert.ok(profile.includes(section), 'L003 missing research section ' + section);
  const feedingStart = profile.indexOf("{ section: '6. Feeding and nutrition', notes: [");
  const feedingEnd = profile.indexOf("\n       ] },", feedingStart);
  assert.ok(feedingStart >= 0 && feedingEnd > feedingStart, 'L003 feeding section must exist');
  const feeding = profile.slice(feedingStart, feedingEnd);
  const approved = [
    'Adult feeding frequency:',
    'Juvenile feeding frequency:',
    'Fry feeding frequency and first foods:',
    'Breeding and recovery feeding:',
    'Portion sizes and signs of inadequate or excessive feeding:',
    'Food variety, suitable food types, rotation and nutritional balance:',
    'Food size, preparation and suitable prepared foods:',
    'Natural diet, feeding classification and feeding adaptations:',
    'Feeding behaviour, food access and feeding management:'
  ];
  for (const label of approved) assert.ok(feeding.includes(label), 'L003 missing approved feeding category ' + label);
  assert.equal((feeding.match(/^\s*'[^']+:/gm) || []).length, 9, 'L003 must contain exactly nine feeding notes');
});

test('L004/L005 Angelicus Pleco uses exactly the nine approved feeding categories', () => {
  const profiles = fs.readFileSync(path.join(root, 'src/data/fish-research-profiles.ts'), 'utf8');
  const profileStart = profiles.indexOf("'pleco-l004': {");
  const profileEnd = profiles.indexOf("'pleco-l028': {", profileStart);
  assert.ok(profileStart >= 0 && profileEnd > profileStart, 'L004/L005 profile block must exist');
  const profile = profiles.slice(profileStart, profileEnd);
  for (const section of [
    '1. Fish identification', '2. Physical characteristics',
    '3. Aquarium size and environment', '4. Water parameters',
    '5. Substrate and aquarium layout', '6. Feeding and nutrition',
    '7. Behaviour and temperament', '8. Tankmates and compatibility',
    '9. Breeding and reproduction', '10. Health and common problems',
    '11. Special considerations', '12. Overall care assessment'
  ]) assert.ok(profile.includes(section), 'L004/L005 missing research section ' + section);
  const feedingStart = profile.indexOf("{ section: '6. Feeding and nutrition', notes: [");
  const feedingEnd = profile.indexOf("\n      ] },", feedingStart);
  assert.ok(feedingStart >= 0 && feedingEnd > feedingStart, 'L004/L005 feeding section must exist');
  const feeding = profile.slice(feedingStart, feedingEnd);
  const approved = [
    'Adult feeding frequency:',
    'Juvenile feeding frequency:',
    'Fry feeding frequency and first foods:',
    'Breeding and recovery feeding:',
    'Portion sizes and signs of inadequate or excessive feeding:',
    'Food variety, suitable food types, rotation and nutritional balance:',
    'Food size, preparation and suitable prepared foods:',
    'Natural diet, feeding classification and feeding adaptations:',
    'Feeding behaviour, food access and feeding management:'
  ];
  for (const label of approved) assert.ok(feeding.includes(label), 'L004/L005 missing approved feeding category ' + label);
  assert.equal((feeding.match(/^\s*'[^']+:/gm) || []).length, 9, 'L004/L005 must contain exactly nine feeding notes');
});

test('L007/L029 Galaxy Pleco uses exactly the nine approved feeding categories', () => {
  const profiles = fs.readFileSync(path.join(root, 'src/data/fish-research-profiles.ts'), 'utf8');
  const profileStart = profiles.indexOf("'pleco-l007': {");
  const profileEnd = profiles.indexOf("'pleco-l008': {", profileStart);
  assert.ok(profileStart >= 0 && profileEnd > profileStart, 'L007/L029 profile block must exist');
  const profile = profiles.slice(profileStart, profileEnd);
  for (const section of [
    '1. Fish identification', '2. Physical characteristics',
    '3. Aquarium size and environment', '4. Water parameters',
    '5. Substrate and aquarium layout', '6. Feeding and nutrition',
    '7. Behaviour and temperament', '8. Tankmates and compatibility',
    '9. Breeding and reproduction', '10. Health and common problems',
    '11. Special considerations', '12. Overall care assessment'
  ]) assert.ok(profile.includes(section), 'L007/L029 missing research section ' + section);
  const feedingStart = profile.indexOf("{ section: '6. Feeding and nutrition', notes: [");
  const feedingEnd = profile.indexOf("\n      ] },", feedingStart);
  assert.ok(feedingStart >= 0 && feedingEnd > feedingStart, 'L007/L029 feeding section must exist');
  const feeding = profile.slice(feedingStart, feedingEnd);
  const approved = [
    'Adult feeding frequency:',
    'Juvenile feeding frequency:',
    'Fry feeding frequency and first foods:',
    'Breeding and recovery feeding:',
    'Portion sizes and signs of inadequate or excessive feeding:',
    'Food variety, suitable food types, rotation and nutritional balance:',
    'Food size, preparation and suitable prepared foods:',
    'Natural diet, feeding classification and feeding adaptations:',
    'Feeding behaviour, food access and feeding management:'
  ];
  for (const label of approved) assert.ok(feeding.includes(label), 'L007/L029 missing approved feeding category ' + label);
  assert.equal((feeding.match(/^\s*'[^']+:/gm) || []).length, 9, 'L007/L029 must contain exactly nine feeding notes');
});

test('L009 Smoky Peckoltia uses exactly the nine approved feeding categories', () => {
  const profiles = fs.readFileSync(path.join(root, 'src/data/fish-research-profiles.ts'), 'utf8');
  const profileStart = profiles.indexOf("'pleco-l009': createPlecoResearchDraft({");
  const profileEnd = profiles.indexOf("'pleco-l011':", profileStart);
  assert.ok(profileStart >= 0 && profileEnd > profileStart, 'L009 profile block must exist');
  const profile = profiles.slice(profileStart, profileEnd);
  for (const field of [
    '"identification":', '"adultSizeAndFootprint":', '"originAndHabitat":',
    '"waterAndStability":', '"flowOxygenSubstrate":', '"socialBehaviour":',
    '"dietAndHealth":', '"lifespanGrowthSourcing":', '"breeding":',
    '"communitySuitability":', '"southAfricaLegal":', '"unresolved":', '"sources":'
  ]) assert.ok(profile.includes(field), 'L009 missing profile field ' + field);
  const feedingStart = profile.indexOf('"feedingNotes": [');
  const feedingEnd = profile.indexOf('\n      ]', feedingStart);
  assert.ok(feedingStart >= 0 && feedingEnd > feedingStart, 'L009 feeding notes must exist');
  const feeding = profile.slice(feedingStart, feedingEnd);
  const approved = [
    'Adult feeding frequency:',
    'Juvenile feeding frequency:',
    'Fry feeding frequency and first foods:',
    'Breeding and recovery feeding:',
    'Portion sizes and signs of inadequate or excessive feeding:',
    'Food variety, suitable food types, rotation and nutritional balance:',
    'Food size, preparation and suitable prepared foods:',
    'Natural diet, feeding classification and feeding adaptations:',
    'Feeding behaviour, food access and feeding management:'
  ];
  for (const label of approved) assert.ok(feeding.includes(label), 'L009 missing approved feeding category ' + label);
  assert.equal((feeding.match(/^\s*"/gm) || []).length, 9, 'L009 must contain exactly nine feeding notes');
});

test('Gold Nugget Pleco L018/L081/L085/L177 has one complete nine-category profile', () => {
  const profiles = fs.readFileSync(path.join(root, 'src/data/fish-research-profiles.ts'), 'utf8');
  const start = profiles.indexOf("'pleco-l018': createPlecoResearchDraft({");
  const end = profiles.indexOf("'pleco-l075': createPlecoResearchDraft({", start);
  assert.ok(start >= 0 && end > start, 'L018 profile block must exist');
  const profile = profiles.slice(start, end);
  for (const field of [
    'identification:', 'adultSizeAndFootprint:', 'originAndHabitat:',
    'waterAndStability:', 'flowOxygenSubstrate:', 'socialBehaviour:',
    'dietAndHealth:', 'lifespanGrowthSourcing:', 'breeding:',
    'communitySuitability:', 'southAfricaLegal:', 'unresolved:', 'sources:', 'feedingNotes:'
  ]) assert.ok(profile.includes(field), 'L018 missing profile field ' + field);
  const feedingStart = profile.indexOf('feedingNotes: [');
  const feedingEnd = profile.indexOf('\n    ]', feedingStart);
  const feeding = profile.slice(feedingStart, feedingEnd).split('\n').slice(1).join('\n');
  const approved = [
    'Adult feeding frequency:',
    'Juvenile feeding frequency:',
    'Fry feeding frequency and first foods:',
    'Breeding and recovery feeding:',
    'Portion sizes and signs of inadequate or excessive feeding:',
    'Food variety, suitable food types, rotation and nutritional balance:',
    'Food size, preparation and suitable prepared foods:',
    'Natural diet, feeding classification and feeding adaptations:',
    'Feeding behaviour, food access and feeding management:'
  ];
  for (const label of approved) assert.ok(feeding.includes(label), 'L018 missing approved feeding category ' + label);
  assert.equal((feeding.match(/^\s*'/gm) || []).length, 9, 'L018 must contain exactly nine feeding notes');
  assert.ok(catalogue.includes("'pleco-l018': ['Gold Nugget Pleco', 'L018', 'L081', 'L085', 'L177', 'LDA60', 'LDA060']"));
  for (const separateId of ["'pleco-l081':", "'pleco-l085':", "'pleco-l177':"]) {
    assert.ok(!catalogue.includes(separateId), 'L018 locality codes must not create duplicate species entries: ' + separateId);
  }
});
test('Wolverine Pleco L017 has exactly nine approved feeding categories and preserves historical code correction', () => {
  const profiles = fs.readFileSync(path.join(root, 'src/data/fish-research-profiles.ts'), 'utf8');
  const start = profiles.indexOf("'pleco-l017': createPlecoResearchDraft({");
  const end = profiles.indexOf("'pleco-l019':", start);
  assert.ok(start >= 0 && end > start, 'L017 profile block must exist');
  const profile = profiles.slice(start, end);
  for (const field of [
    '"identification":', '"adultSizeAndFootprint":', '"originAndHabitat":',
    '"waterAndStability":', '"flowOxygenSubstrate":', '"socialBehaviour":',
    '"dietAndHealth":', '"lifespanGrowthSourcing":', '"breeding":',
    '"communitySuitability":', '"southAfricaLegal":', '"unresolved":', '"sources":'
  ]) assert.ok(profile.includes(field), 'L017 missing profile field ' + field);
  const feedingStart = profile.indexOf('"feedingNotes": [');
  const feedingEnd = profile.indexOf('\n      ]', feedingStart);
  const feeding = profile.slice(feedingStart, feedingEnd).split('\n').slice(1).join('\n');
  const approved = [
    'Adult feeding frequency:',
    'Juvenile feeding frequency:',
    'Fry feeding frequency and first foods:',
    'Breeding and recovery feeding:',
    'Portion sizes and signs of inadequate or excessive feeding:',
    'Food variety, suitable food types, rotation and nutritional balance:',
    'Food size, preparation and suitable prepared foods:',
    'Natural diet, feeding classification and feeding adaptations:',
    'Feeding behaviour, food access and feeding management:'
  ];
  for (const label of approved) assert.ok(feeding.includes(label), 'L017 missing approved feeding category ' + label);
  assert.equal((feeding.match(/^\s*"/gm) || []).length, 9, 'L017 must contain exactly nine feeding notes');
  assert.ok(profile.includes('Do not merge with L067'));
  assert.ok(profile.includes('does not add LDA15 as an alias'));
  assert.ok(catalogue.includes("'pleco-l017': ['Wolverine Pleco', 'L017', 'LDA15']"));
});
test('Candy Stripe Peckoltia L015 has exactly nine approved feeding categories', () => {
  const profiles = fs.readFileSync(path.join(root, 'src/data/fish-research-profiles.ts'), 'utf8');
  const start = profiles.indexOf("'pleco-l015': createPlecoResearchDraft({");
  const end = profiles.indexOf("'pleco-l016':", start);
  assert.ok(start >= 0 && end > start, 'L015 profile block must exist');
  const profile = profiles.slice(start, end);
  for (const field of [
    '"identification":', '"adultSizeAndFootprint":', '"originAndHabitat":',
    '"waterAndStability":', '"flowOxygenSubstrate":', '"socialBehaviour":',
    '"dietAndHealth":', '"lifespanGrowthSourcing":', '"breeding":',
    '"communitySuitability":', '"southAfricaLegal":', '"unresolved":', '"sources":'
  ]) assert.ok(profile.includes(field), 'L015 missing profile field ' + field);
  const feedingStart = profile.indexOf('"feedingNotes": [');
  const feedingEnd = profile.indexOf('\n      ]', feedingStart);
  const feeding = profile.slice(feedingStart, feedingEnd).split('\n').slice(1).join('\n');
  const approved = [
    'Adult feeding frequency:',
    'Juvenile feeding frequency:',
    'Fry feeding frequency and first foods:',
    'Breeding and recovery feeding:',
    'Portion sizes and signs of inadequate or excessive feeding:',
    'Food variety, suitable food types, rotation and nutritional balance:',
    'Food size, preparation and suitable prepared foods:',
    'Natural diet, feeding classification and feeding adaptations:',
    'Feeding behaviour, food access and feeding management:'
  ];
  for (const label of approved) assert.ok(feeding.includes(label), 'L015 missing approved feeding category ' + label);
  assert.equal((feeding.match(/^\s*"/gm) || []).length, 9, 'L015 must contain exactly nine feeding notes');
});
test('Guamá Angelicus L028 has a separate nine-category profile', () => {
  const profiles = fs.readFileSync(path.join(root, 'src/data/fish-research-profiles.ts'), 'utf8');
  const start = profiles.indexOf("'pleco-l028': {");
  const end = profiles.indexOf("'pleco-l073': {", start);
  assert.ok(start >= 0 && end > start, 'L028 profile block must exist');
  const profile = profiles.slice(start, end);
  for (const field of [
    'identification:', 'adultSizeAndFootprint:', 'originAndHabitat:',
    'waterAndStability:', 'flowOxygenSubstrate:', 'socialBehaviour:',
    'dietAndHealth:', 'lifespanGrowthSourcing:', 'breeding:',
    'communitySuitability:', 'southAfricaLegal:', 'unresolved:', 'sources:', 'feedingNotes:'
  ]) assert.ok(profile.includes(field), 'L028 missing profile field ' + field);
  const feedingStart = profile.indexOf('feedingNotes: [');
  const feedingEnd = profile.indexOf('\n      ]', feedingStart);
  const feeding = profile.slice(feedingStart, feedingEnd).split('\n').slice(1).join('\n');
  const approved = [
    'Adult feeding frequency:',
    'Juvenile feeding frequency:',
    'Fry feeding frequency and first foods:',
    'Breeding and recovery feeding:',
    'Portion sizes and signs of inadequate or excessive feeding:',
    'Food variety, suitable food types, rotation and nutritional balance:',
    'Food size, preparation and suitable prepared foods:',
    'Natural diet, feeding classification and feeding adaptations:',
    'Feeding behaviour, food access and feeding management:'
  ];
  for (const label of approved) assert.ok(feeding.includes(label), 'L028 missing feeding category ' + label);
  assert.equal((feeding.match(/^\s*'/gm) || []).length, 9, 'L028 must contain exactly nine feeding notes');
  assert.ok(profile.includes('Rio Guamá near Ourém'));
  assert.ok(catalogue.includes("'pleco-l028': ['Guamá Angelicus Pleco', 'L028']"));
  assert.ok(catalogue.includes("'pleco-l073': ['Portel Angelicus Pleco', 'L073']"));
  assert.ok(!catalogue.includes("'pleco-l004': ['Angelicus Pleco', 'Tocantins Angelicus Pleco', 'L004', 'L005', 'L028'"));
});
test('Cactus Plecos L024 and L025 retain separate nine-category profiles', () => {
  const profiles = fs.readFileSync(path.join(root, 'src/data/fish-research-profiles.ts'), 'utf8');
  const entries = [
    { id: 'pleco-l024', next: 'pleco-l025' },
    { id: 'pleco-l025', next: 'pleco-l026' }
  ];
  for (const entry of entries) {
    const start = profiles.indexOf("'" + entry.id + "': createPlecoResearchDraft({");
    const end = profiles.indexOf("'" + entry.next + "':", start);
    assert.ok(start >= 0 && end > start, entry.id + ' profile must exist');
    const profile = profiles.slice(start, end);
    for (const field of [
      '"identification":', '"adultSizeAndFootprint":', '"originAndHabitat":',
      '"waterAndStability":', '"flowOxygenSubstrate":', '"socialBehaviour":',
      '"dietAndHealth":', '"lifespanGrowthSourcing":', '"breeding":',
      '"communitySuitability":', '"southAfricaLegal":', '"unresolved":', '"sources":'
    ]) assert.ok(profile.includes(field), entry.id + ' missing profile field ' + field);
    const feedingStart = profile.indexOf('"feedingNotes": [');
    const feedingEnd = profile.indexOf('\n      ]', feedingStart);
    const feeding = profile.slice(feedingStart, feedingEnd).split('\n').slice(1).join('\n');
    const approved = [
      'Adult feeding frequency:',
      'Juvenile feeding frequency:',
      'Fry feeding frequency and first foods:',
      'Breeding and recovery feeding:',
      'Portion sizes and signs of inadequate or excessive feeding:',
      'Food variety, suitable food types, rotation and nutritional balance:',
      'Food size, preparation and suitable prepared foods:',
      'Natural diet, feeding classification and feeding adaptations:',
      'Feeding behaviour, food access and feeding management:'
    ];
    for (const label of approved) assert.ok(feeding.includes(label), entry.id + ' missing feeding category ' + label);
    assert.equal((feeding.match(/^\s*"/gm) || []).length, 9, entry.id + ' must contain exactly nine feeding notes');
  }
  assert.ok(catalogue.includes("'pleco-l024': ['Red-fin Cactus Pleco', 'Flame Pleco', 'L024', 'LDA118']"));
  assert.ok(catalogue.includes("'pleco-l025': ['Scarlet Cactus Pleco', 'Scarlet Pleco', 'L025']"));
  assert.ok(!catalogue.includes("'pleco-l024': ['Red-fin Cactus Pleco', 'Flame Pleco', 'L024', 'LDA118', 'L025']"));
});
test('Polka-dot Pleco L020/L354 has one 9-category profile', () => {
  const profiles = fs.readFileSync(path.join(root, 'src/data/fish-research-profiles.ts'), 'utf8');
  const start = profiles.indexOf("'pleco-l020': createPlecoResearchDraft({");
  const end = profiles.indexOf("'pleco-l024': createPlecoResearchDraft({", start);
  assert.ok(start >= 0 && end > start, 'L020 profile block must exist');
  const profile = profiles.slice(start, end);
  for (const field of [
    '"identification":', '"adultSizeAndFootprint":', '"originAndHabitat":',
    '"waterAndStability":', '"flowOxygenSubstrate":', '"socialBehaviour":',
    '"dietAndHealth":', '"lifespanGrowthSourcing":', '"breeding":',
    '"communitySuitability":', '"southAfricaLegal":', '"unresolved":', '"sources":'
  ]) assert.ok(profile.includes(field), 'L020 missing profile field ' + field);
  const feedingStart = profile.indexOf('"feedingNotes": [');
  const feedingEnd = profile.indexOf('\n      ]', feedingStart);
  const feeding = profile.slice(feedingStart, feedingEnd).split('\n').slice(1).join('\n');
  const approved = [
    'Adult feeding frequency:',
    'Juvenile feeding frequency:',
    'Fry feeding frequency and first foods:',
    'Breeding and recovery feeding:',
    'Portion sizes and signs of inadequate or excessive feeding:',
    'Food variety, suitable food types, rotation and nutritional balance:',
    'Food size, preparation and suitable prepared foods:',
    'Natural diet, feeding classification and feeding adaptations:',
    'Feeding behaviour, food access and feeding management:'
  ];
  for (const label of approved) assert.ok(feeding.includes(label), 'L020 missing approved feeding category ' + label);
  assert.equal((feeding.match(/^\s*"/gm) || []).length, 9, 'L020 must contain exactly nine feeding notes');
  assert.ok(profile.includes('L020 is recorded from the Rio Xingu'));
  assert.ok(profile.includes('L354 is the Rio Iriri'));
  assert.ok(catalogue.includes("'pleco-l020': ['Polka-dot Pleco', 'Brick Pleco', 'L020', 'L20', 'L354']"));
});
test('Goldie Pleco L014 has a full profile and exactly nine approved feeding categories', () => {
  const profiles = fs.readFileSync(path.join(root, 'src/data/fish-research-profiles.ts'), 'utf8');
  const start = profiles.indexOf("'pleco-l014': createPlecoResearchDraft({");
  const end = profiles.indexOf("'pleco-l015':", start);
  assert.ok(start >= 0 && end > start, 'L014 profile block must exist');
  const profile = profiles.slice(start, end);
  for (const field of [
    '"identification":', '"adultSizeAndFootprint":', '"originAndHabitat":',
    '"waterAndStability":', '"flowOxygenSubstrate":', '"socialBehaviour":',
    '"dietAndHealth":', '"lifespanGrowthSourcing":', '"breeding":',
    '"communitySuitability":', '"southAfricaLegal":', '"unresolved":', '"sources":'
  ]) assert.ok(profile.includes(field), 'L014 missing profile field ' + field);
  const feedingStart = profile.indexOf('"feedingNotes": [');
  const feedingEnd = profile.indexOf('\n      ]', feedingStart);
  assert.ok(feedingStart >= 0 && feedingEnd > feedingStart, 'L014 feeding notes must exist');
  const feeding = profile.slice(feedingStart, feedingEnd).split('\n').slice(1).join('\n');
  const approved = [
    'Adult feeding frequency:',
    'Juvenile feeding frequency:',
    'Fry feeding frequency and first foods:',
    'Breeding and recovery feeding:',
    'Portion sizes and signs of inadequate or excessive feeding:',
    'Food variety, suitable food types, rotation and nutritional balance:',
    'Food size, preparation and suitable prepared foods:',
    'Natural diet, feeding classification and feeding adaptations:',
    'Feeding behaviour, food access and feeding management:'
  ];
  for (const label of approved) assert.ok(feeding.includes(label), 'L014 missing approved feeding category ' + label);
  assert.equal((feeding.match(/^\s*"/gm) || []).length, 9, 'L014 must contain exactly nine feeding notes');
  assert.ok(profile.includes('"reviewedOn": "2027-01-02"'));
});
test('Gainsboro Pleco L012/L013 has a full 12-section profile and exactly nine feeding categories', () => {
  const profiles = fs.readFileSync(path.join(root, 'src/data/fish-research-profiles.ts'), 'utf8');
  const start = profiles.indexOf("'pleco-l012': createPlecoResearchDraft({");
  const end = profiles.indexOf("'pleco-l014':", start);
  assert.ok(start >= 0 && end > start, 'L012 profile block must exist');
  const profile = profiles.slice(start, end);
  for (const field of [
    '"identification":', '"adultSizeAndFootprint":', '"originAndHabitat":',
    '"waterAndStability":', '"flowOxygenSubstrate":', '"socialBehaviour":',
    '"dietAndHealth":', '"lifespanGrowthSourcing":', '"breeding":',
    '"communitySuitability":', '"southAfricaLegal":', '"unresolved":', '"sources":'
  ]) assert.ok(profile.includes(field), 'L012 missing profile field ' + field);
  const feedingStart = profile.indexOf('"feedingNotes": [');
  const feedingEnd = profile.indexOf('\n      ]', feedingStart);
  assert.ok(feedingStart >= 0 && feedingEnd > feedingStart, 'L012 feeding notes must exist');
  const feeding = profile.slice(feedingStart, feedingEnd);
  const approved = [
    'Adult feeding frequency:',
    'Juvenile feeding frequency:',
    'Fry feeding frequency and first foods:',
    'Breeding and recovery feeding:',
    'Portion sizes and signs of inadequate or excessive feeding:',
    'Food variety, suitable food types, rotation and nutritional balance:',
    'Food size, preparation and suitable prepared foods:',
    'Natural diet, feeding classification and feeding adaptations:',
    'Feeding behaviour, food access and feeding management:'
  ];
  for (const label of approved) assert.ok(feeding.includes(label), 'L012 missing approved feeding category ' + label);
  assert.equal((feeding.match(/^\s*"/gm) || []).length, 9, 'L012 must contain exactly nine feeding notes');
  assert.ok(catalogue.includes("'pleco-l012': ['Gainsboro Pleco', 'Orange-fin Xingu Pleco', 'L012', 'L013']"));
});
test('L011 Red-fin Thresher uses exactly the nine approved feeding categories', () => {
  const profiles = fs.readFileSync(path.join(root, 'src/data/fish-research-profiles.ts'), 'utf8');
  const profileStart = profiles.indexOf("'pleco-l011': {");
  const profileEnd = profiles.indexOf("'pleco-l142':", profileStart);
  assert.ok(profileStart >= 0 && profileEnd > profileStart, 'L011 profile block must exist');
  const profile = profiles.slice(profileStart, profileEnd);
  for (const field of [
    'identification:', 'adultSizeAndFootprint:', 'originAndHabitat:',
    'waterAndStability:', 'flowOxygenSubstrate:', 'socialBehaviour:',
    'dietAndHealth:', 'lifespanGrowthSourcing:', 'breeding:',
    'communitySuitability:', 'southAfricaLegal:', 'unresolved:', 'sources:',
    'appliedResearchNotes:'
  ]) assert.ok(profile.includes(field), 'L011 missing profile field ' + field);
  const sections = [
    '1. Fish identification', '2. Physical characteristics',
    '3. Aquarium size and environment', '4. Water parameters',
    '5. Substrate and aquarium layout', '6. Feeding and nutrition',
    '7. Behaviour and temperament', '8. Tankmates and compatibility',
    '9. Breeding and reproduction', '10. Health and common problems',
    '11. Special considerations', '12. Overall care assessment'
  ];
  for (const section of sections) assert.ok(profile.includes(section), 'L011 missing section ' + section);
  const feedingStart = profile.indexOf("{ section: '6. Feeding and nutrition', notes: [");
  const feedingEnd = profile.indexOf("{ section: '7. Behaviour and temperament'", feedingStart);
  assert.ok(feedingStart >= 0 && feedingEnd > feedingStart, 'L011 feeding section must exist');
  const feeding = profile.slice(feedingStart, feedingEnd);
  const approved = [
    'Adult feeding frequency:',
    'Juvenile feeding frequency:',
    'Fry feeding frequency and first foods:',
    'Breeding and recovery feeding:',
    'Portion sizes and signs of inadequate or excessive feeding:',
    'Food variety, suitable food types, rotation and nutritional balance:',
    'Food size, preparation and suitable prepared foods:',
    'Natural diet, feeding classification and feeding adaptations:',
    'Feeding behaviour, food access and feeding management:'
  ];
  for (const label of approved) assert.ok(feeding.includes(label), 'L011 missing approved feeding category ' + label);
  assert.equal((feeding.match(/^\s*'/gm) || []).length, 9, 'L011 must contain exactly nine feeding notes');
});

test('L011 Red-fin Thresher uses exactly the nine approved feeding categories', () => {
  const profiles = fs.readFileSync(path.join(root, 'src/data/fish-research-profiles.ts'), 'utf8');
  const profileStart = profiles.indexOf("'pleco-l011': {");
  const profileEnd = profiles.indexOf("'pleco-l142': {", profileStart);
  assert.ok(profileStart >= 0 && profileEnd > profileStart, 'L011 profile block must exist');
  const profile = profiles.slice(profileStart, profileEnd);
  for (const section of [
    '1. Fish identification', '2. Physical characteristics',
    '3. Aquarium size and environment', '4. Water parameters',
    '5. Substrate and aquarium layout', '6. Feeding and nutrition',
    '7. Behaviour and temperament', '8. Tankmates and compatibility',
    '9. Breeding and reproduction', '10. Health and common problems',
    '11. Special considerations', '12. Overall care assessment'
  ]) assert.ok(profile.includes(section), 'L011 missing research section ' + section);
  const feedingStart = profile.indexOf("{ section: '6. Feeding and nutrition', notes: [");
  const feedingEnd = profile.indexOf("\n      ] },", feedingStart);
  assert.ok(feedingStart >= 0 && feedingEnd > feedingStart, 'L011 feeding section must exist');
  const feeding = profile.slice(feedingStart, feedingEnd);
  const approved = [
    'Adult feeding frequency:',
    'Juvenile feeding frequency:',
    'Fry feeding frequency and first foods:',
    'Breeding and recovery feeding:',
    'Portion sizes and signs of inadequate or excessive feeding:',
    'Food variety, suitable food types, rotation and nutritional balance:',
    'Food size, preparation and suitable prepared foods:',
    'Natural diet, feeding classification and feeding adaptations:',
    'Feeding behaviour, food access and feeding management:'
  ];
  for (const label of approved) assert.ok(feeding.includes(label), 'L011 missing approved feeding category ' + label);
  assert.equal((feeding.match(/^\s*'[^']+:/gm) || []).length, 9, 'L011 must contain exactly nine feeding notes');
});

test('L017 Wolverine Pleco uses exactly the nine approved feeding categories', () => {
  const profiles = fs.readFileSync(path.join(root, 'src/data/fish-research-profiles.ts'), 'utf8');
  const profileStart = profiles.indexOf("'pleco-l017': createPlecoResearchDraft({");
  const profileEnd = profiles.indexOf("'pleco-l019':", profileStart);
  assert.ok(profileStart >= 0 && profileEnd > profileStart, 'L017 profile block must exist');
  const profile = profiles.slice(profileStart, profileEnd);
  for (const field of [
    '"identification":', '"adultSizeAndFootprint":', '"originAndHabitat":',
    '"waterAndStability":', '"flowOxygenSubstrate":', '"socialBehaviour":',
    '"dietAndHealth":', '"lifespanGrowthSourcing":', '"breeding":',
    '"communitySuitability":', '"southAfricaLegal":', '"unresolved":',
    '"sources":', '"feedingNotes":'
  ]) assert.ok(profile.includes(field), 'L017 missing profile field ' + field);
  const feedingStart = profile.indexOf('"feedingNotes": [');
  const feedingEnd = profile.indexOf('\n      ]', feedingStart);
  assert.ok(feedingStart >= 0 && feedingEnd > feedingStart, 'L017 feeding notes must exist');
  const feeding = profile.slice(feedingStart, feedingEnd);
  const approved = [
    'Adult feeding frequency:',
    'Juvenile feeding frequency:',
    'Fry feeding frequency and first foods:',
    'Breeding and recovery feeding:',
    'Portion sizes and signs of inadequate or excessive feeding:',
    'Food variety, suitable food types, rotation and nutritional balance:',
    'Food size, preparation and suitable prepared foods:',
    'Natural diet, feeding classification and feeding adaptations:',
    'Feeding behaviour, food access and feeding management:'
  ];
  for (const label of approved) assert.ok(feeding.includes(label), 'L017 missing approved feeding category ' + label);
  assert.equal((feeding.match(/^\s*"/gm) || []).length, 9, 'L017 must contain exactly nine feeding notes');
});

test('L031 Peppermint Pleco has one complete nine-category profile', () => {
  const profiles = fs.readFileSync(path.join(root, 'src/data/fish-research-profiles.ts'), 'utf8');
  const start = profiles.indexOf("'pleco-l031': createPlecoResearchDraft({");
  const end = profiles.indexOf("'pleco-l032':", start);
  assert.ok(start >= 0 && end > start, 'L031 profile block must exist');
  const profile = profiles.slice(start, end);
  for (const field of [
    'identification:', 'adultSizeAndFootprint:', 'originAndHabitat:',
    'waterAndStability:', 'flowOxygenSubstrate:', 'socialBehaviour:',
    'dietAndHealth:', 'lifespanGrowthSourcing:', 'breeding:',
    'communitySuitability:', 'southAfricaLegal:', 'unresolved:',
    'sources:', 'feedingNotes:'
  ]) assert.ok(profile.includes(field), 'L031 missing profile field ' + field);
  const feedingStart = profile.indexOf('feedingNotes: [');
  const feedingEnd = profile.indexOf('\n    ]', feedingStart);
  assert.ok(feedingStart >= 0 && feedingEnd > feedingStart, 'L031 feeding notes must exist');
  const feeding = profile.slice(feedingStart, feedingEnd);
  const approved = [
    'Adult feeding frequency:',
    'Juvenile feeding frequency:',
    'Fry feeding frequency and first foods:',
    'Breeding and recovery feeding:',
    'Portion sizes and signs of inadequate or excessive feeding:',
    'Food variety, suitable food types, rotation and nutritional balance:',
    'Food size, preparation and suitable prepared foods:',
    'Natural diet, feeding classification and feeding adaptations:',
    'Feeding behaviour, food access and feeding management:'
  ];
  for (const label of approved) assert.ok(feeding.includes(label), 'L031 missing approved feeding category ' + label);
  assert.equal((feeding.match(/^\s*'/gm) || []).length, 9, 'L031 must contain exactly nine feeding notes');
  assert.ok(catalogue.includes("'pleco-l031': ['Peppermint Pleco', 'L031', 'L31', 'L176', 'L300', 'LDA04', 'LDA004', 'LDA48']"));
});

test('L037 Honeycomb Pleco has one complete nine-category profile', () => {
  const profiles = fs.readFileSync(path.join(root, 'src/data/fish-research-profiles.ts'), 'utf8');
  const start = profiles.indexOf("'pleco-l037': createPlecoResearchDraft({");
  const end = profiles.indexOf("'pleco-l039':", start);
  assert.ok(start >= 0 && end > start, 'L037 profile block must exist');
  const profile = profiles.slice(start, end);
  for (const field of [
    'identification:', 'adultSizeAndFootprint:', 'originAndHabitat:',
    'waterAndStability:', 'flowOxygenSubstrate:', 'socialBehaviour:',
    'dietAndHealth:', 'lifespanGrowthSourcing:', 'breeding:',
    'communitySuitability:', 'southAfricaLegal:', 'unresolved:',
    'sources:', 'feedingNotes:'
  ]) assert.ok(profile.includes(field), 'L037 missing profile field ' + field);
  const feedingStart = profile.indexOf('feedingNotes: [');
  const feedingEnd = profile.indexOf('\n    ]', feedingStart);
  assert.ok(feedingStart >= 0 && feedingEnd > feedingStart, 'L037 feeding notes must exist');
  const feeding = profile.slice(feedingStart, feedingEnd);
  const approved = [
    'Adult feeding frequency:',
    'Juvenile feeding frequency:',
    'Fry feeding frequency and first foods:',
    'Breeding and recovery feeding:',
    'Portion sizes and signs of inadequate or excessive feeding:',
    'Food variety, suitable food types, rotation and nutritional balance:',
    'Food size, preparation and suitable prepared foods:',
    'Natural diet, feeding classification and feeding adaptations:',
    'Feeding behaviour, food access and feeding management:'
  ];
  for (const label of approved) assert.ok(feeding.includes(label), 'L037 missing approved feeding category ' + label);
  assert.equal((feeding.match(/^\s*'/gm) || []).length, 9, 'L037 must contain exactly nine feeding notes');
  assert.ok(catalogue.includes("'pleco-l037': ['Honeycomb Pleco', 'L037', 'L161']"));
  assert.ok(!catalogue.includes("'pleco-l037': ['Honeycomb Pleco', 'L037', 'L161', 'L037a']"));
});

test('every canonical fish is constructed from the register and receives a photo slot', () => {
  assert.match(catalogue, /const registeredFishRecords: CanonicalCatalogueRecord\[\] = fishRegisterEntries\.map/);
  assert.match(catalogue, /export const FISH_CATALOGUE_RECORDS: CanonicalCatalogueRecord\[\] = registeredFishRecords/);
  assert.match(app, /function FishPhotoSlot\(/);
  assert.match(app, /: <span>Photo coming soon<\/span>/);
  assert.match(app, /<FishPhotoSlot record=\{record\} compact \/>/);
  assert.match(app, /<FishPhotoSlot record=\{record\} \/>/);
});

test('Batch 17 adds fifteen unique brackish fish with connected research profiles', () => {
  const batch17 = fs.readFileSync(path.join(root, 'src/data/brackish-fish-research-batch-17.ts'), 'utf8');
  const ids = ['mugilogobius-wilsoni','mugilogobius-rivulus','mugilogobius-littoralis','mugilogobius-stigmaticus','pseudogobius-olorum','pseudogobius-aquilonius','stenogobius-genivittatus','redigobius-bikolanus','redigobius-balteatus','redigobius-chrysosoma','ambassis-buruensis','ambassis-urotaenia','ambassis-miops','exyrias-puntang','ambassis-interrupta'];
  for (const id of ids) {
    assert.ok(entries.some(entry => entry.id === id && entry.water.split(', ').includes('Brackish')), 'Missing Batch 17 brackish canonical entry ' + id);
    assert.ok(batch17.includes("'" + id + "'") && batch17.includes('status: \'research-incomplete\''), 'Missing Batch 17 profile ' + id);
  }
  assert.equal(new Set(ids).size, 15);
  assert.ok(catalogue.includes('Object.assign(FISH_RESEARCH_PROFILES, BRACKISH_FISH_RESEARCH_BATCH_15, BRACKISH_FISH_RESEARCH_BATCH_17)'), 'Batch 17 profiles must be applied to the live profile map');
});

test('Batch 18 screens fourteen unique fish, applies research profiles and moves freshwater-capable fish to Freshwater', () => {
  const batch18 = fs.readFileSync(path.join(root, 'src/data/brackish-fish-research-batch-18.ts'), 'utf8');
  const ids = [
    'psammogobius-biocellatus','aplocheilichthys-spilauchen',
    'atherinosoma-microstoma','acanthopagrus-butcheri','pseudomugil-signifer',
    'awaous-ocellaris','mugilogobius-notospilus','leiopotherapon-unicolor',
    'pseudaphritis-urvillii','percalates-novemaculeatus','notesthes-robusta',
    'philypnodon-grandiceps','dermogenys-pusilla','jordanella-floridae'
  ];
  for (const id of ids) {
    assert.equal(entries.filter(entry => entry.id === id).length, 1, 'Exactly one canonical Batch 18 row for ' + id);
    assert.ok(entries.find(entry => entry.id === id).water.split(', ').includes('Brackish'), 'Batch 18 candidate must retain evidence-backed brackish habitat tag: ' + id);
    assert.ok(batch18.includes("'" + id + "': profile({"), 'Missing Batch 18 research profile ' + id);
  }
  const freshwaterPrimary = ids.filter(id => entries.find(entry => entry.id === id).water.startsWith('Freshwater'));
  assert.equal(freshwaterPrimary.length, 12, 'Twelve candidates with freshwater habitat evidence must browse under Fresh Water');
  assert.ok(entries.find(entry => entry.id === 'aplocheilichthys-spilauchen').water.startsWith('Brackish'));
  assert.ok(entries.find(entry => entry.id === 'acanthopagrus-butcheri').water.startsWith('Brackish'));
  assert.equal(new Set(ids).size, 14);
  assert.ok(catalogue.includes("import { BRACKISH_FISH_RESEARCH_BATCH_18 }"));
  assert.ok(catalogue.includes('BRACKISH_FISH_RESEARCH_BATCH_17, BRACKISH_FISH_RESEARCH_BATCH_18'));
  assert.ok(taxonomy.includes("'Hardyheads and silversides'") && taxonomy.includes("'Gudgeons'"));
  assert.match(deploy, /const batch18Details = \[/);
  assert.match(deploy, /Brackish-water compatible/);
  assert.ok(app.includes('Brackish Batches 17–18 add 30 distinct estuarine fish identities'));
});

test('all 923 active fish receive the standard 12-category research profile without repeating the field checklist', () => {
  const profiles = fs.readFileSync(path.join(root, 'src/data/fish-research-profiles.ts'), 'utf8');
  assert.match(catalogue, /FISH_RESEARCH_PROFILES\[entry\.id\] \|\| \(placement\.subcategory === 'Corydoras & Aspidoras'[\s\S]*?createPendingFishResearchProfile\(entry\.id\)\)/);
  assert.match(catalogue, /researchChecklist: FISH_RESEARCH_CHECKLIST\.map/);
  assert.match(profiles, /export const FISH_RESEARCH_CHECKLIST = \[/);
  assert.match(profiles, /Adult size — male/);
  assert.match(profiles, /South African import, possession, collection/i);
  assert.match(app, /Species research — one 12-category profile/);
  const checklistStart = profiles.indexOf('export const FISH_RESEARCH_CHECKLIST = [');
  const checklistEnd = profiles.indexOf('] as const;', checklistStart);
  const masterChecklist = profiles.slice(checklistStart, checklistEnd);
  assert.equal((masterChecklist.match(/\{ section:/g) || []).length, 12, 'The master fish template must contain exactly 12 sections');
  for (const requiredField of ['Common name', 'Adult size — male', 'Suggested minimum aquarium volume', 'Recommended substrate', 'Suitable tankmates', 'Type of breeding and reproductive mode', 'Common diseases and health conditions', 'Overall difficulty level']) {
    assert.ok(masterChecklist.includes(requiredField), `Missing master-template field: ${requiredField}`);
  }
  assert.equal((app.match(/Species research — one 12-category profile/g) || []).length, 1, 'Each fish detail must render one research template, not two');
  assert.doesNotMatch(app, /Research still to complete — grouped by category|Complete 12-category research template/);
  assert.match(app, /fish-preview-grid-detail/);
  assert.match(app, /record\.researchProfile\.researchChecklist/);
  assert.doesNotMatch(app, /Research fields in this category|fish-template-fields-heading/);
  assert.match(profiles, /verdict: 'Yes' \| 'Conditional' \| 'No' \| 'Not assessed'/);
});

test('beginner tank distinguishes freshwater, brackish and marine and explains safe brackish setup', () => {
  for (const phrase of [
    'First, understand the three water types',
    'Freshwater',
    'Brackish water',
    'Marine water',
    '0.5–30 ppt as an environmental guide, not a universal aquarium target',
    'around 35 ppt',
    '1.025–1.026',
    'not stocking instructions',
    'Specific gravity (SG) depends on temperature and the measuring instrument',
    'How to set up a brackish aquarium',
    'proper marine/reef salt mix',
    'table salt',
    'freshwater aquarium salt',
    'refractometer or suitable hydrometer',
    'Fishless cycling',
    'Salt does not evaporate',
    'fresh conditioned water only',
    'Tropical Aquariums SA',
    'Waze',
    'OATA',
  ]) assert.ok(app.includes(phrase), 'Missing beginner water-type/brackish guidance: ' + phrase);
  assert.match(app, /BRACKISH BEGINNER GUIDE[\s\S]*?target such as 1\.005 for every species/);
  assert.match(app, /For evaporation top-ups, add fresh conditioned water only/);
  assert.match(app, /Do not substitute table salt, freshwater aquarium salt, livebearer salt or pond salt/);
});

test('fish directory exposes all records and selected profiles render their research', () => {
  assert.match(app, /record\.domain === 'Organisms' && record\.status !== 'legal-review' && categoryMatch && record\.subcategory === activeDirectoryGroup && waterMatch/);
  assert.match(app, /record\.commonName, record\.scientificName \|\| '', \.\.\.record\.aliases/);
  assert.match(app, /profile\.adultSizeAndFootprint/);
  assert.match(app, /profile\.communitySuitability\.verdict/);
  assert.match(app, /Ordinary home aquarium fish: YES under this municipal animal-keeping by-law/);
  assert.match(app, /A separate 2005 Public Amenities By-law applies in municipal parks and facilities/);
  assert.doesNotMatch(app, /mark the municipal home-keeping answer NOT YET CHECKED/);
  assert.match(app, /profile\.southAfricaLegal/);
});


test('cleared fish photo assignments are matched to canonical fish IDs and fully attributed', () => {
  const imageCandidates = JSON.parse(fs.readFileSync(path.join(root, 'src/data/research-image-candidates.json'), 'utf8'));
  const fishEntryById = new Map(entries.map(entry => [entry.id, entry]));
  const matchedCandidates = Object.entries(imageCandidates).filter(([id, candidate]) => fishEntryById.has(id) && candidate.imageStatus === 'cleared');
  assert.ok(matchedCandidates.length >= 26, `Expected at least 26 cleared fish image candidates; found ${matchedCandidates.length}`);
  for (const [id, candidate] of matchedCandidates) {
    assert.equal(candidate.imageStatus, 'cleared', `${id} is not marked cleared`);
    assert.ok(candidate.imageUrl && candidate.imageSourceUrl && candidate.imageCredit && candidate.imageLicense, `${id} is missing image attribution metadata`);
  }
  const exactConfirmed = matchedCandidates.filter(([id, candidate]) =>
    candidate.imageIdentityStatus === 'confirmed_by_user' &&
    candidate.imageNotes?.includes(`Exact returned observation taxon: ${fishEntryById.get(id).scientificName}.`)
  );
  assert.equal(exactConfirmed.length, 25, 'Only exact-taxon, user-confirmed fish images should be marked cleared');
  assert.ok(!exactConfirmed.some(([id]) => id === 'pleco-l330'), 'The broader Panaque nigrolineatus image must not be assigned to the laurafabianae entry');
  const exactReviewCandidates = Object.entries(imageCandidates).filter(([id, candidate]) => {
    if (!fishEntryById.has(id) || candidate.imageStatus !== 'needs_review' ||
      !candidate.imageUrl || !candidate.imageSourceUrl || !candidate.imageCredit || !candidate.imageLicense) return false;
    const canonicalScientificName = (fishEntryById.get(id).scientificName || '').split(' (')[0].trim();
    return candidate.imageNotes?.includes(`Exact returned observation taxon: ${canonicalScientificName}.`) ||
      (candidate.imageMatchType === 'exact' && candidate.imageTargetScientificName === canonicalScientificName);
  });
  assert.ok(exactReviewCandidates.length >= 18, `Expected at least 18 exact-taxon images as provisional visual-review candidates; found ${exactReviewCandidates.length}`);
  assert.match(catalogue, /const exactTaxonMatch = Boolean\([\s\S]*?Exact returned observation taxon/);
  assert.match(catalogue, /const imageCandidateReviewable = Boolean\([\s\S]*?imageStatus === 'needs_review'\s*\n\s*\);/);
  assert.doesNotMatch(catalogue.match(/const imageCandidateReviewable = Boolean\([\s\S]*?\);/)?.[0] || '', /exactTaxonMatch/);
  assert.match(app, /Image candidate · species identity and photo quality not yet confirmed/);
  assert.match(catalogue, /imageCandidateLookalike[\s\S]*?imageTargetId === entry\.id/);
  assert.equal(imageCandidates['toxotes-microlepis'].imageStatus, 'lookalike_authorised');
  assert.equal(imageCandidates['toxotes-microlepis'].imageMatchType, 'lookalike');
  assert.equal(imageCandidates['toxotes-microlepis'].imageTargetId, 'toxotes-microlepis');
  assert.equal(imageCandidates['pleco-l330'].imageStatus, 'lookalike_authorised');
  assert.equal(imageCandidates['pleco-l330'].imageTargetId, 'pleco-l330');
  assert.equal(imageCandidates['boraras-maculatus'].imageMatchType, 'exact');
  assert.equal(imageCandidates['boraras-maculatus'].imageTargetScientificName, 'Boraras maculatus');
  assert.match(app, /Lookalike image · not an exact species photograph/);
  assert.match(catalogue, /imageUrl: selectedImage\?\.imageUrl/);
  const bronzePreview = fs.readFileSync(path.join(root, 'src/data/fish-preview.ts'), 'utf8');
  assert.match(bronzePreview, /id: 'osteogaster-aenea',[\s\S]*?imageStatus: 'cleared'/);
});
test('first fish research batch is attached to canonical records with source links and unresolved fields', () => {
  const profiles = fs.readFileSync(path.join(root, 'src/data/fish-research-profiles.ts'), 'utf8');
  const expectedIds = [
    'nimbochromis-venustus','toxotes-jaculatrix','toxotes-microlepis','toxotes-chatareus',
    'enteromius-fasciolatus','dawkinsia-assimilis','amatolacypris-trevelyani','puntius-titteya',
    'desmopuntius-endecanalis','eirmotus-octozona','dawkinsia-filamentosa','desmopuntius-pentazona',
    'haludaria-fasciata','enteromius-unitaeniatus','puntigrus-tetrazona','betta-splendens',
    'herotilapia-multispinosa','anomalochromis-thomasi','apistogramma-agassizii','pterophyllum-altum'
  ];
  for (const id of expectedIds) {
    assert.ok(entries.some(entry => entry.id === id), `Research profile ID is not in the canonical register: ${id}`);
    assert.ok(profiles.includes(`'${id}': {`) || profiles.includes(`"${id}": {`), `Missing profile data for ${id}`);
  }
  assert.match(catalogue, /researchProfile: \{[\s\S]*?FISH_RESEARCH_PROFILES\[entry\.id\] \|\| \(placement\.subcategory === 'Corydoras & Aspidoras'[\s\S]*?createPendingFishResearchProfile\(entry\.id\)\)/);
  assert.match(catalogue, /researchChecklist: FISH_RESEARCH_CHECKLIST\.map/);
  assert.match(app, /RESEARCH INCOMPLETE · OPEN ITEMS SHOWN/);
  assert.match(app, /Species research — one 12-category profile/);
});

test('Freshwater research batch 02 connects nine existing cichlid listings without adding duplicates', () => {
  const ids = ['tilapia-sparrmanii','andinoacara-pulcher','paracyprichromis-nigripinnis','gymnogeophagus-caaguazuensis','sandelia-capensis','cincelichthys-bocourti','guianacara-dacrya','aulonocranus-dewindti','pterophyllum-leopoldi'];
  for (const id of ids) {
    assert.ok(entries.some(entry => entry.id === id), 'Missing canonical register row ' + id);
    assert.ok(freshwaterBatch02.includes("'" + id + "': profile('" + id + "'"), 'Missing Batch 02 profile ' + id);
  }
  for (const label of ['Adult feeding frequency:','Juvenile feeding frequency:','Fry feeding frequency:','Suitable food types:','Feeding behaviour and method:','Portion sizes:','Feeding access in community aquariums:','Leftover food and removal:','Signs of underfeeding:','Signs of overfeeding:']) assert.ok(freshwaterBatch02.includes(label), 'Missing Batch 02 feeding field ' + label);
  assert.ok(data.includes("FRESHWATER_FISH_RESEARCH_BATCH_02"), 'Batch 02 must be connected to the live research profile map');
  assert.ok(entries.some(entry => entry.id === 'sandelia-bainsii'), 'Eastern Cape rocky must remain in the active register with an Eastern Cape permit warning');
  assert.ok(data.includes('FISH_RESEARCH_PROFILES["sandelia-bainsii"]') && data.includes('Section 103(a) requires a permit to catch or possess it'), 'Eastern Cape rocky must have a care profile and explicit Eastern Cape permit note');
  for (const id of ['amatolacypris-trevelyani','sandelia-capensis','sandelia-bainsii','galaxias-zebratus']) {
    const start = data.indexOf(id);
    assert.ok(start >= 0, 'Missing Eastern Cape fish profile key: ' + id);
    assert.match(data.slice(start, start + 5000), /southAfricaLegal:\s*["']EASTERN CAPE/, 'Missing individual Eastern Cape permit note: ' + id);
  }
  for (const id of ['amatolacypris-trevelyani','sandelia-capensis','galaxias-zebratus']) {
    const start = data.indexOf(id);
    assert.ok(start >= 0, 'Missing Eastern Cape fish profile key: ' + id);
    assert.match(data.slice(start, start + 5000), /southAfricaLegal:\s*["']EASTERN CAPE/, 'Missing per-species Eastern Cape permit note in research profile: ' + id);
  }
});

test('Corydoras profile information is rendered as readable bullet points', () => {
  assert.match(app, /readableParts\(entry\.value\)\.map\(\(part, partIndex\)/);
  assert.match(app, /<ul className="fish-profile-bullets">\{readableParts\(field\.value\)\.map/);
  assert.match(app, /fish-profile-bullets/);
  assert.match(app, /groupEntries\(noteEntries\)\.map\(group/);
});


test('Corydoras adult size is shown once and never repeated in physical-characteristic notes', () => {
  assert.match(app, /\[1, 2, 3, 4, 5, 7, 9\]\.includes\(categoryNumber\) && notes\.length > 0/);
  assert.ok(data.includes("...(review.physical ? ['Body shape and distinguishing features: '+review.physical] : [])"));
  assert.ok(!data.includes("Adult size and measurement: '+review.size"), 'The adult-size summary must not be copied into physical-characteristic notes');
  assert.ok(app.includes('!(isCorydoradinaeProfile && categoryNumber === 2)'), 'Corydoras adult-size summaries must remain visible once alongside non-size physical facts');
  assert.ok(data.includes("adultSizeAndFootprint: ''"), 'Unresearched Corydoradinae profiles must not inherit a generic size/volume statement');
});


test('Corydoradinae beginner feeding guidance appears once under Feeding, not Health cautions', () => {
  assert.match(app, /6: categoryNumber === 6 && legacyFeedingText \? \[\['Feeding guidance', legacyFeedingText\]\] : \[\]/);
  assert.match(app, /10: categoryNumber === 10 && legacyHealthText \? \[\['Health, handling and husbandry cautions', legacyHealthText\]\] : \[\]/);
  assert.match(app, /<ul className="fish-profile-bullets">\{readableParts\(field\.value\)\.map/);
  assert.match(data, /Beginner food suggestions only: offer appropriately sized sinking prepared foods as a staple, with suitable small live or frozen invertebrate foods for variety\. These are food types, not required products or brands\. Ensure every fish gets food/);
});

test('mobile navigation menu can scroll to every navigation item', () => {
  assert.match(css, /\.sidebar\{[^}]*overflow-y:auto/);
  assert.match(css, /overscroll-behavior-y:contain/);
  assert.match(css, /-webkit-overflow-scrolling:touch/);
});

test('freshwater fish groups do not show a confusing cross-water All Fish Listings option', () => {
  assert.doesNotMatch(app, /'All Fish Listings'/);
  assert.match(app, /record\.subcategory === activeDirectoryGroup &&\s*isCatalogueRecordVisibleInWaterType\(record, currentWaterType\)/);
  assert.match(app, /fishDirectoryCountLabel\(visibleFishGroupRecords\)/);
  assert.match(app, /const SELECTABLE_CATALOGUE_ORGANISMS = AQUARIUM_CATALOG\.filter/);
});

test('Corydoradinae group findings are applied to all relevant Corydoras profiles without clearing species-specific research', () => {
  const profiles = fs.readFileSync(path.join(root, 'src/data/fish-research-profiles.ts'), 'utf8');
  const coryEntries = entries.filter(entry => entry.group === 'Corydoras & Aspidoras');
  assert.equal(coryEntries.length, 50);
  assert.match(catalogue, /placement\.subcategory === 'Corydoras & Aspidoras' && !entry\.scientificName\?\.startsWith\('Aspidoras'\) \? createCorydoradinaeResearchProfile\(entry\.id\)/);
  assert.match(profiles, /export function createCorydoradinaeResearchProfile/);
  assert.ok(profiles.includes("adultSizeAndFootprint: ''"), 'The shared Corydoradinae template must not repeat a genus-wide volume statement in the adult-size field');
  assert.match(profiles, /Keep at least four together; six or more of the same species is a stronger practical starting point/);
  assert.match(profiles, /do not possess a labyrinth organ/);
  assert.match(profiles, /thin-walled, highly vascularised posterior intestine/);
  assert.match(profiles, /appliedResearchNotes/);
  assert.match(app, /Species research — one 12-category profile/);
  assert.match(app, /profile\.appliedResearchNotes/);
  assert.match(app, /currentCategory\.id === 'shrimp' \|\| currentCategory\.id === 'crustaceans'/);
  assert.match(app, /: currentCategory\.id === 'fish' \?/);
  assert.doesNotMatch(app, /Research fields in this category|fish-template-fields-heading/);
  assert.ok(!catalogue.includes("entry.id !== 'aspidoras-raimundi' ? createCorydoradinaeResearchProfile('aspidoras-raimundi')"));
});



test('28 approved Corydoradinae additions are present as research candidates with no unverified photos', () => {
  const additions = fs.readFileSync(path.join(root, 'src/data/corydoras-research-additions.ts'), 'utf8');
  const ids = [
    'corydoras-acutus','brochis-agassizii','hoplisoma-armatum','hoplisoma-cruziense',
    'brochis-delphax','hoplisoma-duplicareum','gastrodermus-elegans','hoplisoma-griseum',
    'hoplisoma-guianense','hoplisoma-habrosum','brochis-haraldschultzi','brochis-imitator',
    'hoplisoma-kanei','brochis-leopardus','hoplisoma-leucomelas','hoplisoma-loxozonum',
    'osteogaster-melanotaenia','hoplisoma-melini','gastrodermus-napoensis','hoplisoma-nattereri',
    'brochis-pantanalensis','hoplisoma-punctatum','brochis-reticulata','hoplisoma-schwartzi',
    'brochis-seussi','corydoras-simulatus','gastrodermus-undulatus','osteogaster-zygata'
  ];
  assert.equal(entries.filter(entry => entry.group === 'Corydoras & Aspidoras').length, 50);
  for (const id of ids) {
    assert.ok(entries.some(entry => entry.id === id), `Missing approved Corydoradinae listing: ${id}`);
    assert.ok(additions.includes(`"id": "${id}"`), `Missing research candidate source: ${id}`);
  }
  assert.match(additions, /No photograph is assigned pending that review/);
});

test('Every fish profile uses the shared nine-category Feeding template, including custom Batch 14 profiles', () => {
  const expected = [
    'Adult feeding frequency',
    'Juvenile feeding frequency',
    'Fry feeding frequency and first foods',
    'Breeding and recovery feeding',
    'Portion sizes and signs of inadequate or excessive feeding',
    'Food variety, suitable food types, rotation and nutritional balance',
    'Food size, preparation and suitable prepared foods',
    'Natural diet, feeding classification and feeding adaptations',
    'Feeding behaviour, food access and feeding management'
  ];
  const sharedStart = data.indexOf("{ section: '6. Feeding and nutrition'");
  const sharedEnd = data.indexOf("  { section: '7. Behaviour and temperament'", sharedStart);
  const shared = data.slice(sharedStart, sharedEnd);
  const customStart = brackishBatch14.indexOf("const batch14ResearchChecklist");
  const customEnd = brackishBatch14.indexOf("const profile =", customStart);
  const custom = brackishBatch14.slice(customStart, customEnd);
  for (const [label, source] of [['shared checklist', shared], ['Batch 14 custom checklist', custom]]) {
    assert.equal((source.match(/^    '/gm) || []).length, 9, label + ' must expose exactly nine Feeding headings');
    for (const heading of expected) assert.ok(source.includes("'" + heading + "'"), label + ' missing ' + heading);
  }
});

test('Corydoradinae profiles retain the expanded shared Feeding section when species-specific notes override the other sections', () => {
  assert.ok(data.includes("...(createCorydoradinaeResearchProfile('corydoras-adolfoi').appliedResearchNotes || []).filter(section => section.section === '6. Feeding and nutrition')"), 'Adolfo’s Cory must keep the group Feeding section alongside its species-specific profile notes');
  const groupStart = data.indexOf('const CORYDORADINAE_GROUP_RESEARCH');
  const groupEnd = data.indexOf('const CORYDORAS_SPECIES_RESEARCH', groupStart);
  assert.ok(groupStart >= 0 && groupEnd > groupStart, 'Shared Corydoradinae research block must exist');
  const group = data.slice(groupStart, groupEnd);
  for (const label of [
    'Adult feeding frequency:',
    'Juvenile feeding frequency:',
    'Fry feeding frequency and first foods:',
    'Breeding and recovery feeding:',
    'Portion sizes and signs of inadequate or excessive feeding:',
    'Food variety, suitable food types, rotation and nutritional balance:',
    'Food size, preparation and suitable prepared foods:',
    'Natural diet, feeding classification and feeding adaptations:',
    'Feeding behaviour, food access and feeding management:'
  ]) assert.ok(group.includes(label), 'Shared Corydoradinae Feeding research is missing ' + label);
  for (const required of ['one deliberate daily feeding is a practical starting point', 'yolk sac', 'microworms', 'remove remaining prepared or frozen food']) {
    assert.ok(group.toLowerCase().includes(required.toLowerCase()), 'Shared Corydoradinae Feeding guidance is missing ' + required);
  }
  assert.ok(!group.includes('L003-specific'), 'Corydoradinae shared Feeding notes must not contain unrelated L003 pleco guidance');
});

test('Feeding checklist has exactly nine approved categories and retains the expanded research prompts', () => {
  const start = data.indexOf('export const FISH_FEEDING_SUBCATEGORIES = [');
  const end = data.indexOf('] as const;', start);
  assert.ok(start >= 0 && end > start, 'Expanded Feeding prompt structure must exist');
  const expanded = data.slice(start, end);
  const labels = [
    'Adult feeding frequency',
    'Juvenile feeding frequency',
    'Fry feeding frequency and first foods',
    'Breeding and recovery feeding',
    'Portion sizes and signs of inadequate or excessive feeding',
    'Food variety, suitable food types, rotation and nutritional balance',
    'Food size, preparation and suitable prepared foods',
    'Natural diet, feeding classification and feeding adaptations',
    'Feeding behaviour, food access and feeding management'
  ];
  assert.equal((expanded.match(/"id":/g) || []).length, 9, 'Exactly nine top-level Feeding categories are allowed');
  for (const label of labels) assert.ok(expanded.includes('"label": "' + label + '"'), 'Missing approved Feeding category: ' + label);
  const promptArrays = [...expanded.matchAll(/"items": \[([\s\S]*?)\]/g)];
  assert.equal(promptArrays.length, 9, 'Every approved category must retain its own expanded prompt list');
  const promptCount = promptArrays.reduce((sum, match) => sum + (match[1].match(/^\s+"[^"]+"/gm) || []).length, 0);
  assert.equal(promptCount, 33, 'All 33 detailed Feeding research prompts must remain available within the nine categories');
  const checklistStart = data.indexOf("{ section: '6. Feeding and nutrition'");
  const checklistEnd = data.indexOf("  { section: '7. Behaviour and temperament'", checklistStart);
  const visibleChecklist = data.slice(checklistStart, checklistEnd);
  assert.equal((visibleChecklist.match(/^    '/gm) || []).length, 9, 'Each fish profile must render exactly nine Feeding headings');
  for (const label of labels) assert.ok(visibleChecklist.includes("'" + label + "'"), 'Missing visible Feeding heading: ' + label);
  assert.ok(app.includes('// Render all nine approved Feeding categories for every fish profile'));
  assert.ok(app.includes('const feedingGroups = categoryNumber === 6'));
  assert.ok(app.includes('const resolvedLabel = feedingSubcategoryFor(part, rawLabel)'));
  for (const legacy of ['Suitable food types','Feeding behaviour and method','Portion sizes','Feeding access in community aquariums','Leftover food and removal','Signs of underfeeding','Signs of overfeeding']) {
    assert.ok(app.includes(legacy), 'Legacy source evidence must still be recognised and routed: ' + legacy);
  }
});

test('expanded fish profiles render readable one-answer-per-entry blocks without clipping, with consistent capitalisation and structured feeding subcategories', () => {
  assert.match(app, /Species research — one 12-category profile/);
  assert.match(app, /const readableParts = \(value: string\)/);
  assert.match(app, /const capitaliseEntry = \(value: string\)/);
  assert.ok(app.includes('const capitaliseInitial = (prefix: string, text: string) =>'));
  assert.ok(app.includes('[-*•▪◦]'), 'Capitalisation helper must recognise bullet markers');
  assert.ok(app.includes('\\n'), 'Capitalisation helper must recognise new-line boundaries');
  assert.ok(app.includes('pH'), 'Capitalisation helper must preserve technical pH notation');
  assert.ok(app.includes('.split(/(?<=[.!?])\\s+(?=[A-Za-z0-9])/'), 'Profile prose must split into separate readable sentences');
  assert.ok(app.includes('capitaliseInitial(prefix, text)') && app.includes('capitaliseInitial(\'\', text)'), 'Sentence beginnings must be capitalised consistently');
  assert.ok(app.includes('notes.flatMap((note, noteIndex) => note.notes.flatMap'));
  assert.ok(app.includes('const feedingGroups = categoryNumber === 6'), 'All feeding entries must be grouped beneath their subcategory headings');
  assert.ok(app.includes('feedingGroups.map(group =>'), 'Grouped feeding entries must be rendered in the expanded profile');
  assert.ok(app.includes('return readableParts(rawValue).map((part, partIndex) => {') && app.includes('const resolvedLabel = feedingSubcategoryFor(part, rawLabel)'), 'Combined feeding notes must be split first and each statement routed independently into the nine approved fields');
  assert.ok(app.includes('broad labels such as "Diet and health" do not override the') && app.includes('sentence-level evidence.'), 'Broad diet summaries must not force unrelated feeding guidance into one subsection');
  assert.ok(!app.includes('const feedingCategoryForText ='), 'Obsolete fallback feeding classifier must not remain after sentence-level routing is applied');
  assert.ok(app.includes("if (/adult.*feeding frequency|adult maintenance feeding schedule|adult feeding frequency|once daily|once per day|twice daily|feed per day|feeding per day/.test(text)) return 'Adult feeding frequency';"), 'Adult feeding schedules must be routed to their own feeding subsection');
  assert.ok(app.includes("if (/juvenile|subadult|growing young/.test(text)) return 'Juvenile feeding frequency';"), 'Juvenile feeding schedules must be routed to their own feeding subsection');
  assert.ok(app.includes("if (/fry|yolk sac|newly hatched|first foods|baby brine/.test(text)) return 'Fry feeding frequency and first foods';"), 'Fry schedules and first foods must be routed to their own feeding subsection');
  assert.ok(app.includes('feeding ecology|feeding guild|in nature|in the wild|forag|benthic|surface[- ]feeding|piscivor'), 'Natural feeding classifications and habitat-linked diet statements must be routed to their own category');
  assert.match(data, /no reliable species-specific diet or health profile/i, 'Unverified diet disclaimers must not be presented as feeding advice');
  for (const label of ['Adult feeding frequency','Juvenile feeding frequency','Fry feeding frequency and first foods','Breeding and recovery feeding','Portion sizes and signs of inadequate or excessive feeding','Food variety, suitable food types, rotation and nutritional balance','Food size, preparation and suitable prepared foods','Natural diet, feeding classification and feeding adaptations','Feeding behaviour, food access and feeding management']) assert.ok(app.includes(`return '${label}'`), `Missing approved feeding routing for ${label}`);

  assert.ok(app.includes("return 'Adult feeding frequency'"), 'Adult feeding schedules must have their own subcategory');
  assert.ok(app.includes("return 'Juvenile feeding frequency'"), 'Juvenile feeding guidance must have its own subcategory');
  assert.ok(app.includes("return 'Fry feeding frequency and first foods'"), 'Fry guidance must have its own subcategory');
  assert.ok(app.includes("return 'Feeding behaviour, food access and feeding management'"), 'Community feeding access, food delivery and feeding management must share the approved subsection');
  assert.ok(app.includes('const feedingGroups = categoryNumber === 6') && app.includes('const structuredGroups = [2, 3, 4, 5].includes(categoryNumber)'), 'Feeding entries must remain in category 6 while health and handling content stays in its own profile category');
  assert.ok(app.includes('const rawValue = colon > 0 && colon < 90 ? displayItem.slice(colon + 1).trim() : displayItem'), 'The original field label must be available while each feeding statement is classified');
  assert.ok(app.includes('groupEntries(noteEntries).map(group =>') && app.includes('<ul className="fish-profile-bullets">{group.entries.map'), 'Repeated field labels must be grouped once and all facts rendered as bullet points');
  assert.ok(data.includes('Adult feeding frequency: For healthy adult Corydoradinae in routine maintenance, one deliberate daily feeding is a practical starting point.'), 'The shared Corydoradinae adult routine must remain explicit and evidence-qualified');
  const expandedCoryFeedingTopics = [
    'Adult feeding frequency:', 'Juvenile feeding frequency:',
    'Fry feeding frequency and first foods:', 'Breeding and recovery feeding:',
    'Portion sizes and signs of inadequate or excessive feeding:',
    'Food variety, suitable food types, rotation and nutritional balance:',
    'Food size, preparation and suitable prepared foods:',
    'Natural diet, feeding classification and feeding adaptations:',
    'Feeding behaviour, food access and feeding management:'
  ];
  for (const topic of expandedCoryFeedingTopics) assert.ok(data.includes(topic), `Missing full feeding content: ${topic}`);
  assert.ok(data.includes('Do not leave adults unfed for a week or longer'), 'Adult routine schedule must guard against excessive gaps between meals');
  assert.ok(data.includes('divide the daily ration rather than automatically doubling the total'), 'Second adult feed must not automatically double the daily ration');
  assert.match(data, /Remove remaining prepared or frozen food before it decays or is left overnight/i, 'Feeding leftovers must have clear removal guidance');
  assert.ok(data.includes('Corydoras are not algae cleaners or a clean-up crew'), 'Feeding guidance must warn against treating Corydoras as a clean-up crew');

  assert.ok(data.includes('Fry feeding frequency and first foods: Newly hatched fry generally use the yolk sac before external feeding begins'), 'Fry guidance must describe the yolk-sac stage before external feeding');
  assert.ok(data.includes('Feeding behaviour, food access and feeding management:') && data.includes('remove remaining prepared or frozen food before it decays or is left overnight'), 'Feeding access and clear leftover-removal guidance must remain covered in the approved management subsection');

  for (const label of ['Adult feeding frequency','Juvenile feeding frequency','Fry feeding frequency and first foods','Breeding and recovery feeding','Portion sizes and signs of inadequate or excessive feeding','Food variety, suitable food types, rotation and nutritional balance','Food size, preparation and suitable prepared foods','Natural diet, feeding classification and feeding adaptations','Feeding behaviour, food access and feeding management']) assert.ok(data.includes(label + ':'), `Missing approved feeding content: ${label}`);
  assert.match(app, /className="fish-field-entry"/);
  assert.ok(app.includes('<ul className="fish-profile-bullets">{readableParts(field.value).map((part, partIndex) => <li key={field.key + \'-\' + partIndex}>{part}</li>)}</ul>'), 'Every fish profile field must render as readable bullet points');
  assert.ok(app.includes('const cleanProfileFact = (value: string) =>') && app.includes('const genericSourceVerb =') && app.includes("'Seriously Fish','FishBase','ScotCat','Glass & Gill'"), 'Inline website attributions must be removed from displayed facts while references remain separately listed');
  assert.ok(app.includes('groupEntries(noteEntries).map(group =>') && app.includes('<ul className="fish-profile-bullets">{group.entries.map'), 'Research notes must be grouped and rendered as bullet lists for every fish');
  assert.ok(app.includes('const rawValue = colon > 0 && colon < 90 ? displayItem.slice(colon + 1).trim() : displayItem'), 'Field labels must be extracted before sentence splitting');
  assert.ok(app.includes('value: capitaliseEntry(part)'), 'Each sentence must be capitalised after its original field label is preserved');
  assert.match(css, /\.fish-field-entry p\{[^}]*line-height:1\.65[^}]*white-space:normal/);
  assert.ok(css.includes('.fish-research-category[open]>.fish-field-list{max-height:none;overflow:visible;}'));
  assert.ok(app.includes('const isCorydoradinaeProfile = /^(hoplisoma-|brochis-|gastrodermus-|osteogaster-|corydoras-|aspidoras-|scleromystax-)/.test(profile.id)'), 'Corydoradinae profiles must receive category clarity rules');
  assert.ok(catalogue.includes("'osteogaster-sp-cw010': ['Gold Laser Cory', 'Orange Laser Cory', 'Orange Laser Corydoras'"), 'Orange Laser must remain a searchable alias of the CW010 Gold Laser record, not a duplicate species entry');
  assert.doesNotMatch(catalogue, /'orange-laser-cory-trade'/);
  assert.ok(entries.some(entry => entry.id === 'osteogaster-sp-cw010' && /Gold Laser/i.test(entry.name)), 'The CW010 Gold Laser record must remain canonical');
  assert.equal(entries.filter(entry => /orange laser/i.test(entry.name)).length, 0, 'Orange Laser must not remain as a separate catalogue title');
  assert.ok(app.includes("if (/female/.test(label)) return 'Adult female size';\n                                            if (/male/.test(label)) return 'Adult male size';"), 'Female and male size labels must not be confused');
  assert.ok(app.includes('[1, 2, 3, 4, 5, 7, 9].includes(categoryNumber)'), 'Duplicate profile summaries must be suppressed when detailed category notes exist');
  const sharedCorySpecial = data.slice(data.indexOf('const CORYDORADINAE_GROUP_RESEARCH'), data.indexOf('const CORYDORAS_SPECIES_RESEARCH'));
  assert.ok(!/Important species-specific warnings|Black Venezuela|Orange Venezuela/.test(sharedCorySpecial), 'Species and trade-form warnings must not leak from the shared Corydoradinae template');
  assert.ok(data.includes('Small adult size does not make this species safe with predatory tankmates') && data.includes('Its tiny adult size and midwater behaviour do not make this species safe'), 'Pygmaeus and Hastatus warnings must live in their own species profiles');
  assert.ok(app.includes('const waterParameterLabel = (rawLabel: string)'), 'Water parameters must be grouped under consistent labels');
  assert.ok(app.includes('const expandWaterParameterItem = (rawLabel: string, rawValue: string)'), 'Combined water notes must be split into individual parameters');
  assert.ok(app.includes('const structuredGroups = [2, 3, 4, 5].includes(categoryNumber)'), 'Physical, aquarium, water and substrate entries must be grouped');
  assert.ok(app.includes('className={categoryNumber === 4 ? "fish-parameter-values" : "fish-profile-bullets"}') && app.includes('<ul className="fish-profile-bullets">{group.entries.map'), 'All structured fish facts must render as bullet lists beneath their field headings');
  assert.ok(app.includes('Terms explained: GH means general hardness; KH means carbonate hardness; TDS means total dissolved solids.'), 'Water abbreviations must be explained in the app');
  assert.ok(data.includes('Approximately 4.2–5.0 cm standard length.'), 'Axelrod size records must be consolidated into one range');
  assert.ok(data.includes('Published aquarium recommendations differ: one gives a 60 cm tank length and another suggests 80 litres for a group of eight.'), 'Axelrod aquarium recommendations must be concise and free of inline source attribution');
  assert.ok(data.includes("Body shape and distinguishing features: '+review.physical"), 'Physical traits must be separated from aquarium size');
  assert.ok(data.includes('review.aquariumSize'), 'Species-specific aquarium size notes must be placed in the aquarium category');
  assert.ok(data.includes('const retainedBaseNotes = (base.appliedResearchNotes || [])') && data.includes(".filter(note => note.section !== '4. Water parameters')"), 'Species-specific water values must not be mixed with generic group placeholders');
  assert.ok(app.includes('Ideal breeding temperature|Breeding temperature|Spawning temperature'), 'Breeding-temperature values must share the Water temperature heading');
  assert.ok(data.includes("if (review.aquariumSize) appendSection('3. Aquarium size and environment', ['Species-specific aquarium size: '+review.aquariumSize])"), 'Species-specific aquarium guidance must be placed in the aquarium category');
  assert.ok(app.includes('const legacyFeedingText = legacyDietHealthParts.filter(isFeedingStatement)') && app.includes('const legacyHealthText = legacyDietHealthParts.filter(part => !isFeedingStatement(part))'), 'Legacy combined diet/health text must be split into Feeding and Health without dropping either');
  assert.ok(app.includes('piscivor\\w*') && app.includes('omnivor\\w*') && app.includes('feed\\w*') && app.includes('food\\w*'), 'Legacy natural diet and food statements must be recognised across complete word forms');
  assert.ok(app.includes('label: capitaliseEntry(categoryNumber === 6 ? feedingSubcategoryFor(part, label) : label)'), 'Every legacy feeding sentence must be routed into its correct approved Feeding category rather than a generic bucket');

  assert.ok(data.includes('ScotCat — Hoplisoma axelrodi factsheet: sex-specific size and water range'), 'Axelrod sex-specific measurements must have a bottom reference');
  assert.ok(data.includes('AquaInfo — Axelrod’s Cory aquarium care and tank length') && data.includes('Fishipedia — Axelrod’s Cory aquarium recommendations'), 'Conflicting aquarium-size references must remain available at the bottom');
  assert.ok(data.includes('Temperature 22–25°C; pH 6.5–7.0; GH approximately 2–12 dGH'), 'Axelrod water ranges must use the supported common overlap');
  const coryReviewMatch = data.match(/const corySpeciesReviews: CorySpeciesReview\[\] = (\[[\s\S]*?\]);\nfor \(const review of corySpeciesReviews\)/);
  assert.ok(coryReviewMatch, 'Cory species review records must remain inspectable');
  const coryReviews = JSON.parse(coryReviewMatch[1]);
  assert.ok(coryReviews.every(profile => !/(Seriously Fish|FishBase|OATA|LICG)/i.test(profile.water)), 'Water-care prose must not contain unexplained source names or abbreviations');
  assert.ok(coryReviews.every(profile => !/95–105 ppm|CW097/.test(profile.water)), 'A genus-level captive protocol must not be repeated as a species-specific water target');
  assert.equal(coryReviews.find(profile => profile.id === 'scleromystax-barbatus').size, 'Approximately 9.0–10.0 cm standard length.', 'The 90–100 mm and 9.8 cm Bearded Cory records must appear as one range');
  assert.ok(coryReviews.every(profile => !/(?:mm.*cm|cm.*mm|equals [0-9.]+ cm)/i.test(profile.size)), 'Equivalent millimetre and centimetre size records must not be repeated in the same profile');
  assert.ok(!coryReviews.some(profile => /Adult size — (?:male|female)/i.test(profile.size)), 'Sex-specific sizes must not be shown in the adult-size summary');

  assert.ok(data.includes('Water flow and current requirements:') && data.includes('Oxygenation and surface movement:'), 'Water flow and oxygenation must be separate entries');
  assert.ok(data.includes('Landelijk InformatieCentrum Gezelschapsdieren (LICG)') && data.includes('Ornamental Aquatic Trade Association (OATA)'), 'Reference abbreviations must be expanded to full organisation names');
  assert.doesNotMatch(data, /OATA guidance|LICG species table|\d+\s*(?:mm|cm)\s+SL/);

});

test("sex-specific adult size display rule applies to every fish profile", () => {
  assert.ok(app.includes("const verifiedSexSpecificSizeSpecies = new Set<string>([])"), "No fish may show separate male/female sizes until species-specific evidence is explicitly verified");
  assert.ok(app.includes("if (isUnverifiedSexSpecificSize('', item))"), "The size rule must filter detailed research notes across fish categories");
  assert.ok(app.includes(".filter(field => !isUnverifiedSexSpecificSize(field.label, field.value))"), "The size rule must also filter profile summary fields");
  assert.ok(app.includes("normaliseSexDifferenceText"), "Supported body-shape observations must remain separate from adult-size claims");
  assert.ok(app.includes('readableParts(value)'), 'All fish profile summary fields must be split into readable fact bullets');
});

test("Adolfo's Cory size and aquarium footprint guidance is concise and not duplicated", () => {
  const start = data.indexOf("'corydoras-adolfoi': {");
  const end = data.indexOf("\n  'nimbochromis-venustus':", start);
  assert.ok(start >= 0 && end > start, "Adolfo's Cory research profile must remain present");
  const adolfo = data.slice(start, end);
  assert.ok(adolfo.includes("Adult length: about 5.5–6 cm."), "Adult length must use one practical consensus range");
  assert.ok(!/males?[^.]{0,80}\d+(?:\.\d+)?\s*cm|females?[^.]{0,80}\d+(?:\.\d+)?\s*cm/i.test(adolfo), "Do not publish unsupported sex-specific adult sizes");
  assert.ok(adolfo.includes("Sex differences: mature females may appear broader and rounder") && adolfo.includes("not evidence of a different adult size"), "Body-shape differences must be separate from size claims");
  assert.ok(adolfo.includes("No reliable species-specific minimum aquarium footprint has been established"), "Do not invent a species-specific aquarium minimum");
  assert.ok(adolfo.includes("provide a suitable open bottom area for a same-species group"), "Footprint guidance must focus on usable bottom area");
  assert.ok(!data.includes("A retailer’s generic 60 L+ listing is not a universal minimum"), "Do not leave a generic litre figure in inherited Corydoras guidance");
  assert.ok(!/3\. Aquarium size and environment', notes: \[[^\]]*adultSizeAndFootprint/.test(adolfo), "Aquarium category must not repeat the adult-size summary");
  assert.ok(app.includes("3: isCorydoradinaeProfile ? [] : [['Aquarium size and usable footprint', profile.adultSizeAndFootprint]]"), "Corydoradinae profiles must use their dedicated aquarium-footprint notes rather than repeating adult size");
});


test('Smoky Peckoltia L009 has a full 12-section profile and exactly nine approved feeding categories', () => {
  const start = data.indexOf("'pleco-l009': {");
  const end = data.indexOf("'pleco-l142': {", start);
  const l009 = data.slice(start, end);
  const approved = [
    'Adult feeding frequency:',
    'Juvenile feeding frequency:',
    'Fry feeding frequency and first foods:',
    'Breeding and recovery feeding:',
    'Portion sizes and signs of inadequate or excessive feeding:',
    'Food variety, suitable food types, rotation and nutritional balance:',
    'Food size, preparation and suitable prepared foods:',
    'Natural diet, feeding classification and feeding adaptations:',
    'Feeding behaviour, food access and feeding management:',
  ];
  for (const label of approved) assert.ok(l009.includes(label), 'Missing L009 feeding category: ' + label);
  assert.ok(l009.includes("section: '12. Overall care assessment'"));
  assert.ok(catalogue.includes("'pleco-l009': ['Smoky Peckoltia', 'L009']"));
});
test('Kieser Pleco L003 has a researched 12-section profile and exactly nine approved feeding categories', () => {
  assert.ok(data.includes("'pleco-l003': {"));
  assert.ok(data.includes('Kieser Pleco — Baryancistrus sp. L003'));
  const start = data.indexOf("'pleco-l003': {");
  const end = data.indexOf("'pleco-l004': {", start);
  const l003 = data.slice(start, end);
  const approved = [
    'Adult feeding frequency:',
    'Juvenile feeding frequency:',
    'Fry feeding frequency and first foods:',
    'Breeding and recovery feeding:',
    'Portion sizes and signs of inadequate or excessive feeding:',
    'Food variety, suitable food types, rotation and nutritional balance:',
    'Food size, preparation and suitable prepared foods:',
    'Natural diet, feeding classification and feeding adaptations:',
    'Feeding behaviour, food access and feeding management:',
  ];
  for (const label of approved) assert.ok(l003.includes(label), 'Missing L003 feeding category: ' + label);
  assert.ok(l003.includes("section: '12. Overall care assessment'"));
  assert.ok(catalogue.includes("'pleco-l003': ['Kieser Pleco', 'Kaiser Pleco', 'L003']"));
});
test('Angelicus Pleco L004/L005 uses exactly nine approved feeding categories and keeps locality forms separate', () => {
  const start = data.indexOf("'pleco-l004': {");
  const end = data.indexOf("'pleco-l006': {", start);
  const l004 = data.slice(start, end);
  const approved = [
    'Adult feeding frequency:',
    'Juvenile feeding frequency:',
    'Fry feeding frequency and first foods:',
    'Breeding and recovery feeding:',
    'Portion sizes and signs of inadequate or excessive feeding:',
    'Food variety, suitable food types, rotation and nutritional balance:',
    'Food size, preparation and suitable prepared foods:',
    'Natural diet, feeding classification and feeding adaptations:',
    'Feeding behaviour, food access and feeding management:',
  ];
  for (const label of approved) assert.ok(l004.includes(label), 'Missing L004 feeding category: ' + label);
  assert.ok(l004.includes("section: '12. Overall care assessment'"));
  assert.ok(catalogue.includes("'pleco-l004': ['Angelicus Pleco', 'Tocantins Angelicus Pleco', 'L004', 'L005']"));
  assert.ok(catalogue.includes("'pleco-l028':"), 'L028 must remain a separate locality listing');
  assert.ok(catalogue.includes("'pleco-l073':"), 'L073 must remain a separate locality listing');
});
test('Galaxy Pleco L007/L029 uses one approved catalogue entry and exactly nine feeding categories', () => {
  const start = data.indexOf("'pleco-l007': {");
  const end = data.indexOf("'pleco-l008': {", start);
  const l007 = data.slice(start, end);
  const approved = [
    'Adult feeding frequency:',
    'Juvenile feeding frequency:',
    'Fry feeding frequency and first foods:',
    'Breeding and recovery feeding:',
    'Portion sizes and signs of inadequate or excessive feeding:',
    'Food variety, suitable food types, rotation and nutritional balance:',
    'Food size, preparation and suitable prepared foods:',
    'Natural diet, feeding classification and feeding adaptations:',
    'Feeding behaviour, food access and feeding management:',
  ];
  for (const label of approved) assert.ok(l007.includes(label), 'Missing L007 feeding category: ' + label);
  assert.ok(l007.includes("section: '12. Overall care assessment'"));
  assert.ok(l007.includes('one canonical entry for the fish identified in the trade under L007 and L029'));
  assert.ok(catalogue.includes("'pleco-l007': ['Galaxy Pleco', 'Galaxy Vampire Pleco', 'Tusken Pleco', 'L007', 'L029']"));
});
test('Pleco L004/L005, L006, L007 and L008 research profiles contain all twelve sections and legacy feeding evidence labels', () => {
  for (const id of ['pleco-l004', 'pleco-l006', 'pleco-l007', 'pleco-l008', 'pleco-l028', 'pleco-l073']) {
    assert.ok(data.includes("'" + id + "': {"), 'Missing research profile ' + id);
    for (const section of ['1. Fish identification', '2. Physical characteristics', '3. Aquarium size and environment', '4. Water parameters', '5. Substrate and aquarium layout', '6. Feeding and nutrition', '7. Behaviour and temperament', '8. Tankmates and compatibility', '9. Breeding and reproduction', '10. Health and common problems', '11. Special considerations', '12. Overall care assessment']) {
      assert.ok(data.includes("section: '" + section + "'"), 'Missing section ' + section + ' for ' + id);
    }
  }
  for (const label of ['Adult feeding frequency:', 'Juvenile feeding frequency:', 'Fry feeding frequency:', 'Suitable food types:', 'Feeding behaviour and method:', 'Portion sizes:', 'Feeding access in community aquariums:', 'Leftover food and removal:', 'Signs of underfeeding:', 'Signs of overfeeding:']) {
    assert.ok(data.includes(label), 'Missing batch feeding field: ' + label);
  }
  assert.ok(data.includes('L004 and L005 are the juvenile and adult forms'));
  assert.ok(data.includes('both L-numbers resolve to this single Galaxy Pleco profile'));
  assert.ok(catalogue.includes("'pleco-l007': ['Galaxy Pleco', 'Galaxy Vampire Pleco', 'Tusken Pleco', 'L007', 'L029']"));
  assert.ok(!catalogue.includes("'pleco-l142': ['Big White-spot Pleco (L172)', 'L172', 'LDA033', 'LDA33']"), 'L172 must not resolve to the unrelated L142 Baryancistrus record');
  assert.ok(!entries.some(entry => entry.id === 'pleco-l029'), 'L029 must not create a second canonical fish entry');
  assert.ok(entries.some(entry => entry.id === 'pleco-l007' && entry.name.includes('L007 / L029')), 'Galaxy Pleco must have one combined canonical entry');
});

test('Pleco duplicate identity audit: confirmed aliases resolve to one canonical listing and look-alikes remain distinct', () => {
  assert.ok(register.includes("Lujan's Peckoltia (L127 / L207)"));
  assert.ok(catalogue.includes("'pleco-l127': [\"Lujan's Peckoltia\", 'L127', 'L207']"));
  assert.ok(!entries.some(entry => entry.id === 'pleco-l207'));
  assert.ok(register.includes('Orinoco Vampire Pleco (L240 / L241)'));
  assert.ok(catalogue.includes("'pleco-l240': ['Orinoco Vampire Pleco', 'L240', 'L241']"));
  assert.ok(!entries.some(entry => entry.id === 'pleco-l241'));
  assert.ok(register.includes('Demini Angelicus Pleco (L136 group)'));
  assert.ok(register.includes('Mana Bristlenose (L043)') && register.includes('Cacao Bristlenose (L045)'));
  assert.ok(register.includes("Lujan's Peckoltia (L127 / L207)") && register.includes('*Peckoltia lujani*'));
  assert.ok(register.includes('Gurupi Cochliodon (L381)') && register.includes('*Cochliodon sp.*'));
  assert.ok(register.includes('Purus Bristlenose (LDA93)'));
  assert.ok(register.includes('Pucallpa Cochliodon (L227)') && register.includes('Requena Cochliodon (L229)'));
  assert.ok(register.includes('Dragon Hi-fin Pleco (L234)') && register.includes('*Megalancistrus sp.*'));
  assert.ok(entries.some(entry => entry.id === 'pleco-l413' && entry.name === 'Oriental Rubbernose Pleco'));
  assert.ok(entries.some(entry => entry.id === 'pleco-l233' && entry.name === 'Large-spotted Hypostomus (L233 / LDA09)' && entry.scientificName === 'Hypostomus fuscomaculatus'));
  assert.ok(!entries.some(entry => ['pleco-l295','pleco-l247','pleco-l223','pleco-l492','pleco-lda61','pleco-lda62'].includes(entry.id)));
  assert.ok(entries.some(entry => entry.id === 'pleco-l140' && entry.name === 'White Tiger Peckoltia (L140 / LDA61 / LDA62)'));
  assert.ok(entries.some(entry => entry.id === 'pleco-l211' && entry.name === 'Rondônia Tiger Peckoltia (L211 / L295)'));
  assert.ok(entries.some(entry => entry.id === 'pleco-l218' && entry.name === 'Trombetas Rapids Peckoltia (L218 / L247)'));
  assert.ok(entries.some(entry => entry.id === 'pleco-l221' && entry.name === 'Paru Flathead Pleco (L221 / L223)'));
  assert.ok(entries.some(entry => entry.id === 'pleco-l385' && entry.name === 'Green Flyer Pleco (L385 / L492)'));
  for (const [id, alias] of [['pleco-l104', 'LDA22'], ['pleco-l120', 'L182'], ['pleco-l141', 'L215'], ['pleco-l151', 'L216'], ['pleco-l140', 'LDA61'], ['pleco-l140', 'LDA62'], ['pleco-l206', 'LDA26'], ['pleco-l290', 'L291']]) {
    assert.ok(catalogue.includes(`'${id}':`) && catalogue.includes(`'${alias}'`), `Missing canonical alias ${alias} for ${id}`);
  }
  assert.ok(catalogue.includes("'pleco-l224': ['Cuiabá Hypostomus', 'L224', 'L388', 'Hypostomus latirostris']"), 'L224/L388 must not absorb L233/LDA09');
  const aliasKeys = [...catalogue.matchAll(/^\s*'([^']+)': \[/gm)].map(match => match[1]);
  assert.equal(new Set(aliasKeys).size, aliasKeys.length, 'Alias overrides must have one canonical entry per catalogue ID');
  assert.ok(catalogue.includes("'pleco-l233': ['Large-spotted Hypostomus', 'L233', 'LDA09']"));
  assert.ok(catalogue.includes("'pleco-l206': ['Ucayali Tiger Panaque', 'L206', 'LDA26']"));
  assert.ok(entries.some(entry => entry.id === 'pleco-l071' && entry.name === 'Peppermint Bristlenose (L071 / L181 / L249)'));
  assert.ok(entries.some(entry => entry.id === 'pleco-l004' && entry.name === 'Angelicus Pleco (L004 / L005)'));
  assert.ok(catalogue.includes("'pleco-l004': ['Angelicus Pleco', 'Tocantins Angelicus Pleco', 'L004', 'L005']"));
  assert.ok(entries.some(entry => entry.id === 'pleco-l028' && entry.name === 'Guamá Angelicus Pleco (L028)'));
  assert.ok(entries.some(entry => entry.id === 'pleco-l073' && entry.name === 'Portel Angelicus Pleco (L073)'));
  assert.ok(!catalogue.includes("'pleco-l004': ['Angelicus Pleco', 'Tocantins Angelicus Pleco', 'L004', 'L005', 'L028', 'L073']"));
  assert.ok(!entries.some(entry => ['pleco-l181', 'pleco-l249'].includes(entry.id)));
  assert.ok(catalogue.includes("'pleco-l071': ['Peppermint Bristlenose', 'Dotted Bristlenose', 'White-spotted Bristlenose', 'L071', 'L181', 'L249']"));
  assert.ok(entries.some(entry => entry.id === 'pleco-l088' && entry.name === 'Black Rio Negro Ancistrus (L088)'));
  assert.ok(entries.some(entry => entry.id === 'pleco-l089' && entry.name === 'Honeycomb-patterned Ancistrus (L089)'));
  assert.ok(entries.some(entry => entry.id === 'pleco-l152' && entry.name === 'Orinoco Pinecone Pleco (L152)'));
  assert.ok(catalogue.includes("'pleco-l152': ['Orinoco Pinecone Pleco', 'Pineapple Pleco', 'Orinoco Pinecone', 'L152']"), 'L152 must use its Orinoco locality name and retain Pineapple Pleco as a searchable alias');
  assert.ok(entries.some(entry => entry.id === 'pleco-lda93' && entry.name === 'Purus Bristlenose (LDA93)'));
  assert.ok(entries.some(entry => entry.id === 'pleco-lda50' && entry.name === 'Unplaced Hypostominae (LDA50)'));
  assert.ok(entries.some(entry => entry.id === 'pleco-l100' && entry.name === 'Powder-spot Bristlenose (L100)'));
  assert.ok(catalogue.includes("'pleco-l100': ['Powder-spot Bristlenose', 'Powder spot bristlenose', 'L100', 'LDA075', 'LDA 75']"), 'LDA075 must resolve to the single L100 record');
  assert.ok(catalogue.includes("'pleco-lda93': ['Purus Bristlenose', 'Purus Bristlenose Catfish', 'Purus Ancistrus', 'LDA93', 'LDA093']"), 'Purus Bristlenose must resolve to LDA93, not L089');
  assert.ok(!catalogue.includes("'pleco-l089': ['Purus Bristlenose'"), 'L089 must not retain the LDA93 Purus Bristlenose alias');
  assert.ok(!register.includes('Mazaruni Unplaced Hypostominae (LDA50)'), 'LDA50 must not retain an unsupported Mazaruni locality');
  assert.ok(entries.some(entry => entry.id === 'pleco-l159' && entry.scientificName === 'Ancistrus luzia'));
  assert.ok(entries.some(entry => entry.id === 'pleco-l166' && entry.scientificName === 'Hypostomus carinatus'));
  assert.ok(entries.some(entry => entry.id === 'pleco-l186' && entry.scientificName === 'Pseudacanthicus major'));
  assert.ok(entries.some(entry => entry.id === 'pleco-l208' && entry.scientificName === 'Ancistomus sp.'));
  assert.ok(entries.some(entry => entry.id === 'pleco-l299' && entry.scientificName === 'Pseudancistrus cf. nigrescens'));

  assert.ok(entries.some(entry => entry.id === 'pleco-l012' && entry.name === 'Gainsboro Pleco (L012 / L013)'));
  assert.ok(!entries.some(entry => entry.id === 'pleco-l013'));
  assert.ok(catalogue.includes("'pleco-l012': ['Gainsboro Pleco', 'Orange-fin Xingu Pleco', 'L012', 'L013']"));
  assert.ok(entries.some(entry => entry.id === 'pleco-l163'), 'L163 remains a distinct locality/form record from L012/L013');
  assert.ok(!entries.some(entry => entry.id === 'pleco-l416'));
  assert.ok(catalogue.includes("'pleco-l413': ['Oriental Rubbernose Pleco', 'Maicuru Rubbernose Pleco', 'Xingu Rubbernose Pleco', 'L413', 'L416']"));
  assert.ok(!catalogue.includes("'pleco-l416'"));
  assert.ok(app.includes("{record.scientificName && <em className=\"fish-detail-scientific-name\">{record.scientificName}</em>}"), 'Scientific names must remain visible inside the individual fish profile');
  assert.doesNotMatch(app, /organism-list-copy[^\n]*record\.scientificName/, 'Catalogue list rows must show common names without scientific names');
});


test('next pleco batch has ten profiles and legacy feeding evidence labels', () => {
  const ids = ['pleco-l009','pleco-l011','pleco-l014','pleco-l015','pleco-l016','pleco-l017','pleco-l019','pleco-l020','pleco-l024','pleco-l025'];
  for (const id of ids) {
    assert.ok(entries.some(entry => entry.id === id), 'Missing canonical register entry: ' + id);
    assert.match(data, new RegExp("'" + id + "': createPlecoResearchDraft\\("));
  }
  for (const label of ['Adult feeding frequency:','Juvenile feeding frequency:','Fry feeding frequency:','Suitable food types:','Feeding behaviour and method:','Portion sizes:','Feeding access in community aquariums:','Leftover food and removal:','Signs of underfeeding:','Signs of overfeeding:']) assert.ok(data.includes(label), 'Missing feeding field: ' + label);
  assert.match(data, /L017 was first used for a different Pseudancistrus fish/);
  assert.match(data, /LDA118/);
  assert.match(data, /L354/);
});


test('brackish and estuarine batch 16 contains ten unique research drafts with legacy feeding evidence labels', () => {
  const ids = ['scatophagus-tetracanthus','zenarchopterus-dunckeri','omobranchus-zebra','oryzias-javanicus','fundulus-grandis','zenarchopterus-dispar','terapon-jarbua','datnioides-campbelli','polynemus-paradiseus','oryzias-dancena'];
  for (const id of ids) {
    assert.ok(entries.some(entry => entry.id === id), 'Missing brackish batch listing: ' + id);
    assert.ok(data.includes("'" + id + "': {"), 'Missing research profile: ' + id);
  }
  for (const label of ['Adult feeding frequency','Juvenile feeding frequency','Fry feeding frequency','Suitable food types','Feeding behaviour and method','Portion sizes','Feeding access in community aquariums','Leftover food and removal','Signs of underfeeding','Signs of overfeeding']) {
    assert.ok(freshwaterBatch03.includes(label), 'Missing required feeding field: ' + label);
  }
});


test('brackish profile batch 02 enriches ten existing listings without duplicate rows', () => {
  const ids = ['etroplus-suratensis','pseudetroplus-maculatus','brachygobius-doriae','stigmatogobius-sadanundio','gobioides-broussonnetii','hypseleotris-compressa','monodactylus-sebae','scatophagus-argus','dichotomyctere-ocellatus','dichotomyctere-nigroviridis'];
  for (const id of ids) {
    assert.equal(entries.filter(entry => entry.id === id).length, 1, 'Expected one canonical listing for ' + id);
    assert.ok(brackishBatch02.includes("'" + id + "': profile('" + id + "'"), 'Missing batch 02 profile: ' + id);
  }
  assert.ok(data.includes("Object.entries(BRACKISH_FISH_RESEARCH_BATCH_02)"), 'Batch 02 profiles are not connected to the shared profile map');
  for (const label of ['Adult feeding frequency:','Juvenile feeding frequency:','Fry feeding frequency:','Suitable food types:','Feeding behaviour and method:','Portion sizes:','Feeding access in community aquariums:','Leftover food and removal:','Signs of underfeeding:','Signs of overfeeding:']) {
    assert.ok(brackishBatch02.includes(label), 'Missing batch 02 feeding field: ' + label);
  }
  const namedSourceLines = brackishBatch02.split(/\r?\n/).filter(line => /Seriously Fish|FishBase|Aquarium Glaser|OATA|USGS|Australian Museum|AquaInfo|Larson/.test(line));
  assert.ok(namedSourceLines.every(line => line.includes('sources:') || line.includes('label:')), 'Source names must appear only in bottom References entries');
  assert.equal(entries.find(entry => entry.id === 'brachygobius-doriae').water, 'Freshwater, Brackish');
  assert.equal(entries.find(entry => entry.id === 'gobioides-broussonnetii').water, 'Freshwater, Brackish, Marine');
});


test('brackish profile batch 03 reviews six existing fish profiles without adding duplicate catalogue rows', () => {
  const ids = ['monodactylus-argenteus','selenotoca-multifasciata','sturisoma-panamense','toxotes-jaculatrix','toxotes-microlepis','toxotes-chatareus'];
  for (const id of ids) {
    assert.equal(entries.filter(entry => entry.id === id).length, 1, 'Expected one canonical listing for ' + id);
    assert.ok(brackishBatch03.includes("'" + id + "': profile('" + id + "'"), 'Missing batch 03 profile: ' + id);
  }
  assert.ok(data.includes("Object.entries(BRACKISH_FISH_RESEARCH_BATCH_03)"), 'Batch 03 profiles are not connected to the shared profile map');
  for (const label of ['Adult feeding frequency:','Juvenile feeding frequency:','Fry feeding frequency:','Suitable food types:','Feeding behaviour and method:','Portion sizes:','Feeding access in community aquariums:','Leftover food and removal:','Signs of underfeeding:','Signs of overfeeding:']) {
    assert.ok(brackishBatch03.includes(label), 'Missing batch 03 feeding field: ' + label);
  }
  const namedSourceLines = brackishBatch03.split(/\r?\n/).filter(line => /Seriously Fish|FishBase|Australian Museum|SAIAB|Catalog of Fishes|ScotCat|Aquarium of the Pacific|ANGFA/.test(line));
  assert.ok(namedSourceLines.every(line => line.includes('sources:') || line.includes('label:')), 'Source names must appear only in bottom References entries');
  assert.equal(entries.find(entry => entry.id === 'sturisoma-panamense').water, 'Freshwater');
  const royalTwig = researchCatalogue.slice(researchCatalogue.indexOf("id: 'sturisoma-panamense'"), researchCatalogue.indexOf("id: 'sturisoma-panamense'") + 800);
  assert.match(royalTwig, /waterTypes: \['Freshwater'\]/);
  assert.doesNotMatch(royalTwig, /waterTypes: \['Freshwater', 'Brackish'\]/);
});


test('Brackish batch 05 adds three unique canonical entries with connected research profiles and legacy feeding evidence labels', () => {
  const expected = [
    ['platystacus-cotylephorus', 'Banded Banjo Catfish', 'Freshwater, Brackish'],
    ['pseudomugil-cyanodorsalis', 'Neon Blue-eye', 'Freshwater, Brackish, Marine'],
    ['pseudomugil-inconspicuus', 'Inconspicuous Blue-eye', 'Freshwater, Brackish, Marine'],
  ];
  for (const [id, name, water] of expected) {
    assert.equal(entries.filter(entry => entry.id === id).length, 1, 'Expected one canonical register row for ' + id);
    assert.ok(entries.some(entry => entry.id === id && entry.name === name && entry.water === water), 'Incorrect name or water assignment for ' + id);
    assert.ok(researchCatalogue.includes("id: '" + id + "'"), 'Missing research candidate record for ' + id);
    assert.ok(brackishBatch05.includes("'" + id + "': profile('" + id + "'"), 'Missing profile draft for ' + id);
  }
  assert.ok(data.includes("Object.entries(BRACKISH_FISH_RESEARCH_BATCH_05)"), 'Batch 05 profiles are not connected to the shared profile map');
  for (const label of ['Adult feeding frequency:','Juvenile feeding frequency:','Fry feeding frequency:','Suitable food types:','Feeding behaviour and method:','Portion sizes:','Feeding access in community aquariums:','Leftover food and removal:','Signs of underfeeding:','Signs of overfeeding:']) {
    assert.ok(brackishBatch05.includes(label), 'Missing batch 05 feeding field: ' + label);
  }
  assert.ok(brackishBatch05.includes("verdict: 'No'"), 'Inconspicuous Blue-eye must remain excluded from routine community stocking');
  const namedSourceLines = brackishBatch05.split(/\r?\n/).filter(line => /Seriously Fish|FishBase|FAO|ANGFA|AquaInfo|Shedd Aquarium|Aquarium Glaser/.test(line));
  assert.ok(namedSourceLines.every(line => line.includes('sources:') || line.includes('label:')), 'Source names must appear only in bottom References entries');
});


test('Brackish batch 06 adds two unique canonical entries with connected research profiles and legacy feeding evidence labels', () => {
  const expected = [
    ['ariopsis-seemanni', 'Colombian Shark Catfish', 'Freshwater, Brackish, Marine'],
    ['polynemus-multifilis', 'Elegant Paradise Fish', 'Freshwater, Brackish'],
  ];
  for (const [id, name, water] of expected) {
    assert.equal(entries.filter(entry => entry.id === id).length, 1, 'Expected one canonical register row for ' + id);
    assert.ok(entries.some(entry => entry.id === id && entry.name === name && entry.water === water), 'Incorrect name or water assignment for ' + id);
    assert.ok(researchCatalogue.includes("id: '" + id + "'"), 'Missing research candidate record for ' + id);
    assert.ok(brackishBatch06.includes("'" + id + "':profile('" + id + "'"), 'Missing profile draft for ' + id);
  }
  assert.ok(data.includes("Object.entries(BRACKISH_FISH_RESEARCH_BATCH_06)"), 'Batch 06 profiles are not connected to the shared profile map');
  for (const label of ['Adult feeding frequency:','Juvenile feeding frequency:','Fry feeding frequency:','Suitable food types:','Feeding behaviour and method:','Portion sizes:','Feeding access in community aquariums:','Leftover food and removal:','Signs of underfeeding:','Signs of overfeeding:']) {
    assert.ok(brackishBatch06.includes(label), 'Missing batch 06 feeding field: ' + label);
  }
  assert.ok(brackishBatch06.includes("verdict: 'No'"), 'Large specialist species must not be presented as routine community-stock choices');
  const namedSourceLines = brackishBatch06.split(/\r?\n/).filter(line => /Seriously Fish|FishBase|ScotCat/.test(line));
  assert.ok(namedSourceLines.every(line => line.includes('sources:') || line.includes('label:')), 'Source names must appear only in bottom References entries');
});

test('Brackish batch 07 adds three unique canonical entries with connected research profiles and legacy feeding evidence labels', () => {
  const expected = [
    ['bostrychus-sinensis', 'Four-eyed Sleeper', 'Freshwater, Brackish, Marine'],
    ['butis-butis', 'Duckbill Sleeper', 'Freshwater, Brackish'],
    ['eleotris-fusca', 'Dusky Sleeper', 'Freshwater, Brackish, Marine'],
  ];
  for (const [id, name, water] of expected) {
    assert.equal(entries.filter(entry => entry.id === id).length, 1, 'Expected one canonical register row for ' + id);
    assert.ok(entries.some(entry => entry.id === id && entry.name === name && entry.water === water), 'Incorrect name or water assignment for ' + id);
    assert.ok(researchCatalogue.includes("id: '" + id + "'"), 'Missing research candidate record for ' + id);
    assert.ok(brackishBatch07.includes("'" + id + "': profile('" + id + "'"), 'Missing profile draft for ' + id);
  }
  assert.ok(data.includes("Object.entries(BRACKISH_FISH_RESEARCH_BATCH_07)"), 'Batch 07 profiles are not connected to the shared profile map');
  for (const label of ['Adult feeding frequency:','Juvenile feeding frequency:','Fry feeding frequency:','Suitable food types:','Feeding behaviour and method:','Portion sizes:','Feeding access in community aquariums:','Leftover food and removal:','Signs of underfeeding:','Signs of overfeeding:']) {
    assert.ok(brackishBatch07.includes(label), 'Missing batch 07 feeding field: ' + label);
  }
  assert.ok(brackishBatch07.includes("verdict: 'No'") && brackishBatch07.includes("verdict: 'Conditional'"), 'Batch 07 must distinguish unsuitable routine community fish from conditional specialist solitary keeping');
  const namedSourceLines = brackishBatch07.split(/\r?\n/).filter(line => /Seriously Fish|FishBase|US Fish and Wildlife Service/.test(line));
  assert.ok(namedSourceLines.every(line => line.includes('sources:') || line.includes('label:')), 'Source names must appear only in bottom References entries');
});


test('Brackish Batch 08 contains ten unique canonical fish with connected twelve-section profiles and legacy feeding evidence labels', () => {
  const expected = [
    ['neovespicula-depressifrons', 'Leaf Goblinfish', 'Brackish, Marine'],
    ['mugilogobius-tigrinus', 'Tiger Dwarf Goby', 'Brackish'],
    ['mangarinus-waterousi', 'Chiseltooth Goby', 'Freshwater, Brackish, Marine'],
    ['butis-koilomatodon', 'Mud Sleeper', 'Freshwater, Brackish, Marine'],
    ['pseudogobius-javanicus', 'Java Fat-nose Goby', 'Brackish'],
    ['ambassis-gymnocephalus', 'Bald Glassy', 'Freshwater, Brackish, Marine'],
    ['ambassis-nalua', 'Scalloped Perchlet', 'Freshwater, Brackish, Marine'],
    ['ambassis-macracanthus', 'Estuarine Glass Perchlet', 'Freshwater, Brackish, Marine'],
    ['acentrogobius-viridipunctatus', 'Spotted Green Goby', 'Freshwater, Brackish, Marine'],
    ['ambassis-natalensis', 'Slender Glassy', 'Freshwater, Brackish, Marine'],
  ];
  assert.equal(expected.length, 10);
  for (const [id, name, water] of expected) {
    assert.equal(entries.filter(entry => entry.id === id).length, 1, 'Expected one canonical row for ' + id);
    assert.ok(entries.some(entry => entry.id === id && entry.name === name && entry.water === water), 'Incorrect canonical name or water assignment for ' + id);
    assert.ok(researchCatalogue.includes("id: '" + id + "'"), 'Missing research candidate for ' + id);
    assert.ok(brackishBatch08.includes("'" + id + "': profile('" + id + "'"), 'Missing individual profile for ' + id);
  }
  assert.ok(data.includes("Object.entries(BRACKISH_FISH_RESEARCH_BATCH_08)"), 'Batch 08 profiles are not connected to the shared profile map');
  for (const label of ['Adult feeding frequency:','Juvenile feeding frequency:','Fry feeding frequency:','Suitable food types:','Feeding behaviour and method:','Portion sizes:','Feeding access in community aquariums:','Leftover food and removal:','Signs of underfeeding:','Signs of overfeeding:']) {
    assert.ok(brackishBatch08.includes(label), 'Missing required feeding field: ' + label);
  }
  const namedSourceLines = brackishBatch08.split(/\r?\n/).filter(line => /FishBase|ICAR-CIBA|McMerwe|Reeflex|Aquarium Glaser|Fishes of Andaman Sea|Wild Singapore/.test(line));
  assert.ok(namedSourceLines.every(line => line.includes('label:')), 'Source names must appear only in bottom References entries');
  assert.ok(!brackishBatch08.includes("'perio"), 'Mudskippers requiring exposed land habitat must remain outside this aquarium-only batch');
});



test('Brackish Batch 09 adds nine distinct connected estuarine fish profiles with research safeguards', () => {
  const ids = ['gilchristella-aestuaria','atherina-breviceps','ambassis-ambassis','lucania-parva','fundulus-heteroclitus','trinectes-maculatus','cyprinodon-variegatus','adinia-xenica','ambassis-marianus'];
  for (const id of ids) {
    assert.ok(entries.some(entry => entry.id === id), 'Missing Batch 09 canonical register entry ' + id);
    assert.ok(data.includes("FISH_RESEARCH_PROFILES[id] = { ...createPendingFishResearchProfile(id), ...draft, id }") && brackishBatch09.includes("'" + id + "'"), 'Missing Batch 09 profile ' + id);
  }
  assert.equal((brackishBatch09.match(/Adult feeding frequency:/g) || []).length, 1, 'Batch 09 must define the shared adult-frequency evidence field');
  for (const label of ['Adult feeding frequency:','Juvenile feeding frequency:','Fry feeding frequency:','Suitable food types:','Feeding behaviour and method:','Portion sizes:','Feeding access in community aquariums:','Leftover food and removal:','Signs of underfeeding:','Signs of overfeeding:']) {
    assert.ok(brackishBatch09.includes(label), 'Batch 09 missing feeding field ' + label);
  }
  assert.ok(brackishBatch09.includes("status: 'research-incomplete'"));
  assert.ok(brackishBatch09.includes('No exact-identity licensed image cleared') || brackishBatch09.includes('No exact-identity image with a verified AA reuse licence has been cleared'));
  assert.ok(!brackishBatch09.includes('Base44'));
});

test('Brackish Batch 10 adds eight new connected estuarine fish profiles with research safeguards', () => {
  const ids = ['omobranchus-woodi','clinus-superciliosus','glossogobius-callidus','croilia-mossambica','psammogobius-knysnaensis','hyporhamphus-capensis','caffrogobius-gilchristi','oxyurichthys-keiensis'];
  for (const id of ids) {
    assert.ok(entries.some(entry => entry.id === id), 'Missing Batch 10 canonical register entry ' + id);
    assert.ok(data.includes("Object.entries(BRACKISH_FISH_RESEARCH_BATCH_10)") && brackishBatch10.includes("'" + id + "'"), 'Missing connected Batch 10 profile ' + id);
  }
  for (const label of ['Adult feeding frequency:','Juvenile feeding frequency:','Fry feeding frequency:','Suitable food types:','Feeding behaviour and method:','Portion sizes:','Feeding access in community aquariums:','Leftover food and removal:','Signs of underfeeding:','Signs of overfeeding:']) {
    assert.ok(brackishBatch10.includes(label), 'Batch 10 missing feeding field ' + label);
  }
  assert.ok(brackishBatch10.includes("status: 'research-incomplete'"));
  assert.ok(brackishBatch10.includes('No exact-identity image with a verified AA reuse licence has been cleared'));
  assert.ok(!brackishBatch10.includes('Base44'));
});

test('Pleco research batch L211–L290 adds ten connected canonical profiles with all legacy feeding evidence labels', () => {
  const ids = ['pleco-l211','pleco-l213','pleco-l218','pleco-l221','pleco-l224','pleco-l233','pleco-l240','pleco-l265','pleco-l289','pleco-l290'];
  for (const id of ids) {
    assert.ok(data.includes("FISH_RESEARCH_PROFILES['" + id + "']"), 'Missing connected pleco profile ' + id);
  }
  for (const label of ['Adult feeding frequency:','Juvenile feeding frequency:','Fry feeding frequency:','Suitable food types:','Feeding behaviour and method:','Portion sizes:','Feeding access in community aquariums:','Leftover food and removal:','Signs of underfeeding:','Signs of overfeeding:']) {
    assert.ok(data.includes(label), 'Missing required feeding field: ' + label);
  }
  assert.ok(data.includes('Peckoltia kahxi'), 'L218/L247 must use the 2026 described species identity');
  assert.ok(data.includes('Aphanotorulus horridus'), 'L290/L291 must use the current accepted species placement');
  assert.ok(data.includes('L224') && data.includes('L233'), 'L224 and L233 separation evidence must remain documented');
});


test('Pleco research batch L292–L314 adds ten connected profiles and only evidence-backed alias merges', () => {
  const ids = ['pleco-l292','pleco-l293','pleco-l302','pleco-l306','pleco-l308','pleco-l309','pleco-l310','pleco-l311','pleco-l312','pleco-l314'];
  for (const id of ids) assert.ok(data.includes("'" + id + "': createPlecoResearchDraft({"), 'Missing connected pleco profile ' + id);
  for (const label of ['Adult feeding frequency:','Juvenile feeding frequency:','Fry feeding frequency:','Suitable food types:','Feeding behaviour and method:','Portion sizes:','Feeding access in community aquariums:','Leftover food and removal:','Signs of underfeeding:','Signs of overfeeding:']) assert.ok(data.includes(label), 'Missing required feeding field ' + label);
  assert.ok(catalogue.includes("'pleco-l306': ['Takutu Tiger Panaqolus', 'L306', 'LDA64', 'LDA064']"), 'L306/LDA64 alias missing');
  assert.ok(catalogue.includes("'pleco-l312': ['Colombian Lasiancistrus', 'L312', 'LDA71']"), 'L312/LDA71 alias missing');
  assert.ok(catalogue.includes("'pleco-l314': ['Curuá-Una Vampire Pleco', 'L314', 'LDA56']"), 'L314/LDA56 alias missing');
  assert.ok(!catalogue.includes("'pleco-l310': ['LDA51'"), 'Do not merge disputed L310/LDA51 identity');
  assert.ok(data.includes('L289') && data.includes('L308'), 'Historical duplicate L289 numbering correction must remain documented');
  assert.ok(data.includes('L292') && data.includes('L293'), 'Keep same-locality L292 and L293 records distinct');
});


test('Pleco research batch L375–L384 adds ten connected profiles and preserves disputed identities', () => {
  const ids = ['pleco-l375','pleco-l376','pleco-l377','pleco-l378','pleco-l379','pleco-l380','pleco-l381','pleco-l382','pleco-l383','pleco-l384'];
  for (const id of ids) assert.ok(data.includes("'" + id + "': createPlecoResearchDraft({"), 'Missing connected pleco profile ' + id);
  for (const label of ['Adult feeding frequency:','Juvenile feeding frequency:','Fry feeding frequency:','Suitable food types:','Feeding behaviour and method:','Portion sizes:','Feeding access in community aquariums:','Leftover food and removal:','Signs of underfeeding:','Signs of overfeeding:']) assert.ok(data.includes(label), 'Missing required feeding field ' + label);
  assert.ok(catalogue.includes("'pleco-l377': ['Prince Tiger Pleco', 'Peckoltia sp. L377', 'L377', 'LDA18']"), 'L377/LDA18 alias missing');
  assert.ok(catalogue.includes("'pleco-l378': ['Gurupi Ancistrus', 'Gurupi Bristlenose', 'Piriá Bristlenose', 'Ancistrus sp. L378', 'L378', 'LDA44', 'LDA044']"), 'L378/LDA44 alias missing');
  assert.ok(data.includes('Pseudacanthicus spinosus') && data.includes('L375') && data.includes('L380'), 'L375/L380 pattern resemblance and separation must remain documented');
  assert.ok(data.includes('Cochliodon sp. L381') && data.includes('Hypostomus sp. L381'), 'L381 generic disagreement must remain documented');
  assert.ok(data.includes('Baryancistrus quilombola') && data.includes('223.7 mm standard length'), 'L384 formal species identity and standard-length measurement must be retained');
});


test('Pleco research batch L385–L394 adds nine profiles after the L224/L388 species merge and merges confirmed L392/L513 identity', () => {
  const ids = ['pleco-l385','pleco-l386','pleco-l387','pleco-l389','pleco-l390','pleco-l391','pleco-l392','pleco-l393','pleco-l394'];
  for (const id of ids) assert.ok(data.includes("'" + id + "': createPlecoResearchDraft({"), 'Missing connected pleco profile ' + id);
  for (const id of ids) {
    const start = data.indexOf("'" + id + "': createPlecoResearchDraft({");
    const end = data.indexOf("}),", start);
    const block = data.slice(start, end);
    for (const label of ['Adult feeding frequency:','Juvenile feeding frequency:','Fry feeding frequency:','Suitable food types:','Feeding behaviour and method:','Portion sizes:','Feeding access in community aquariums:','Leftover food and removal:','Signs of underfeeding:','Signs of overfeeding:']) assert.ok(block.includes(label), id + ' missing ' + label);
  }
  assert.ok(data.includes('Hypostomus latirostris') && data.includes('L224 and L388'), 'L224/L388 species identity must be documented in the canonical profile');
  assert.ok(!data.includes("'pleco-l388': createPlecoResearchDraft({"), 'L388 must not retain a duplicate research profile');
  assert.equal(entries.filter(entry => entry.id === 'pleco-l392').length, 1, 'L392 must remain one canonical listing');
  assert.equal(entries.filter(entry => entry.id === 'pleco-l513').length, 0, 'L513 must not remain a duplicate canonical listing');
  assert.ok(catalogue.includes("'pleco-l392': ['Gold Star Bristlenose', 'Gold Star Pleco', 'Las Piedras Bristlenose', 'Ancistrus sp. L392', 'Ancistrus sp. L513', 'L392', 'L513']"), 'L392/L513 aliases must resolve to the canonical Gold Star Bristlenose');
  assert.ok(researchCatalogue.includes('"L513"') && !researchCatalogue.includes("id: 'pleco-l513'"), 'L513 must be an alias, not a separate research candidate');
  assert.ok(data.includes('Rio Branquinho') && data.includes('Rio Trombetas'), 'L385/L492 localities must remain documented');
  assert.ok(data.includes('Hypostomus renestoi') && data.includes('pleco-l389'), 'L389/H. renestoi similarity must remain unresolved, not merged');
  assert.ok(data.includes('Oligancistrus sp.') && data.includes('Spectracanthicus sp.'), 'L391 genus disagreement must remain searchable');
  assert.ok(data.includes('Cochliodon sp. L394') && data.includes('Hypostomus sp. L394'), 'L394 genus disagreement must remain documented');
  assert.ok(data.includes('Hypostomus peckoltoides') && data.includes('11.07 cm standard length'), 'L390 formal species and standard-length measurement must be retained');
});


test('Freshwater research batch 03 connects ten existing cichlid identities without duplicate listings', () => {
  const ids = ['pterophyllum-scalare','cyphotilapia-gibberosa','aulonocara-stuartgranti','etroplus-suratensis','cyphotilapia-frontosa','rocio-octofasciata-trade-archocentrus','copadichromis-borleyi','cyprichromis-leptosoma-kitumba','amphilophus-lyonsi','dimidiochromis-compressiceps'];
  for (const id of ids) {
    assert.ok(entries.some(entry => entry.id === id), 'Missing existing catalogue identity ' + id);
    assert.ok(freshwaterBatch03.includes("'" + id + "': profile('" + id + "'"), 'Missing Batch 03 profile ' + id);
    assert.ok(data.includes("FISH_RESEARCH_PROFILES['" + id + "']") || data.includes("FRESHWATER_FISH_RESEARCH_BATCH_03"), 'Batch 03 is not connected to live profiles');
  }
  for (const label of ['Adult feeding frequency:','Juvenile feeding frequency:','Fry feeding frequency:','Suitable food types:','Feeding behaviour and method:','Portion sizes:','Feeding access in community aquariums:','Leftover food and removal:','Signs of underfeeding:','Signs of overfeeding:']) {
    assert.ok(data.includes(label), 'Missing required feeding field: ' + label);
  }
  assert.ok(freshwaterBatch03.includes('Cyphotilapia frontosa') && freshwaterBatch03.includes('Cyphotilapia gibberosa'), 'Frontosa and Gibberosa must remain distinct');
  assert.ok(freshwaterBatch03.includes('Amphilophus lyonsi') && freshwaterBatch03.includes('Endangered'), 'Lyons’ cichlid conservation safeguard must remain');
  assert.ok(catalogue.includes("'cyprichromis-leptosoma-kitumba': ['Kitumba sardine cichlid', 'Sardine cichlid (Kitumba)']"), 'Kitumba locality aliases missing');
  assert.ok(!catalogue.includes("'cyphotilapia-gibberosa': ['Frontosa'"), 'Do not alias C. gibberosa as a duplicate Frontosa identity');
});


test('Freshwater Batch 04 connects ten existing canonical profiles with complete feeding fields', () => {
  const batch04 = fs.readFileSync(path.join(root, 'src/data/freshwater-fish-research-batch-04.ts'), 'utf8');
  const ids = ['apteronotus-albifrons','astronotus-ocellatus','botia-lohachata','epalzeorhynchos-bicolor','placidochromis-phenochilus','betta-mulyadii','boraras-merah','syncrossus-hymenophysa','ctenopoma-acutirostre','danio-erythromicron'];
  for (const id of ids) {
    assert.ok(entries.some(entry => entry.id === id), 'Missing Batch 04 register row ' + id);
    assert.ok(batch04.includes("'" + id + "': profile('" + id + "'"), 'Missing Batch 04 profile ' + id);
    assert.ok(data.includes("'" + id + "': {") || data.includes("FRESHWATER_FISH_RESEARCH_BATCH_04"), 'Batch 04 profiles are not connected to the application map');
  }
  for (const label of ['Adult feeding frequency:','Juvenile feeding frequency:','Fry feeding frequency:','Suitable food types:','Feeding behaviour and method:','Portion sizes:','Feeding access in community aquariums:','Leftover food and removal:','Signs of underfeeding:','Signs of overfeeding:']) {
    assert.ok(batch04.includes(label), 'Missing Batch 04 feeding field ' + label);
  }
  assert.ok(batch04.includes("'botia-lohachata': profile('botia-lohachata'") && batch04.includes("'research-incomplete'"), 'Unresolved trade identity must remain explicitly research-incomplete');
  assert.ok(batch04.includes("'betta-mulyadii': profile('betta-mulyadii'") && batch04.includes("'research-incomplete'"), 'Newly described Api-api betta must remain research-incomplete');
});


test('Brackish Batch 12 connects nine canonical research-incomplete identities and validates the corrected inventory', () => {
  const batch12 = fs.readFileSync(path.join(root, 'src/data/brackish-fish-research-batch-12.ts'), 'utf8');
  const ids = ["monodactylus-falciformis","galeichthys-feliceps","chelon-richardsonii","liza-tricuspidens","gerres-methueni","pomadasys-commersonnii","rhabdosargus-holubi","acanthopagrus-berda","ambassis-productus"];
  for (const id of ids) {
    assert.ok(entries.some(entry => entry.id === id), 'Missing Batch 12 register row ' + id);
    assert.ok(batch12.includes("'" + id + "':"), 'Missing Batch 12 profile ' + id);
  }
  assert.ok(data.includes('BRACKISH_FISH_RESEARCH_BATCH_12'), 'Batch 12 profiles are not connected to the application map');
  for (const label of ['Adult feeding frequency:','Juvenile feeding frequency:','Fry feeding frequency:','Suitable food types:','Feeding behaviour and method:','Portion sizes:','Feeding access in community aquariums:','Leftover food and removal:','Signs of underfeeding:','Signs of overfeeding:']) assert.ok(batch12.includes(label), 'Missing Batch 12 feeding field ' + label);
  assert.ok(!batch12.includes('River Pipefish'), 'River Pipefish must be absent from the active research profile');
});


test('Pleco research batch L395–L406 enriches ten existing records with common-name-first profiles and all legacy feeding evidence labels', () => {
  const profiles = [
    ['pleco-l395', 'Madeira Panaqolus'],
    ['pleco-l396', 'Tambopata Ancistrus'],
    ['pleco-l397', 'Tangerine Tiger Panaqolus'],
    ['pleco-l398', 'Tanke Tiger Pleco'],
    ['pleco-l401', 'Yellow Zebra Pleco'],
    ['pleco-l402', 'Zuata Bulldog Pleco'],
    ['pleco-l403', 'Anapu Panaqolus'],
    ['pleco-l404', 'Margarita Pleco'],
    ['pleco-l405', 'Madeira Peckoltia'],
    ['pleco-l406', 'Lyretail Cactus Pleco'],
  ];
  const feedingFields = [
    'Adult feeding frequency:',
    'Juvenile feeding frequency:',
    'Fry feeding frequency:',
    'Suitable food types:',
    'Feeding behaviour and method:',
    'Portion sizes:',
    'Feeding access in community aquariums:',
    'Leftover food and removal:',
    'Signs of underfeeding:',
    'Signs of overfeeding:',
  ];
  for (const [id, commonName] of profiles) {
    assert.ok(entries.some(entry => entry.id === id), 'Missing existing canonical pleco record ' + id);
    const marker = 'FISH_RESEARCH_PROFILES["' + id + '"] = createPlecoResearchDraft(';
    const start = data.indexOf(marker);
    assert.notEqual(start, -1, 'Missing researched profile ' + id);
    const next = data.indexOf('FISH_RESEARCH_PROFILES["', start + marker.length);
    const profile = data.slice(start, next === -1 ? data.length : next);
    assert.ok(profile.includes(commonName), 'Profile must lead with common name ' + commonName);
    for (const field of feedingFields) assert.ok(profile.includes(field), id + ' is missing feeding field ' + field);
    assert.ok(profile.includes('"southAfricaLegal"') && profile.includes('has not been verified'), id + ' must keep South African legal status explicitly unverified');
    assert.ok(profile.includes('"sources"'), id + ' must keep source references in its References data');
  }
  assert.ok(entries.some(entry => entry.id === 'pleco-l401' && entry.name === 'Yellow Zebra Pleco'), 'L401 should use its verified common name');
  assert.ok(catalogue.includes("'pleco-l401': ['Hypancistrus Pleco (L401)', 'Yellow Zebra', 'L401']"), 'L401 searchable aliases missing');
  assert.ok(catalogue.includes("'pleco-l406': ['Hystrix Cactus Pleco', 'L406']"), 'L406 searchable aliases missing');
  assert.equal(entries.some(entry => entry.id === 'pleco-l399' || entry.id === 'pleco-l400'), false, 'Do not invent L399 or L400 canonical records');
});

 
test('Pleco research batch L407–L417 enriches ten existing records, preserves L-number identity safeguards and includes all legacy feeding evidence labels', () => {
  const profiles = [
    ['pleco-l407', 'Giant Hystrix Cactus Pleco'],
    ['pleco-l408', 'Patía Rubbernose Pleco'],
    ['pleco-l409', 'Cauca Rubbernose Pleco'],
    ['pleco-l410', 'Jari Hypancistrus'],
    ['pleco-l411', 'Monte Dourado Pleco'],
    ['pleco-l412', 'Jauari Rubbernose Pleco'],
    ['pleco-l413', 'Oriental Rubbernose Pleco'],
    ['pleco-l414', 'Curuá Rubbernose Pleco'],
    ['pleco-l415', 'Paru Rubbernose Pleco'],
    ['pleco-l417', 'Xingu Spectracanthicus'],
  ];
  const feedingFields = [
    'Adult feeding frequency:',
    'Juvenile feeding frequency:',
    'Fry feeding frequency:',
    'Suitable food types:',
    'Feeding behaviour and method:',
    'Portion sizes:',
    'Feeding access in community aquariums:',
    'Leftover food and removal:',
    'Signs of underfeeding:',
    'Signs of overfeeding:',
  ];
  for (const [id, commonName] of profiles) {
    assert.ok(entries.some(entry => entry.id === id), 'Missing existing canonical pleco record ' + id);
    const marker = 'FISH_RESEARCH_PROFILES["' + id + '"] = createPlecoResearchDraft(';
    const start = data.indexOf(marker);
    assert.notEqual(start, -1, 'Missing researched profile ' + id);
    const next = data.indexOf('FISH_RESEARCH_PROFILES["', start + marker.length);
    const profile = data.slice(start, next === -1 ? data.length : next);
    assert.ok(profile.includes(commonName), 'Profile must lead with common name ' + commonName);
    for (const field of feedingFields) assert.ok(profile.includes(field), id + ' is missing feeding field ' + field);
    assert.ok(profile.includes('"southAfricaLegal"') && profile.includes('has not been verified'), id + ' must keep South African legal status explicitly unverified');
    assert.ok(profile.includes('"sources"'), id + ' must keep source references in its References data');
  }
  assert.equal(entries.some(entry => entry.id === 'pleco-l416'), false, 'L416 must remain an alias, not a separate canonical record');
  assert.ok(catalogue.includes("'pleco-l413': ['Oriental Rubbernose Pleco', 'Maicuru Rubbernose Pleco', 'Xingu Rubbernose Pleco', 'L413', 'L416']"), 'L413/L416 alias group must remain consolidated');
  assert.ok(catalogue.includes("'pleco-l410': ['L410', 'Jari Hypancistrus (L410)', 'Hypancistrus sp. L410']"), 'L410 search aliases missing');
  assert.ok(catalogue.includes("'pleco-l411': ['L411', 'Jari Hypancistrus', 'Jari Hypancistrus (L411)', 'Hypancistrus sp. Monte Dourado']"), 'L411/Monte Dourado aliases missing');
  assert.ok(entries.some(entry => entry.id === 'pleco-l410' && entry.name === 'Jari Hypancistrus'), 'L410 should use common name without L-number in the heading');
  assert.ok(entries.some(entry => entry.id === 'pleco-l411' && entry.name === 'Monte Dourado Pleco'), 'L411 should use its common trade name');
});


test('Peppermint Pleco L031 retains its locality conflict and nine-category helper', () => {
  const start = data.indexOf('FISH_RESEARCH_PROFILES["pleco-l031"] = createPlecoResearchDraft({');
  const end = data.indexOf('FISH_RESEARCH_PROFILES["pleco-l033"] = createPlecoResearchDraft({', start);
  assert.ok(start >= 0 && end > start, 'L031 profile must exist');
  const profile = data.slice(start, end);
  assert.ok(profile.includes('reviewedOn: "2027-01-02"'));
  assert.ok(profile.includes('LDA48/L300 locality allocation is less clear'));
  assert.ok(profile.includes('Vulnerable (VU A3c)'));
  assert.match(profile, /feedingNotes:\s*plecoBatchFeeding\(/);
  const helperStart = data.indexOf('function plecoBatchFeeding(');
  const helperEnd = data.indexOf('\n}', helperStart) + 2;
  const helper = data.slice(helperStart, helperEnd);
  const labels = [
    'Adult feeding frequency:',
    'Juvenile feeding frequency:',
    'Fry feeding frequency and first foods:',
    'Breeding and recovery feeding:',
    'Portion sizes and signs of inadequate or excessive feeding:',
    'Food variety, suitable food types, rotation and nutritional balance:',
    'Food size, preparation and suitable prepared foods:',
    'Natural diet, feeding classification and feeding adaptations:',
    'Feeding behaviour, food access and feeding management:'
  ];
  for (const label of labels) assert.ok(helper.includes(label), 'Shared pleco feeding helper missing ' + label);
  assert.equal((helper.match(/\s+"(?:Adult feeding|Juvenile feeding|Fry feeding|Breeding and recovery|Portion sizes|Food variety|Food size|Natural diet|Feeding behaviour)/g) || []).length, 9);
  assert.ok(catalogue.includes("'pleco-l031': ['Peppermint Pleco', 'L031', 'L176', 'L300', 'LDA04', 'LDA48']"));
});
test('Pleco research batch L428–L437 enriches ten existing records with legacy feeding evidence labels and preserves identity conflicts', () => {
  const ids = ['pleco-l428','pleco-l429','pleco-l430','pleco-l431','pleco-l432','pleco-l433','pleco-l434','pleco-l435','pleco-l436','pleco-l437'];
  const labels = ['Adult feeding frequency:','Juvenile feeding frequency:','Fry feeding frequency:','Suitable food types:','Feeding behaviour and method:','Portion sizes:','Feeding access in community aquariums:','Leftover food and removal:','Signs of underfeeding:','Signs of overfeeding:'];
  for (const id of ids) {
    assert.ok(entries.some(entry => entry.id === id), 'Missing existing canonical listing: ' + id);
    const marker = 'FISH_RESEARCH_PROFILES["' + id + '"] = createPlecoResearchDraft({';
    const start = data.indexOf(marker);
    assert.ok(start >= 0, 'Missing research draft: ' + id);
    const next = data.indexOf('FISH_RESEARCH_PROFILES["', start + marker.length);
    const block = data.slice(start, next < 0 ? data.length : next);
    assert.match(block, /feedingNotes:\s*plecoBatchFeeding\(/, id + ' must connect the ten-field feeding block');
    assert.match(block, /identification:\s*["'][A-ZÀ-ÿ]/, id + ' should lead with its common name');
  }
  for (const label of labels) assert.ok(data.includes(label), 'Missing feeding field label: ' + label);
  assert.match(data, /LDA66/);
  assert.match(data, /Paralithoxus/);
  assert.match(data, /Ancistomus/);
  assert.ok(researchCatalogue.includes("id: 'pleco-l430'") && researchCatalogue.includes("scientificName: 'Ancistomus sp.'"));
  assert.ok(researchCatalogue.includes('aliases: ["L200","L200a","L200 High-fin"]'));
  assert.ok(!researchCatalogue.includes('aliases: ["L187","L187"]'));
});


test('Pleco allocation aliases LDA003, LDA68 and L187a resolve to canonical records', () => {
  assert.ok(researchCatalogue.includes("id: 'pleco-l448'"));
  assert.ok(researchCatalogue.includes('aliases: ["L448","LDA67","LDA68"]'));
  assert.ok(!researchCatalogue.includes("id: 'pleco-lda68'"), 'LDA68 must not remain a separate candidate');
  assert.ok(researchCatalogue.includes('aliases: ["L445","L187a","Villavicencio I"]'));
  assert.ok(researchCatalogue.includes('aliases: ["L107","L184","LDA003","Black-and-white Bristlenose"]'));
  assert.ok(!researchCatalogue.includes("id: 'pleco-lda03'"), 'LDA003 must not remain a separate candidate');
  assert.ok(!researchCatalogue.includes("id: 'pleco-l187-a'"), 'L187a must not remain a separate candidate');
  assert.ok(researchCatalogue.includes("id: 'pleco-l225'") && researchCatalogue.includes("scientificName: 'Dolichancistrus setosus'"));
  assert.ok(researchCatalogue.includes("id: 'pleco-l442'") && researchCatalogue.includes("scientificName: 'Dolichancistrus fuesslii'"));
});


test('Pleco batch L449–L460 contains ten canonical profiles and merges Sacramento L455/L456/L457', () => {
  const ids = ['pleco-l449','pleco-l450','pleco-l451','pleco-l452','pleco-l453','pleco-l454','pleco-l455','pleco-l458','pleco-l459','pleco-l460'];
  for (const id of ids) {
    assert.ok(researchCatalogue.includes("id: '" + id + "'"), 'Missing candidate ' + id);
    const marker = 'FISH_RESEARCH_PROFILES["' + id + '"] = createPlecoResearchDraft({';
    const start = data.indexOf(marker);
    assert.ok(start >= 0, 'Missing profile ' + id);
    const next = data.indexOf('FISH_RESEARCH_PROFILES["', start + marker.length);
    const block = data.slice(start, next < 0 ? data.length : next);
    assert.match(block, /feedingNotes:\s*plecoBatchFeeding\(/);
    assert.match(block, /sources:\s*\[/);
  }
  assert.ok(researchCatalogue.includes('aliases: ["L455","L456","L457","Tiger","Pisqui","Tingo Red","Cuzco","Zebra","Ornate Rubbernose Pleco"]'));
  assert.ok(!researchCatalogue.includes("id: 'pleco-l456'"));
  assert.ok(!researchCatalogue.includes("id: 'pleco-l457'"));
  assert.ok(researchCatalogue.includes("scientificName: 'Chaetostoma sacramento'"));
  assert.ok(researchCatalogue.includes("commonName: 'Peru I Tiger Panaqolus'"));
  assert.ok(researchCatalogue.includes("commonName: 'Peru II Tiger Panaqolus'"));
});

 
test('Brackish Batch 13 connects eight canonical research-incomplete identities', () => {
  const batch13 = fs.readFileSync(path.join(root, 'src/data/brackish-fish-research-batch-13.ts'), 'utf8');
  const ids = ["planiliza-subviridis","lutjanus-argentimaculatus","mystus-gulio","anableps-anableps","sarotherodon-melanotheron","diplodus-capensis","plotosus-lineatus","plotosus-canius"];
  for (const id of ids) {
    assert.ok(entries.some(entry => entry.id === id), 'Missing Batch 13 canonical register row ' + id);
    assert.ok(batch13.includes("'" + id + "':"), 'Missing Batch 13 profile ' + id);
  }
  assert.ok(data.includes('BRACKISH_FISH_RESEARCH_BATCH_13'), 'Batch 13 profiles are not connected to the application map');
  for (const label of ['Adult feeding frequency:','Juvenile feeding frequency:','Fry feeding frequency:','Suitable food types:','Feeding behaviour and method:','Portion sizes:','Feeding access in community aquariums:','Leftover food and removal:','Signs of underfeeding:','Signs of overfeeding:']) {
    assert.ok(batch13.includes(label), 'Batch 13 missing feeding field ' + label);
  }
  assert.ok(!batch13.includes('Knysna Seahorse'), 'Knysna Seahorse must be absent from the active research profile');
  assert.ok(batch13.includes('venomous'), 'Batch 13 must retain the documented venomous-catfish handling cautions');
  assert.ok(entries.some(entry => entry.id === 'lithognathus-lithognathus' && entry.name === 'White Steenbras'), 'White Steenbras must remain in the active inventory after the 2007 TOPS amendment correction');
});


test('Aquarium Adventures slogan uses the exact approved wording in app and logo assets', () => {
  assert.ok(app.includes('Your addiction. Our solution.'));
  assert.ok(app.includes('welcome-slogan'));
  const icon = fs.readFileSync(path.join(root, 'public/brand/aquarium-adventure-icon.svg'), 'utf8');
  const logo = fs.readFileSync(path.join(root, 'public/brand/aquarium-adventure-logo.svg'), 'utf8');
  for (const asset of [icon, logo]) {
    assert.ok(asset.includes('Your addiction. Our solution.'));
    assert.ok(!asset.includes('Your Addiction, Our Solution'));
  }
});

test('all attributed fish image candidates are included in the catalogue review display', () => {
  const imageCandidates = JSON.parse(fs.readFileSync(path.join(root, 'src/data/research-image-candidates.json'), 'utf8'));
  const fishIds = new Set(entries.map(entry => entry.id));
  const matched = Object.entries(imageCandidates).filter(([id, image]) => fishIds.has(id) && image.imageUrl && image.imageSourceUrl && image.imageCredit && image.imageLicense);
  assert.equal(matched.length, 147, 'Count only image candidates attached to canonical fish IDs');
  assert.equal(matched.filter(([, image]) => image.imageStatus === 'cleared').length, 26);
  assert.equal(matched.filter(([, image]) => image.imageStatus === 'needs_review').length, 115);
  assert.equal(matched.filter(([, image]) => image.imageStatus === 'lookalike_authorised').length, 2);
  assert.equal(matched.filter(([, image]) => image.imageStatus === 'lookalike_pending_authorisation').length, 4);
  const freshwaterPhotoBatch01 = ['dawkinsia-assimilis','rocio-octofasciata-trade-archocentrus','dimidiochromis-compressiceps','aulonocara-hansbaenschi','guianacara-sphenozona'];
  for (const id of freshwaterPhotoBatch01) {
    const image = imageCandidates[id];
    assert.ok(fishIds.has(id), 'Freshwater photo batch ID must match a canonical fish: ' + id);
    assert.equal(image.imageStatus, 'needs_review', 'Freshwater candidate must remain provisional: ' + id);
    assert.equal(image.imageMatchType, 'exact', 'Freshwater candidate must retain exact-taxon target metadata: ' + id);
    assert.ok(image.imageTargetScientificName && image.imageUrl.startsWith('https://upload.wikimedia.org/'), 'Freshwater candidate must use a recorded direct Commons image URL: ' + id);
    assert.ok(image.imageSourceUrl && image.imageCredit && image.imageLicense, 'Freshwater candidate must retain source, creator and licence: ' + id);
  }
  const freshwaterPhotoBatch02 = ['hoplisoma-panda','hoplisoma-paleatum','gastrodermus-hastatus','hoplisoma-simile','hoplisoma-julii','brochis-splendens','brochis-arcuata','scleromystax-barbatus','hoplisoma-metae','corydoras-acutus','brochis-agassizii','gastrodermus-elegans'];
  for (const id of freshwaterPhotoBatch02) {
    const image = imageCandidates[id];
    assert.ok(fishIds.has(id), 'Freshwater photo batch 02 ID must match a canonical fish: ' + id);
    assert.equal(image.imageStatus, 'needs_review', 'Freshwater batch 02 candidate must remain provisional: ' + id);
    assert.equal(image.imageMatchType, 'exact', 'Freshwater batch 02 candidate must retain exact-taxon target metadata: ' + id);
    assert.ok(image.imageTargetScientificName && image.imageUrl.startsWith('https://upload.wikimedia.org/'), 'Freshwater batch 02 candidate must use a recorded direct Commons image URL: ' + id);
    assert.ok(image.imageSourceUrl && image.imageCredit && image.imageLicense, 'Freshwater batch 02 candidate must retain source, creator and licence: ' + id);
  }
  const freshwaterPhotoBatch03 = ['geophagus-sveni','hypsophrys-nicaraguensis','apistogramma-panduro-trade-pandurini','geophagus-heckelii','apistogramma-viejita','guianacara-owroewefi'];
  for (const id of freshwaterPhotoBatch03) {
    const image = imageCandidates[id];
    assert.ok(fishIds.has(id), 'Freshwater photo batch 03 ID must match a canonical fish: ' + id);
    assert.equal(image.imageStatus, 'needs_review', 'Freshwater batch 03 candidate must remain provisional: ' + id);
    assert.equal(image.imageMatchType, 'exact', 'Freshwater batch 03 candidate must retain exact-taxon target metadata: ' + id);
    assert.ok(image.imageTargetScientificName && image.imageUrl.startsWith('https://commons.wikimedia.org/wiki/Special:FilePath/'), 'Freshwater batch 03 candidate must use a recorded Commons file path: ' + id);
    assert.ok(image.imageSourceUrl && image.imageCredit && image.imageLicense, 'Freshwater batch 03 candidate must retain source, creator and licence: ' + id);
  }
  const festaeLookalike = imageCandidates['mesoheros-festae'];
  assert.equal(festaeLookalike.imageStatus, 'lookalike_pending_authorisation');
  assert.equal(festaeLookalike.imageMatchType, 'lookalike');
  assert.equal(festaeLookalike.imageTargetId, 'mesoheros-festae');
  assert.ok(festaeLookalike.imageUrl.startsWith('https://commons.wikimedia.org/wiki/Special:FilePath/'));
  assert.ok(festaeLookalike.imageSourceUrl && festaeLookalike.imageCredit && festaeLookalike.imageLicense);
  for (const [id, image] of matched.filter(([, image]) => image.imageStatus === 'needs_review')) {
    assert.ok(image.imageUrl && image.imageSourceUrl && image.imageCredit && image.imageLicense, 'Provisional image must retain attribution and licence for ' + id);
  }
  const brackish = entries.filter(entry => entry.water.split(', ').includes('Brackish'));
  const brackishCandidates = matched.filter(([id]) => brackish.some(entry => entry.id === id));
  assert.equal(brackish.length, 126, 'Brackish fish inventory must match the active canonical register');
  assert.equal(brackishCandidates.length, 68, 'Brackish image candidates must exclude legally removed fish and include only active brackish records');
  const firstBrackishPhotoBatch = ['brachygobius-doriae','gobioides-broussonnetii','monodactylus-sebae','scatophagus-argus','dichotomyctere-nigroviridis','monodactylus-argenteus','scatophagus-tetracanthus','zenarchopterus-dunckeri','lucania-parva','fundulus-heteroclitus','cyprinodon-variegatus','fundulus-grandis','terapon-jarbua'];
  for (const id of firstBrackishPhotoBatch) {
    const entry = brackish.find(item => item.id === id);
    const image = imageCandidates[id];
    assert.ok(entry, 'Brackish photo batch ID missing from canonical register: ' + id);
    assert.equal(image.imageStatus, 'needs_review', 'New brackish photo must remain provisional: ' + id);
    assert.ok(image.imageUrl && image.imageSourceUrl && image.imageCredit && image.imageLicense, 'New brackish photo must retain source and reuse metadata: ' + id);
  }
  assert.ok(app.includes('CC0 1\\.0') && !app.includes('CC0 1\\\\.0'), 'FishPhotoSlot licence matcher must use correctly escaped licence patterns');
  assert.match(app, /species identity and photo quality not yet confirmed/);
  assert.match(app, /No rights reserved/);
  assert.match(app, /reviewLabel && !compact/);
  assert.match(css, /\.fish-photo-slot-compact img\{[^}]*height:50px/);
});


test('Agassiz dwarf cichlid app entry uses its attributed exact-taxon image candidate', () => {
  const imageCandidates = JSON.parse(fs.readFileSync(path.join(root, 'src/data/research-image-candidates.json'), 'utf8'));
  const image = imageCandidates['apistogramma-agassizii'];
  assert.ok(image, 'Agassiz dwarf cichlid must have a dedicated image candidate');
  assert.equal(image.imageStatus, 'needs_review', 'Candidate must remain provisional until visual review');
  assert.equal(image.imageMatchType, 'exact');
  assert.equal(image.imageTargetScientificName, 'Apistogramma agassizii');
  assert.ok(image.imageUrl && image.imageSourceUrl && image.imageCredit && image.imageLicense);
  assert.match(app, /const agassizDwarfCichlidImage = researchImageCandidates\['apistogramma-agassizii'\]/);
  for (const field of ['imageUrl','imageSourceUrl','imageCredit','imageLicense','imageStatus','imageMatchType','imageTargetScientificName','imageReviewedAt','imageNotes']) {
    assert.ok(app.includes(field + ': agassizDwarfCichlidImage.' + field), 'App must use registry field ' + field);
  }
  assert.ok(!/imageUrl: '',\s*imageSourceUrl: '',\s*imageCredit: '',\s*imageLicense: '',\s*imageStatus: 'no_match_found'/.test(app), 'The app must not overwrite the existing attributed candidate with an empty image');
});

test('South African possession and cultivation exclusions stay out of the active catalogue', () => {
  const removedFishIds = [
    'syngnathus-scovelli','microphis-brachyurus','syngnathus-temminckii',
    'hippichthys-heptagonus','hippichthys-spicifer','syngnathus-watermeyeri',
    'hippocampus-capensis','hippichthys-penicillus','epinephelus-lanceolatus' ,'nothobranchius-rachovii'
  ];
  for (const id of removedFishIds) {
    assert.ok(!register.includes('`' + id + '`'), 'Protected fish remains in canonical register: ' + id);
    assert.ok(!catalogue.includes("'" + id + "':"), 'Protected fish alias remains in canonical catalogue: ' + id);
  }
  assert.ok(entries.some(entry => entry.id === 'lithognathus-lithognathus' && entry.name === 'White Steenbras'), 'White Steenbras remains active after its deletion from the 2007 national TOPS schedule');
  assert.doesNotMatch(legalExclusions, /White Steenbras[^\n]*\*\*NO\*\*/);
  assert.match(legalExclusions, /14 December 2007 amendment deleted it from the national TOPS schedule/);
  for (const [id, species] of [['amatolacypris-trevelyani','Amatolacypris trevelyani'],['sandelia-capensis','Sandelia capensis'],['galaxias-zebratus','Galaxias zebratus']]) {
    const start = researchCatalogue.indexOf('id: "' + id + '"');
    assert.ok(start >= 0, 'Missing permit-flagged research candidate: ' + species);
    const record = researchCatalogue.slice(start, start + 1600);
    assert.ok(record.includes('caution: "EASTERN CAPE — PERMIT REQUIRED: ' + species), 'Missing Eastern Cape permit note for ' + species);
  }
  for (const [id, species] of [['amatolacypris-trevelyani','Amatolacypris trevelyani'],['sandelia-capensis','Sandelia capensis'],['galaxias-zebratus','Galaxias zebratus']]) {
    const start = catalogueProfiles.indexOf("'" + id + "': {");
    assert.ok(start >= 0, 'Missing candidate profile for ' + species);
    assert.ok(catalogueProfiles.slice(start, start + 1400).includes('southAfricaStatus: "EASTERN CAPE — POSSESSION PERMIT REQUIRED: ' + species), 'Missing visible candidate legal status for ' + species);
  }
  assert.ok(catalogueProfiles.includes('...(entry.profile || {})'), 'Catalogue profile export must preserve species-specific legal notes instead of replacing them with blank profile data');
  for (const id of ['pseudocrenilabrus-philander','nothobranchius-rachovii']) {
    const start = researchCatalogue.indexOf('id: "' + id + '"');
    assert.ok(start >= 0, 'Missing Northern Cape Schedule 3 candidate: ' + id);
    assert.ok(researchCatalogue.slice(start, start + 1000).includes('NORTHERN CAPE — LIVE FISH POSSESSION PERMIT'), 'Missing Northern Cape possession permit note: ' + id);
  }
  assert.ok(researchCatalogue.includes('candidate.caution && /(EASTERN CAPE|NORTHERN CAPE|WESTERN CAPE|NEMBA)/i.test(candidate.caution) ? candidate.caution : \'\''), 'Fish candidate mapping must retain provincial and national legal cautions');
  assert.ok(researchCatalogue.includes('NORTHERN CAPE — LIVE FISH POSSESSION PERMIT REQUIRED: Section 43(1)'), 'Research-candidate fish must also receive the Northern Cape permit warning');
  assert.ok(researchCatalogue.includes('WESTERN CAPE — LIVE CARP TRADE/TRANSPORT RESTRICTION') && researchCatalogue.includes('NORTHERN CAPE — COMMON CARP: NO ordinary home possession'), 'Common carp must show Western Cape trade controls and the separate Northern Cape invasive-species prohibition');
  assert.ok(freshwaterBatch02.includes('NORTHERN CAPE — LIVE FISH POSSESSION PERMIT: Tilapia sparrmanii') && freshwaterBatch02.includes('Section 44 also requires a permit to buy or sell live Banded Tilapia') && freshwaterBatch02.includes('WESTERN CAPE — TRADE/TRANSPORT RESTRICTION'), 'Banded tilapia must show Northern Cape possession and buy/sell permits plus Western Cape trade restrictions');
  assert.ok(brackishBatch10.includes('NORTHERN CAPE — LIVE FISH POSSESSION PERMIT: Clinus spp.'), 'Clinus profile must show the Northern Cape permit requirement');
  assert.ok(entries.some(entry => entry.id === 'lithognathus-lithognathus' && entry.name === 'White Steenbras'), 'White Steenbras must remain in the active canonical inventory after the 2007 TOPS amendment correction');
  const imageCandidates = JSON.parse(fs.readFileSync(path.join(root, 'src/data/research-image-candidates.json'), 'utf8'));
  for (const id of removedFishIds) assert.equal(imageCandidates[id], undefined, 'Prohibited fish image candidate remains: ' + id);
  const researchFiles = [
    'src/data/brackish-fish-research-batch-09.ts',
    'src/data/brackish-fish-research-batch-10.ts',
    'src/data/brackish-fish-research-batch-11.ts',
    'src/data/brackish-fish-research-batch-12.ts',
    'src/data/brackish-fish-research-batch-13.ts',
    'src/data/brackish-fish-research-batch-14.ts',
    'src/data/brackish-fish-research-batch-15.ts',
    'src/data/brackish-fish-research-batch-18.ts',
    'src/data/freshwater-fish-research-batch-02.ts',
    'src/data/fish-research-profiles.ts',
    'src/data/catalogue-profiles.ts'
  ].map(file => fs.readFileSync(path.join(root, file), 'utf8')).join('\n');
  for (const id of removedFishIds) assert.ok(!researchFiles.includes("'" + id + "':"), 'Protected fish profile remains: ' + id);
  assert.ok(!researchCatalogue.includes('"id":"cherax-cainii"'), 'Permit-required Smooth Marron remains in research candidates');
  const nembaList9Taxa = [
    'Aedes albopictus','Aplexa marmorata','Astacus leptodactylus','Cherax destructor',
    'Cherax quadricarinatus','Cherax cainii','Cherax tenuimanus','Lymnaea columella',
    'Orconectes limosus','Orconectes rusticus','Pacifastacus leniusculus','Tarebia granifera'
  ];
  for (const taxon of nembaList9Taxa) {
    assert.ok(!researchCatalogue.toLowerCase().includes(taxon.toLowerCase()), 'NEMBA List 9 taxon must remain excluded from active aquarium research candidates: ' + taxon);
  }
  assert.match(researchCatalogue, /\.filter\(candidate => candidate\.id !== 'cambarellus-diminutus'\)/, 'Unverified alien freshwater crayfish must be filtered out of active candidates until NEMBA section 65 exemption or permit is evidenced');
  const excludedPlantIds = [
    'azolla-caroliniana','azolla-filiculoides','azolla-mexicana','azolla-pinnata',
    'salvinia-cucullata-var','salvinia-minima','salvinia-rotundifolia',
    'cabomba-caroliniana','egeria-densa','eichhornia-crassipes','elodea-canadensis',
    'helanthium-tenellum','hydrilla-verticillata','myriophyllum-aquaticum','myriophyllum-spicatum',
    'nuphar-lutea','nymphaea-mexicana','nymphoides-peltata','pistia-stratiotes',
    'pontederia-cordata','sagittaria-platyphylla'
  ];
  for (const id of excludedPlantIds) assert.ok(catalogue.includes("'" + id + "',"), 'Restricted or unresolved aquatic plant not excluded: ' + id);
  const plantSource = fs.readFileSync(path.join(root, 'src/data/plant-catalogue.ts'), 'utf8');
  for (const id of ['salvinia-auriculata','salvinia-natans','salvinia-cucullata','salvinia-oblongifolia','salvinia-molesta']) {

    const start = plantSource.indexOf('"id":"' + id + '"');
    assert.ok(start >= 0, 'Provincial permit-only plant should remain in the source catalogue: ' + id);
    const end = plantSource.indexOf('),', start);
    assert.match(plantSource.slice(start, end), /EASTERN CAPE — PROHIBITED/, 'Eastern Cape Schedule 5 prohibition missing: ' + id);
    assert.match(plantSource.slice(start, end), /regulatoryFlag.*PROHIBITED/, 'Prohibited Salvinia must carry a legal-review flag: ' + id);
    assert.ok(!catalogue.includes("'" + id + "',"), 'Provincial Salvinia should remain in source data and be hidden by its legal-review status: ' + id);
    assert.ok(catalogue.includes("status: legalHold ? 'legal-review' : permitOnlyPlant ? 'research-preview' : 'research-preview'"), 'Prohibition must take precedence over a permit-only preview: ' + id);
  }
  const earedSalviniaStart = plantSource.indexOf('\"id\":\"salvinia-auriculata\"');
  const earedSalviniaEnd = plantSource.indexOf('),', earedSalviniaStart);
  assert.ok(plantSource.slice(earedSalviniaStart, earedSalviniaEnd).includes('Salvinia rotundifolia'), 'Salvinia rotundifolia must be searchable as an alias of Salvinia auriculata');
  const cuppedSalviniaStart = plantSource.indexOf('\"id\":\"salvinia-cucullata\"');
  const cuppedSalviniaEnd = plantSource.indexOf('),', cuppedSalviniaStart);
  assert.ok(plantSource.slice(cuppedSalviniaStart, cuppedSalviniaEnd).includes('Cupped Salvinia form'), 'Variant name must be merged as an alias of canonical Salvinia cucullata');
  for (const id of ['myriophyllum-mattogrossense','myriophyllum-tuberculatum','myriophyllum-mattogrossense-red','myriophyllum-propinquum','myriophyllum-heterophyllum','myriophyllum-verticillatum','myriophyllum-alterniflorum','myriophyllum-brasiliense']) {
    const start = plantSource.indexOf('"id":"' + id + '"');
    assert.ok(start >= 0, 'Eastern Cape permit-only Myriophyllum should remain in the source catalogue: ' + id);
    const end = plantSource.indexOf('),', start);
    assert.match(plantSource.slice(start, end), /EASTERN CAPE — PROHIBITED/, 'Eastern Cape Schedule 5 prohibition missing: ' + id);
    assert.match(plantSource.slice(start, end), /regulatoryFlag.*PROHIBITED/, 'Prohibited Myriophyllum must carry a legal-review flag: ' + id);
    assert.ok(!catalogue.includes("'" + id + "',"), 'Provincial Myriophyllum should remain in source data and be hidden by its legal-review status: ' + id);
  }
  assert.ok(researchCatalogue.includes('const northernCapeInvertebrateNote = /NORTHERN CAPE/i.test(existingCaution)'), 'Northern Cape captivity permit note must be generated for aquarium invertebrates');
  assert.ok(researchCatalogue.includes('Section 17(1) requires a permit to keep a wild animal in captivity'), 'Northern Cape section 17 invertebrate captivity permit must be stated');

  const northernCapeNoxiousPlantIds = ["azolla-filiculoides","egeria-densa","eichhornia-crassipes","elodea-canadensis","myriophyllum-aquaticum","myriophyllum-spicatum","pistia-stratiotes","salvinia-auriculata","salvinia-cucullata","salvinia-cucullata-var","salvinia-minima","salvinia-molesta","salvinia-natans","salvinia-oblongifolia","salvinia-rotundifolia"];
  for (const id of northernCapeNoxiousPlantIds) {
    const start = plantSource.indexOf('"id":"' + id + '"');
    const end = plantSource.indexOf('),', start);
    assert.ok(start >= 0 && end > start, 'Northern Cape noxious aquatic plant source record missing: ' + id);
    const record = plantSource.slice(start, end);
    assert.match(record, /NORTHERN CAPE — PROHIBITED/, 'Northern Cape section 48 prohibition missing: ' + id);
    assert.match(record, /regulatoryFlag.*PROHIBITED/, 'Northern Cape prohibited plant must carry a legal-review flag: ' + id);
  }

  assert.ok(researchCatalogue.includes('EASTERN CAPE AND WESTERN CAPE — HOME KEEPING: PERMIT NEEDED'), 'Eastern Cape / Western Cape invertebrate captivity permit must be stated');
  assert.ok(researchCatalogue.includes('KWAZULU-NATAL — EXOTIC INVERTEBRATES: PERMIT REQUIRED'), 'KwaZulu-Natal exotic invertebrate import permit must be stated');
  assert.ok(researchCatalogue.includes('MPUMALANGA — EXOTIC CRUSTACEANS: NOT CHECKED YET'), 'Mpumalanga Schedule 6 / section 34 interpretation uncertainty must be stated');
  assert.ok(researchCatalogue.includes('section 1 defines as a live vertebrate excluding fish'), 'Mpumalanga exotic-animal definition conflict must be stated');
  assert.ok(researchCatalogue.includes('GAUTENG AND NORTH WEST — Sections 44–45'), 'Gauteng / North West invertebrate schedule scope must be stated');

  const provincialPlantNotes = [
    ['azolla-caroliniana', /FREE STATE, GAUTENG, NORTH WEST, MPUMALANGA AND LIMPOPO/],
    ['egeria-densa', /FREE STATE, GAUTENG, NORTH WEST, MPUMALANGA AND LIMPOPO/],
    ['eichhornia-crassipes', /EASTERN CAPE, WESTERN CAPE AND NORTHERN CAPE/],
    ['myriophyllum-aquaticum', /GAUTENG, NORTH WEST, MPUMALANGA AND LIMPOPO/],
    ['myriophyllum-spicatum', /FREE STATE — PERMIT REQUIRED/],
    ['pistia-stratiotes', /FREE STATE, GAUTENG, NORTH WEST, MPUMALANGA AND LIMPOPO/],
    ['salvinia-molesta', /GAUTENG, NORTH WEST, MPUMALANGA AND LIMPOPO/],
    ['salvinia-auriculata', /FREE STATE — PERMIT REQUIRED/]
  ];
  for (const [id, pattern] of provincialPlantNotes) {
    const start = plantSource.indexOf('{"id":"' + id + '"');
    const end = plantSource.indexOf('),', start);
    assert.ok(start >= 0 && end > start, 'Provincial aquatic plant record missing: ' + id);
    assert.match(plantSource.slice(start, end), pattern, 'Province-specific aquatic-plant legal note missing: ' + id);
  }

  assert.ok(researchCatalogue.includes('EKURHULENI (INCLUDING GERMISTON) — HOME KEEPING: NOT CHECKED YET'), 'Ekurhuleni municipal uncertainty must be shown for aquarium invertebrates');

  for (const id of ['galaxias-zebratus', 'sandelia-capensis']) {
    const start = catalogueProfiles.indexOf("'" + id + "': {");
    const end = catalogueProfiles.indexOf("\n  '", start + 5);
    assert.ok(start >= 0 && end > start, 'Northern Cape protected fish profile missing: ' + id);
    const chunk = catalogueProfiles.slice(start, end);
    assert.ok(chunk.includes('NORTHERN CAPE — SPECIALLY PROTECTED FISH'));
    assert.ok(chunk.includes('Section 32 requires a permit to keep, possess, import, export, transport, breed or trade'));
  }
  for (const id of ['sandelia-capensis', 'sandelia-bainsii']) {
    const start = researchCatalogue.indexOf('id: "' + id + '"');
    const end = researchCatalogue.indexOf('\n},', start);
    assert.ok(start >= 0 && end > start, 'Northern Cape protected fish candidate missing: ' + id);
    const chunk = researchCatalogue.slice(start, end);
    assert.ok(chunk.includes('NORTHERN CAPE — SPECIALLY PROTECTED FISH'));
    assert.ok(chunk.includes('Section 32 requires a permit to keep, possess, import, export, transport, breed or trade'));
  }

  const mpumalangaSchedule10PlantIds = [
    'azolla-filiculoides','azolla-pinnata','azolla-mexicana','azolla-caroliniana',
    'egeria-densa','myriophyllum-aquaticum','salvinia-molesta','pistia-stratiotes','eichhornia-crassipes'
  ];
  for (const id of mpumalangaSchedule10PlantIds) {
    const start = plantSource.indexOf('makePlant({"id":"' + id + '"');
    const end = plantSource.indexOf('\n  makePlant({', start + 1);
    assert.ok(start >= 0 && end > start, 'Mpumalanga Schedule 10 plant source record missing: ' + id);
    const record = plantSource.slice(start, end);
    assert.match(record, /MPUMALANGA — PERMIT NEEDED: Schedule 10/);
    assert.match(record, /Section 68\(1\) requires a permit to possess/);
  }

  assert.ok(catalogue.includes('const ekurhuleniMunicipalFishNote ='), 'Ekurhuleni municipal aquarium-fish warning must be defined');
  assert.match(catalogue, /const legalNoteText = \[[^\]]*ekurhuleniMunicipalFishNote/s, 'Ekurhuleni municipal warning must be included in every fish legal profile');
  assert.ok(catalogue.includes('EKURHULENI (INCLUDING GERMISTON) — HOME KEEPING: NOT CHECKED YET'));
  assert.ok(catalogue.includes('0303C_KeepingLivestock.pdf') && catalogue.includes('01_PublicHealth.pdf'), 'Both Ekurhuleni municipal sources must accompany the warning');
  assert.ok(legalExclusions.includes("The fish profile's regional legal notice now carries an Ekurhuleni-specific **NOT CHECKED YET** warning"), 'The legal register must match the fish-profile implementation');

  const caraCategory1PlantIds = ["azolla-filiculoides","egeria-densa","eichhornia-crassipes","elodea-canadensis","myriophyllum-aquaticum","myriophyllum-spicatum","pistia-stratiotes","salvinia-minima","salvinia-natans","salvinia-molesta","salvinia-cucullata","salvinia-auriculata","salvinia-oblongifolia","salvinia-rotundifolia","salvinia-cucullata-var"];
  for (const id of caraCategory1PlantIds) {
    const start = plantSource.indexOf('makePlant({"id":"' + id + '"');
    const end = plantSource.indexOf('\n  makePlant({', start + 1);
    assert.ok(start >= 0 && end > start, 'CARA Category 1 plant record missing: ' + id);
    const record = plantSource.slice(start, end);
    assert.match(record, /NATIONAL — CARA CATEGORY 1/);
    assert.match(record, /Regulation 15A\(3\) prohibits establishing, planting, maintaining, multiplying, propagating, importing, selling or acquiring/);
    assert.match(record, /CLOSED-AQUARIUM HOME KEEPING: NOT CHECKED YET/);
    assert.ok(!catalogue.includes("'" + id + "',"), 'CARA Category 1 plant must remain hidden from ordinary recommendations: ' + id);
  }
  const caraCategory3Start = plantSource.indexOf('makePlant({"id":"pontederia-cordata"');
  const caraCategory3End = plantSource.indexOf('\n  makePlant({', caraCategory3Start + 1);
  assert.ok(caraCategory3Start >= 0 && caraCategory3End > caraCategory3Start, 'CARA Category 3 plant record missing');
  const caraCategory3Record = plantSource.slice(caraCategory3Start, caraCategory3End);
  assert.match(caraCategory3Record, /NATIONAL — CARA CATEGORY 3/);
  assert.match(caraCategory3Record, /Regulation 15C\(4\) separately prohibits planting/);
  assert.match(caraCategory3Record, /CLOSED-AQUARIUM HOME KEEPING: NOT CHECKED YET/);
  assert.ok(!catalogue.includes("'pontederia-cordata',"), 'CARA Category 3 plant must remain hidden from ordinary recommendations');

  const nembaCategory1aPlantIds = ["cabomba-caroliniana","hydrilla-verticillata","nuphar-lutea","nymphoides-peltata","sagittaria-platyphylla"];
  const nembaCategory1bPlantIds = ["azolla-filiculoides","azolla-mexicana","egeria-densa","eichhornia-crassipes","elodea-canadensis","myriophyllum-aquaticum","myriophyllum-spicatum","nymphaea-mexicana","pistia-stratiotes","pontederia-cordata","salvinia-minima","helanthium-tenellum"];
  for (const id of nembaCategory1aPlantIds) {
    const start = plantSource.indexOf('makePlant({"id":"' + id + '"');
    const end = plantSource.indexOf('\n  makePlant({', start + 1);
    assert.ok(start >= 0 && end > start, 'NEMBA Category 1a plant record missing: ' + id);
    const record = plantSource.slice(start, end);
    assert.match(record, /NATIONAL — NEMBA 2020 LIST 1 CATEGORY 1a/);
    assert.match(record, /Regulation 2 requires the person in control to immediately combat or eradicate/);
    assert.ok(catalogue.includes("'" + id + "',"), 'NEMBA Category 1a plant must remain excluded: ' + id);
  }
  for (const id of nembaCategory1bPlantIds) {
    const isHelanthium = id === 'helanthium-tenellum';
    const start = isHelanthium ? plantSource.indexOf("id: 'helanthium-tenellum'") : plantSource.indexOf('makePlant({"id":"' + id + '"');
    const end = plantSource.indexOf(isHelanthium ? '\n  {' : '\n  makePlant({', start + 1);
    assert.ok(start >= 0 && end > start, 'NEMBA Category 1b plant record missing: ' + id);
    const record = plantSource.slice(start, end);
    assert.match(record, /NATIONAL — NEMBA 2020 LIST 1 CATEGORY 1b/);
    assert.match(record, /Notice 1 exempts possession as a restricted activity/);
    assert.match(record, /Regulation 7 requires prevention of escape and spread/);
    assert.ok(catalogue.includes("'" + id + "',"), 'NEMBA Category 1b plant must remain excluded: ' + id);
  }
  const cabombaStart = plantSource.indexOf('makePlant({"id":"cabomba-caroliniana"');
  const cabombaEnd = plantSource.indexOf('\n  makePlant({', cabombaStart + 1);
  const cabombaRecord = plantSource.slice(cabombaStart, cabombaEnd);
  assert.doesNotMatch(cabombaRecord, /Northern Cape under section 48[^"]*CARA Table 3/);
  assert.match(cabombaRecord, /No matching CARA Regulation 15 Table 3 entry was found/);
  const azollaPinnataStart = plantSource.indexOf('makePlant({"id":"azolla-pinnata"');
  const azollaPinnataEnd = plantSource.indexOf('\n  makePlant({', azollaPinnataStart + 1);
  assert.match(plantSource.slice(azollaPinnataStart, azollaPinnataEnd), /NEMBA 2020 List 1 names Azolla pinnata subsp\. asiatica/);
  const helanthiumStart = plantSource.indexOf("id: 'helanthium-tenellum'");
  const helanthiumEnd = plantSource.indexOf('\n  {', helanthiumStart + 1);
  assert.match(plantSource.slice(helanthiumStart, helanthiumEnd), /NATIONAL — NEMBA 2020 LIST 1 CATEGORY 1b/);
  assert.match(plantSource.slice(helanthiumStart, helanthiumEnd), /Kew POWO confirms Echinodorus tenellus is a synonym/);
  assert.match(plantSource.slice(helanthiumStart, helanthiumEnd), /NEMBA 2020 List 1 Category 1b — confirmed taxonomic match/);
  assert.doesNotMatch(plantSource.slice(helanthiumStart, helanthiumEnd), /Potential match to Echinodorus tenellus/);

});

test('Every pleco public common name retains its primary L-number or LDA-number', () => {
  const register = fs.readFileSync(path.join(root, 'docs/FISH_PROFILE_CLEARANCE_REGISTER_2026-12-26.md'), 'utf8');
  const inventoryStart = register.indexOf('## Complete fish inventory');
  const inventoryEnd = register.indexOf('## Verification status', inventoryStart);
  assert.ok(inventoryStart >= 0 && inventoryEnd > inventoryStart, 'Canonical fish inventory section must exist');
  const tick = String.fromCharCode(96);
  const lines = register.slice(inventoryStart, inventoryEnd).split(/\r?\n/);
  const plecos = lines.flatMap(line => {
    if (!line.includes('Plecos & suckermouth catfish')) return [];
    const nameMatch = line.match(/^- \*\*(.+?)\*\*/);
    const idEnd = line.lastIndexOf(tick);
    const idStart = line.lastIndexOf(tick, idEnd - 1);
    return nameMatch && idStart >= 0 ? [{ name: nameMatch[1], id: line.slice(idStart + 1, idEnd) }] : [];
  });
  assert.ok(plecos.length > 500, 'Pleco audit must cover the complete active inventory');
  for (const entry of plecos) {
    const code = entry.id.match(/(?:^|-)l(da)?(\d+)([a-z])?(?:-([a-z]))?$/i);
    if (!code) continue; // Formal species records without an L/LDA allocation keep their normal name.
    const expected = (code[1] ? 'LDA' : 'L') + code[2] + (code[3] || code[4] || '');
    assert.ok(entry.name.toLowerCase().includes(expected.toLowerCase()), entry.id + ' must retain ' + expected + ' in its public name');
  }
  const requiredNames = [
    'Leaf Stream Pleco (L439)',
    'Jauperi Stream Pleco (L491)',
    'Villavicencio III Rubbernose Pleco (L446)',
    'Rio Meta Rubbernose Pleco (L447)',
    'Unplaced Hypostominae (LDA50)',
  ];
  for (const name of requiredNames) assert.ok(plecos.some(entry => entry.name === name), 'Missing corrected pleco title: ' + name);
  assert.equal(new Set(plecos.map(entry => entry.name)).size, plecos.length, 'Pleco public common names must be unique');
});
