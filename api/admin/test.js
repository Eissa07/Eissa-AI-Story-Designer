import {isAdmin} from '../../lib/admin.js';
export default async function handler(req,res){
 if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});
 if(!isAdmin(req))return res.status(401).json({error:'Unauthorized'});
 const id=String(req.body?.provider||'groq');
 const cfg={
  groq:{key:process.env.GROQ_API_KEY,url:'https://api.groq.com/openai/v1/models'},
  openrouter:{key:process.env.OPENROUTER_API_KEY,url:'https://openrouter.ai/api/v1/models?limit=5'},
  gemini:{key:process.env.GEMINI_API_KEY,url:'https://generativelanguage.googleapis.com/v1beta/models'}
 }[id];
 if(!cfg)return res.status(400).json({error:'Unknown provider'});
 if(!cfg.key)return res.status(400).json({ok:false,error:'المفتاح غير مضاف في Vercel'});
 try{
  const r=await fetch(cfg.url,{headers:id==='gemini'?{'x-goog-api-key':cfg.key}:{Authorization:'Bearer '+cfg.key}});
  const d=await r.json();
  if(!r.ok)return res.status(r.status).json({ok:false,error:d?.error?.message||'فشل التحقق من المفتاح',httpStatus:r.status});
  const count=id==='gemini'?(d.models||[]).filter(x=>(x.supportedGenerationMethods||[]).includes('generateContent')).length:(d.data||[]).length;
  return res.status(200).json({ok:true,provider:id,message:'المفتاح مقبول ويمكن الوصول إلى واجهة النماذج',modelsAvailable:count,checkedAt:new Date().toISOString()});
 }catch{return res.status(502).json({ok:false,error:'تعذر الاتصال بمزود الخدمة'});}
}
