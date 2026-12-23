import { useMemo, useState } from 'react';
import { AlertCircle, BookOpen, ChevronRight, ClipboardList, Leaf, Save } from 'lucide-react';

type PlantIssue = {
  id: string;
  title: string;
  signs: string;
  possible: string;
  checks: string[];
  actions: string[];
  caution: string;
};

const ISSUES: PlantIssue[] = [
  { id: 'melt', title: 'Plant melt and transition stress', signs: 'Leaves become translucent, soft, yellow or collapse after planting, moving a plant, or changing its growing conditions.', possible: 'A plant grown emersed may shed older leaves while adapting underwater. Sudden changes in light, temperature, water conditions or planting position can also contribute.', checks: ['Did this begin soon after purchase, planting or moving the plant?', 'Are older leaves melting while new growth remains firm?', 'Is the crown or rhizome buried, or has the plant been moved recently?', 'Check temperature, lighting, fertiliser and CO₂ changes.'], actions: ['Remove leaves that are mushy or decomposing; keep healthy tissue.', 'Check planting depth: keep Anubias and Java fern rhizomes exposed; do not bury sword-plant crowns.', 'Keep conditions stable and observe new growth before changing several variables.', 'Record the plant and changes in the Tank Progress Log.'], caution: 'Melt is not automatically an infection. Do not medicate ordinary transition melt.' },
  { id: 'deficiency', title: 'Possible nutrient deficiency', signs: 'Yellowing, pale new leaves, pinholes, leaf-edge damage, distorted growth or slow development.', possible: 'A nutrient shortage is one possibility, but similar symptoms can result from lighting, CO₂, root damage, water chemistry or natural leaf ageing.', checks: ['Are old leaves or new leaves affected first?', 'Are veins green while the leaf tissue is pale?', 'Are there pinholes, edge damage or distorted new leaves?', 'Review fertiliser history, plant load, light duration/intensity, CO₂ and relevant water parameters.'], actions: ['Photograph affected leaves and note whether they are old or new.', 'Review the fertiliser label and current dosing before adding anything.', 'Check whether rooted plants have access to suitable substrate nutrition.', 'Change one factor at a time and monitor new growth.'], caution: 'Leaf symptoms are clues, not a reliable stand-alone diagnosis. Do not add iron or a complete fertiliser solely because leaves are yellow.' },
  { id: 'rot', title: 'Root, stem, crown or rhizome rot', signs: 'Soft, dark, mushy or foul-smelling plant tissue; stems collapse or roots deteriorate.', possible: 'Planting too deeply, damaged tissue, poor circulation around roots or unsuitable substrate conditions may contribute. Species growth form matters.', checks: ['Is the plant a rhizome, rosette, stem or floating plant?', 'Is the rhizome or crown covered by substrate?', 'Is tissue firm or soft and decomposing?', 'Is there stagnant debris or a foul smell near the plant?'], actions: ['Remove clearly dead, mushy tissue with clean tools.', 'Expose Anubias/Java fern rhizomes and keep sword crowns above the substrate.', 'Check circulation and avoid aggressively disturbing a foul-smelling substrate pocket.', 'Reassess the remaining healthy roots and new growth.'], caution: 'Do not treat all root damage as fungal or bacterial disease; correct the planting and environmental cause first.' },
  { id: 'algae', title: 'Algae growing on plants', signs: 'Green, brown, black or fuzzy growth on leaves, stems or nearby surfaces.', possible: 'Algae type, light, nutrient availability, CO₂ stability, plant growth and local circulation all matter.', checks: ['What colour and texture is the growth?', 'Is it attached to leaves or suspended in the water?', 'How long are the lights on and has intensity changed?', 'Are plants growing actively, and has fertiliser or CO₂ changed?'], actions: ['Identify the growth before choosing a treatment.', 'Remove heavily affected or dying leaves where appropriate.', 'Review light, plant mass, circulation and nutrient/CO₂ consistency together.', 'Avoid changing light, fertiliser and CO₂ all at once.'], caution: 'Seven to eight hours of light is not a universal prescription. Algaecides can harm plants and aquarium animals.' },
  { id: 'pests', title: 'Pests and hitchhikers', signs: 'Small snails, eggs, worms, hydra-like organisms, larvae or unexplained grazing damage.', possible: 'New plants can carry hitchhikers. Different organisms have very different risks; a small worm is not automatically planaria or a threat.', checks: ['Can you photograph the organism clearly?', 'Is it on the plant, glass, substrate or animal?', 'Does it have a distinct head, body shape or movement?', 'Were new plants or livestock introduced recently?'], actions: ['Identify the organism before treating.', 'Inspect and quarantine new plants where practical.', 'Remove confirmed unwanted organisms mechanically when appropriate.', 'Check treatment safety for fish, shrimp, snails and other invertebrates before use.'], caution: 'Never blanket-treat a mixed aquarium based only on the word “worm” or “snail”.' },
  { id: 'infection', title: 'Suspected fungal or bacterial damage', signs: 'Spreading lesions, soft tissue breakdown, unusual growths or persistent deterioration.', possible: 'Infection may affect damaged tissue, but poor conditions, pests and normal biofilm can look similar.', checks: ['Is the damage spreading to otherwise healthy tissue?', 'Is the affected tissue soft, slimy or foul-smelling?', 'Are fish or invertebrates also showing symptoms?', 'Check water quality and recent changes.'], actions: ['Remove severely decayed plant tissue without damaging healthy growth.', 'Check ammonia and nitrite if decomposition or livestock distress is present.', 'Isolate a plant only if it can be done safely and helps prevent spread.', 'Seek reliable identification before using a dip or medication.'], caution: 'Do not use bleach, peroxide or medication as a universal plant treatment. Dips can harm plants and tank inhabitants.' },
  { id: 'environment', title: 'Lighting, CO₂ and growing conditions', signs: 'Weak or leggy growth, leaf loss, poor colour, algae pressure or failure to establish.', possible: 'Light, carbon availability, nutrients, circulation, substrate and plant species requirements interact; one isolated symptom rarely identifies the cause.', checks: ['Identify the plant and its growth form.', 'Record light duration and intensity if known.', 'Check whether CO₂ is used and whether delivery is stable.', 'Review fertiliser, substrate, water parameters and circulation.'], actions: ['Confirm species-specific requirements first.', 'Avoid abrupt or simultaneous changes to lighting, CO₂ and fertiliser.', 'Make a measured adjustment and observe new growth.', 'Keep a dated record of settings and plant response.'], caution: 'Do not assume every plant needs injected CO₂ or stronger lighting.' },
];

