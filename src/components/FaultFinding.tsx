import { useEffect, useMemo, useState } from 'react';
import { AlertCircle, ClipboardList, ChevronRight, Save } from 'lucide-react';
import {
  addReassessment,
  createProgressEntry,
  describeInvestigationFindings,
  getReadingValidationErrors,
  getTankIdentityIssues,
  generateFaultPlan,
  LEGACY_FAULT_REPORTS_STORAGE_KEY,
  loadFaultPlans,
  parseLegacyFaultReports,
  READING_UNITS,
  saveFaultPlan,
  URGENT_SIGNS,
  updateActionStatus,
  type ActionStatus,
  type AquariumWaterType,
  type FaultConcern,
  type FaultInvestigation,
  type FaultPlan,
  type LegacyFaultReport,
  type ProgressOutcome,
} from '../domain/faultFinding';

type TankOption = { id: string; name: string; waterType?: string };
type Props = {
  tanks: TankOption[];
  selectedTankId: string;
  onSelectTank: (id: string) => void;
  onOpenMyAquarium: () => void;
  onOpenPlantHealth: () => void;
};

const concernOptions: FaultConcern[] = ['Animals', 'Invertebrates', 'Plants', 'Water appearance', 'Equipment', 'Algae', 'Not sure'];
const urgentOptions = URGENT_SIGNS;
const readingFields = [
  ['ammonia', 'Ammonia'],
  ['nitrite', 'Nitrite'],
  ['nitrate', 'Nitrate'],
  ['temperature', 'Temperature'],
  ['ph', 'pH'],
  ['gh', 'GH'],
  ['kh', 'KH / alkalinity'],
  ['tds', 'TDS / conductivity'],
  ['salinity', 'Salinity'],
] as const;
const statusLabels: Record<ActionStatus, string> = {
  not_started: 'Not started',
  in_progress: 'In progress',
  completed: 'Done',
  not_applicable: 'Not applicable',
};
const outcomeLabels: Record<ProgressOutcome, string> = {
  improved: 'Improved',
  unchanged: 'No clear change',
  worsened: 'Worsened',
  unclear: 'Unclear',
};

function isWaterType(value: string | undefined): value is AquariumWaterType {
  return value === 'Freshwater' || value === 'Marine' || value === 'Brackish';
}

