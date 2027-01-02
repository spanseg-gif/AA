const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const register = fs.readFileSync(path.join(root, 'docs/FISH_PROFILE_CLEARANCE_REGISTER_2026-12-26.md'), 'utf8');
const catalogue = fs.readFileSync(path.join(root, 'src/data/aquarium-catalog.ts'), 'utf8');
const researchCandidates = fs.readFileSync(path.join(root, 'src/data/catalogue-research.ts'), 'utf8');
const taxonomy = fs.readFileSync(path.join(root, 'src/domain/taxonomy.ts'), 'utf8');
const app = fs.readFileSync(path.join(root, 'src/App.tsx'), 'utf8');
const catalogueProfiles = fs.readFileSync(path.join(root, 'src/data/catalogue-profiles.ts'), 'utf8');
const imageCandidates = JSON.parse(fs.readFileSync(path.join(root, 'src/data/research-image-candidates.json'), 'utf8'));
const tanganyikaCandidates = fs.readFileSync(path.join(root, 'src/data/tanganyika-fish-research-candidates-01.ts'), 'utf8');
const tanganyikaProfiles = fs.readFileSync(path.join(root, 'src/data/freshwater-fish-research-batch-34.ts'), 'utf8');
const researchProfiles = fs.readFileSync(path.join(root, 'src/data/fish-research-profiles.ts'), 'utf8');