const SOURCES = [
  { label: 'AquariumPlants.co.za — Plant pests and diseases', url: 'https://www.aquariumplants.co.za/disease.htm', type: 'South African specialist reference' },
  { label: 'Green Aqua — Common plant deficiency symptoms', url: 'https://greenaqua.hu/en/blog/post/the-most-common-plant-deficiency-symptoms-in-the-aquarium', type: 'Planted-aquarium reference' },
  { label: 'Aqua Design — Aquarium plant diseases and prevention', url: 'https://aquadesign.pk/understanding-aquarium-plant-diseases-types-dangers-common-issues-prevention/', type: 'General overview; treatment claims require checking' },
  { label: 'Aquarium Co-Op — Why aquarium plants melt', url: 'https://www.aquariumcoop.com/blogs/aquarium/why-do-aquarium-plants-melt', type: 'Aquarium specialist reference' },
  { label: 'Aquarium Co-Op — How to plant live aquarium plants', url: 'https://www.aquariumcoop.com/blogs/aquarium/how-to-plant-live-aquarium-plants', type: 'Planting and rhizome guidance' },
  { label: 'Aquarium Co-Op — Aquarium plant nutrient deficiencies', url: 'https://www.aquariumcoop.com/blogs/aquarium/aquarium-plant-nutrient-deficiencies', type: 'Nutrient symptom reference' },
];

