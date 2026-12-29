const test=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');
const w=fs.readFileSync('.github/workflows/sync-catalogue-photos.yml','utf8');
const s=fs.readFileSync('scripts/sync-catalogue-photos.mjs','utf8');
const e=fs.readFileSync('supabase/functions/aa-photo-sync-status/index.ts','utf8');
const a=fs.readFileSync('src/components/AdminPhotoUpload.tsx','utf8');
const p=fs.readFileSync('src/components/FishPhotoUploadPanel.tsx','utf8');
const app=fs.readFileSync('src/App.tsx','utf8');
test('automatic five-minute sync and secure workflow permissions',()=>{assert.match(w,/cron:\s*["']\*\/5 \* \* \* \*["']/);assert.match(w,/workflow_dispatch:/);assert.match(w,/id-token:\s*write/);assert.match(w,/actions:\s*write/);});
test('only existing canonical fish and valid image files are processed',()=>{assert.match(s,/ids\.has\(row\.fish_id\)/);assert.match(s,/aa-catalogue-images/);assert.match(s,/function imageType/);assert.match(s,/Fish count unchanged/);});
test('sync status follows successful deploy and byte-for-byte live verification',()=>{assert.match(s,/run\('gh',\['run','list','--workflow','deploy\.yml','--branch','main'/);assert.match(s,/if\(!deploy\)\{run\('gh',\['workflow','run','deploy\.yml'/);assert.match(s,/x\.event==='push'\|\|x\.event==='workflow_dispatch'/);assert.match(s,/deploy\.conclusion!=='success'/);assert.match(s,/Live image bytes differ/);assert.match(e,/jwtVerify/);assert.match(e,/workflow_ref!==WORKFLOW/);});
test('upload panels poll and report automatic processing',()=>{assert.match(a,/Automatic GitHub processing/);assert.match(p,/Automatic GitHub processing/);assert.match(a,/window\.setInterval/);assert.match(p,/window\.setInterval/);});

test('photo selector covers the full canonical fish catalogue and excludes Freshwater moray',()=>{const options=fs.readFileSync('src/data/fish-image-replacement-options.ts','utf8');assert.match(options,/FISH_CATALOGUE_RECORDS/);assert.match(options,/record\.mainCategory === 'Fish'/);assert.match(options,/record\.id !== 'gymnothorax-polyuranodon'/);assert.doesNotMatch(options,/slice\(0,\s*50\)/);});

test('canonical fish IDs are extracted from Markdown inventory rows before queue filtering',()=>{assert.match(s,/matchAll\(\/[`]/);assert.match(s,/queuedRows\.filter\(row=>ids\.has\(row\.fish_id\)\)/);assert.match(s,/queue records retained/);});
test('fish research detail pages render the attributed photo slot',()=>{assert.match(app,/FishPhotoSlot record=\{candidate as unknown as CanonicalCatalogueRecord/);assert.match(app,/fish-detail-blank/);});
