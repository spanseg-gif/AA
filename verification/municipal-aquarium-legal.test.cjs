const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = process.cwd();
const catalogue = fs.readFileSync(path.join(root, 'src/data/aquarium-catalog.ts'), 'utf8');
const legalExclusions = fs.readFileSync(path.join(root, 'docs/SA_AQUARIUM_LEGAL_EXCLUSIONS.md'), 'utf8');
const masterRegister = fs.readFileSync(path.join(root, 'docs/MASTER_REGISTER.md'), 'utf8');
const packageJson = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));

const municipalNotes = [
  'buffaloCityMunicipalFishNote',
  'solPlaatjeMunicipalFishNote',
  'polokwaneMunicipalFishNote',
  'mbombelaMunicipalFishNote',
  'msunduziMunicipalFishNote',
  'georgeMunicipalFishNote',
  'tshwaneMunicipalFishNote',
  'johannesburgMunicipalFishNote',
  'ethekwiniMunicipalFishNote',
  'inxubaYethembaMunicipalFishNote',
  'rustenburgMunicipalFishNote',
  'mahikengMunicipalFishNote',
  'nelsonMandelaBayMunicipalFishNote',
  'kougaMunicipalFishNote',
  'ndlambeMunicipalFishNote',
];

const unresolvedStatuses = [
  'Buffalo City / Greater East London home aquarium fish: NOT CHECKED YET',
  'Sol Plaatje home aquarium fish: NOT CHECKED YET',
  'Polokwane home aquarium fish: NOT CHECKED YET',
  'Mbombela home aquarium fish: NOT CHECKED YET',
  'Msunduzi home aquarium fish: NOT CHECKED YET',
  'George home aquarium fish: NOT CHECKED YET',
  'Tshwane home aquarium fish: NOT CHECKED YET',
  'Johannesburg municipal home keeping **NOT YET CHECKED**',
  'eThekwini home aquarium fish: NOT CHECKED YET',
  'Inxuba Yethemba home aquarium fish: NOT CHECKED YET',
  'Rustenburg home aquarium fish: NOT CHECKED YET',
  'Mahikeng home aquarium fish: NOT CHECKED YET',
  'Nelson Mandela Bay home aquarium fish: NOT CHECKED YET',
  'Kouga home aquarium fish: NOT CHECKED YET',
  'Ndlambe home aquarium fish: NOT CHECKED YET',
  'Ngaka Modiri Molema district home aquarium fish: NOT CHECKED YET',
  'Ramotshere Moiloa home aquarium fish: NOT CHECKED YET',
  'Ditsobotla home aquarium fish: NOT CHECKED YET',
  'Ratlou home aquarium fish: NOT CHECKED YET',
  'Tswaing home aquarium fish: NOT CHECKED YET',
];

test('all municipal aquarium legal holds are defined and applied to fish profiles', () => {
  for (const symbol of municipalNotes) {
    assert.ok(catalogue.includes('const ' + symbol + ' ='), symbol + ' must be defined');
    assert.ok(catalogue.includes(symbol), symbol + ' must be referenced by the legal profile builder');
    const occurrences = catalogue.split(symbol).length - 1;
    assert.ok(occurrences >= 3, symbol + ' must be applied to both freshwater/brackish and marine-only profile paths');
  }
});

test('all unresolved municipal home-keeping statuses remain explicit in the legal register', () => {
  for (const status of unresolvedStatuses) {
    assert.ok(legalExclusions.includes(status), 'Missing legal status: ' + status);
  }
  assert.ok(masterRegister.includes('Municipal aquarium-law corrections'), 'Master register must record the municipal audit work');
});

test('Buffalo City index and current municipal animal rules are described accurately', () => {
  assert.ok(catalogue.includes('PN 93/2000') && catalogue.includes('plain tick meaning'));
  assert.ok(catalogue.includes('Municipal Health Services By-law, 2017'));
  assert.ok(catalogue.includes('Section 115(3)') && catalogue.includes('Section 136'));
  assert.ok(catalogue.includes('section 86 repeal clause') || catalogue.includes('section 86'));
  assert.ok(legalExclusions.includes('plain tick, which the index legend defines as “Copy available”'));
  assert.ok(legalExclusions.includes('Buffalo City / Greater East London home aquarium fish: NOT CHECKED YET'));
});

