import { useMemo, useState } from 'react';
import { AlertCircle, Search } from 'lucide-react';
import { fishEntries, plantEntries } from './Medical';
import { TREATMENT_GUIDES } from '../data/learning-guides';
import { EQUIPMENT_GUIDES } from '../data/equipment-guides';
import { MEDICAL_PREVENTION_ACTIONS } from '../data/fault-finding-prevention';

type Filter = 'All' | 'Fish health' | 'Plant health' | 'Equipment & filtration' | 'Aquarium problems';

const filters: Filter[] = ['All', 'Fish health', 'Plant health', 'Equipment & filtration', 'Aquarium problems'];

type TankBackground = {
  id: string; name: string; waterType?: string; volume?: string; length?: string; width?: string; height?: string;
  fish?: { id: string; name: string; quantity: number; group?: string }[];
  plants?: string;
  plantEntries?: { id: string; name: string; quantity?: number; notes?: string }[];
  equipment?: string; readings?: string; treatments?: string; history?: string; parameters?: Record<string, string>;
};

type Props = { tanks?: TankBackground[] };

export default function FaultFinding({ tanks = [] }: Props) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('All');
  const [selectedTankId, setSelectedTankId] = useState('');
  const [problem, setProblem] = useState('');
  const selectedTank = tanks.find(tank => tank.id === selectedTankId);
  const needle = query.trim().toLowerCase();
  const stopWords = new Set(['a', 'an', 'and', 'are', 'at', 'for', 'from', 'i', 'in', 'is', 'it', 'me', 'my', 'of', 'on', 'the', 'to', 'with', 'fish', 'tank', 'something', 'got', 'have', 'there', 'around', 'full', 'suddenly', 'versus', 'vs', 've', 'turning', 'then', 'just', 'now', 'really', 'making', 'funny', 'sounds', 'keeps', 'keep', 'seems', 'very']);
  const normaliseSearch = (value: string) => value.toLowerCase()
    .replace(/\b(ich|ick|ichthyophthirius multifiliis)\b/g, ' white spot ')
    .replace(/\bwhite\s+spots?\b/g, ' white spot ')
    .replace(/\bspots\b/g, 'spot')
    .replace(/\bplants\b/g, 'plant')
    .replace(/\bleaves\b/g, 'leaf')
    .replace(/\b(dying|die|dead|wilting|wilt)\b/g, 'deteriorat')
    .replace(/\byellowing\b/g, 'yellow')
    .replace(/\bgreening\b/g, 'green')
    .replace(/\b(grew|growing)\b/g, 'growth')
    .replace(/\bfast\b/g, 'rapid')
    .replace(/\bnot\s+working\b/g, 'failure')
    .replace(/\b(failed|failing|stopped|stop|stopping|wont|won't)\b/g, 'failure')
    .replace(/\b(noisy|rattling|rattle|buzzing|humming)\b/g, 'noise')
    .replace(/\bfunny\s+noise\b/g, 'noise')
    .replace(/\bstuck\s+on\b/g, 'overheating')
    .replace(/\bnot\s+heating\b/g, 'heater failure')
    .replace(/\bsnails\b/g, 'snail')
    .replace(/\bdriftwood\b/g, 'wood')
    .replace(/\bfluff(y)?\b/g, 'biofilm')
    .replace(/\bfilm\b/g, 'biofilm')
    .replace(/\bwhite\s+algae\b/g, 'white biofilm')
    .replace(/\bsalt[- ]grain(s)?\b/g, ' white spot ')
    .replace(/\bgrains?\s+of\s+salt\b/g, ' white spot ')
    .replace(/\bwhitespot\b/g, 'white spot');
  // Treat separate observations as independent search groups. Within each group,
  // require its meaningful words to match; across groups, show results for either
  // symptom so a combined description does not hide relevant investigations.
  const searchGroups = normaliseSearch(needle)
    .split(/[,;]|\\b(?:and|also|while|but|plus)\\b/)
    .map(group => group.split(/[^a-z0-9]+/).filter(term => term.length > 1 && !stopWords.has(term)))
    .filter(group => group.length > 0);
  const searchable = (values: string[]) => normaliseSearch(values.join(' '));
  const matches = (values: string[]) => {
    if (!searchGroups.length) return true;
    const all = searchable(values);
    return searchGroups.some(group => group.every(term => all.includes(term)));
  };
  const relevance = (values: string[]) => {
    const name = searchable([values[0] || '']);
    const all = searchable(values);
    return searchGroups.reduce((score, group) => score + (group.every(term => all.includes(term))
      ? group.reduce((groupScore, term) => groupScore + (name.includes(term) ? 10 : 2), 0)
      : 0), 0);
  };
  const fish = useMemo(() => fishEntries
    .filter(item => matches([item.name, item.group, item.summary, item.signs, item.cause, item.diagnosis, item.treatment]))
    .sort((a, b) => relevance([b.name, b.group, b.summary, b.signs, b.cause, b.diagnosis, b.treatment]) - relevance([a.name, a.group, a.summary, a.signs, a.cause, a.diagnosis, a.treatment])), [needle]);
  const plants = useMemo(() => plantEntries
    .filter(item => matches([item.name, item.group, item.summary, item.signs, item.cause, item.diagnosis, item.treatment]))
    .sort((a, b) => relevance([b.name, b.group, b.summary, b.signs, b.cause, b.diagnosis, b.treatment]) - relevance([a.name, a.group, a.summary, a.signs, a.cause, a.diagnosis, a.treatment])), [needle]);
  const equipment = useMemo(() => [...TREATMENT_GUIDES, ...EQUIPMENT_GUIDES]
    .filter(item => item.category === 'Equipment & filtration' && matches([item.title, item.whatItMeans, item.searchTerms?.join(' ') || '', item.firstSteps.join(' '), item.cautions.join(' '), item.correctiveActions?.join(' ') || '', item.preventativeActions?.join(' ') || '', item.visualComparison?.map(visual => [visual.label, visual.appearance, visual.usualLocation, visual.distinguishingClue].join(' ')).join(' ') || '']))
    .sort((a, b) => relevance([b.title, b.whatItMeans, b.searchTerms?.join(' ') || '', b.firstSteps.join(' '), b.cautions.join(' ')]) - relevance([a.title, a.whatItMeans, a.searchTerms?.join(' ') || '', a.firstSteps.join(' '), a.cautions.join(' ')])), [needle]);
  const water = useMemo(() => TREATMENT_GUIDES
    .filter(item => item.id !== 'white-spots' && item.category !== 'Equipment & filtration' && matches([item.title, item.whatItMeans, item.searchTerms?.join(' ') || '', item.firstSteps.join(' '), item.cautions.join(' '), item.correctiveActions?.join(' ') || '', item.preventativeActions?.join(' ') || '', item.visualComparison?.map(visual => [visual.label, visual.appearance, visual.usualLocation, visual.distinguishingClue].join(' ')).join(' ') || '']))
    .sort((a, b) => relevance([b.title, b.whatItMeans, b.searchTerms?.join(' ') || '', b.firstSteps.join(' '), b.cautions.join(' ')]) - relevance([a.title, a.whatItMeans, a.searchTerms?.join(' ') || '', a.firstSteps.join(' '), a.cautions.join(' ')])), [needle]);

  const showFish = filter === 'All' || filter === 'Fish health';
  const showPlants = filter === 'All' || filter === 'Plant health';
  const showEquipment = filter === 'All' || filter === 'Equipment & filtration';
  const showWater = filter === 'All' || filter === 'Aquarium problems';
  const resultCount = (showFish ? fish.length : 0) + (showPlants ? plants.length : 0) + (showEquipment ? equipment.length : 0) + (showWater ? water.length : 0);

  return (
    <section className="selection-block fault-finding-library">
      <span className="eyebrow">AQUARIUM PROBLEM SOLVING</span>
      <h2>Fault Finding</h2>
      <p>Describe one problem or several things happening together. You can mention fish, plants, equipment, water or recent changes in the same description. You do not need to know the diagnosis or technical name.</p>

      <section className="fault-tank-reference" aria-label="Optional saved tank background">
        <label htmlFor="fault-tank-select">Use saved tank details (optional)</label>
        <select id="fault-tank-select" value={selectedTankId} onChange={event => setSelectedTankId(event.target.value)}>
          <option value="">Continue without a tank</option>
          {tanks.map((tank, index) => <option key={tank.id} value={tank.id}>Tank {index + 1} · {tank.name}</option>)}
        </select>
        {selectedTank && <div className="fault-tank-context">
          <strong>Saved background · Tank {tanks.findIndex(tank => tank.id === selectedTank.id) + 1} · {selectedTank.name}</strong>
          <p>{[selectedTank.waterType, selectedTank.volume ? selectedTank.volume + ' L' : '', selectedTank.length && selectedTank.width && selectedTank.height ? selectedTank.length + ' × ' + selectedTank.width + ' × ' + selectedTank.height + ' cm' : ''].filter(Boolean).join(' · ') || 'Tank type and size not recorded.'}</p>
          {Object.entries(selectedTank.parameters || {}).filter(([, value]) => Boolean(value)).length > 0 && <p><b>Saved water readings:</b> {Object.entries(selectedTank.parameters || {}).filter(([, value]) => Boolean(value)).map(([key, value]) => key.toUpperCase() + ': ' + value).join(' · ')}</p>}
          {(selectedTank.fish || []).length > 0 && <p><b>Animals:</b> {selectedTank.fish!.map(item => item.quantity + ' × ' + item.name).join(', ')}</p>}
          {(selectedTank.plantEntries || []).length > 0 && <p><b>Plants:</b> {selectedTank.plantEntries!.map(item => (item.quantity || 1) + ' × ' + item.name).join(', ')}</p>}
          {selectedTank.equipment && <p><b>Equipment:</b> {selectedTank.equipment}</p>}
          {selectedTank.readings && <p><b>Other test notes:</b> {selectedTank.readings}</p>}
          {selectedTank.treatments && <p><b>Treatment notes:</b> {selectedTank.treatments}</p>}
          {selectedTank.history && <p><b>Maintenance notes:</b> {selectedTank.history}</p>}
          <small>These saved details are background only. Check current conditions before making changes; missing information is not assumed.</small>
        </div>}
      </section>

      <section className="fault-problem-entry">
        <label htmlFor="fault-problem-description">Tell us what you have noticed</label>
        <textarea id="fault-problem-description" value={problem} onChange={event => setProblem(event.target.value)} placeholder="For example: white spots on my fish, fish rubbing against objects, plants turning yellow, cloudy water…" rows={3} />
        <button type="button" onClick={() => setQuery(problem.trim())} disabled={!problem.trim()}>Find relevant topics</button>
      </section>

      <label className="fault-library-search">
        <Search size={17} />
        <input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search a symptom, problem or water reading" aria-label="Search Fault Finding" />
      </label>

      <div className="fault-library-filters" aria-label="Filter fault-finding topics">
        {filters.map(option => (
          <button key={option} type="button" className={filter === option ? 'active' : ''} onClick={() => setFilter(option)}>{option}</button>
        ))}
      </div>

      <div className="fault-library-safety">
        <AlertCircle size={18} />
        <p><strong>Urgent signs:</strong> Gasping, severe breathing difficulty, loss of balance or rapid deterioration need immediate attention. Check aeration and water quality, and seek qualified aquatic-veterinary help. Do not guess a medication or chemical dose.</p>
      </div>

      <p className="fault-library-count">{resultCount} possible {resultCount === 1 ? 'match' : 'matches'}{needle ? ' for your description' : ''}. These are starting points, not confirmed diagnoses.</p>

      {showFish && <section className="fault-library-group">
        <h3>Fish health</h3>
        {fish.map((item, index) => (
          <details className="fault-library-item" key={item.id} open={index === 0 && Boolean(needle)}>
            <summary><span><strong>{item.name}</strong><small>{item.kind} · {item.group}</small></span></summary>
            <p>{item.summary}</p>
            <h4>Signs</h4><p>{item.signs}</p>
            <h4>Possible cause</h4><p>{item.cause}</p>
            <h4>Checks</h4><p>{item.diagnosis}</p>
            <h4>Corrective actions</h4><p>{item.treatment}</p>
            <h4>Preventative actions</h4><ul>{(MEDICAL_PREVENTION_ACTIONS[item.id] || ['Maintain stable, species-appropriate water quality and good aquarium hygiene; monitor regularly and investigate changes early.']).map((action, index) => <li key={index}>{action}</li>)}</ul>
            <h4>Recovery outlook</h4><p>{item.outcome}</p>
            {item.sources.length > 0 && <p className="fault-library-sources">References: {item.sources.map((source, index) => <span key={source.url}>{index > 0 ? ' · ' : ''}<a href={source.url} target="_blank" rel="noreferrer">{source.label}</a></span>)}</p>}
          </details>
        ))}
        {!fish.length && <p className="fault-library-empty">No fish-health match yet. Try describing one visible sign, such as spots, flashing, clamped fins, swollen belly or fast breathing.</p>}
      </section>}

      {showPlants && <section className="fault-library-group">
        <h3>Plant health</h3>
        {plants.map((item, index) => (
          <details className="fault-library-item" key={item.id} open={index === 0 && Boolean(needle)}>
            <summary><span><strong>{item.name}</strong><small>{item.kind} · {item.group}</small></span></summary>
            <p>{item.summary}</p>
            <h4>Signs</h4><p>{item.signs}</p>
            <h4>Possible cause</h4><p>{item.cause}</p>
            <h4>Checks</h4><p>{item.diagnosis}</p>
            <h4>Corrective actions</h4><p>{item.treatment}</p>
            <h4>Preventative actions</h4><ul>{(MEDICAL_PREVENTION_ACTIONS[item.id] || ['Maintain stable, species-appropriate water quality and good aquarium hygiene; monitor regularly and investigate changes early.']).map((action, index) => <li key={index}>{action}</li>)}</ul>
            <h4>Expected recovery</h4><p>{item.outcome}</p>
            {item.sources.length > 0 && <p className="fault-library-sources">References: {item.sources.map((source, index) => <span key={source.url}>{index > 0 ? ' · ' : ''}<a href={source.url} target="_blank" rel="noreferrer">{source.label}</a></span>)}</p>}
          </details>
        ))}
        {!plants.length && <p className="fault-library-empty">No plant-health match yet. Try one visible sign, such as yellow leaves, holes, melting or soft stems.</p>}
      </section>}

      {showEquipment && <section className="fault-library-group">
        <h3>Equipment &amp; filtration</h3>
        {equipment.map((item, index) => (
          <details className="fault-library-item" key={item.id} open={index === 0 && Boolean(needle)}>
            <summary><span><strong>{item.title}</strong><small>Equipment, circulation and biological filtration</small></span></summary>
            <p>{item.whatItMeans}</p>
            <h4>Checks and investigation</h4>
            <ul>{item.firstSteps.map((step, index) => <li key={index}>{step}</li>)}</ul>
            {item.correctiveActions && <><h4>Corrective actions</h4><ul>{item.correctiveActions.map((step, index) => <li key={index}>{step}</li>)}</ul></>}
            {item.preventativeActions && <><h4>Preventative actions</h4><ul>{item.preventativeActions.map((step, index) => <li key={index}>{step}</li>)}</ul></>}
            <h4>Important cautions</h4>
            <ul>{item.cautions.map((caution, index) => <li key={index}>{caution}</li>)}</ul>
            {item.sources.length > 0 && <p className="fault-library-sources">References: {item.sources.map((source, index) => <span key={source.url}>{index > 0 ? ' · ' : ''}<a href={source.url} target="_blank" rel="noreferrer">{source.label}</a></span>)}</p>}
          </details>
        ))}
        {!equipment.length && <p className="fault-library-empty">No equipment match yet. Try filter, pump, heater, light, weak flow, noise, cycling or power cut.</p>}
      </section>}

      {showWater && <section className="fault-library-group">
        <h3>Aquarium problems</h3>
        {water.map((item, index) => (
          <details className="fault-library-item" key={item.id} open={index === 0 && Boolean(needle)}>
            <summary><span><strong>{item.title}</strong><small>Identification, causes and troubleshooting</small></span></summary>
            <p>{item.whatItMeans}</p>
            {item.visualComparison && <section className="fault-visual-comparison" aria-label="Visual appearance comparison">
              <h4>Visual appearance guide</h4>
              <p>Compare colour, texture and where the growth is attached. These are identification clues, not a confirmed species diagnosis.</p>
              <div className="fault-visual-grid">
                {item.visualComparison.map((visual, index) => <article className="fault-visual-card" key={visual.label}>
                  <div className={`fault-visual-swatch fault-visual-swatch-${index + 1}`} aria-hidden="true" />
                  <strong>{visual.label}</strong>
                  <p>{visual.appearance}</p>
                  <small><b>Common location:</b> {visual.usualLocation}</small>
                  <small><b>Key clue:</b> {visual.distinguishingClue}</small>
                </article>)}
              </div>
            </section>}
            <h4>Checks and investigation</h4>
            <ul>{item.firstSteps.map((step, index) => <li key={index}>{step}</li>)}</ul>
            {item.correctiveActions && <><h4>Corrective actions</h4><ul>{item.correctiveActions.map((step, index) => <li key={index}>{step}</li>)}</ul></>}
            {item.preventativeActions && <><h4>Preventative actions</h4><ul>{item.preventativeActions.map((step, index) => <li key={index}>{step}</li>)}</ul></>}
            <h4>Important cautions</h4>
            <ul>{item.cautions.map((caution, index) => <li key={index}>{caution}</li>)}</ul>
            <p className="fault-library-product-note">{item.productType}</p>
            {item.sources.length > 0 && <p className="fault-library-sources">References: {item.sources.map((source, index) => <span key={source.url}>{index > 0 ? ' · ' : ''}<a href={source.url} target="_blank" rel="noreferrer">{source.label}</a></span>)}</p>}
          </details>
        ))}
        {!water.length && <p className="fault-library-empty">No water-quality match yet. Try describing what you see, where it is growing, what changed, or a water reading (ammonia, nitrite, nitrate, pH).</p>}
      </section>}

      {resultCount === 0 && <p className="fault-library-empty">No close match was found. Try a shorter description or one symptom at a time. If fish are gasping, losing balance or deteriorating rapidly, act on the urgent guidance above while you investigate.</p>}
    </section>
  );
}
