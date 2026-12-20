import type { ReactNode } from 'react';
import type { ResearchField, StructuredSpeciesProfile } from '../domain/species-profile';
import { getProfileCoverage } from '../domain/species-profile';

type FieldRecord = ResearchField<unknown>;

const humanise = (key: string) => key
  .replace(/([A-Z])/g, ' $1')
  .replace(/^./, value => value.toUpperCase())
  .replace(/C$/, ' (°C)')
  .replace(/Gh$/, ' (GH)')
  .replace(/Kh$/, ' (KH)');

function isResearchField(value: unknown): value is FieldRecord {
  return Boolean(value && typeof value === 'object' && 'status' in value &&
    ['supported', 'provisional', 'conflicting', 'not-researched', 'not-applicable'].includes(String((value as {status?:unknown}).status)));
}

function valueText(value: unknown): ReactNode {
  if (value === null || value === undefined) return 'Not recorded';
  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') return String(value);
  if (Array.isArray(value)) return <ul>{value.map((item, index) => <li key={index}>{valueText(item)}</li>)}</ul>;
  if (typeof value === 'object') {
    return <dl className="profile-value-list">{Object.entries(value as Record<string, unknown>).map(([key, item]) =>
      <div key={key}><dt>{humanise(key)}</dt><dd>{valueText(item)}</dd></div>)}</dl>;
  }
  return String(value);
}

function FieldView({ label, field }: { label: string; field: FieldRecord }) {
  return <div className={`structured-profile-field field-${field.status}`}>
    <div className="structured-profile-field-heading">
      <strong>{label}</strong><span className={`profile-field-status status-${field.status}`}>{field.status.replace(/-/g, ' ')}</span>
    </div>
    {field.status === 'supported' || field.status === 'provisional' ? <>
      <div className="structured-profile-value">{valueText(field.value)}</div>
      <small>Evidence: {field.evidenceIds.join(', ') || 'No evidence linked'} · Confidence: {field.confidence}</small>
      {field.note && <p>{field.note}</p>}
    </> : field.status === 'conflicting' ? <>
      <div className="structured-profile-conflicts">{field.alternatives.map((alternative, index) =>
        <div key={index}><strong>Reported value {index + 1}:</strong> {valueText(alternative.value)}
          <small>Evidence: {alternative.evidenceIds.join(', ') || 'No evidence linked'}</small>
          {alternative.note && <p>{alternative.note}</p>}
        </div>)}</div>
      {field.resolutionNote && <p>{field.resolutionNote}</p>}
    </> : <p>{'reason' in field ? field.reason || 'Research still required.' : 'Research still required.'}</p>}
  </div>;
}

function ProfileSection({ title, data }: { title: string; data: Record<string, unknown> }) {
  const fields = Object.entries(data).filter(([, value]) => isResearchField(value)) as [string, FieldRecord][];
  if (!fields.length) return null;
  return <details className="structured-profile-section" open={title === 'Breeding'}>
    <summary>{title} <span>{fields.filter(([, field]) => field.status === 'supported').length}/{fields.length} supported</span></summary>
    <div className="structured-profile-fields">{fields.map(([key, field]) =>
      <FieldView key={key} label={humanise(key)} field={field}/>)}</div>
  </details>;
}

export default function SpeciesProfileDetail({ profile, onBack }: { profile: StructuredSpeciesProfile; onBack?: () => void }) {
  const sections: [string, Record<string, unknown>][] = [
    ['Water requirements', profile.water as unknown as Record<string, unknown>],
    ['Aquarium setup', profile.aquarium as unknown as Record<string, unknown>],
    ['Feeding', profile.feeding as unknown as Record<string, unknown>],
    ['Behaviour', profile.behaviour as unknown as Record<string, unknown>],
    ['Breeding', profile.breeding as unknown as Record<string, unknown>],
    ['Health and stewardship', profile.stewardship as unknown as Record<string, unknown>],
  ];
  const optionalSections: [string, unknown][] = [
    ['Plant-specific care', profile.plant],
    ['Shrimp and crustacean care', profile.shrimpOrCrustacean],
    ['Snail and mollusc care', profile.snailOrMollusc],
    ['Coral and anemone care', profile.coralOrAnemone],
  ];
  optionalSections.forEach(([title, value]) => {
    if (value) sections.push([title, value as Record<string, unknown>] as [string, Record<string, unknown>]);
  });
  const allFields = sections.flatMap(([, data]) => Object.values(data).filter(isResearchField));
  const coverage = getProfileCoverage(allFields);
  return <section className="structured-species-profile">
    {onBack && <button className="back-button" onClick={onBack}>← Back to species</button>}
    <header className="structured-profile-header">
      <span className="candidate-status">{profile.lifecycle.replace(/-/g, ' ').toUpperCase()}</span>
      <h2>{profile.identity.commonName}</h2>
      {profile.identity.acceptedScientificName && <em>{profile.identity.acceptedScientificName}</em>}
      {profile.identity.identificationNotes && <p>{profile.identity.identificationNotes}</p>}
      <p className="profile-coverage-summary">Research coverage: {coverage.supported} supported · {coverage.provisional} provisional · {coverage.conflicting} conflicting · {coverage.notResearched} not researched · {coverage.notApplicable} not applicable</p>
    </header>
    {profile.researchSummary && profile.researchSummary.length > 0 && <details className="structured-profile-section" open><summary>Researched species information <span>{profile.researchSummary.length} notes</span></summary><ul>{profile.researchSummary.map((note, index) => <li key={index}>{note}</li>)}</ul></details>}
    {sections.map(([title, data]) => <ProfileSection key={title} title={title} data={data}/>)}
    <details className="structured-profile-section">
      <summary>Images and image rights <span>{profile.images.length} records</span></summary>
      {profile.images.map((image, index) => <div className="structured-profile-field" key={index}>
        <strong>{image.status.replace(/-/g, ' ')}</strong>
        <p>{image.placeholderLabel || 'Image record'}</p>
        {image.url && <a href={image.url} target="_blank" rel="noreferrer">View image</a>}
        {image.licenceName && <p>Licence: {image.licenceName}</p>}
        {image.attribution && <p>{image.attribution}</p>}
      </div>)}
    </details>
    <details className="structured-profile-section">
      <summary>Evidence and sources <span>{profile.evidence.length} sources</span></summary>
      {profile.evidence.map(source => <div className="structured-profile-field" key={source.id}>
        <strong>{source.title}</strong><small>{source.publisher || source.sourceType} · Accessed {source.accessedAt}</small>
        <p>Supports: {source.supports.join(', ')}</p>
        {source.limitations && <p>Limitations: {source.limitations}</p>}
        <a href={source.url} target="_blank" rel="noreferrer">Open source ↗</a>
      </div>)}
    </details>
    {profile.unresolvedQuestions.length > 0 && <details className="structured-profile-section">
      <summary>Research still needed <span>{profile.unresolvedQuestions.length} items</span></summary>
      <ul>{profile.unresolvedQuestions.map((question, index) => <li key={index}>{question}</li>)}</ul>
    </details>}
  </section>;
}