export default function AquaticPlantHealth() {
  const [issueId, setIssueId] = useState('melt');
  const [plant, setPlant] = useState('');
  const [symptoms, setSymptoms] = useState('');
  const [onset, setOnset] = useState('');
  const [leafAge, setLeafAge] = useState('Not sure');
  const [tankChanges, setTankChanges] = useState('');
  const [readings, setReadings] = useState('');
  const [logMessage, setLogMessage] = useState('');
  const issue = useMemo(() => ISSUES.find(item => item.id === issueId) || ISSUES[0], [issueId]);

  const saveLog = () => {
    const entry = { id: String(Date.now()), createdAt: new Date().toLocaleString(), plant, issue: issue.title, symptoms, onset, leafAge, tankChanges, readings, actions: issue.actions };
    try {
      const key = 'aa-plant-health-progress-log-v1';
      const previous = JSON.parse(localStorage.getItem(key) || '[]');
      localStorage.setItem(key, JSON.stringify([entry, ...previous].slice(0, 100)));
      setLogMessage('Plant observation and suggested follow-up steps saved on this device.');
    } catch {
      setLogMessage('The observation is visible here, but this browser could not save it locally.');
    }
  };

  return (
    <div className="plant-health-page">
      <section className="selection-block plant-health-intro">
        <span className="eyebrow"><Leaf size={14}/> PLANT HEALTH &amp; PROBLEMS</span>
        <h2>Investigate what is happening to your aquatic plants</h2>
        <p>Start with the plant and the symptoms. The guidance below separates possible causes from confirmed observations. It does not diagnose disease from a leaf symptom alone.</p>
        <div className="plant-health-safety"><AlertCircle size={18}/><span>Before adding any treatment, check the exact ingredients and safety for every fish, shrimp, snail and other inhabitant in the aquarium. If the cause is unclear, do not medicate by guesswork.</span></div>
      </section>

      <section className="selection-block">
        <h2>Choose the problem that best matches what you see</h2>
        <div className="plant-issue-grid">
          {ISSUES.map(item => <button key={item.id} className={issueId === item.id ? 'plant-issue-tile active' : 'plant-issue-tile'} onClick={() => { setIssueId(item.id); setLogMessage(''); }}><strong>{item.title}</strong><ChevronRight size={17}/></button>)}
        </div>
        <article className="plant-issue-detail">
          <span className="eyebrow">POSSIBLE PROBLEM · INVESTIGATION GUIDE</span>
          <h3>{issue.title}</h3>
          <p><strong>What you may notice:</strong> {issue.signs}</p>
          <p><strong>Possible explanation:</strong> {issue.possible}</p>
          <h4>Questions to investigate</h4>
          <ul>{issue.checks.map(item => <li key={item}>{item}</li>)}</ul>
          <h4>Suggested action sequence</h4>
          <ol>{issue.actions.map(item => <li key={item}>{item}</li>)}</ol>
          <div className="plant-health-safety"><AlertCircle size={17}/><span>{issue.caution}</span></div>
        </article>
      </section>

      <section className="selection-block plant-health-intake">
        <span className="eyebrow"><ClipboardList size={14}/> OBSERVATION &amp; FOLLOW-UP</span>
        <h2>Record your plant's condition</h2>
        <p>These details help compare the problem over time. Leave unknown values blank rather than guessing.</p>
        <label>Plant name (if known)<input value={plant} onChange={event => setPlant(event.target.value)} placeholder="e.g. Anubias, Java fern, Amazon sword"/></label>
        <label>What symptoms do you see?<textarea value={symptoms} onChange={event => setSymptoms(event.target.value)} placeholder="Describe the affected leaves, colour, texture and how much of the plant is affected."/></label>
        <div className="plant-intake-grid">
          <label>When did it start?<input value={onset} onChange={event => setOnset(event.target.value)} placeholder="Approximate date or duration"/></label>
          <label>Which leaves are affected?<select value={leafAge} onChange={event => setLeafAge(event.target.value)}><option>Not sure</option><option>Older leaves first</option><option>New leaves first</option><option>Both old and new leaves</option><option>Whole plant</option></select></label>
        </div>
        <label>Recent changes (light, fertiliser, CO₂, substrate, water changes, new plants)<textarea value={tankChanges} onChange={event => setTankChanges(event.target.value)} placeholder="Include what changed and roughly when."/></label>
        <label>Relevant water readings (if tested)<textarea value={readings} onChange={event => setReadings(event.target.value)} placeholder="Include values, units and test method, or leave blank if unknown."/></label>
        <button className="primary-button" type="button" onClick={saveLog}><Save size={16}/> Save to Tank Progress Log</button>
        {logMessage && <p className="plant-log-message" role="status">{logMessage}</p>}
        <p className="topic-help">This log is stored locally in this browser on this device. It is not yet synced to an individual My Aquarium tank or shared between devices.</p>
      </section>

      <section className="selection-block plant-health-sources">
        <span className="eyebrow"><BookOpen size={14}/> RESEARCH &amp; EVIDENCE</span>
        <h2>Sources used</h2>
        <p>Specialist articles provide practical guidance, but their treatment recommendations are not automatically adopted. Symptoms can overlap and species requirements differ.</p>
        <div className="plant-source-list">{SOURCES.map(source => <article key={source.url}><div><strong>{source.label}</strong><small>{source.type}</small></div><a href={source.url} target="_blank" rel="noreferrer">Read source ↗</a></article>)}</div>
      </section>
    </div>
  );
}
