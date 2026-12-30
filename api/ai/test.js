import {isAdmin} from '../../lib/admin.js';
export default async function handler(req,res){
 if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});
 if(!isAdmin(req))return res.status(401).json({error:'Unauthorized'});
 const id=String(req.body?.provider||'groq');
 const cfg={
  groq:{key:process.env.GROQ_API_KEY,model:process.env.GROQ_MODEL||'openai/gpt-oss-120b',url:'https://api.groq.com/openai/v1/chat/completions'},
  openrouter:{key:process.env.OPENROUTER_API_KEY,model:process.env.OPENROUTER_MODEL||'openai/gpt-oss-120b',url:'https://openrouter.ai/api/v1/chat/completions'},
  gemini:{key:process.env.GEMINI_API_KEY,model:process.env.GEMINI_MODEL||'gemini-2.5-flash'}
 }[id];
 if(!cfg)return res.status(400).json({error:'Unknown provider'});
 if(!cfg.key)return res.status(400).json({ok:false,error:'مفتاح هذا المزوّد غير موجود في Vercel'});
 const started=Date.now();
 try{
  let text='';
  if(id==='gemini'){
   const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(cfg.model)+':generateContent',{method:'POST',headers:{'x-goog-api-key':cfg.key,'Content-Type':'application/json'},body:JSON.stringify({contents:[{parts:[{text:'اكتب جملة عربية قصيرة تقول إن اختبار الاتصال ناجح.'}]}],generationConfig:{maxOutputTokens:100,temperature:0.2}})});
   const d=await r.json();if(!r.ok)throw Error(d?.error?.message||'Gemini HTTP '+r.status);text=d.candidates?.[0]?.content?.parts?.map(p=>p.text||'').join('').trim()||'No text returned';
  }else{
   const r=await fetch(cfg.url,{method:'POST',headers:{Authorization:'Bearer '+cfg.key,'Content-Type':'application/json'},body:JSON.stringify({model:cfg.model,messages:[{role:'user',content:'اكتب جملة عربية قصيرة تقول إن اختبار الاتصال ناجح.'}],max_tokens:100,temperature:0.2})});
   const d=await r.json();if(!r.ok)throw Error(d?.error?.message||id+' HTTP '+r.status);text=d.choices?.[0]?.message?.content?.trim()||'No text returned';
  }
  return res.status(200).json({ok:true,provider:id,model:cfg.model,text,latencyMs:Date.now()-started,checkedAt:new Date().toISOString()});
 }catch(e){return res.status(502).json({ok:false,provider:id,model:cfg.model,error:e.message,latencyMs:Date.now()-started});}
}