const start = register.indexOf('## Complete fish inventory');
const end = register.indexOf('## Verification status', start);
assert.ok(start >= 0 && end > start, 'Canonical fish inventory section must exist');
const inventory = register.slice(start, end);
const rowPattern = /^- \*\*(.+?)\*\* — \*(.+?)\*(?: sensu lato)? · (.+?) · (Freshwater(?:, Brackish)?(?:, Marine)?|Brackish(?:, Marine)?|Marine|Water type to confirm) · `([^`]+)`$/gm;
const rows = [...inventory.matchAll(rowPattern)].map(match => ({
  commonName: match[1],
  scientificName: match[2],
  group: match[3],
  id: match[5],
}));
const byId = new Map(rows.map(row => [row.id, row]));

test('canonical fish inventory has one row per fish identity and searchable title', () => {
  assert.ok(rows.length > 0);
  assert.equal(new Set(rows.map(row => row.id)).size, rows.length);
  assert.equal(new Set(rows.map(row => row.commonName.toLowerCase())).size, rows.length);
});

test('livebearer fish are assigned to visible nested groups exactly once', () => {
  const expected = {
    'poecilia-reticulata': 'Common Guppy',
    'poecilia-sphenops': 'Other livebearers',
    'xiphophorus-maculatus': 'Other livebearers',
    'xiphophorus-hellerii': 'Other livebearers',
    'heterandria-formosa': 'Other livebearers',
    'poecilia-wingei': 'Endler Guppy',
    'gambusia-affinis': 'Other livebearers',
    'limia-melanogaster': 'Other livebearers',
  };
  for (const [id, subgroup] of Object.entries(expected)) {
    const row = byId.get(id);
    assert.ok(row, id + ' must exist in the active canonical fish inventory');
    assert.equal(row.group, subgroup, id + ' must appear in ' + subgroup);
  }
  assert.ok(taxonomy.includes("'Livebearers': ['Common Guppy'"));
  assert.ok(taxonomy.includes("'Endler Guppy'"));
  assert.ok(taxonomy.includes("'Other livebearers'"));
  assert.ok(catalogue.includes("const registeredFishRecords: CanonicalCatalogueRecord[] = fishRegisterEntries.map"));
  assert.ok(app.includes("record.parentSubcategory === item"));
});

test('fish families are assigned to their correct freshwater groups', () => {
  const expected = {
    'betta-mulyadii': 'Bettas',
    'betta-brownorum': 'Bettas',
    'betta-dimidiata': 'Bettas',
    'betta-edithae': 'Bettas',
    'betta-rutilans': 'Bettas',
    'betta-foerschi': 'Bettas',
    'betta-persephone': 'Bettas',
    'betta-rubra': 'Bettas',
    'betta-coccina': 'Bettas',
    'betta-simorum': 'Bettas',
    'betta-uberis': 'Bettas',
    'melanotaenia-boesemani': 'Rainbowfish',
    'pseudomugil-gertrudae': 'Rainbowfish',
    'pseudomugil-signifer': 'Rainbowfish',
    'pseudomugil-inconspicuus': 'Rainbowfish',
    'iriatherina-werneri': 'Rainbowfish',
    'danio-erythromicron': 'Danios',
    'astyanax-fasciatus': 'Tetras',
    'aphyocharax-nattereri-trade-paraguayensis': 'Tetras',
    'aphyocharax-rathbuni': 'Tetras',
    'copella-arnoldi': 'Tetras',
    'alestopetersius-caudalis': 'Tetras',
    'apteronotus-albifrons': 'Knifefish',
    'barbodes-everetti': 'Barbs',
    'dermogenys-pusilla': 'Halfbeaks',
    'nannostomus-beckfordi': 'Pencilfish',
    'datnioides-microlepis': 'Tigerfish & datnoids',
    'datnioides-undecimradiatus': 'Tigerfish & datnoids',
    'leiopotherapon-unicolor': 'Grunters',
    'pseudaphritis-urvillii': 'Flatheads and flounders',
    'catathyridium-jenynsii': 'Flatheads and flounders',
  };
  for (const [id, group] of Object.entries(expected)) {
    assert.equal(byId.get(id)?.group, group, id + ' must be in ' + group);
  }
  for (const id of ['brevibora-cheeya', 'boraras-maculatus', 'trigonostigma-espei', 'boraras-merah', 'trigonostigma-heteromorpha', 'boraras-brigittae']) {
    assert.equal(byId.get(id)?.group, 'Rasboras', id + ' must remain in Rasboras');
  }
});

test('brackish and mixed-water fish use an appropriate existing group', () => {
  const expected = {
    'zenarchopterus-dunckeri': 'Halfbeaks',
    'zenarchopterus-dispar': 'Halfbeaks',
    'fundulus-grandis': 'Killifish',
    'lucania-parva': 'Killifish',
    'fundulus-heteroclitus': 'Killifish',
    'cyprinodon-variegatus': 'Killifish',
    'terapon-jarbua': 'Grunters',
    'platystacus-cotylephorus': 'Banjo catfish',
    'ariopsis-seemanni': 'Other freshwater catfish',
    'mystus-gulio': 'Bagrid & Mystus catfish',
    'plotosus-canius': 'Other freshwater catfish',
    'oryzias-javanicus': 'Ricefish',
    'oryzias-dancena': 'Ricefish',
    'pseudomugil-cyanodorsalis': 'Rainbowfish',
    'bostrychus-sinensis': 'Gobies',
    'butis-butis': 'Gobies',
    'eleotris-fusca': 'Gobies',
    'butis-koilomatodon': 'Gobies',
    'trinectes-maculatus': 'Flatheads and flounders',
    'brachirus-panoides': 'Flatheads and flounders',
    'planiliza-subviridis': 'Mullets',
    'atherina-breviceps': 'Hardyheads and silversides',
    'ambassis-gymnocephalus': 'Glassfish and perchlets',
    'ambassis-nalua': 'Glassfish and perchlets',
    'ambassis-macracanthus': 'Glassfish and perchlets',
    'ambassis-natalensis': 'Glassfish and perchlets',
    'ambassis-ambassis': 'Glassfish and perchlets',
    'ambassis-marianus': 'Glassfish and perchlets',
    'ambassis-buruensis': 'Glassfish and perchlets',
    'ambassis-urotaenia': 'Glassfish and perchlets',
    'ambassis-miops': 'Glassfish and perchlets',
    'ambassis-interrupta': 'Glassfish and perchlets',
    'monodactylus-sebae': 'Scats and monos',
    'scatophagus-argus': 'Scats and monos',
    'lutjanus-argentimaculatus': 'Other marine fish',
    'megalops-atlanticus': 'Other marine fish',
  };
  for (const [id, group] of Object.entries(expected)) {
    assert.equal(byId.get(id)?.group, group, id + ' must be in ' + group);
  }
  for (const group of ['Pencilfish', 'Ricefish', 'Glassfish and perchlets', 'Flatheads and flounders', 'Mullets', 'Grunters', 'Tigerfish & datnoids']) {
    assert.ok(taxonomy.includes(group), 'Freshwater taxonomy must expose ' + group);
  }
  for (const group of ['Rainbowfish', 'Ricefish', 'Glassfish and perchlets', 'Hardyheads and silversides']) {
    assert.ok(taxonomy.includes(group), 'Brackish taxonomy must expose ' + group);
  }
  for (const group of ['Scats and monos', 'Grunters', 'Glassfish and perchlets']) {
    assert.ok(taxonomy.includes(group), 'Marine taxonomy must expose ' + group);
  }
});

test('generic freshwater and brackish fallback groups contain only unresolved oddball identities', () => {
  const otherFreshwater = rows.filter(row => row.group === 'Other freshwater fish');
  const otherBrackish = rows.filter(row => row.group === 'Other brackish fish');
  assert.equal(otherFreshwater.length, 20);
  assert.deepEqual(otherBrackish.map(row => row.id).sort(), ['anableps-anableps', 'gilchristella-aestuaria']);
  for (const row of rows) {
    if (/\\bBetta\\b|\\bDanio\\b|\\bTetra\\b|\\bRasbora\\b|\\bRainbowfish\\b|blue-eye|blue eye/i.test(row.commonName)) {
      assert.notEqual(row.group, 'Other freshwater fish', row.commonName + ' must not be in Other freshwater fish');
    }
  }
});

test('L020 and L354 resolve to one canonical Spectracanthicus zuanoni record', () => {
  assert.equal(byId.has('pleco-l354'), false, 'L354 must not remain a second catalogue row');
  const zuanoni = rows.filter(row => row.scientificName.toLowerCase() === 'spectracanthicus zuanoni');
  assert.equal(zuanoni.length, 1);
  assert.equal(zuanoni[0].id, 'pleco-l020');
  assert.ok(catalogue.includes("'pleco-l020': ['Polka-dot Pleco', 'Brick Pleco', 'L020', 'L20', 'L354', 'Oligancistrus zuanoni']"));
  assert.ok(!catalogue.includes("'pleco-l354':"));
  assert.ok(!register.includes('pleco-l354'), 'Research register must not present L354 as a canonical ID');
  assert.ok(register.includes('Polka-dot Pleco (L020/L354)'), 'L354/Brick Pleco must be documented under canonical L020');
  assert.ok(catalogue.includes("'pleco-l379': ['Gurupi Hypostomus', 'Hypostomus sp. L379', 'L379']"));
  assert.ok(!catalogue.includes("'pleco-l381': ['Gurupi Cochliodon', 'Gurupi Hypostomus'"), 'Do not give L381 the duplicate Gurupi Hypostomus alias');
});

test('Inconspicuous Blue-eye uses a provisional exact-species fish image candidate, not a lookalike', () => {
  const start = catalogueProfiles.indexOf("'pseudomugil-inconspicuus': {");
  const nextProfile = catalogueProfiles.indexOf("\n\n  '", start);
  assert.ok(start >= 0 && nextProfile > start, 'Inconspicuous Blue-eye image profile must exist');
  const profile = catalogueProfiles.slice(start, nextProfile);
  assert.ok(profile.includes("https://data.nhm.ac.uk/media/76619ff5-aa0a-4260-9d55-231e8377a350"));
  assert.ok(profile.includes("imageStatus: 'needs_review'"));
  assert.ok(!profile.includes('Pseudomugil_tenellus'));
  assert.equal(imageCandidates['pseudomugil-inconspicuus'].imageMatchType, 'exact');
  assert.equal(imageCandidates['pseudomugil-inconspicuus'].imageStatus, 'needs_review');
});

test('Coal Pleco L350 is present in the active inventory and searchable by its trade names', () => {
  const row = byId.get('pleco-l350');
  assert.ok(row, 'Coal Pleco L350 must exist in the active canonical fish inventory');
  assert.equal(row.commonName, 'Coal Pleco (L350)');
  assert.equal(row.group, 'Plecos & suckermouth catfish');
  assert.ok(catalogue.includes("'pleco-l350': ['Coal Pleco', 'Imperial Pleco', 'Black Lyretail Pleco', 'L350', 'Peckoltia pankimpuju', 'Hemiancistrus pankimpuju']"));
  assert.ok(catalogue.includes('FRESHWATER_FISH_RESEARCH_BATCH_14'), 'L350 research must remain connected to the active profile map');
});

test('fish subcategory resolution stays inside the selected exclusive water-type taxonomy', () => {
  const start = catalogue.indexOf('function resolveOrganismPath');
  const end = catalogue.indexOf('const foodSubcategoryById', start);
  assert.ok(start >= 0 && end > start, 'The canonical organism path resolver must exist');
  const resolver = catalogue.slice(start, end);
  assert.match(resolver, /const selectedWaterType =/);
  assert.match(resolver, /WATER_TYPE_CATEGORIES\[selectedWaterType\]\.find/);
  assert.match(resolver, /selectedWaterType === 'Freshwater' \? 'Other freshwater fish'/);
  assert.match(resolver, /selectedWaterType === 'Brackish' \? 'Other brackish fish'/);
  assert.doesNotMatch(resolver, /allWaterTypes|preferredWaterTypes|const taxonomies/);
});

test('directory counts and group visibility use the same visible-record exclusion', () => {
  assert.match(app, /getHomeKeepingLegalSummary\(record\.researchProfile\?\.southAfricaLegal\) !== 'No'/);
  assert.match(app, /fish · \$\{childGroupCount\} \$\{childGroupCount === 1 \? 'subgroup' : 'subgroups'\}/);
  assert.match(app, /fishDirectoryCountLabel\(visibleFishGroupRecords\)/);
});


test('TF&A Tanganyika species are present once in the active inventory with research profiles connected', () => {
  const ids = [
    'altolamprologus-calvus',
    'altolamprologus-compressiceps',
    'neolamprologus-tretocephalus',
    'cyathopharynx-furcifer',
    'callochromis-macrops',
    'gnathochromis-pfefferi',
    'eretmodus-cyanostictus',
    'neolamprologus-buescheri',
  ];
  for (const id of ids) {
    assert.ok(byId.has(id), id + ' must exist in the canonical fish inventory');
    assert.ok(tanganyikaCandidates.includes("id: '" + id + "'"), id + ' must have a catalogue research candidate');
    assert.ok(tanganyikaProfiles.includes("'" + id + "': profile({"), id + ' must have a species research profile');
  }
  assert.ok(catalogue.includes("TANGANYIKA_FISH_RESEARCH_CANDIDATES_01"));
  assert.ok(catalogue.includes("...ALL_RESEARCH_CANDIDATES"));
  assert.ok(catalogue.includes("ALL_RESEARCH_CANDIDATES.find(candidate => candidate.id === record.id)"));
  assert.ok(researchProfiles.includes("FRESHWATER_FISH_RESEARCH_BATCH_34"));
  assert.ok(researchProfiles.includes("FISH_RESEARCH_PROFILES[id] = { ...createPendingFishResearchProfile(id), ...draft, id };"));
  assert.ok(researchProfiles.includes("Tropical Fish & Aquariums — Lake Tanganyika comparison"));
});


test('TF&A livebearer and marine-invertebrate additions are connected once to the canonical catalogue', () => {
  const porthole = byId.get('poeciliopsis-gracilis');
  assert.ok(porthole, 'Porthole Livebearer must exist in the active fish inventory');
  assert.equal(porthole.group, 'Other livebearers');
  assert.ok(catalogue.includes('FRESHWATER_FISH_RESEARCH_BATCH_40'));
  const portholeProfile = fs.readFileSync(path.join(root, 'src/data/freshwater-fish-research-batch-40.ts'), 'utf8');
  assert.ok(portholeProfile.includes("id: 'poeciliopsis-gracilis'"));
  assert.ok(portholeProfile.includes("status: 'research-incomplete'"));
  assert.ok(portholeProfile.includes('https://tropicalfishandaquariums.com/livebearers/'));
  assert.equal(imageCandidates['poeciliopsis-gracilis'].imageMatchType, 'exact');
  assert.equal(imageCandidates['poeciliopsis-gracilis'].imageStatus, 'needs_review');
  assert.ok(catalogueProfiles.includes("'poeciliopsis-gracilis': {"));


  // Invertebrates are not part of the fish-only clearance register above.
  // Verify the candidate seed and the canonical non-fish research-record pipeline instead.
  const whiskerStart = researchCandidates.indexOf("id: 'macrobrachium-lanchesteri'");
  assert.ok(whiskerStart >= 0, 'Whisker Shrimp research candidate must exist');
  const whiskerBlockStart = researchCandidates.lastIndexOf('  {', whiskerStart);
  const whiskerBlockEnd = researchCandidates.indexOf('\n  },', whiskerStart);
  assert.ok(whiskerBlockStart >= 0 && whiskerBlockEnd > whiskerStart, 'Whisker Shrimp candidate block must be complete');
  const whiskerBlock = researchCandidates.slice(whiskerBlockStart, whiskerBlockEnd);
  assert.ok(whiskerBlock.includes("commonName: 'Whisker Shrimp'"));
  assert.ok(whiskerBlock.includes("category: 'Crustaceans'"));
  assert.ok(whiskerBlock.includes("waterTypes: ['Freshwater']"));
  assert.ok(researchCandidates.includes('TF&A identifies its Whisker Shrimp care sheet as Macrobrachium lanchesteri'));
  assert.ok(catalogue.includes('...SOURCE_RESEARCH_CANDIDATES'));
  assert.ok(catalogue.includes('const researchRecords: CanonicalCatalogueRecord[]'));
  assert.ok(catalogue.includes('...ALL_RESEARCH_CANDIDATES'));
  assert.ok(catalogue.includes('...researchRecords.filter(record => record.mainCategory !== \'Fish\')'));
  assert.ok(catalogue.includes("export const CATALOGUE_RESEARCH_CANDIDATES = AQUARIUM_CATALOG.filter(record => record.kind === 'research-candidate')"));

  const marineCrustaceans = fs.readFileSync(path.join(root, 'src/data/marine-crustacean-research-candidates-110.ts'), 'utf8');
  assert.ok(catalogue.includes('MARINE_CRUSTACEAN_RESEARCH_CANDIDATES_110'));
  assert.equal((marineCrustaceans.match(/id: 'percnon-gibbesi'/g) || []).length, 1);
  assert.ok(marineCrustaceans.includes("waterTypes: ['Marine']"));
  assert.ok(marineCrustaceans.includes('Reef compatibility is conditional'));
});

test('L219, L323 and L324 resolve to one canonical Baryancistrus hadrostomus record while L319 remains separate', () => {
  assert.ok(byId.has('pleco-l219'), 'Baryancistrus hadrostomus must have one canonical L219 record');
  assert.equal(byId.has('pleco-l323'), false, 'L323 must not remain a separate catalogue row');
  assert.equal(byId.has('pleco-l324'), false, 'L324 must not remain a separate catalogue row');
  assert.ok(byId.has('pleco-l319'), 'Baryancistrus micropunctatus L319 must remain a separate species record');
  assert.ok(catalogue.includes("'pleco-l219': ['Baryancistrus Hadrostomus', 'L219', 'L323', 'L324']"), 'L219, L323 and L324 must all resolve through the canonical search aliases');
  assert.ok(catalogue.includes("'pleco-l319': ['Small-spotted Snowball Pleco', 'L319']"), 'L319 must keep its own searchable identity');
  assert.ok(researchProfiles.includes('FISH_RESEARCH_PROFILES["pleco-l219"]'));
  assert.ok(researchProfiles.includes('Baryancistrus micropunctatus'));
});

test('L062-L064 corrected whiptail and Tocantins cactus identities are present in the live inventory source', () => {
  assert.equal(byId.get('pleco-l062')?.commonName, 'Amapá Grande Whiptail');
  assert.equal(byId.get('pleco-l062')?.group, 'Whiptails & twig catfish');
  assert.equal(byId.get('pleco-l063')?.commonName, 'Tocantins Cactus Pleco (L063)');
  assert.equal(byId.get('pleco-l063')?.scientificName, 'Pseudacanthicus sp.');
  assert.equal(byId.get('pleco-l064')?.commonName, 'Giant Tocantins Cactus Pleco (L064)');
  assert.equal(byId.get('pleco-l064')?.scientificName, 'Pseudacanthicus cf. major');
});

test('LDA95 keeps its unresolved Hypostomus versus Cochliodon identification distinct from L095', () => {
  const lda95 = byId.get('pleco-lda95');
  const l095 = byId.get('pleco-l095');
  assert.ok(lda95, 'LDA95 must remain an active freshwater catalogue identity');
  assert.equal(lda95.commonName, 'Colombian LDA95 Pleco');
  assert.equal(lda95.scientificName, 'Hypostomus sp. / Cochliodon sp.');
  assert.ok(l095, 'L095 must remain a separate active fish');
  assert.equal(l095.scientificName, 'Pseudorinelepis genibarbis');
  const lda95Profile = fs.readFileSync(path.join(root, 'src/data/freshwater-fish-research-batch-14.ts'), 'utf8');
  assert.match(lda95Profile, /LDA95[\s\S]*?Cochliodon sp\.[\s\S]*?Hypostomus sp\./);
});