test('Tshwane is not incorrectly shown as automatically permitted and eThekwini drafts are not treated as law', () => {
  assert.ok(catalogue.includes('CITY OF TSHWANE — HOME AQUARIUM FISH: NOT CHECKED YET'));
  assert.ok(!legalExclusions.includes('Ordinary home aquarium fish: **YES at municipal level**'));
  assert.ok(catalogue.includes('Public Health By-law PDF located on the municipal site is marked “for public participation”'));
  assert.ok(legalExclusions.includes('The Public Health By-law PDF located on the municipal website is marked “for public participation”'));
});

test('George and Inxuba Yethemba commencement, definitions and permit uncertainties are preserved', () => {
  assert.ok(catalogue.includes('Provincial Gazette Extraordinary 8794'));
  assert.ok(catalogue.includes('Gazette publication has not been verified'));
  assert.ok(catalogue.includes('Provincial Gazette 5503'));
  assert.ok(catalogue.includes('Section 4(1) requires written municipal permission'));
  assert.ok(catalogue.includes('Section 31 repeals earlier municipal by-laws'));
  assert.ok(legalExclusions.includes('George home aquarium fish: NOT CHECKED YET'));
  assert.ok(legalExclusions.includes('Inxuba Yethemba home aquarium fish: NOT CHECKED YET'));
});

test('Rustenburg is held unresolved until the 2005 animal by-law text is obtained', () => {
  assert.ok(catalogue.includes('Gazette 6205') && catalogue.includes('6 September 2005'));
  assert.ok(legalExclusions.includes('Rustenburg home aquarium fish: NOT CHECKED YET'));
});

test('Ditsobotla Ratlou and Tswaing local aquarium legal statuses remain unresolved', () => {
  for (const symbol of ['ditsobotlaMunicipalFishNote','ratlouMunicipalFishNote','tswaingMunicipalFishNote']) {
    assert.ok(catalogue.includes('const ' + symbol + ' ='), symbol + ' must be defined');
    assert.ok(catalogue.includes(symbol), symbol + ' must be applied to fish profiles');
  }
  assert.ok(catalogue.includes('2023/2024 public notice'));
  assert.ok(catalogue.includes('Ratlou’s 2023/2024 Annual Report'));
  assert.ok(catalogue.includes('Tswaing’s official 2025/2026 IDP'));
  for (const status of ['Ditsobotla home aquarium fish: NOT CHECKED YET','Ratlou home aquarium fish: NOT CHECKED YET','Tswaing home aquarium fish: NOT CHECKED YET']) {
    assert.ok(legalExclusions.includes(status), status + ' must remain unresolved');
  }
});

test('Ramotshere Moiloa 2015 animal-keeping by-law remains unresolved pending full text', () => {
  assert.ok(catalogue.includes('const ramotshereMunicipalFishNote ='));
  assert.ok(catalogue.includes('ramotshereMunicipalFishNote'));
  assert.ok(catalogue.includes('Local Authority Notice 107 of 2015'));
  assert.ok(catalogue.includes('North West Provincial Gazette 7511'));
  assert.ok(legalExclusions.includes('Ramotshere Moiloa home aquarium fish: NOT CHECKED YET'));
  assert.ok(legalExclusions.includes('The full operative text has not yet been obtained for review'));
});

test('Ngaka Modiri Molema draft health by-law is not treated as enacted law', () => {
  assert.ok(catalogue.includes('const ngakaModiriMolemaDistrictFishNote ='));
  assert.ok(catalogue.includes('ngakaModiriMolemaDistrictFishNote'));
  assert.ok(catalogue.includes('expressly labelled “Draft”'));
  assert.ok(catalogue.includes('Municipal Health Services Draft By-Laws'));
  assert.ok(legalExclusions.includes('Ngaka Modiri Molema district home aquarium fish: NOT CHECKED YET'));
  assert.ok(legalExclusions.includes('The document is expressly labelled **Draft**'));
});

test('Current Dr Kenneth Kaunda district by-law is applied to fish without inventing a permit', () => {
  assert.ok(catalogue.includes('const drKennethKaundaDistrictFishNote ='));
  assert.ok(catalogue.includes('drKennethKaundaDistrictFishNote'));
  assert.ok(catalogue.includes('Provincial Gazette 8858'));
  assert.ok(catalogue.includes('Section 3(1)(r) specifically names domesticated fish'));
  assert.ok(catalogue.includes('Sections 16(1) and 18(1) apply the animal-health nuisance chapter to fish'));
  assert.ok(catalogue.includes('does not create a general permit requirement for an ordinary home aquarium'));
  assert.ok(legalExclusions.includes('Dr Kenneth Kaunda District Municipality'));
  assert.ok(legalExclusions.includes('The 2025 by-law expressly repeals the district\'s 2012 Municipal Health By-law'));
});

