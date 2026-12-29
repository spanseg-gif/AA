import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";
import { createRemoteJWKSet, jwtVerify } from "npm:jose@5.9.6";
const SUPABASE_URL_VALUE=Deno.env.get("SUPABASE_URL");
const KEY=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
const AUD="https://xistpaxjseojbbnhxrui.supabase.co/functions/v1/aa-photo-sync-status";
const WORKFLOW="spanseg-gif/AA/.github/workflows/sync-catalogue-photos.yml@refs/heads/main";
const JWKS=createRemoteJWKSet(new URL("https://token.actions.githubusercontent.com/.well-known/jwks"));
const json=(data:unknown,status=200)=>new Response(JSON.stringify(data),{status,headers:{"Content-Type":"application/json","Cache-Control":"no-store"}});
Deno.serve(async req=>{
 if(req.method!=="POST")return json({error:"Method not allowed."},405);
 if(!SUPABASE_URL_VALUE||!KEY)return json({error:"Sync service is not configured."},503);
 const auth=req.headers.get("authorization")||"",token=auth.startsWith("Bearer ")?auth.slice(7):"";
 if(!token)return json({error:"GitHub Actions identity required."},401);
 let claims:Record<string,unknown>;
 try{const v=await jwtVerify(token,JWKS,{issuer:"https://token.actions.githubusercontent.com",audience:AUD});claims=v.payload as Record<string,unknown>;}
 catch{return json({error:"GitHub Actions identity could not be verified."},401);}
 if(claims.repository!=="spanseg-gif/AA"||claims.ref!=="refs/heads/main"||claims.workflow_ref!==WORKFLOW)return json({error:"Unauthorised workflow."},403);
 let body:Record<string,unknown>;try{body=await req.json();}catch{return json({error:"Invalid JSON."},400);}
 const id=typeof body.fishId==="string"?body.fishId:"",photoId=typeof body.photoId==="string"?body.photoId:"",outcome=body.outcome;
 if(!/^[a-z0-9][a-z0-9-]*$/i.test(id)||!["synced","failed"].includes(String(outcome)))return json({error:"Invalid sync update."},400);
 if(photoId&&!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(photoId))return json({error:"Invalid additional photo ID."},400);
 const update:Record<string,unknown>={sync_status:outcome,updated_at:new Date().toISOString()};
 if(outcome==="synced"){
  const sha=typeof body.githubCommitSha==="string"?body.githubCommitSha:"";
  const file=typeof body.githubImagePath==="string"?body.githubImagePath:"";
  const url=typeof body.publicUrl==="string"?body.publicUrl:"";
  if(!/^[0-9a-f]{40}$/i.test(sha)||!file.startsWith("/AA/images/catalogue/user-uploads/")||!url.startsWith("https://spanseg-gif.github.io/AA/images/catalogue/user-uploads/"))return json({error:"Invalid live-verification details."},400);
  update.github_commit_sha=sha;update.github_image_path=file;update.public_url=url;update.synced_at=new Date().toISOString();
 }
 const db=createClient(SUPABASE_URL_VALUE,KEY,{auth:{persistSession:false,autoRefreshToken:false}});
 const table=photoId?"catalogue_fish_additional_photos":"catalogue_image_overrides";
 const query=db.from(table).update(update).eq("fish_id",id).eq("sync_status","pending");
 const {data,error}=photoId
  ? await query.eq("photo_id",photoId).eq("is_active",true).select("photo_id,fish_id,sync_status,github_commit_sha,github_image_path,synced_at").maybeSingle()
  : await query.select("fish_id,sync_status,github_commit_sha,github_image_path,synced_at").maybeSingle();
 if(error)return json({error:"Could not update photo sync status."},500);
 if(!data)return json({error:"No pending photo row matched."},409);
 return json({success:true,result:data});
});
