import type { FishResearchProfile } from './fish-research-profiles';
type Draft = Omit<FishResearchProfile, 'researchChecklist'>;
const legalPending = 'Current South African import, possession, transport and invasive-species requirements have not been verified. Check official requirements before acquisition or movement; never release aquarium fish.';
const feeding = (foods: string, method: string, access: string) => [
'Adult feeding frequency: No species-specific captive schedule verified; one or two small measured feedings daily is a practical starting point only.',
'Juvenile feeding frequency: No verified juvenile schedule; offer appropriately sized small meals daily during growth.',
'Fry feeding frequency: No verified captive fry schedule or first-food protocol; captive rearing is unresolved.',
'Suitable food types: '+foods,
'Feeding behaviour and method: '+method,
'Portion sizes: No measured species-specific ration established; offer modest portions consumed promptly.',
'Feeding access in community aquariums: '+access,
'Leftover food and removal: Remove uneaten foods promptly and maintain stable water quality.',
'Signs of underfeeding: Progressive thinning, poor growth, reduced activity or repeated failure to reach food.',
'Signs of overfeeding: Persistent leftovers, excess waste, fouled substrate or deteriorating water quality.'
];
const profile=(id:string,data:Omit<Draft,'id'|'status'>):Draft=>({id,status:'research-incomplete',...data});
export const BRACKISH_FISH_RESEARCH_BATCH_06:Record<string,Draft>={
'ariopsis-seemanni':profile('ariopsis-seemanni',{
reviewedOn:'2026-12-27',
identification:'Colombian Shark Catfish — Ariopsis seemanni (Günther, 1864), family Ariidae. Also called Tete Sea Catfish and Silver-Tipped Shark. It is a sea catfish, not a true shark.',
adultSizeAndFootprint:'Maximum published size is approximately 44.4 cm total length; specialist aquarium guidance describes adults around 35 cm standard length. Specialist guidance recommends a base around 240 × 60 cm (~864 L). Treat this as a strong minimum recommendation, not proof that a typical home setup is adequate.',
originAndHabitat:'Eastern Pacific coast of Central and north-western South America. Common around Pacific river mouths and coastal brackish/marine waters, while also entering medium and large rivers. Juveniles move upstream into freshwater after mouthbrooding; adults return toward coastal marine habitat.',
waterAndStability:'Species records include freshwater, brackish and marine environments. Seriously Fish and Quality Marine describe adults as living mainly in brackish conditions and allow brackish or full-marine keeping, while FishBase aquarium notes describe adults in seawater. These adult salinity recommendations conflict, so the primary aquarium water type remains pending. Juvenile freshwater tolerance is not a long-term adult freshwater recommendation. Published 22–26°C, pH 6.8–8.0 and 8–30 dH records are environmental data, not one captive target.',
flowOxygenSubstrate:'Requires an exceptionally large, well-filtered aquarium with strong oxygenation and open swimming room. Avoid sharp décor and maintain stable conditions. Its size and life-cycle migration make ordinary community aquaria unsuitable.',
socialBehaviour:'A large, active coastal catfish. Adult social grouping and minimum group size are not adequately established. Do not assume it is a suitable small community shoaler.',
dietAndHealth:'Predatory/omnivorous sea catfish. Provide appropriately sized meaty foods and a varied carnivorous diet; detailed captive nutritional trials are limited. The first dorsal and pectoral spines are venomous and can cause painful injuries; handling and maintenance require extreme caution.',
lifespanGrowthSourcing:'Published maximum is approximately 44.4 cm TL. Captive lifespan and growth rate are not reliably established. Juveniles are often sold much smaller than their eventual adult size; do not assess suitability from shop-size specimens.',
breeding:'Males are mouthbrooders. After incubation, males carry young upstream into freshwater rivers, where early life stages develop before the fish migrate back toward coastal areas. Reliable captive breeding and fry-rearing protocols are not established.',
communitySuitability:{verdict: 'No',reason:'Not recommended for routine home aquariums or ordinary community stocking. Adults become large and require exceptional swimming space; sources disagree on whether long-term adult care should be brackish or full marine. Juvenile freshwater tolerance is not an adult freshwater recommendation. Venomous fin spines add a serious handling hazard. Educational identification only, not a stocking suggestion.'},
southAfricaLegal:legalPending,
unresolved:['Reconcile conflicting adult brackish-versus-marine aquarium recommendations and confirm freshwater juvenile migration from primary life-history studies.','No dependable captive lifespan, adult group size or long-term captive breeding protocol is established.','Check current South African import, possession, transport and invasive-species requirements.'],
sources:[
{label:'FishBase — Ariopsis seemanni',url:'https://www.fishbase.org/summary/13480'},
{label:'Seriously Fish — Ariopsis seemanni',url:'https://www.seriouslyfish.com/species/ariopsis-seemanni'},
{label:'ScotCat — Ariopsis seemanni factsheet',url:'https://www.scotcat.com/factsheets/ariopsis_seemanni.htm'},
{label:'FishBase Field Guide — Ariopsis seemanni',url:'https://fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Ariopsis&SpeciesName=seemanni&pda=1&sps='},
{label:'Quality Marine — White Tip Shark Catfish',url:'https://www.qualitymarine.com/news/white-tip-shark-catfish-ariopsis-seemanni/'}],
appliedResearchNotes:[
{section:'3. Aquarium size and environment',notes:['Maximum published size is about 44.4 cm TL. Specialist guidance gives a 240 × 60 cm base (~864 L); this is a strong minimum recommendation, not proof that a typical home setup is adequate.']},
{section:'4. Water parameters',notes:['Sources disagree on adult salinity: Seriously Fish and Quality Marine describe long-term brackish care, while FishBase notes adults in seawater. The water-type assignment remains pending; juvenile freshwater tolerance is not an adult freshwater recommendation. Published 22–26°C, pH 6.8–8.0 and 8–30 dH records are environmental data, not a single aquarium target.']},
{section:'5. Substrate and aquarium layout',notes:['Prioritise a very large open swimming area, robust filtration and high oxygenation. Avoid sharp décor and plan maintenance around venomous fin spines.']},
{section:'6. Feeding and nutrition',notes:feeding('Appropriately sized meaty foods and a varied carnivorous diet; precise captive nutritional requirements are not established.','Large predatory/omnivorous catfish; use suitable meaty foods and observe complete consumption.','Not suitable for ordinary community aquariums; large adults and predatory feeding make small tankmates unsafe.')},
{section:'7. Behaviour and temperament',notes:['Large, active coastal catfish. Adult social requirements are not sufficiently established.']},
{section:'8. Tankmates and compatibility',notes:['No routine community recommendation. Any cohabitants would need to be robust, similarly sized and compatible with adult marine conditions, with extraordinary space and filtration.']},
{section:'9. Breeding and reproduction',notes:['Males mouthbrood. After incubation, males carry young upstream into freshwater rivers; juveniles later migrate back toward coastal areas. Captive breeding is not established.']},
{section:'11. Special considerations',notes:['Dorsal and pectoral spines are venomous and can cause painful injuries. Avoid handling and take extreme care during maintenance.']}
]}),
'polynemus-multifilis':profile('polynemus-multifilis',{
reviewedOn:'2026-12-27',
identification:'Elegant Paradise Fish — Polynemus multifilis Temminck & Schlegel, 1843, family Polynemidae (threadfins). Do not confuse it with Paradise Threadfin (Polynemus paradiseus), a separate species already in the catalogue.',
adultSizeAndFootprint:'Maximum published size is approximately 28 cm standard length. It is a substantial, bottom-associated threadfin; a large aquarium with a broad sandy or muddy-style bottom and open swimming room would be required. A defensible minimum footprint has not been established.',
originAndHabitat:'Thailand and Indonesia. Found in middle and lower reaches of larger rivers and in estuaries, usually over sandy or muddy bottoms. Recorded from freshwater and brackish environments; available evidence does not establish marine water as a normal requirement.',
waterAndStability:'Freshwater and brackish records are documented, but reliable species-specific captive temperature, pH, hardness and salinity ranges were not located. Do not copy parameters from other threadfin species. Stable, well-oxygenated water is a cautious general requirement, not a verified species-specific range.',
flowOxygenSubstrate:'Demersal species associated with sandy or muddy river and estuary bottoms. Aquarium substrate, current preference, oxygen demand and minimum footprint are not established. Adult size and feeding ecology make a small aquarium unsuitable.',
socialBehaviour:'Reliable captive social behaviour, group size and territoriality data are not established. Do not recommend a group or community arrangement without species-specific evidence.',
dietAndHealth:'Wild diet includes crustaceans, small fishes and other benthic organisms. Captive food acceptance, feeding frequency, nutritional balance and medication sensitivities are not established. Treat as a predatory benthic feeder rather than assuming it accepts dry foods.',
lifespanGrowthSourcing:'Maximum published size is approximately 28 cm SL. Captive lifespan, growth rate, availability and long-term aquarium history are not established. It is also a food fish in parts of its native range; ornamental suitability should not be inferred from occasional trade records.',
breeding:'Detailed species-specific spawning, egg, larval and parental-care information suitable for aquarium breeding was not verified. Do not transfer breeding assumptions from Paradise Threadfin or other Polynemus species.',
communitySuitability:{verdict: 'No',reason:'Not recommended for routine home-aquarium community stocking at present. It reaches about 28 cm SL, eats fish and crustaceans, and lacks reliable species-specific captive water, tank-size and social guidance. Educational research record only until practical lifelong care is demonstrated.'},
southAfricaLegal:legalPending,
unresolved:['Find primary species-specific captive husbandry evidence, including temperature, pH, hardness and salinity needs.','Establish a defensible adult tank footprint, flow and substrate requirements.','Verify social behaviour, compatibility, captive diet and feeding schedule.','Find species-specific breeding and larval information; do not borrow from P. paradiseus.','Check current South African import, possession, transport and invasive-species requirements.'],
sources:[
{label:'FishBase — Polynemus multifilis',url:'https://www.fishbase.org/summary/14508'},
{label:'FishBase Field Guide — Polynemus multifilis',url:'https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Polynemus&SpeciesName=multifilis&print=&sps='}],
appliedResearchNotes:[
{section:'3. Aquarium size and environment',notes:['Maximum published size is about 28 cm SL. No reliable minimum aquarium footprint is established; a small tank is unsuitable for this active, substantial threadfin.']},
{section:'4. Water parameters',notes:['Species records list freshwater and brackish environments. Species-specific captive temperature, pH, hardness and SG/ppt targets remain unknown; do not borrow values from other threadfins.']},
{section:'5. Substrate and aquarium layout',notes:['Wild records place it over sandy or muddy bottoms in lower rivers and estuaries. Exact captive substrate and flow requirements remain unresolved.']},
{section:'6. Feeding and nutrition',notes:feeding('Crustaceans, small fishes and benthic organisms are documented in the wild; captive diet and prepared-food acceptance remain unknown.','Demersal/benthic feeder; species-specific aquarium feeding behaviour is not documented.','Not recommended for community tanks. Small fishes and crustaceans are part of its natural diet and may be prey.')},
{section:'7. Behaviour and temperament',notes:['Reliable captive social behaviour and group-size requirements are not established.']},
{section:'8. Tankmates and compatibility',notes:['No safe community tankmate list is supported. Its predatory diet and adult size create risk for small fish and crustaceans.']},
{section:'9. Breeding and reproduction',notes:['Species-specific captive spawning, eggs, larval development and parental care remain unresolved. Do not transfer information from Polynemus paradiseus.']}
]})
};