export default function FaultFinding({ tanks, selectedTankId, onSelectTank, onOpenMyAquarium, onOpenPlantHealth }: Props) {
  const [concern, setConcern] = useState<FaultConcern>('Not sure');
  const [symptom, setSymptom] = useState('');
  const [affected, setAffected] = useState('');
  const [started, setStarted] = useState('');
  const [progress, setProgress] = useState('');
  const [changes, setChanges] = useState('');
  const [readings, setReadings] = useState<Record<string, string>>({});
  const [readingUnits, setReadingUnits] = useState<Record<string, string>>({});
  const [additionalReadings, setAdditionalReadings] = useState('');
  const [testMethod, setTestMethod] = useState('');
  const [measurementNotes, setMeasurementNotes] = useState('');
  const [readingValidationErrors, setReadingValidationErrors] = useState<string[]>([]);
  const [urgentSigns, setUrgentSigns] = useState<string[]>([]);
  const [waterType, setWaterType] = useState<AquariumWaterType | ''>('');
  const [plans, setPlans] = useState<FaultPlan[]>([]);
  const [legacyReports, setLegacyReports] = useState<LegacyFaultReport[]>([]);
  const [expandedLegacyReports, setExpandedLegacyReports] = useState<string[]>([]);
  const [message, setMessage] = useState('');
  const [reassessmentDrafts, setReassessmentDrafts] = useState<Record<string, { outcome: ProgressOutcome; note: string }>>({});

  const selectedTank = tanks.find(tank => tank.id === selectedTankId);
  const selectedTankPlans = useMemo(() => plans.filter(plan => plan.tankId === selectedTankId), [plans, selectedTankId]);
  const tankIdentityIssues = useMemo(() => getTankIdentityIssues(tanks), [tanks]);

  useEffect(() => {
    if (!selectedTankId && tanks.length) onSelectTank(tanks[0].id);
  }, [onSelectTank, selectedTankId, tanks]);

  useEffect(() => {
    if (selectedTank && !waterType) {
      setWaterType(isWaterType(selectedTank.waterType) ? selectedTank.waterType : '');
    }
  }, [selectedTank, waterType]);

  useEffect(() => {
    try {
      setPlans(loadFaultPlans(window.localStorage));
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Saved Action Plans could not be read.');
    }
    try {
      setLegacyReports(parseLegacyFaultReports(window.localStorage.getItem(LEGACY_FAULT_REPORTS_STORAGE_KEY)));
    } catch {
      setMessage('Earlier observation reports could not be read. They have not been overwritten.');
    }
  }, []);

  const submitInvestigation = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const readingErrors = getReadingValidationErrors(readings, readingUnits);
    setReadingValidationErrors(readingErrors);
    if (readingErrors.length) {
      setMessage(`Clarify the keeper-reported numeric readings before saving: ${readingErrors.join(' ')}`);
      return;
    }
    if (tankIdentityIssues.length) {
      setMessage(`Tank IDs must be unique and valid before creating a linked plan. ${tankIdentityIssues.join(' ')}`);
      return;
    }
    if (!selectedTank || !waterType) {
      setMessage('Choose a tank and its water type before generating a linked Action Plan.');
      return;
    }
    const now = new Date();
    const investigation: FaultInvestigation = {
      id: `${now.getTime()}-${Math.random().toString(36).slice(2, 8)}`,
      tankId: selectedTank.id,
      tankName: selectedTank.name,
      waterType,
      concern,
      symptom: symptom.trim(),
      affected: affected.trim(),
      started: started.trim(),
      progress: progress.trim(),
      changes: changes.trim(),
      readings: Object.fromEntries(Object.entries(readings).map(([key, value]) => [key, value.trim()])),
      readingUnits,
      additionalReadings: additionalReadings.trim(),
      testMethod: testMethod.trim(),
      measurementNotes: measurementNotes.trim(),
      urgentSigns,
      createdAt: now.toISOString(),
    };
    const generated = generateFaultPlan(investigation);
    const plan: FaultPlan = {
      ...generated,
      id: `plan-${investigation.id}`,
      createdAt: now.toISOString(),
      progress: [],
    };
    try {
      saveFaultPlan(window.localStorage, plan);
      setPlans(loadFaultPlans(window.localStorage));
      setMessage(`Action Plan saved for ${selectedTank.name}. Your investigation details remain in the form until you choose to start fresh.`);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'The Action Plan could not be saved. Existing records were left intact.');
    }
  };

  const startFreshInvestigation = () => {
    setConcern('Not sure');
    setSymptom('');
    setAffected('');
    setStarted('');
    setProgress('');
    setChanges('');
    setReadings({});
    setReadingUnits({});
    setAdditionalReadings('');
    setTestMethod('');
    setMeasurementNotes('');
    setReadingValidationErrors([]);
    setUrgentSigns([]);
    setMessage('The unsaved form is clear. Existing Action Plans and progress history are unchanged.');
  };

  const toggleLegacyReport = (id: string) => {
    setExpandedLegacyReports(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id]);
  };

  const changeActionStatus = (plan: FaultPlan, actionId: string, value: string) => {
    const status = value as ActionStatus;
    const planAction = plan.actions.find(item => item.id === actionId);
    if (!planAction) return;
    try {
      updateActionStatus(
        window.localStorage,
        plan.tankId,
        plan.id,
        actionId,
        status,
        createProgressEntry({ kind: 'action_status', actionId, actionTitle: planAction.title, status, note: `Status changed to ${statusLabels[status]}.` }),
      );
      setPlans(loadFaultPlans(window.localStorage));
      setMessage('Action status and its dated history were saved.');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Action progress could not be saved.');
    }
  };

  const saveReassessment = (plan: FaultPlan) => {
    const draft = reassessmentDrafts[plan.id] || { outcome: 'unclear' as ProgressOutcome, note: '' };
    if (!draft.note.trim()) {
      setMessage('Add an observation before saving a reassessment.');
      return;
    }
    try {
      addReassessment(
        window.localStorage,
        plan.tankId,
        plan.id,
        createProgressEntry({ kind: 'reassessment', outcome: draft.outcome, note: draft.note.trim() }),
      );
      setPlans(loadFaultPlans(window.localStorage));
      setReassessmentDrafts(current => ({ ...current, [plan.id]: { ...draft, note: '' } }));
      setMessage('Reassessment added to this plan and Tank Progress Log.');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Reassessment could not be saved.');
    }
  };

  return (
    <div className="selection-block fault-finding-panel">
      <span className="eyebrow"><ClipboardList size={14} /> GUIDED INVESTIGATION / ACTION PLAN</span>
      <h2>Investigate a problem in your aquarium</h2>
      <p>Describe what you see in everyday language. The plan prioritises safe checks and monitoring; it is not a diagnosis and does not recommend medication or chemical dosing.</p>
      <div className="fault-plant-link"><AlertCircle size={18} /><span><strong>Plant problem?</strong><small>These checks also cover plant concerns. Open Plant Health for focused plant observation guidance.</small></span><button type="button" className="secondary-button" onClick={onOpenPlantHealth}>Plant Health <ChevronRight size={15} /></button><button type="button" className="secondary-button" onClick={onOpenMyAquarium}>My Aquarium <ChevronRight size={15} /></button></div>

      {!tanks.length ? (
        <div className="cross-note" role="status"><AlertCircle size={17} />Create a tank in My Aquarium before saving a linked investigation and Action Plan. Previous reports remain available below.</div>
      ) : (
        <form className="fault-form fault-investigation-form" onSubmit={submitInvestigation}>
          {tankIdentityIssues.length > 0 && <p className="cross-note fault-id-warning" role="alert">Tank records have invalid or duplicate IDs. New plans are blocked until tank identity is unambiguous. {tankIdentityIssues.join(' ')}</p>}
          <label>Tank<select required value={selectedTankId} onChange={event => { onSelectTank(event.target.value); setWaterType(''); }}>
            <option value="">Choose a tank…</option>{tanks.map(tank => <option key={tank.id} value={tank.id}>{tank.name}</option>)}
          </select></label>
          <label>Tank water type<select required value={waterType} onChange={event => setWaterType(event.target.value as AquariumWaterType | '')}>
            <option value="">Choose water type…</option><option value="Freshwater">Freshwater</option><option value="Marine">Marine</option><option value="Brackish">Brackish</option>
          </select></label>
          {selectedTank && selectedTank.waterType && <p className="fault-context-note">Saved tank water type: {selectedTank.waterType}. This investigation selection does not change the tank record.</p>}
          <label>What kind of problem best fits? <select value={concern} onChange={event => setConcern(event.target.value as FaultConcern)}>{concernOptions.map(option => <option key={option}>{option}</option>)}</select></label>
          <label>What are you seeing?<textarea required value={symptom} onChange={event => setSymptom(event.target.value)} placeholder="Describe the visible change or behaviour in your own words."/></label>
          <label>Which inhabitants or plants are affected?<textarea value={affected} onChange={event => setAffected(event.target.value)} placeholder="Species, number affected, life stage if known, or not sure."/></label>
          <label>When did it start?<input value={started} onChange={event => setStarted(event.target.value)} placeholder="Today, yesterday, after a change, or approximate date"/></label>
          <label>How has it changed?<textarea value={progress} onChange={event => setProgress(event.target.value)} placeholder="Improving, worsening, spreading, intermittent, or unchanged."/></label>
          <label>Recent changes and equipment<textarea value={changes} onChange={event => setChanges(event.target.value)} placeholder="New livestock, water change, maintenance, power interruption, feeding or product use."/></label>
          <fieldset className="fault-urgent-options">
            <legend>Are any urgent signs present?</legend>
            {urgentOptions.map(option => <label key={option}><input type="checkbox" checked={urgentSigns.includes(option)} onChange={event => setUrgentSigns(current => event.target.checked ? [...current, option] : current.filter(item => item !== option))} />{option}</label>)}
            <small>Choose only what you have observed. Severe distress needs prompt expert help.</small>
          </fieldset>
          <details className="fault-readings">
            <summary>Optional water readings (leave blank if not tested)</summary>
            <p>All values, units and notes are keeper-reported and are not independently verified. Blank means not entered, not zero. Choose a unit explicitly. Only a strictly numeric ammonia or nitrite value with a supported unit can affect urgency; additional free text is never interpreted as a reading.</p>
            <div className="fault-reading-grid">{readingFields.map(([key, label]) => <div className="fault-reading-entry" key={key}>
              <label htmlFor={`fault-reading-${key}`}>{label} · keeper-reported</label>
              <input id={`fault-reading-${key}`} type="text" inputMode="decimal" value={readings[key] || ''} onChange={event => { const next = { ...readings, [key]: event.target.value }; setReadings(next); setReadingValidationErrors(getReadingValidationErrors(next, readingUnits)); }} placeholder="Not tested"/>
              <label htmlFor={`fault-unit-${key}`}>Unit</label>
              <select id={`fault-unit-${key}`} value={readingUnits[key] || ''} onChange={event => { const next = { ...readingUnits, [key]: event.target.value }; setReadingUnits(next); setReadingValidationErrors(getReadingValidationErrors(readings, next)); }}>
                <option value="">Choose unit…</option>{(READING_UNITS[key] || []).map(unit => <option key={unit} value={unit}>{unit}</option>)}
              </select>
            </div>)}</div>
            {readingValidationErrors.length > 0 && <ul className="fault-reading-errors" role="alert">{readingValidationErrors.map(error => <li key={error}>{error}</li>)}</ul>}
            <label className="fault-extra-reading">Additional keeper-reported readings, units or context<textarea value={additionalReadings} onChange={event => setAdditionalReadings(event.target.value)} placeholder="Any other parameter/value, unit, source-water result or reading detail."/></label>
            <label className="fault-extra-reading">Test method / kit (optional)<input value={testMethod} onChange={event => setTestMethod(event.target.value)} placeholder="Kit or meter, calibration, test timing"/></label>
            <label className="fault-extra-reading">Measurement notes (optional)<textarea value={measurementNotes} onChange={event => setMeasurementNotes(event.target.value)} placeholder="Sampling location, time, repeat result or other context."/></label>
          </details>
          <div className="fault-form-actions"><button className="primary-button" type="submit" disabled={tankIdentityIssues.length > 0}>Generate and save Action Plan <ChevronRight size={16} /></button><button className="secondary-button" type="button" onClick={startFreshInvestigation}>Clear form and start a fresh investigation</button><small>Clearing affects only the current form; saved plans and Tank Progress history stay intact.</small></div>
        </form>
      )}

      {message && <div className="cross-note" role="status"><AlertCircle size={17} />{message}</div>}

      {selectedTankPlans.length > 0 && <section className="fault-plan-list">
        <h3>Action Plans · {selectedTank?.name || 'Selected tank'}</h3>
        <p>Plans are kept as dated snapshots. Updating a step or adding a reassessment appends progress; earlier plans and entries are retained.</p>
        {selectedTankPlans.map(plan => <article className="fault-plan-card" key={plan.id}>
          <div className="fault-plan-header"><div><span className="eyebrow">{plan.investigation.waterType.toUpperCase()} · {plan.investigation.concern.toUpperCase()}</span><h4>{plan.tankName} · {new Date(plan.createdAt).toLocaleString()}</h4></div><span className={`fault-urgency ${plan.urgent ? 'urgent' : ''}`}>{plan.urgent ? 'Prompt checks' : 'Guided checks'}</span></div>
          <section><h5>Findings reported in this investigation</h5><p className="fault-context-note">These are keeper-entered observations and readings, not independently verified measurements or a diagnosis.</p><ul>{describeInvestigationFindings(plan.investigation).map((finding, index) => <li key={`${plan.id}-finding-${index}`}>{finding}</li>)}</ul>{plan.investigation.urgentSigns.length > 0 && <p><strong>Urgent signs reported:</strong> {plan.investigation.urgentSigns.join(', ')}</p>}</section>
          <section><h5>Possible causes · not confirmed</h5>{plan.suspectedCauses.map(cause => <div className="fault-cause" key={cause.title}><strong>{cause.title}</strong><p>{cause.why}</p></div>)}</section>
          <section><h5>Prioritised actions</h5><ol className="fault-action-list">{plan.actions.map(item => <li key={item.id}>
            <div className="fault-action-heading"><strong>{item.title}</strong><label>Status<select value={item.status} onChange={event => changeActionStatus(plan, item.id, event.target.value)}>{Object.entries(statusLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label></div>
            <p><strong>What to do:</strong> {item.instructions}</p><p><strong>Why:</strong> {item.why}</p>
          </li>)}</ol></section>
          <section className="fault-reassessment"><h5>Record a reassessment</h5><p>Compare the same observations and, where useful, repeat readings with the same method. Worsening or severe distress needs earlier expert help.</p>
            <label>Outcome<select value={(reassessmentDrafts[plan.id] || { outcome: 'unclear' as ProgressOutcome }).outcome} onChange={event => setReassessmentDrafts(current => ({ ...current, [plan.id]: { ...(current[plan.id] || { note: '' }), outcome: event.target.value as ProgressOutcome } }))}>{Object.entries(outcomeLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
            <label>What changed?<textarea value={(reassessmentDrafts[plan.id] || { note: '' }).note} onChange={event => setReassessmentDrafts(current => ({ ...current, [plan.id]: { ...(current[plan.id] || { outcome: 'unclear' as ProgressOutcome }), note: event.target.value } }))} placeholder="Add dated observations, readings and any action taken."/></label>
            <button type="button" className="secondary-button" onClick={() => saveReassessment(plan)}><Save size={14} /> Save reassessment</button>
          </section>
          {plan.progress.length > 0 && <section className="fault-history"><h5>Tank Progress Log history</h5><ol>{plan.progress.map(entry => <li key={entry.id}><time>{new Date(entry.createdAt).toLocaleString()}</time><strong>{entry.kind === 'reassessment' ? `Reassessment · ${entry.outcome ? outcomeLabels[entry.outcome] : 'Unclear'}` : `${entry.actionTitle || 'Action'} · ${entry.status ? statusLabels[entry.status] : ''}`}</strong><p>{entry.note}</p></li>)}</ol></section>}
          <p className="fault-plan-link-note">Tank ID: {plan.tankId} · Investigation ID: {plan.investigation.id} · Plan ID: {plan.id}</p>
        </article>)}
      </section>}

      {legacyReports.length > 0 && <section className="fault-legacy-reports"><h3>Earlier observation reports · {legacyReports.length}</h3><p>All saved reports are shown read-only. Their original records have not been rewritten, deleted or assigned a guessed tank ID.</p>{legacyReports.map((report, index) => {
        const reportKey = `${report.id}-${index}`;
        return <article key={reportKey}>
        <button type="button" className="fault-legacy-toggle" aria-expanded={expandedLegacyReports.includes(reportKey)} onClick={() => toggleLegacyReport(reportKey)}><span><strong>{report.tankName || 'Tank not recorded'} · {report.createdAt || 'Date not recorded'}</strong><span>{report.symptom || 'No symptom text recorded'}</span><small>Started: {report.started || 'Not stated'} · Affected: {report.affected || 'Not stated'}</small></span><b>{expandedLegacyReports.includes(reportKey) ? 'Hide details' : 'View full report'}</b></button>
        {expandedLegacyReports.includes(reportKey) && <div className="fault-legacy-detail"><p><strong>Symptom:</strong> {report.symptom || 'Not recorded'}</p><p><strong>Affected:</strong> {report.affected || 'Not recorded'}</p><p><strong>Started:</strong> {report.started || 'Not recorded'}</p><p><strong>Progress:</strong> {report.progress || 'Not recorded'}</p><p><strong>Recent changes:</strong> {report.changes || 'Not recorded'}</p><p><strong>Keeper-reported readings:</strong> {report.readings || 'Not recorded'}</p><details><summary>Original stored report data</summary><pre>{JSON.stringify(report.storedRecord, null, 2)}</pre></details></div>}
      </article>})}</section>}

      <div className="compatibility-checklist"><h3>Safety first</h3><ul><li>If animals are gasping or rapidly deteriorating, check circulation and aeration, verify temperature and relevant water quality, and contact an aquatic veterinarian or experienced specialist promptly.</li><li>Repeat unexpected readings and consider the species, life stage, water type and test method. In marine and brackish systems, avoid sudden salinity changes.</li><li>Do not medicate based on symptoms alone or add chemicals to chase an unexplained reading. Avoid drastic interventions unless a qualified professional advises them for the specific situation.</li></ul></div>
      <p className="topic-help">Plans and progress are stored locally on this device. They remain available inside My Aquarium → the tank’s Tank Progress Log; clearing browser/app data may erase them.</p>
    </div>
  );
}
