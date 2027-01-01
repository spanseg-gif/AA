const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = process.cwd();
const register = fs.readFileSync(path.join(root, 'docs/FISH_PROFILE_CLEARANCE_REGISTER_2026-12-26.md'), 'utf8');
const catalogue = fs.readFileSync(path.join(root, 'src/data/aquarium-catalog.ts'), 'utf8');
const app = fs.readFileSync(path.join(root, 'src/App.tsx'), 'utf8');
const imageCandidates = JSON.parse(fs.readFileSync(path.join(root, 'src/data/research-image-candidates.json'), 'utf8'));
const brackishProfiles = fs.readFileSync(path.join(root, 'src/data/brackish-fish-research-batch-04.ts'), 'utf8');
const brackishBatch14 = fs.readFileSync(path.join(root, 'src/data/brackish-fish-research-batch-14.ts'), 'utf8');
const marineBatch02 = fs.readFileSync(path.join(root, 'src/data/marine-fish-research-batch-02.ts'), 'utf8');
const profileAggregator = fs.readFileSync(path.join(root, 'src/data/fish-research-profiles.ts'), 'utf8');
const catalogueResearch = fs.readFileSync(path.join(root, 'src/data/catalogue-research.ts'), 'utf8');
const plantCatalogue = fs.readFileSync(path.join(root, 'src/data/plant-catalogue.ts'), 'utf8');
const freshwaterFishBatch84 = fs.readFileSync(path.join(root, 'src/data/freshwater-fish-research-candidates-84.ts'), 'utf8');
const freshwaterFishBatch90 = fs.readFileSync(path.join(root, 'src/data/freshwater-fish-research-candidates-90.ts'), 'utf8');
const freshwaterFishBatch91 = fs.readFileSync(path.join(root, 'src/data/freshwater-fish-research-candidates-91.ts'), 'utf8');
const freshwaterFishBatch92 = fs.readFileSync(path.join(root, 'src/data/freshwater-fish-research-candidates-92.ts'), 'utf8');
const freshwaterFishBatch93 = fs.readFileSync(path.join(root, 'src/data/freshwater-fish-research-candidates-93.ts'), 'utf8');
const taxonomy = fs.readFileSync(path.join(root, 'src/domain/taxonomy.ts'), 'utf8');
const legalExclusions = fs.readFileSync(path.join(root, 'docs/SA_AQUARIUM_LEGAL_EXCLUSIONS.md'), 'utf8');
const marineQueue = fs.readFileSync(path.join(root, 'research/catalogue/marine-crustaceans-queue.md'), 'utf8');
const marineBatch05 = fs.readFileSync(path.join(root, 'research/catalogue/marine-crustaceans-batch-05.md'), 'utf8');
const marineBatch06 = fs.readFileSync(path.join(root, 'research/catalogue/marine-crustaceans-batch-06.md'), 'utf8');
const freshwaterCrayfishReview = fs.readFileSync(path.join(root, 'research/catalogue/freshwater-crustacean-review-01.md'), 'utf8');
const start = register.indexOf('## Complete fish inventory');
const end = register.indexOf('## Verification status', start);
assert.ok(start >= 0 && end > start, 'Canonical fish inventory boundaries must exist');
const section = register.slice(start, end);
const pattern = /^- \*\*(.+?)\*\* — \*(.+?)\* · (.+?) · (Freshwater(?:, Brackish)?(?:, Marine)?|Brackish(?:, Marine)?|Marine|Water type to confirm) · \`([^\`]+)\`$/gm;
const entries = [...section.matchAll(pattern)].map(match => ({
  name: match[1],
  group: match[3],
  water: match[4],
  id: match[5],
  waterTypes: match[4] === 'Water type to confirm' ? [] : match[4].split(', '),
}));

test('all 929 canonical fish have one unique ID and a recorded water allocation', () => {
  assert.equal(entries.length, 929);
  assert.equal(new Set(entries.map(entry => entry.id)).size, 929);
  assert.equal(entries.filter(entry => entry.waterTypes.length === 0).length, 0);
  assert.equal(entries.filter(entry => entry.water === 'Water type to confirm').length, 0);
  assert.match(catalogue, /waterTypes: entry\.waterTypes/);
  assert.match(catalogue, /waterTypeAssignmentPending = entry\.waterTypes\.length === 0 \|\| REGISTERED_FISH_WATER_TYPE_PENDING\.has\(entry\.id\)/);
});

test('current overlapping water-type totals reconcile to the 929-fish inventory', () => {
  const count = type => entries.filter(entry => entry.waterTypes.includes(type)).length;
  assert.equal(count('Freshwater'), 858);
  assert.equal(count('Brackish'), 127);
  assert.equal(count('Marine'), 103);
  const memberships = entries.reduce((sum, entry) => sum + entry.waterTypes.length, 0);
  assert.equal(memberships, 1088);
  assert.ok(memberships > entries.length, 'Overlapping habitat assignments must not be summed as unique fish');
});

test('allocation combinations include 29 marine-only fish after Marine Batch 02', () => {
  const count = value => entries.filter(entry => entry.water === value).length;
  assert.equal(count('Freshwater'), 773);
  assert.equal(count('Brackish'), 9);
  assert.equal(count('Marine'), 29);
  assert.equal(count('Freshwater, Brackish'), 44);
  assert.equal(count('Freshwater, Marine'), 0);
  assert.equal(count('Brackish, Marine'), 33);
  assert.equal(count('Freshwater, Brackish, Marine'), 41);
  assert.equal(entries.filter(entry => entry.waterTypes.includes('Marine') && !entry.waterTypes.includes('Brackish')).length, 29);
  const marineOnlyIds = ['blue-green-chromis','pterapogon-kauderni','sphaeramia-nematoptera','gramma-loreto','nemateleotris-magnifica','cryptocentrus-cinctus','zebrasoma-flavescens','paracanthurus-hepatus','salarias-fasciatus','ecsenius-bicolor','pseudocheilinus-hexataenia','siganus-vulpinus','centropyge-bispinosa','ptereleotris-zebra','synchiropus-splendidus','amphiprion-ocellaris','amphiprion-percula','amphiprion-frenatus','chrysiptera-cyanea','dascyllus-aruanus','chrysiptera-parasema','centropyge-loriculus','pomacanthus-imperator','chaetodon-lunula','pseudanthias-squamipinnis','neocirrhites-armatus','halichoeres-chrysus','canthigaster-valentini','zebrasoma-xanthurum'];
  for (const id of marineOnlyIds) assert.equal(entries.find(entry => entry.id === id)?.water, 'Marine', id + ' must remain marine-only');
});


test('Freshwater research batches 84, 87 and 88 are registered once as Freshwater candidates', () => {
  const ids = [
    'paracheirodon-axelrodi','trigonostigma-heteromorpha','hyphessobrycon-amandae','trichogaster-chuna','trichopodus-leerii',
    'boraras-brigittae','danio-albolineatus','danio-margaritatus','tanichthys-albonubes','trichopsis-pumila','cleithracara-maronii'
  ];
  for (const id of ids) {
    assert.equal(entries.filter(entry => entry.id === id).length, 1, id + ' must have exactly one canonical fish row');
    assert.equal(entries.find(entry => entry.id === id).water, 'Freshwater', id + ' must be Freshwater-only');
  }
  for (const id of ids.slice(5)) {
    assert.ok(catalogueResearch.includes("id: '" + id + "'"), id + ' must have an applied research candidate record');
  }
  for (const id of ids.slice(0, 5)) {
    assert.ok(freshwaterFishBatch84.includes("id:'" + id + "'"), id + ' must have a Batch 84 research candidate record');
  }
  assert.match(freshwaterFishBatch84, /List 7/);
  assert.match(freshwaterFishBatch84, /Notice 2/);
});


test('Freshwater Gold Ring Danio batch 90 is one screened Freshwater research candidate', () => {
  const id = 'danio-tinwini';
  assert.equal(entries.filter(entry => entry.id === id).length, 1, 'Gold Ring Danio must have exactly one canonical fish row');
  assert.equal(entries.find(entry => entry.id === id).water, 'Freshwater', 'Gold Ring Danio must be Freshwater-only');
  assert.ok(freshwaterFishBatch90.includes("id: '" + id + "'"), 'Batch 90 source record must be present');
  assert.ok(catalogueResearch.includes("FRESHWATER_FISH_RESEARCH_CANDIDATES_90"), 'Batch 90 must be connected to the active research-candidate read model');
  assert.match(freshwaterFishBatch90, /NEMBA 2020 List 7/);
  assert.match(freshwaterFishBatch90, /TOPS schedule \(2007/);
  assert.match(freshwaterFishBatch90, /NOT YET CHECKED/);
});


test('Freshwater Glowlight Danio batch 91 is one screened Freshwater research candidate', () => {
  const id = 'danio-choprae';
  assert.equal(entries.filter(entry => entry.id === id).length, 1, 'Glowlight Danio must have exactly one canonical fish row');
  assert.equal(entries.find(entry => entry.id === id).water, 'Freshwater', 'Glowlight Danio must be Freshwater-only');
  assert.ok(freshwaterFishBatch91.includes("id: '" + id + "'"), 'Batch 91 source record must be present');
  assert.ok(catalogueResearch.includes("FRESHWATER_FISH_RESEARCH_CANDIDATES_91"), 'Batch 91 must be connected to the active research-candidate read model');
  assert.match(freshwaterFishBatch91, /NEMBA 2020 List 7/);
  assert.match(freshwaterFishBatch91, /TOPS list \(Government Notice R\.151 of 2007/);
  assert.match(freshwaterFishBatch91, /NOT YET CHECKED/);
  assert.doesNotMatch(legalExclusions, /danio-choprae|Danio choprae/i);
});

 test('Freshwater Batch 91 contains 15 unique Freshwater-only screened fish', () => {
  const ids = ["danio-choprae","trichopodus-trichopterus","mikrogeophagus-altispinosus","apistogramma-cacatuoides","symphysodon-aequifasciatus","labidochromis-caeruleus","sciaenochromis-fryeri","chindongo-demasoni","maylandia-estherae","julidochromis-transcriptus","neolamprologus-multifasciatus","aplocheilus-lineatus","pethia-padamya","oliotius-oligolepis","erythrinus-erythrinus"];
  assert.equal(ids.length, 15);
  for (const id of ids) {
    assert.equal(entries.filter(entry => entry.id === id).length, 1, id + ' must have one canonical fish row');
    assert.equal(entries.find(entry => entry.id === id).water, 'Freshwater', id + ' must be Freshwater-only');
    assert.equal((freshwaterFishBatch91.match(new RegExp("id: '" + id + "'", 'g')) || []).length, 1, id + ' must have one source candidate');
  }
  assert.match(freshwaterFishBatch91, /NEMBA 2020 List 7/);
  assert.match(freshwaterFishBatch91, /TOPS schedule \(2007/);
  assert.match(freshwaterFishBatch91, /NOT YET CHECKED/);
});


test('Freshwater Green Neon Tetra batch 92 is one screened Freshwater research candidate', () => {
  const id = 'paracheirodon-simulans';
  assert.equal(entries.filter(entry => entry.id === id).length, 1, 'Green Neon Tetra must have exactly one canonical fish row');
  assert.equal(entries.find(entry => entry.id === id).water, 'Freshwater', 'Green Neon Tetra must be Freshwater-only');
  assert.ok(freshwaterFishBatch92.includes("id: '" + id + "'"), 'Batch 92 source record must be present');
  assert.ok(catalogueResearch.includes("FRESHWATER_FISH_RESEARCH_CANDIDATES_92"), 'Batch 92 must be connected to the active research-candidate read model');
  assert.match(freshwaterFishBatch92, /NEMBA 2020 List 7/);
  assert.match(freshwaterFishBatch92, /TOPS list \(Government Notice R\.151 of 2007/);
  assert.match(freshwaterFishBatch92, /wild-caught/);
  assert.match(freshwaterFishBatch92, /NOT YET CHECKED/);
  assert.doesNotMatch(legalExclusions, /paracheirodon-simulans|Paracheirodon simulans/i);
});

test('Brackish Batch 14 researches nine unique identities, enriches four existing records and assigns attributed image candidates', () => {
  const ids = ['catathyridium-jenynsii','cyclopsetta-sp-colombia','datnioides-campbelli','datnioides-microlepis','datnioides-undecimradiatus','megalops-atlanticus','omobranchus-zebra','platycephalus-indicus','gymnothorax-polyuranodon'];
  for (const id of ids) {
    assert.equal(entries.filter(entry => entry.id === id).length, 1, id + ' must have exactly one canonical identity');
    assert.ok(brackishBatch14.includes("'" + id + "': profile({"), id + ' must have a connected research profile');
    const image = imageCandidates[id];
    assert.ok(image && image.imageUrl && image.imageSourceUrl && image.imageCredit && image.imageLicense, id + ' must have an attributed image candidate');
    assert.equal(image.imageTargetId, id);
  }
  for (const id of ['cyclopsetta-sp-colombia','omobranchus-zebra']) {
    assert.equal(imageCandidates[id].imageMatchType, 'lookalike', id + ' must be visibly labelled as a lookalike');
    assert.equal(imageCandidates[id].imageStatus, 'lookalike_pending_authorisation');
  }
  assert.equal(imageCandidates['gymnothorax-polyuranodon'].imageMatchType, 'exact', 'owner-uploaded Moray image is an exact match');
  assert.equal(imageCandidates['gymnothorax-polyuranodon'].imageStatus, 'generated_ai_user_confirmed_exact', 'owner-confirmed Moray image must not remain provisional');
  assert.equal(entries.find(entry => entry.id === 'catathyridium-jenynsii').water, 'Freshwater');
  assert.equal(entries.find(entry => entry.id === 'datnioides-undecimradiatus').water, 'Freshwater');
  assert.equal(entries.find(entry => entry.id === 'gymnothorax-polyuranodon').water, 'Freshwater, Brackish');
  assert.ok(profileAggregator.includes("import { BRACKISH_FISH_RESEARCH_BATCH_14 }"), 'Batch 14 must be connected to the shared research profile map');
});


test('Marine Batch 02 adds 15 unique screened identities with connected incomplete profiles', () => {
  const ids = ['amphiprion-ocellaris','amphiprion-percula','amphiprion-frenatus','chrysiptera-cyanea','dascyllus-aruanus','chrysiptera-parasema','centropyge-loriculus','pomacanthus-imperator','chelmon-rostratus','chaetodon-lunula','pseudanthias-squamipinnis','neocirrhites-armatus','halichoeres-chrysus','canthigaster-valentini','zebrasoma-xanthurum'];
  for (const id of ids) {
    assert.equal(entries.filter(entry => entry.id === id).length, 1, id + ' must have one canonical row');
    assert.ok(marineBatch02.includes("'" + id + "': (() => {"), id + ' must have a research profile');
    assert.match(marineBatch02, /NOT YET CHECKED/);
  }
  assert.ok(catalogue.includes("import { MARINE_FISH_RESEARCH_BATCH_02 }"), 'Marine Batch 02 must be imported by the canonical catalogue');
  assert.ok(catalogue.includes('MARINE_FISH_RESEARCH_BATCH_02);'), 'Marine Batch 02 must be merged into the catalogue profile map');
  assert.equal(entries.find(entry => entry.id === 'chelmon-rostratus')?.water, 'Brackish, Marine', 'Copperband retains documented brackish habitat as well as marine');
  assert.equal(entries.find(entry => entry.id === 'pomacanthus-imperator')?.water, 'Marine');
});


test('Marine crustacean batch 03 has ten unique screened identities connected to the Marine Water browse view', () => {
  const ids = [
    'calcinus-elegans','enoplometopus-debelius','enoplometopus-occidentalis','lysmata-grabhami',
    'lysmata-kuekenthali','ancylomenes-pedersoni','hymenocera-picta','rhynchocinetes-durbanensis',
    'saron-marmoratus','stenopus-tenuirostris'
  ];
  const overlayStart = catalogueResearch.indexOf('const MARINE_CRUSTACEAN_RESEARCH_NOTES');
  assert.ok(overlayStart >= 0, 'Marine crustacean research notes must be connected to catalogue candidates');
  for (const id of ids) {
    assert.equal((catalogueResearch.match(new RegExp("id: '" + id + "'", 'g')) || []).length, 1, id + ' must have one candidate identity');
    const recordStart = catalogueResearch.indexOf("id: '" + id + "'");
    const recordEnd = catalogueResearch.indexOf("status: 'Research candidate", recordStart);
    const record = catalogueResearch.slice(recordStart, recordEnd);
    assert.match(record, /category: 'Crustaceans'/, id + ' must remain in the crustacean category');
    assert.match(record, /waterTypes: \['Marine'\]/, id + ' must be assigned to Marine Water');
    const notesStart = catalogueResearch.indexOf("'" + id + "': {", overlayStart);
    assert.ok(notesStart > overlayStart, id + ' must have individual research notes');
    const notesEnd = catalogueResearch.indexOf('\n  },', notesStart);
    assert.match(catalogueResearch.slice(notesStart, notesEnd), /researchNotes:/, id + ' must expose its research notes');
  }
  for (const group of ['Pistol shrimp','Reef lobsters','Mantis shrimp','Marine crabs','Hermit crabs','Cleaner shrimp','Other marine shrimp']) {
    assert.ok(taxonomy.includes("'" + group + "'"), group + ' must be a visible Marine Water subcategory');
  }
  assert.match(app, /currentCategory\.id === 'crustaceans'/, 'Crustaceans must use the candidate detail renderer');
  assert.match(catalogueResearch, /Home keeping\/possession remains NOT CHECKED YET pending written DFFE clarification/, 'The private home-keeping legal question must remain in internal research');
  assert.match(marineBatch05, /DFFE requires a Fisheries Management import permit for marine ornamental specimens intended for aquarium display/, 'The marine ornamental import permit detail must remain in internal research');
  assert.match(app, /getHomeKeepingLegalSummary\(candidate\.profile\?\.southAfricaStatus\)/, 'The app must show only the short home-keeping answer');
  assert.match(app, /candidate\.category === activeResearchCandidateCategory/, 'The research renderer must filter the correct organism category');
  assert.match(legalExclusions, /marine crustacean batch 03/i, 'The pre-add legal screen must be recorded');
  assert.match(legalExclusions, /Stenopus zanzibaricus/, 'The uncertain trade lookalike must remain documented as held');
  assert.doesNotMatch(catalogueResearch, /id: 'stenopus-zanzibaricus'/, 'The uncertain Stenopus trade identity must not be added as an active record');
});


test('Marine crustacean batch 62 has six unique screened identities and excludes non-trade lookalikes', () => {
  const ids = [
    'calcinus-tibicen','enoplometopus-daumi','stenopus-pyrsonotus',
    'stenopus-cyanoscelis','lysmata-boggessi','lysmata-seticaudata'
  ];
  const overlayStart = catalogueResearch.indexOf('const MARINE_CRUSTACEAN_RESEARCH_NOTES');
  for (const id of ids) {
    assert.equal((catalogueResearch.match(new RegExp("id: '" + id + "'", 'g')) || []).length, 1, id + ' must have one candidate identity');
    const recordStart = catalogueResearch.indexOf("id: '" + id + "'");
    const recordEnd = catalogueResearch.indexOf("status: 'Research candidate", recordStart);
    const record = catalogueResearch.slice(recordStart, recordEnd);
    assert.match(record, /category: 'Crustaceans'/, id + ' must remain in Crustaceans');
    assert.match(record, /waterTypes: \['Marine'\]/, id + ' must remain Marine Water');
    assert.match(record, /batch: 62/, id + ' must be recorded in batch 62');
    const notesStart = catalogueResearch.indexOf("'" + id + "': {", overlayStart);
    assert.ok(notesStart > overlayStart, id + ' must have individual applied research notes');
    const notesEnd = catalogueResearch.indexOf('\n  },', notesStart);
    assert.match(catalogueResearch.slice(notesStart, notesEnd), /researchNotes:/, id + ' must expose research notes');
  }
  assert.doesNotMatch(catalogueResearch, /id: 'dardanus-pedunculatus'/, 'Dardanus pedunculatus must remain held outside the active aquarium catalogue');
  assert.match(catalogueResearch, /'Hymenocera elegans'/, 'Hymenocera elegans must be merged as an alias of Hymenocera picta');
  assert.match(legalExclusions, /marine crustacean batch 62/i, 'Batch 62 must have a pre-add legal record');
  assert.match(legalExclusions, /import permit/i, 'Marine ornamental import permit requirements must be visible');
  assert.match(app, /currentCategory\.id === 'crustaceans'/, 'Marine crustacean candidates must use the shared browse/detail renderer');
});


test('Marine crustacean batch 63 is deduplicated and six retained candidates have applied research', () => {
  const ids = [
    'gnathophyllum-americanum','urocaridella-antonbruunii','alpheus-armatus',
    'alpheus-soror','alpheus-immaculatus','petrolisthes-galathinus'
  ];
  const overlayStart = catalogueResearch.indexOf('const MARINE_CRUSTACEAN_RESEARCH_NOTES');
  for (const id of ids) {
    const recordCount = (catalogueResearch.match(new RegExp(`[\"']?id[\"']?\\s*:\\s*[\"']${id}[\"']`, 'g')) || []).length;
    assert.equal(recordCount, 1, id + ' must have one canonical candidate record');
    const notesStart = catalogueResearch.indexOf("'" + id + "': {", overlayStart);
    assert.ok(notesStart > overlayStart, id + ' must have applied research notes');
    const notesEnd = catalogueResearch.indexOf('\n  },', notesStart);
    assert.match(catalogueResearch.slice(notesStart, notesEnd), /researchNotes:/, id + ' must expose its research notes');
  }
  for (const id of ['lysmata-amboinensis','lysmata-debelius','stenopus-hispidus','thor-amboinensis']) {
    const count = (catalogueResearch.match(new RegExp(`[\"']?id[\"']?\\s*:\\s*[\"']${id}[\"']`, 'g')) || []).length;
    assert.equal(count, 1, id + ' must not have duplicate supplier-batch records');
  }
  for (const heldOrMerged of ['periclimenes-brevicarpalis','neopetrolisthes-ohshimai','alpheus-rubromaculatus','alpheus-ochrostriatus','tetralia-nigrolineata']) {
    assert.doesNotMatch(catalogueResearch, new RegExp(`[\"']?id[\"']?\\s*:\\s*[\"']${heldOrMerged}[\"']`), heldOrMerged + ' must not remain a separate active candidate');
  }
  assert.match(catalogueResearch, /Periclimenes brevicarpalis/, 'Old eggshell-shrimp name must be searchable as an alias');
  assert.match(catalogueResearch, /Neopetrolisthes ohshimai/, 'Porcelain-crab synonym must be searchable as an alias');
  assert.match(catalogueResearch, /Hymenocera elegans/, 'Harlequin-shrimp synonym must remain searchable as an alias');
  assert.match(taxonomy, /'Boxer shrimp'/, 'Boxer shrimp must have a browse group');
  assert.match(taxonomy, /'Porcelain crabs'/, 'Porcelain crabs must have a browse group');
  assert.match(marineQueue, /42 unique active marine crustacean/, 'Marine crustacean queue count must be reconciled');
  assert.match(marineBatch05, /40 unique marine crustacean/, 'Batch 63 audit must record the reconciled count');
  assert.match(legalExclusions, /supplier research batch 63/i, 'Batch 63 legal audit must be recorded');
});



