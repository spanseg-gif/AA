import { createHash } from 'node:crypto';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import path from 'node:path';

const URL_BASE='https://xistpaxjseojbbnhxrui.supabase.co';
const KEY='sb_publishable_iHaGDrrMmXHX0qh54rc1-A_6LFofkX6';
const BUCKET=URL_BASE+'/storage/v1/object/public/aa-catalogue-images/';
const SITE='https://spanseg-gif.github.io/AA/';
const CALLBACK=URL_BASE+'/functions/v1/aa-photo-sync-status';
const REG='src/data/research-image-candidates.json';
const REGISTER='docs/FISH_PROFILE_CLEARANCE_REGISTER_2026-12-26.md';
const run=(cmd,args)=>execFileSync(cmd,args,{encoding:'utf8',stdio:['ignore','pipe','pipe']}).trim();
async function oidc(){
 const u=new URL(process.env.ACTIONS_ID_TOKEN_REQUEST_URL);
 u.searchParams.set('audience',CALLBACK);
 const r=await fetch(u,{headers:{Authorization:'Bearer '+process.env.ACTIONS_ID_TOKEN_REQUEST_TOKEN}});
 if(!r.ok)throw Error('GitHub OIDC token request failed: '+r.status);
 return (await r.json()).value;
}
async function setStatus(token,row,outcome,extra={}){
 const r=await fetch(CALLBACK,{method:'POST',headers:{apikey:KEY,Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify({fishId:row.fish_id,photoId:row.photo_id||null,outcome,...extra})});
 if(!r.ok)throw Error('Could not record '+outcome+' for '+row.fish_id+': '+(await r.text()).slice(0,300));
}
function imageType(b){
 if(b.length<100||b.length>20*1024*1024)throw Error('Image size is invalid.');
 if(b.toString('ascii',0,4)==='RIFF'&&b.toString('ascii',8,12)==='WEBP')return 'webp';
 if(b[0]===255&&b[1]===216&&b[2]===255)return 'jpg';
 if(b.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])))return 'png';
 if(b.toString('ascii',4,8)==='ftyp'&&['avif','avis'].includes(b.toString('ascii',8,12)))return 'avif';
 throw Error('Stored file is not a supported JPEG, PNG, WebP or AVIF image.');
}
function canonicalIds(md){
 const a=md.indexOf('## Complete fish inventory'),z=md.indexOf('## Verification status',a),tick=String.fromCharCode(96);
 if(a<0||z<=a)throw Error('Canonical inventory section not found.');
 return new Set([...md.slice(a,z).matchAll(/`([a-z0-9][a-z0-9-]*)`/gi)].map(match=>match[1]));
}
async function main(){
 const r=await fetch(URL_BASE+'/rest/v1/catalogue_image_overrides?select=*&sync_status=eq.pending&order=updated_at.asc',{headers:{apikey:KEY,Authorization:'Bearer '+KEY}});
 if(!r.ok)throw Error('Could not read pending photo queue: '+r.status);
 const queuedRows=await r.json();
 const additionalResponse=await fetch(URL_BASE+'/rest/v1/catalogue_fish_additional_photos?select=*&is_active=eq.true&sync_status=eq.pending&order=updated_at.asc',{headers:{apikey:KEY,Authorization:'Bearer '+KEY}});
 if(!additionalResponse.ok)throw Error('Could not read pending additional-photo queue: '+additionalResponse.status);
 const additionalRows=(await additionalResponse.json()).map(row=>({...row,_additional:true}));
 const ids=canonicalIds(await readFile(REGISTER,'utf8'));
 const primaryRows=queuedRows.filter(row=>ids.has(row.fish_id));
 const validAdditionalRows=additionalRows.filter(row=>ids.has(row.fish_id));
 const rows=[...primaryRows,...validAdditionalRows];
 const skipped=(queuedRows.length-primaryRows.length)+(additionalRows.length-validAdditionalRows.length);
 if(skipped)console.log('Ignored '+skipped+' pending photo upload(s) for fish IDs no longer present in the canonical inventory; queue records retained and no catalogue entry was changed.');
 if(!rows.length){console.log('No pending uploads for current canonical fish inventory.');return;}
 const token=await oidc();
 const registry=JSON.parse(await readFile(REG,'utf8'));
 const ready=[],bad=[];
 for(const row of rows){
  try{
   if(!/^[a-z0-9][a-z0-9-]*$/i.test(row.fish_id||'')||!ids.has(row.fish_id))throw Error('Fish ID is not in the existing canonical inventory.');
   if(!row.public_url?.startsWith(BUCKET))throw Error('Image is not in the AA photo bucket.');
   if(!row.attribution?.trim()||!row.licence_name?.trim())throw Error('Creator credit and image rights are required.');
   if(!['photograph','ai_generated'].includes(row.image_kind)||!['exact','lookalike'].includes(row.match_type))throw Error('Image type or match type is invalid.');
   const image=await fetch(row.public_url,{redirect:'error',cache:'no-store'});
   if(!image.ok)throw Error('Stored photo download failed: HTTP '+image.status);
   const bytes=Buffer.from(await image.arrayBuffer()),ext=imageType(bytes);
   const sha=createHash('sha256').update(bytes).digest('hex');
   const stamp=String(row.updated_at||Date.now()).replace(/[^0-9]/g,'').slice(0,14);
   const name=row.fish_id+'-'+(row.photo_id||'main')+'-'+stamp+'-'+sha.slice(0,10)+'.'+ext;
   const file='public/images/catalogue/user-uploads/'+name;
   const url=SITE+'images/catalogue/user-uploads/'+name;
   const web='/AA/images/catalogue/user-uploads/'+name;
   if(!row._additional){
    const prev=registry[row.fish_id]||{};
    const status=row.match_type==='exact'?(row.image_kind==='ai_generated'?'generated_ai_user_confirmed_exact':'user_confirmed_exact'):row.image_kind==='ai_generated'?'generated_ai_pending_visual_review':'lookalike_pending_authorisation';
    registry[row.fish_id]={...prev,imageUrl:web,imageSourceUrl:row.source_url||url,imageCredit:row.attribution,imageLicense:row.licence_name,imageStatus:status,imageMatchType:row.match_type,imageReviewedAt:new Date().toISOString().slice(0,10),imageNotes:[row.notes||'',row.match_type==='exact'?'Exact species match confirmed by the Aquarium Adventures project owner.':'Lookalike image; owner confirmation required before exact-match use.','GitHub file: '+web].filter(Boolean).join(' ')};
   }
   await mkdir(path.dirname(file),{recursive:true});await writeFile(file,bytes);
   ready.push({row,file,url,web,sha,additional:!!row._additional});console.log('Prepared '+row.common_name+' ('+row.fish_id+(row.photo_id?' / '+row.photo_id:'')+').');
  }catch(e){bad.push({row,error:e.message||String(e)});console.error('Rejected '+row.fish_id+': '+(e.message||e));}
 }
 for(const x of bad)await setStatus(token,x.row,'failed',{errorMessage:x.error});
 if(!ready.length){if(bad.length)throw Error('All pending uploads failed validation.');return;}
 await writeFile(REG,JSON.stringify(registry,null,2)+'\n');
 run('git',['add','--',REG,...ready.map(x=>x.file)]);
 if(run('git',['diff','--cached','--name-only'])){
  run('git',['config','user.name','github-actions[bot]']);run('git',['config','user.email','41898282+users.noreply.github.com']);
  run('git',['commit','-m','Sync '+ready.length+' uploaded catalogue photo(s)']);run('git',['push','origin','main']);
 }
 const sha=run('git',['rev-parse','HEAD']);
 // A normal user push triggers deployment automatically; a GITHUB_TOKEN push from this worker does not.
 let deploy=null;
 const findDeploy=()=>JSON.parse(run('gh',['run','list','--workflow','deploy.yml','--branch','main','--json','databaseId,headSha,status,conclusion,event','--limit','30']));
 deploy=findDeploy().find(x=>x.headSha===sha&&(x.event==='push'||x.event==='workflow_dispatch'));
 if(!deploy){run('gh',['workflow','run','deploy.yml','--ref','main']);}
 for(let i=0;i<180;i++){
  const runs=findDeploy();
  deploy=runs.find(x=>x.headSha===sha&&(x.event==='push'||x.event==='workflow_dispatch'));
  if(deploy?.status==='completed')break;
  await new Promise(r=>setTimeout(r,10000));
 }
 if(!deploy||deploy.status!=='completed'||deploy.conclusion!=='success'){
  const msg='GitHub Pages deployment did not succeed for '+sha+'.';
  for(const x of ready)await setStatus(token,x.row,'failed',{errorMessage:msg,githubCommitSha:sha,githubImagePath:x.web});
  throw Error(msg);
 }
 for(const x of ready){
  let verified=false,last='Live image was unavailable.';
  for(let i=0;i<18;i++){
   try{
    const r=await fetch(x.url+'?verify='+Date.now(),{cache:'no-store'});
    if(!r.ok)throw Error('HTTP '+r.status);
    const bytes=Buffer.from(await r.arrayBuffer());
    if(createHash('sha256').update(bytes).digest('hex')!==x.sha)throw Error('Live image bytes differ from committed file.');
    verified=true;break;
   }catch(e){last=e.message||String(e);await new Promise(r=>setTimeout(r,10000));}
  }
  if(!verified){await setStatus(token,x.row,'failed',{errorMessage:last,githubCommitSha:sha,githubImagePath:x.web});throw Error('Live verification failed for '+x.row.fish_id+': '+last);}
  await setStatus(token,x.row,'synced',{githubCommitSha:sha,githubImagePath:x.web,publicUrl:x.url});
  console.log('LIVE VERIFIED '+x.row.common_name+' '+x.url);
 }
 if(bad.length)throw Error(bad.length+' photo upload(s) failed validation; valid uploads deployed.');
 console.log('SUCCESS: uploads committed, Pages deployed, live bytes verified and sync status updated. Fish count unchanged.');
}
main().catch(e=>{console.error(e.stack||e);process.exitCode=1;});
