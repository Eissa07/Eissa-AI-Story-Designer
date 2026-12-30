import {isAdmin} from '../../lib/admin.js';
export default async function handler(req,res){
 if(req.method!=='GET')return res.status(405).json({error:'Method not allowed'});
 if(!isAdmin(req))return res.status(401).json({error:'Unauthorized'});
 const provider=String(req.query?.provider||'groq');
 const configs={
  groq:{key:process.env.GROQ_API_KEY,url:'https://api.groq.com/openai/v1/models'},
  openrouter:{key:process.env.OPENROUTER_API_KEY,url:'https://openrouter.ai/api/v1/models/user?output_modalities=text&limit=100'},
  gemini:{key:process.env.GEMINI_API_KEY,url:'https://generativelanguage.googleapis.com/v1beta/models'}
 };
 const c=configs[provider];if(!c)return res.status(400).json({error:'Unknown provider'});
 if(!c.key)return res.status(400).json({error:'API key is not configured'});
 try{
  const r=await fetch(c.url,{headers:provider==='gemini'?{'x-goog-api-key':c.key}:{Authorization:'Bearer '+c.key}});
  const d=await r.json();if(!r.ok)return res.status(r.status).json({error:d?.error?.message||'Could not load models'});
  const rows=provider==='gemini'?(d.models||[]).filter(x=>(x.supportedGenerationMethods||[]).includes('generateContent')).map(x=>({id:x.name.replace(/^models\//,''),name:x.displayName||x.name})):
   (d.data||[]).filter(x=>provider!=='openrouter'||(x.architecture?.output_modalities||['text']).includes('text')).map(x=>({id:x.id,name:x.name||x.id,context_length:x.context_length}));
  return res.status(200).json({provider,count:rows.length,models:rows.slice(0,100)});
 }catch{return res.status(502).json({error:'Provider connection failed'});}
}