test('Marine crustacean batch 64 adds two unique screened hermit crabs and holds the unsupported lookalike', () => {
  for (const id of ['clibanarius-digueti', 'phimochirus-operculatus']) {
    const count = (catalogueResearch.match(new RegExp(`id: ['\"]${id}['\"]`, 'g')) || []).length;
    assert.equal(count, 1, id + ' must have one canonical candidate record');
    assert.match(catalogueResearch, new RegExp(`id: ['"]${id}['"][\\s\\S]*?researchNotes:`), id + ' must have applied species-specific research');
  }
  assert.match(marineQueue, /42 unique active marine crustacean/);
  assert.match(marineQueue, /Clibanarius digueti/);
  assert.match(marineQueue, /Phimochirus operculatus/);
  assert.match(marineBatch06, /NEMBA List 10/);
  assert.match(marineBatch06, /MLRA Annexure 9/);
  assert.match(marineBatch06, /NOT CHECKED YET/);
  assert.match(marineBatch06, /Phimochirus holthuisi[\s\S]*?Not added/);
  assert.match(legalExclusions, /Batch 64 addendum/);
});


test('Least crayfish is classified as Fresh Water but held outside active candidates pending NEMBA clearance', () => {
  const p = catalogueResearch.indexOf('"id":"cambarellus-diminutus"');
  assert.ok(p >= 0, 'Least crayfish candidate must exist');
  const e = catalogueResearch.indexOf('},', p);
  const record = catalogueResearch.slice(p, e);
  assert.match(record, /"scientificName":"Cambarellus diminutus"/);
  assert.match(record, /"waterTypes":\["Freshwater"\]/);
  assert.match(record, /Cambarellus diminitus \(supplier misspelling\)/);
  assert.match(record, /"sourceUrl":"https:\/\/www.gbif.org\/taxon\/7RTTK"/);
  assert.match(catalogueResearch, /'cambarellus-diminutus': \{[\s\S]*?researchNotes:/);
  assert.match(freshwaterCrayfishReview, /Home keeping \/ acquisition:[\s\S]*PERMIT REQUIRED unless a qualifying Notice 2 exemption is documented/);
  assert.match(app, /getHomeKeepingLegalSummary\(candidate\.profile\?\.southAfricaStatus\)/, 'Freshwater and marine candidate cards must use the concise home-keeping status');
  assert.match(freshwaterCrayfishReview, /NEMBA List 9 \(2020\)/);
  assert.match(freshwaterCrayfishReview, /Home keeping \/ acquisition:[\s\S]*PERMIT REQUIRED unless a qualifying Notice 2 exemption is documented/);
  assert.match(catalogueResearch, /\.filter\(candidate => candidate\.id !== 'cambarellus-diminutus'\)/, 'Least crayfish must not appear in the active aquarium candidate list without legal clearance');
  assert.match(freshwaterCrayfishReview, /not a marine or brackish species/i);
});

test('pending fish are not silently listed as confirmed freshwater', () => {
  assert.match(app, /if \(record\.mainCategory === 'Fish' && record\.waterTypeAssignmentPending === true\) \{[\s\S]*?const pendingHome = record\.waterTypes\.includes\('Freshwater'\) \? 'Freshwater'/);
  assert.match(app, /record\.waterTypeAssignmentPending \? <span className="water-type-pending">Water type to confirm/);
  assert.match(app, /return waterType === pendingHome/);
  assert.match(app, /Freshwater entries awaiting water-type confirmation are shown separately and marked in each listing/);
  assert.equal(entries.filter(entry => entry.waterTypes.length === 0).length, 0);
});

test('Brackish Batch 01 promotes three existing researched identities with exact attributed provisional images', () => {
  const expected = [
    ['allenbatrachus-grunniens', 'Allenbatrachus grunniens', 'CC0 1.0'],
    ['brachirus-panoides', 'Brachirus panoides', 'CC BY-SA 4.0'],
    ['datnioides-polota', 'Datnioides polota', 'CC BY-SA 4.0'],
  ];
  for (const [id, scientificName, licence] of expected) {
    assert.equal(entries.filter(entry => entry.id === id).length, 1, id + ' must have exactly one canonical register row');
    assert.ok(brackishProfiles.includes("'" + id + "': profile('" + id + "'"), id + ' must reuse its full research profile');
    const image = imageCandidates[id];
    assert.ok(image, id + ' must have an assigned image candidate');
    assert.equal(image.imageTargetId, id);
    assert.equal(image.imageTargetScientificName, scientificName);
    assert.equal(image.imageMatchType, 'exact');
    assert.equal(image.imageStatus, 'needs_review');
    assert.equal(image.imageLicense, licence);
    assert.ok(image.imageUrl && image.imageSourceUrl && image.imageCredit, id + ' image must retain source, creator and URL');
  }
  assert.ok(profileAggregator.includes("import { BRACKISH_FISH_RESEARCH_BATCH_04 }"), 'Batch 04 profiles must be connected to the shared profile map');
});

test('Freshwater Batch 93 adds 15 unique freshwater-only candidates after legal screening', () => {
 const ids=["hyphessobrycon-herbertaxelrodi","petitella-bleheri","aphyocharax-anisitsi","hyphessobrycon-eques","bario-sanctaefilomenae","pethia-conchonius","chromobotia-macracanthus","pangio-semicincta","pelvicachromis-pulcher","melanotaenia-praecox","botia-striata","nematobrycon-palmeri","pristella-maxillaris","thoracocharax-stellatus","fundulopanchax-gardneri"];
 assert.equal((freshwaterFishBatch93.match(/"batch": 93/g)||[]).length,15);
 for(const id of ids){
  assert.equal(entries.filter(entry=>entry.id===id).length,1,id+' must have exactly one canonical inventory row');
  assert.equal(entries.find(entry=>entry.id===id).water,'Freshwater',id+' must be Freshwater-only');
  assert.ok(freshwaterFishBatch93.includes('"id": "'+id+'"'),id+' must be in Batch 93');
 }
 assert.match(catalogueResearch,/FRESHWATER_FISH_RESEARCH_CANDIDATES_93/);
 assert.match(freshwaterFishBatch93,/AA aquarium legal-exclusion register/);
 assert.match(freshwaterFishBatch93,/NEMBA 2020 List 7/);
 assert.match(freshwaterFishBatch93,/R\.151 of 2007/);
 assert.match(freshwaterFishBatch93,/Notice 2 paragraph 1\(e\)/);
 assert.match(freshwaterFishBatch93,/Aphyocharax anisitsi/);
 assert.match(freshwaterFishBatch93,/Bario sanctaefilomenae/);
 assert.match(freshwaterFishBatch93,/Pangio semicincta/);
 assert.doesNotMatch(freshwaterFishBatch93,/Dawkinsia denisonii|Makunaima pittieri/);
 assert.match(freshwaterFishBatch93,/brackish-compatibility note/);
});

test('Brackish fish with a researched fallback subcategory have a visible taxonomy destination', () => {
  assert.match(taxonomy, /'Other brackish fish'/, 'Brackish Fish taxonomy must expose its explicit fallback group');
  const fallbackRecords = [...catalogueResearch.matchAll(/id: '([^']+)'[\s\S]{0,500}?subcategory: 'Other brackish fish'[\s\S]{0,300}?waterTypes: \[([^\]]+)\]/g)];
  assert.ok(fallbackRecords.length > 0, 'At least one brackish candidate should exercise the fallback group');
  for (const [, id, waterTypes] of fallbackRecords) {
    assert.match(waterTypes, /Brackish/, id + ' must retain a brackish water allocation');
  }
});

test('Freshwater snail candidates retain their species-specific Freshwater subcategories', () => {
  const molluscs = fs.readFileSync(path.join(root, 'src/data/freshwater-mollusc-research-candidates-104.ts'), 'utf8');
  const cases = [
    [catalogueResearch, 'pomacea-diffusa', 'Mystery and apple snails'],
    [catalogueResearch, 'clithon-corona', 'Nerite-type snails'],
    [catalogueResearch, 'faunus-ater', 'Other freshwater molluscs'],
    [catalogueResearch, 'melanoides-tuberculata', 'Malaysian trumpet snails'],
    [catalogueResearch, 'planorbella-duryi', 'Ramshorn snails'],
    [catalogueResearch, 'filopaludina-martensi', 'Other freshwater molluscs'],
    [molluscs, 'tylomelania-orange-rabbit-trade', 'Rabbit snails'],
  ];
  for (const [source, id, subcategory] of cases) {
    const start = source.indexOf("id: '" + id + "'");
    assert.ok(start >= 0, id + ' must exist in its research source');
    const record = source.slice(start, start + 1800);
    assert.ok(record.includes("subcategory: '" + subcategory + "'"), id + ' must remain in ' + subcategory);
    assert.match(record, /waterTypes: \[('Freshwater'|"Freshwater")\]/, id + ' must remain Freshwater');
  }
});

test('Freshwater shrimp research uses the dedicated Neocaridina, Caridina, Amano, glass and filter-feeding groups', () => {
  const sources = [97, 101, 102, 103, 105].map(batch => fs.readFileSync(path.join(root, 'src/data/freshwater-shrimp-research-candidates-' + batch + '.ts'), 'utf8')).join('\\n');
  const cases = [
    ['caridina-nilotica', 'Caridina shrimp'],
    ['caridina-multidentata', 'Amano shrimp'],
    ['atyopsis-moluccensis', 'Filter-feeding shrimp'],
    ['atya-gabonensis', 'Filter-feeding shrimp'],
    ['caridina-caerulea', 'Sulawesi Caridina'],
    ['paratya-australiensis', 'Ghost and glass shrimp'],
    ['palaemon-kadiakensis', 'Ghost and glass shrimp'],
  ];
  for (const [id, subcategory] of cases) {
    const start = sources.indexOf("id: '" + id + "'");
    assert.ok(start >= 0, id + ' must be connected to the shrimp research source');
    const record = sources.slice(start, start + 1400);
    assert.ok(record.includes("subcategory: '" + subcategory + "'"), id + ' must remain in ' + subcategory);
    assert.match(record, /waterTypes: \[('Freshwater'|"Freshwater")\]/, id + ' must remain Freshwater');
  }
});

test('Attributed provisional freshwater shrimp images reach the catalogue and remain visibly labelled for review', () => {
  const canonicalCatalogue = fs.readFileSync(path.join(root, 'src/data/aquarium-catalog.ts'), 'utf8');
  const photoRenderer = fs.readFileSync(path.join(root, 'src/App.tsx'), 'utf8');
  assert.match(canonicalCatalogue, /\['cleared', 'needs_review', 'lookalike_pending_authorisation', 'lookalike_authorised'\]/);
  assert.match(photoRenderer, /displayRecord\.imageStatus === 'needs_review'/);
  for (const id of ['caridina-multidentata', 'atyopsis-moluccensis', 'atya-gabonensis', 'palaemon-paludosus', 'paratya-australiensis', 'palaemon-kadiakensis']) {
    const image = imageCandidates[id];
    assert.ok(image?.imageUrl && image.imageSourceUrl && image.imageCredit && image.imageLicense, id + ' must retain an attributed image candidate');
    assert.equal(image.imageStatus, 'needs_review', id + ' must remain visibly provisional until image review');
  }
});

test('Marine anemones and macroalgae are connected to populated Marine Water browse groups', () => {
  const taxonomy = fs.readFileSync(path.join(root, 'src/domain/taxonomy.ts'), 'utf8');
  const marinePlants = fs.readFileSync(path.join(root, 'src/data/marine-plant-catalogue.ts'), 'utf8');
  const canonicalCatalogue = fs.readFileSync(path.join(root, 'src/data/aquarium-catalog.ts'), 'utf8');
  const anemoneRecords = [...catalogueResearch.matchAll(/category: 'Anemones'/g)];
  assert.equal(anemoneRecords.length, 7, 'Seven marine anemone research candidates should be connected');
  assert.match(taxonomy, /'Clownfish-hosting anemones', 'Other sea anemones'/);
  for (const id of ['entacmaea-quadricolor', 'heteractis-crispa', 'macrodactyla-doreensis', 'heteractis-magnifica', 'stichodactyla-haddoni', 'stichodactyla-gigantea', 'phymanthus-crucifer']) {
    const start = catalogueResearch.indexOf("id: '" + id + "'");
    assert.ok(start >= 0, id + ' must exist in the active research source');
    assert.match(catalogueResearch.slice(start, start + 1000), /waterTypes: \['Marine'\]/, id + ' must be Marine');
  }
  assert.match(taxonomy, /id: 'plants-algae', label: 'Marine plants and algae'/);
  assert.match(canonicalCatalogue, /import \{ MARINE_PLANT_BATCH_18 \}/);
  for (const id of ['chaetomorpha-sp', 'gracilaria-parvispora', 'halimeda-opuntia', 'ulva-lactuca']) {
    const start = marinePlants.indexOf("id: '" + id + "'");
    assert.ok(start >= 0, id + ' must exist in the marine plant source');
    assert.match(marinePlants.slice(start, start + 1600), /waterTypes: \['Marine'\]/, id + ' must be Marine');
  }
});


test('Marine coral research batch 107 is connected to the three populated coral groups with attributed exact-image candidates', () => {
  const coralBatch = fs.readFileSync(path.join(root, 'src/data/marine-coral-research-candidates-107.ts'), 'utf8');
  const canonicalResearch = fs.readFileSync(path.join(root, 'src/data/catalogue-research.ts'), 'utf8');
  const cases = [
    ['sinularia-flexibilis', 'Soft corals'],
    ['sarcophyton-glaucum', 'Soft corals'],
    ['fimbriaphyllia-ancora', 'Large Polyp Stony (LPS) corals'],
    ['acropora-millepora', 'Small Polyp Stony (SPS) corals'],
  ];
  assert.match(canonicalResearch, /MARINE_CORAL_RESEARCH_CANDIDATES_107/);
  for (const [id, subcategory] of cases) {
    const start = coralBatch.indexOf("id: '" + id + "'");
    assert.ok(start >= 0, id + ' must exist in the marine coral batch');
    const record = coralBatch.slice(start, start + 2600);
    assert.match(record, /category: 'Corals'/, id + ' must be a coral');
    assert.match(record, /waterTypes: \['Marine'\]/, id + ' must be Marine');
    assert.ok(record.includes("subcategory: '" + subcategory + "'"), id + ' must use its canonical coral group');
    assert.match(record, /imageUrl:/, id + ' must include an image candidate');
    assert.match(record, /imageSourceUrl:/, id + ' must retain the source page');
    assert.match(record, /imageCredit:/, id + ' must retain creator attribution');
    assert.match(record, /imageLicense:/, id + ' must retain the reuse licence');
    assert.match(record, /imageStatus: 'needs_review'/, id + ' must remain provisional until image review');
    assert.match(record, /imageMatchType: 'exact'/, id + ' must be recorded as an exact-species candidate');
  }
});


test('Mixed-water gobies use evidence-led primary homes and leave unresolved aquarium salinity pending', () => {
  const primaryOverrides = {
    'stigmatogobius-sadanundio': 'Freshwater',
    'brachygobius-doriae': 'Brackish',
  };
  const pending = [
    'mangarinus-waterousi',
    'acentrogobius-viridipunctatus',
    'glossogobius-callidus',
    'croilia-mossambica',
    'mugilogobius-wilsoni',
    'mugilogobius-rivulus',
    'pseudogobius-olorum',
    'stenogobius-genivittatus',
    'redigobius-bikolanus',
    'redigobius-balteatus',
    'redigobius-chrysosoma',
    'psammogobius-biocellatus',
    'awaous-ocellaris',
    'mugilogobius-notospilus',
    'brachygobius-sp',
  ];
  assert.ok(catalogue.includes("'pseudomugil-inconspicuus': 'Freshwater'"), 'Inconspicuous Blue-eye should browse under Freshwater');
  assert.ok(catalogue.includes("'butis-butis': 'Brackish'"), 'Duckbill Sleeper should browse under Brackish');
  for (const [id, water] of Object.entries(primaryOverrides)) {
    assert.ok(catalogue.includes("'" + id + "': '" + water + "'"), id + ' must have an evidence-led primary browse home');
    const rows = register.split('\n').filter(line => line.startsWith('- **') && line.includes(' · ') && line.includes('`' + id + '`'));
    assert.ok(rows.length > 0, id + ' must exist in the canonical fish register');
    for (const row of rows) assert.ok(row.includes(' · Gobies · '), id + ' must use the Gobies subcategory');
  }
  for (const id of pending) {
    assert.match(catalogue, new RegExp("REGISTERED_FISH_WATER_TYPE_PENDING = new Set\\([\\s\\S]*?'" + id + "'"), id + ' must be explicitly held for water-type confirmation');
    const rows = register.split('\n').filter(line => line.startsWith('- **') && line.includes(' · ') && line.includes('`' + id + '`'));
    assert.ok(rows.length > 0, id + ' must exist in the canonical fish register');
    for (const row of rows) assert.ok(row.includes(' · Gobies · '), id + ' must use the Gobies subcategory');
  }
  assert.match(catalogue, /waterTypeAssignmentPending = entry\.waterTypes\.length === 0 \|\| REGISTERED_FISH_WATER_TYPE_PENDING\.has\(entry\.id\)/);
  assert.match(catalogue, /const primaryWaterType = waterTypeAssignmentPending \? undefined/);
  assert.match(app, /if \(record\.mainCategory === 'Fish' && record\.waterTypeAssignmentPending === true\) \{[\s\S]*?const pendingHome = record\.waterTypes\.includes\('Freshwater'\) \? 'Freshwater'/);
});


test('New freshwater shrimp image candidates preserve exact and qualified taxon identity separately', () => {
  const dennerli = imageCandidates['caridina-dennerli'];
  assert.ok(dennerli?.imageUrl && dennerli.imageSourceUrl && dennerli.imageCredit && dennerli.imageLicense);
  assert.equal(dennerli.imageMatchType, 'exact');
  assert.equal(dennerli.imageTargetScientificName, 'Caridina dennerli');
  assert.equal(dennerli.imageStatus, 'needs_review');

  const babaulti = imageCandidates['caridina-babaulti'];
  assert.ok(babaulti?.imageUrl && babaulti.imageSourceUrl && babaulti.imageCredit && babaulti.imageLicense);
  assert.equal(babaulti.imageMatchType, 'lookalike');
  assert.equal(babaulti.imageTargetId, 'caridina-babaulti');
  assert.equal(babaulti.imageStatus, 'lookalike_authorised');
  assert.match(babaulti.imageNotes, /Caridina cf\. babaulti/);
});


test('Plants and molluscs use water-type arrays without duplicate canonical entries', () => {
  const habitatOnlyWetlandPlants = [
    'bolboschoenus-maritimus',
    'schoenoplectus-articulatus',
    'pycreus-nitidus',
    'zannichellia-palustris',
  ];
  const plantLines = plantCatalogue.split('\n');
  for (const id of habitatOnlyWetlandPlants) {
    const line = plantLines.find(item => item.includes('"id":"' + id + '"'));
    assert.ok(line, id + ' must exist in the plant catalogue');
    assert.match(line, /"waterTypes":\["Freshwater"\]/, id + ' must not be placed in Brackish from habitat records alone');
  }
  assert.match(app, /record\.waterTypes\.includes\(plantWaterType\)/);
  assert.match(app, /record\.mainCategory === 'Snails and molluscs' \|\| record\.mainCategory === 'Aquatic plants' \|\| record\.mainCategory === 'Marine plants and algae'/);
  assert.match(app, /mainCategory === 'Snails and molluscs' && record\.waterTypes\.includes\(currentWaterType\)/);
  assert.match(app, /dynamicMainCategory === 'Snails and molluscs' && !!currentWaterType && record\.waterTypes\.includes\(currentWaterType\)/);
  assert.match(app, /molluscSubcategoryForWaterType/);

  const snailBlocks = catalogueResearch.split(/\n\},\s*\n/).filter(block => block.includes("category: 'Snails and molluscs'"));
  const snailIds = snailBlocks.map(block => block.match(/id:\s*'([^']+)'/)?.[1]).filter(Boolean);
  assert.equal(new Set(snailIds).size, snailIds.length, 'snail research records must not be duplicated');
  const multiWaterSnails = snailBlocks.filter(block => {
    const water = block.match(/waterTypes:\s*\[([^\]]+)\]/)?.[1] || '';
    return water.split(',').length > 1;
  });
  assert.equal(multiWaterSnails.length, 0, 'current snail records must only be cross-listed where aquarium water compatibility is verified');
  const snailWaterChecks = {
    'faunus-ater': 'Freshwater',
    'clithon-corona': 'Freshwater',
    'pomacea-diffusa': 'Freshwater',
    'melanoides-tuberculata': 'Freshwater',
    'za-marine-stomatella-auricula': 'Marine',
    'za-marine-trochus-maculatus': 'Marine',
    'za-marine-nerita-polita': 'Marine',
    'za-marine-nassarius-distortus': 'Marine',
  };
  for (const [id, waterType] of Object.entries(snailWaterChecks)) {
    const start = catalogueResearch.indexOf("id: '" + id + "'");
    assert.notEqual(start, -1, id + ' must exist in the canonical research source');
    const block = catalogueResearch.slice(start, start + 1600);
    assert.match(block, /category: 'Snails and molluscs'/, id + ' must use the mollusc category');
    assert.match(block, new RegExp("waterTypes: \\[\\s*'" + waterType + "'\\s*\\]"), id + ' must have the correct aquarium water type');
  }
});


test('Mixed-water fish batch 15 has evidence-led primary homes or explicit pending status', () => {
  const primary = {
    'monodactylus-argenteus': 'Marine',
    'monodactylus-sebae': 'Marine',
    'scatophagus-argus': 'Marine',
    'dichotomyctere-nigroviridis': 'Freshwater',
    'dichotomyctere-ocellatus': 'Freshwater',
    'gobioides-broussonnetii': 'Brackish',
    'terapon-jarbua': 'Marine',
    'toxotes-jaculatrix': 'Brackish',
    'toxotes-chatareus': 'Freshwater',
    'lutjanus-argentimaculatus': 'Marine',
    'megalops-atlanticus': 'Marine',
  };
  const pending = [
    'ariopsis-seemanni',
    'plotosus-canius',
    'bostrychus-sinensis',
    'scatophagus-tetracanthus',
  ];
  for (const [id, waterType] of Object.entries(primary)) {
    assert.match(catalogue, new RegExp("'" + id + "': '" + waterType + "'"), id + ' must have an evidence-led primary water type');
    assert.ok(register.includes('`' + id + '`'), id + ' must exist in the canonical fish register');
  }
  for (const id of pending) {
    assert.match(catalogue, new RegExp("REGISTERED_FISH_WATER_TYPE_PENDING = new Set\\([\\s\\S]*?'" + id + "'"), id + ' must remain pending until captive salinity evidence is sufficient');
    assert.ok(register.includes('`' + id + '`'), id + ' must exist in the canonical fish register');
  }
});


test('Mixed-water fish batch 05 keeps freshwater-capable species freshwater and specialist species in Brackish/Marine', () => {
  const primary = {
    'toxotes-microlepis': 'Freshwater',
    'etroplus-suratensis': 'Freshwater',
    'pseudetroplus-maculatus': 'Freshwater',
    'hypseleotris-compressa': 'Freshwater',
    'selenotoca-multifasciata': 'Marine',
    'zenarchopterus-dunckeri': 'Freshwater',
    'omobranchus-zebra': 'Brackish',
    'datnioides-campbelli': 'Freshwater',
    'polynemus-paradiseus': 'Freshwater',
    'oryzias-dancena': 'Freshwater',
    'platystacus-cotylephorus': 'Freshwater',
    'pseudomugil-cyanodorsalis': 'Brackish',
  };
  const pending = ['oryzias-javanicus', 'fundulus-grandis', 'zenarchopterus-dispar'];
  for (const [id, waterType] of Object.entries(primary)) {
    assert.match(catalogue, new RegExp("'" + id + "': '" + waterType + "'"), id + ' must have the reviewed primary water type');
    assert.ok(register.includes('`' + id + '`'), id + ' must exist in the canonical fish register');
  }
  for (const id of pending) {
    assert.match(catalogue, new RegExp("REGISTERED_FISH_WATER_TYPE_PENDING = new Set\\([\\s\\S]*?'" + id + "'"), id + ' must remain pending without a reliable captive salinity target');
    assert.ok(register.includes('`' + id + '`'), id + ' must exist in the canonical fish register');
  }
});

test('Freshwater-capable mixed-water species retain Freshwater as their primary browse home', () => {
  const primary = {
    'dawkinsia-filamentosa': 'Freshwater',
    'epiplatys-annulatus': 'Freshwater',
    'gymnothorax-polyuranodon': 'Freshwater',
  };
  for (const [id, waterType] of Object.entries(primary)) {
    assert.ok(catalogue.includes("'" + id + "': '" + waterType + "'"), id + ' must use Freshwater as its primary browse home');
    assert.ok(register.includes('`' + id + '`'), id + ' must exist in the canonical fish register');
  }
});


test('Previously researched mixed-water fish from water-type batches 01 and 02 have explicit freshwater homes', () => {
  for (const id of ['giuris-margaritacea', 'cyprinus-carpio']) {
    assert.match(catalogue, new RegExp("'" + id + "': 'Freshwater'"), id + ' must retain its previously researched Freshwater primary home');
    assert.ok(register.includes('`' + id + '`'), id + ' must exist in the canonical fish register');
  }
});

test('Mixed-water fish batch 06 has species-specific primary homes or explicit pending status', () => {
  const primary = {
    'polynemus-multifilis': 'Freshwater',
    'eleotris-fusca': 'Freshwater',
    'neovespicula-depressifrons': 'Brackish',
    'butis-koilomatodon': 'Brackish',
    'ambassis-gymnocephalus': 'Brackish',
    'ambassis-nalua': 'Brackish',
    'ambassis-macracanthus': 'Brackish',
    'ambassis-ambassis': 'Brackish',
    'lucania-parva': 'Brackish',
    'trinectes-maculatus': 'Marine',
    'cyprinodon-variegatus': 'Freshwater',
  };
  const pending = ['ambassis-natalensis', 'gilchristella-aestuaria', 'atherina-breviceps', 'fundulus-heteroclitus'];
  for (const [id, waterType] of Object.entries(primary)) {
    assert.match(catalogue, new RegExp("'" + id + "': '" + waterType + "'"), id + ' must have the reviewed primary water type');
    assert.ok(register.includes('`' + id + '`'), id + ' must exist in the canonical fish register');
  }
  for (const id of pending) {
    assert.match(catalogue, new RegExp("REGISTERED_FISH_WATER_TYPE_PENDING = new Set\\([\\s\\S]*?'" + id + "'"), id + ' must remain pending without a reliable captive salinity target');
    assert.ok(register.includes('`' + id + '`'), id + ' must exist in the canonical fish register');
  }
});
