import { useMemo, useState } from 'react';
import { AlertCircle, Search } from 'lucide-react';
import { fishEntries, plantEntries } from './Medical';
import { TREATMENT_GUIDES } from '../data/learning-guides';

type Filter = 'All' | 'Fish health' | 'Plant health' | 'Water and chemistry';

const filters: Filter[] = ['All', 'Fish health', 'Plant health', 'Water and chemistry'];

export default function FaultFinding() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('All');
  const needle = query.trim().toLowerCase();

  const matches = (values: string[]) => !needle || values.join(' ').toLowerCase().includes(needle);
  const fish = useMemo(() => fishEntries.filter(item => matches([item.name, item.group, item.summary, item.signs, item.cause, item.diagnosis, item.treatment])), [needle]);
  const plants = useMemo(() => plantEntries.filter(item => matches([item.name, item.group, item.summary, item.signs, item.cause, item.diagnosis, item.treatment])), [needle]);
  const water = useMemo(() => TREATMENT_GUIDES.filter(item => item.id !== 'white-spots' && matches([item.title, item.whatItMeans, item.firstSteps.join(' '), item.cautions.join(' ')])), [needle]);

  const showFish = filter === 'All' || filter === 'Fish health';
  const showPlants = filter === 'All' || filter === 'Plant health';
  const showWater = filter === 'All' || filter === 'Water and chemistry';
  const resultCount = (showFish ? fish.length : 0) + (showPlants ? plants.length : 0) + (showWater ? water.length : 0);

  return (
    <section className="selection-block fault-finding-library">
      <span className="eyebrow">AQUARIUM PROBLEM SOLVING</span>
      <h2>Fault Finding</h2>
      <p>Find a problem, check the likely causes and follow practical steps. This guide brings together relevant fish health, plant health and water chemistry information.</p>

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

      <p className="fault-library-count">{resultCount} matching topics</p>

      {showFish && <section className="fault-library-group">
        <h3>Fish health</h3>
        {fish.map(item => (
          <details className="fault-library-item" key={item.id}>
            <summary><span><strong>{item.name}</strong><small>{item.kind} · {item.group}</small></span></summary>
            <p>{item.summary}</p>
            <h4>Signs</h4><p>{item.signs}</p>
            <h4>Possible cause</h4><p>{item.cause}</p>
            <h4>Checks</h4><p>{item.diagnosis}</p>
            <h4>What to do</h4><p>{item.treatment}</p>
            <h4>Recovery outlook</h4><p>{item.outcome}</p>
            {item.sources.length > 0 && <p className="fault-library-sources">References: {item.sources.map((source, index) => <span key={source.url}>{index > 0 ? ' · ' : ''}<a href={source.url} target="_blank" rel="noreferrer">{source.label}</a></span>)}</p>}
          </details>
        ))}
        {!fish.length && <p className="fault-library-empty">No matching fish-health topics.</p>}
      </section>}

      {showPlants && <section className="fault-library-group">
        <h3>Plant health</h3>
        {plants.map(item => (
          <details className="fault-library-item" key={item.id}>
            <summary><span><strong>{item.name}</strong><small>{item.kind} · {item.group}</small></span></summary>
            <p>{item.summary}</p>
            <h4>Signs</h4><p>{item.signs}</p>
            <h4>Possible cause</h4><p>{item.cause}</p>
            <h4>Checks</h4><p>{item.diagnosis}</p>
            <h4>What to do</h4><p>{item.treatment}</p>
            <h4>Expected recovery</h4><p>{item.outcome}</p>
            {item.sources.length > 0 && <p className="fault-library-sources">References: {item.sources.map((source, index) => <span key={source.url}>{index > 0 ? ' · ' : ''}<a href={source.url} target="_blank" rel="noreferrer">{source.label}</a></span>)}</p>}
          </details>
        ))}
        {!plants.length && <p className="fault-library-empty">No matching plant-health topics.</p>}
      </section>}

      {showWater && <section className="fault-library-group">
        <h3>Water and chemistry</h3>
        {water.map(item => (
          <details className="fault-library-item" key={item.id}>
            <summary><span><strong>{item.title}</strong><small>Water quality and chemistry</small></span></summary>
            <p>{item.whatItMeans}</p>
            <h4>What to check and do</h4>
            <ul>{item.firstSteps.map((step, index) => <li key={index}>{step}</li>)}</ul>
            <h4>Important cautions</h4>
            <ul>{item.cautions.map((caution, index) => <li key={index}>{caution}</li>)}</ul>
            <p className="fault-library-product-note">{item.productType}</p>
            {item.sources.length > 0 && <p className="fault-library-sources">References: {item.sources.map((source, index) => <span key={source.url}>{index > 0 ? ' · ' : ''}<a href={source.url} target="_blank" rel="noreferrer">{source.label}</a></span>)}</p>}
          </details>
        ))}
        {!water.length && <p className="fault-library-empty">No matching water and chemistry topics.</p>}
      </section>}

      {resultCount === 0 && <p className="fault-library-empty">No matching topics. Try a shorter symptom or parameter name.</p>}
    </section>
  );
}