test('Rustenburg district public-health by-law is not overstated as a fish permit rule', () => {
  assert.ok(catalogue.includes('Bojanala Platinum District Municipal Health Services Public Health By-law, 2022'));
  assert.ok(catalogue.includes('North West Gazette 8416'));
  assert.ok(catalogue.includes('fish are not expressly named'));
  assert.ok(legalExclusions.includes('Bojanala Platinum District Municipal Health Services Public Health By-law, 2022'));
  assert.ok(legalExclusions.includes('Rustenburg home aquarium fish: NOT CHECKED YET'));
});

test('Mahikeng animal by-law fish classification and written-permission uncertainty are preserved', () => {
  assert.ok(catalogue.includes('North West Provincial Gazette 6548'));
  assert.ok(catalogue.includes('Local Authority Notice 464'));
  assert.ok(catalogue.includes('Section 2 requires written municipal permission'));
  assert.ok(catalogue.includes('fish are not expressly named'));
  assert.ok(catalogue.includes('Animal Pound By-law'));
  assert.ok(legalExclusions.includes('Mahikeng home aquarium fish: NOT CHECKED YET'));
  assert.ok(legalExclusions.includes('Mahikeng Local Municipality (formerly Mafikeng)'));
});

test('Nelson Mandela Bay aquarium fish status remains unresolved under the 2010 animal-keeping by-law', () => {
  assert.ok(catalogue.includes('const nelsonMandelaBayMunicipalFishNote ='), 'Nelson Mandela Bay legal hold must be defined');
  assert.ok(catalogue.includes('nelsonMandelaBayMunicipalFishNote'), 'Nelson Mandela Bay legal hold must be applied to both fish profile paths');
  assert.ok(catalogue.includes('Provincial Gazette Extraordinary 2322') && catalogue.includes('Local Authority Notice 38'), '2010 gazetted animal-keeping by-law must be identified');
  assert.ok(catalogue.includes('fish are not expressly named in either definition'), 'Fish classification must remain accurately described as unresolved');
  assert.ok(catalogue.includes('Municipal Health By-law schedule of offences'), 'Separate fish nuisance-control schedule must be distinguished from household permit rules');
  assert.ok(legalExclusions.includes('Nelson Mandela Bay home aquarium fish: NOT CHECKED YET'), 'Legal register must retain unresolved home-keeping status');
  assert.ok(legalExclusions.includes('Municipality\'s approved 2025/26 Integrated Development Plan'), 'Current municipal IDP listing must be recorded');
});

test('Kouga draft animal by-law is not treated as enacted and aquarium fish status remains unresolved', () => {
  assert.ok(catalogue.includes('const kougaMunicipalFishNote ='), 'Kouga legal hold must be defined');
  assert.ok(catalogue.includes('kougaMunicipalFishNote'), 'Kouga legal hold must be applied to both fish profile paths');
  assert.ok(catalogue.includes('Gazette 1678') && catalogue.includes('28 February 2007'), 'Existing 2007 gazetted by-law must be identified');
  assert.ok(catalogue.includes('current document-library copy is explicitly labelled DRAFT'), '2025 draft must not be represented as enacted law');
  assert.ok(catalogue.includes('no Gazette number/date or Council approval recorded'), 'Missing draft approval and Gazette details must remain visible');
  assert.ok(legalExclusions.includes('Kouga home aquarium fish: NOT CHECKED YET'), 'Legal register must retain unresolved status');
  assert.ok(legalExclusions.includes('July 2025 public notice is a request for comments'), 'Public participation notice must not be treated as promulgation');
});

test('Ndlambe aquarium fish status remains unresolved under the municipal animal by-law', () => {
  assert.ok(catalogue.includes('const ndlambeMunicipalFishNote ='), 'Ndlambe legal hold must be defined');
  assert.ok(catalogue.includes('ndlambeMunicipalFishNote'), 'Ndlambe legal hold must be applied to both fish profile paths');
  assert.ok(catalogue.includes('Pet” means a tame animal kept in a household for companionship or amusement'), 'Ndlambe pet definition must be recorded');
  assert.ok(catalogue.includes('Agri Eastern Cape and Others v Ndlambe Municipality and Others [2021] ZAECGHC 116'), 'Relevant High Court interpretation must be cited');
  assert.ok(legalExclusions.includes('Ndlambe home aquarium fish: NOT CHECKED YET'), 'Legal register must retain unresolved status');
});

test('the focused municipal legal regression suite is included in npm test', () => {
  assert.ok(packageJson.scripts.test.includes('verification/municipal-aquarium-legal.test.cjs'));
});
