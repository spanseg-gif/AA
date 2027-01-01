import { useMemo, useState } from 'react';
import { AlertCircle, BrainCircuit, CheckCircle2, ExternalLink, ShieldAlert } from 'lucide-react';
import { assessCompatibility, assessPlantCompatibility, type CompatibilitySubject, type CompatibilityTank } from '../domain/compatibility';
import type { PlantCatalogueRecord } from '../data/aquarium-catalog';

type Props = { subjects: CompatibilitySubject[]; tank?: CompatibilityTank; title?: string; proposedPlant?: PlantCatalogueRecord; proposedPlantName?: string };
type AiReview = { summary?: string; confidence?: string; findings?: { severity?: string; topic?: string; explanation?: string; whatToVerify?: string }[]; missingInformation?: string[]; sources?: { label?: string; url?: string }[] };

export default function CompatibilityAssessment({subjects,tank,title='Evidence-based preliminary check',proposedPlant,proposedPlantName}:Props) {
  const [run,setRun]=useState(true);
  const [aiReview,setAiReview]=useState<AiReview|null>(null);
  const [aiMessage,setAiMessage]=useState('');
  const [aiLoading,setAiLoading]=useState(false);
  const result=useMemo(()=>proposedPlantName?assessPlantCompatibility(proposedPlant,proposedPlantName,subjects,tank):assessCompatibility(subjects,tank),[subjects,tank,proposedPlant,proposedPlantName]);
  const endpoint=(window as Window & { AA_CONFIG?: { compatibilityAiEndpoint?: string } }).AA_CONFIG?.compatibilityAiEndpoint || '';
  const names=proposedPlantName?[proposedPlantName,...subjects.filter(s=>s.name.trim()).map(s=>s.name)]:subjects.filter(s=>s.name.trim()).map(s=>s.name);
  const askAi=async()=>{
    if(!endpoint){setAiMessage('AI review is not connected yet. Aquarium Adventures is currently hosted as a static GitHub Pages site; a secure server endpoint and private AI credential must be configured before an AI model can be called. Your tank details have not been sent anywhere.');return;}
    setAiLoading(true);setAiMessage('');setAiReview(null);
    try{
      const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({task:proposedPlantName?'aquarium_plant_compatibility_review':'aquarium_compatibility_review',subjects,tank,proposedPlant:proposedPlantName?{name:proposedPlantName,profile:proposedPlant||null}:undefined,preliminaryAssessment:result,guardrails:{doNotInventSpeciesFacts:true,doNotDeclareSafeFromMissingEvidence:true,explainUncertainty:true,requireSourceLinks:true}})});
      if(!response.ok) throw new Error('AI service returned HTTP '+response.status);
      const data=await response.json() as AiReview;
      if(!data || typeof data.summary!=='string') throw new Error('The AI service response did not match the expected format.');
      setAiReview(data);
    }catch(error){setAiMessage(error instanceof Error?error.message:'AI review could not be completed.');}
    finally{setAiLoading(false);}
  };
  return <section className="compatibility-assessment">
    <div className="compatibility-assessment-heading"><div><span className="eyebrow">TANKMATE REVIEW</span><h3>{title}</h3></div><span className="assessment-count">{names.length} organisms</span></div>
    <p className="assessment-privacy">The evidence check runs on this device. Tank details are not sent to an AI service unless you deliberately press the AI review button below.</p>
    <div className="assessment-actions"><button className="secondary-button" onClick={()=>setRun(true)}><CheckCircle2 size={15}/> Run evidence check</button>{endpoint&&<button className="primary-button" onClick={askAi} disabled={aiLoading}><BrainCircuit size={15}/>{aiLoading?'Reviewing…':'Ask AI to review'}</button>}</div>
    {!endpoint&&<div className="assessment-ai-note"><BrainCircuit size={16}/><span>AI connection is not configured. This requires a secure server endpoint; an AI API key must never be placed in the public website code.</span></div>}
    {run&&<div className="assessment-results"><h4>{result.headline}</h4>
      {result.findings.map((finding,index)=><article className={'assessment-finding '+finding.severity.replace(/\s+/g,'-')} key={index}><div><strong>{finding.topic}</strong><span>{finding.severity}</span></div><p>{finding.explanation}</p>{finding.evidence&&<small>Evidence: {finding.evidence}</small>}</article>)}
      <h4>Important limitations</h4><ul>{result.limitations.map((item,index)=><li key={index}>{item}</li>)}</ul>
      {result.sources.length>0&&<div className="assessment-sources"><strong>Profile sources</strong>{result.sources.map(source=><a href={source.url} target="_blank" rel="noreferrer" key={source.url}>{source.label} <ExternalLink size={12}/></a>)}</div>}
      <p className="assessment-disclaimer"><ShieldAlert size={15}/> This preliminary check is not a stocking approval, veterinary diagnosis or guarantee. If evidence is missing or conflicting, treat the result as unresolved and research further.</p>
    </div>}
    {aiMessage&&<div className="cross-note"><AlertCircle size={16}/>{aiMessage}</div>}
    {aiReview&&<div className="assessment-results ai-results"><h4><BrainCircuit size={16}/> AI review · {aiReview.confidence||'confidence not stated'}</h4><p>{aiReview.summary}</p>{(aiReview.findings||[]).map((finding,index)=><article className="assessment-finding" key={index}><strong>{finding.topic||'AI observation'} · {finding.severity||'uncertain'}</strong><p>{finding.explanation}</p>{finding.whatToVerify&&<small>What to verify: {finding.whatToVerify}</small>}</article>)}{(aiReview.missingInformation||[]).length>0&&<><strong>Missing information</strong><ul>{aiReview.missingInformation?.map((item,index)=><li key={index}>{item}</li>)}</ul></>}{(aiReview.sources||[]).map((source,index)=>source.url?<a key={index} href={source.url} target="_blank" rel="noreferrer">{source.label||source.url} <ExternalLink size={12}/></a>:null)}<p className="assessment-disclaimer">AI-generated interpretation is an aid, not a substitute for species-specific evidence. Verify every important claim against the linked source.</p></div>}
  </section>;
}
