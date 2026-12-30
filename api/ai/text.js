const providers=[
 {id:'groq',key:()=>process.env.GROQ_API_KEY,model:()=>process.env.GROQ_MODEL||process.env.TEXT_MODEL||'llama-3.3-70b-versatile',url:'https://api.groq.com/openai/v1/chat/completions'},
 {id:'openrouter',key:()=>process.env.OPENROUTER_API_KEY,model:()=>process.env.OPENROUTER_MODEL||'openai/gpt-oss-120b',url:'https://openrouter.ai/api/v1/chat/completions'},
 {id:'gemini',key:()=>process.env.GEMINI_API_KEY,model:()=>process.env.GEMINI_MODEL||'gemini-2.5-flash'}
];
async function generate(p,prompt,format){
 const instruction='أنت مدير إبداعي وكاتب محتوى عربي محترف. افهم الفكرة والجمهور والنبرة. اكتب نصًا عربيًا متناسقًا ومناسبًا للقصة أو المنشور، دون مقدمات أو شرح أو اختراع معلومات. حافظ على حقائق المستخدم.';
 if(p.id==='gemini'){
  const url='https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(p.model())+':generateContent';
  const r=await fetch(url,{method:'POST',headers:{'x-goog-api-key':p.key(),'Content-Type':'application/json'},body:JSON.stringify({systemInstruction:{parts:[{text:instruction}]},contents:[{role:'user',parts:[{text:'المقاس: '+format+'\\nالمطلوب: '+prompt}]}],generationConfig:{temperature:0.75,maxOutputTokens:1200}})});
  const d=await r.json();if(!r.ok)throw new Error(d?.error?.message||'Gemini HTTP '+r.status);
  const text=d.candidates?.[0]?.content?.parts?.map(x=>x.text||'').join('').trim();if(!text)throw new Error('Gemini returned no text');
  return {text,model:p.model(),provider:p.id};
 }
 const r=await fetch(p.url,{method:'POST',headers:{Authorization:'Bearer '+p.key(),'Content-Type':'application/json'},body:JSON.stringify({model:p.model(),temperature:0.75,max_tokens:1200,messages:[{role:'system',content:instruction},{role:'user',content:'مقاس التصميم: '+format+'\\nالمطلوب: '+prompt}]})});
 const d=await r.json();if(!r.ok)throw new Error(d?.error?.message||p.id+' HTTP '+r.status);
 const text=d.choices?.[0]?.message?.content?.trim();if(!text)throw new Error('Provider returned no text');
 return {text,model:d.model||p.model(),provider:p.id};
}
export default async function handler(req,res){
 if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});
 const prompt=String(req.body?.prompt||'').trim();if(!prompt)return res.status(400).json({error:'اكتب وصف المنشور أولاً'});
 if(prompt.length>6000)return res.status(413).json({error:'النص طويل جدًا؛ الحد الأقصى 6000 حرف'});
 const available=providers.filter(p=>p.key());if(!available.length)return res.status(503).json({error:'أضف مفتاح مزود واحد على الأقل: GROQ_API_KEY أو OPENROUTER_API_KEY أو GEMINI_API_KEY'});
 const primary=process.env.AI_PRIMARY_PROVIDER||'groq';
 const ordered=[...available.filter(p=>p.id===primary),...available.filter(p=>p.id!==primary)];
 const sequence=process.env.AI_FALLBACK_ENABLED==='false'?ordered.slice(0,1):ordered;
 const errors=[];
 for(const p of sequence){try{const result=await generate(p,prompt,String(req.body?.format||'post'));return res.status(200).json({...result,fallbackUsed:p.id!==primary,attempted:errors.length+1});}catch(e){errors.push({provider:p.id,message:e.message});}}
 return res.status(502).json({error:'تعذر التوليد من مزودي الذكاء المتاحين',details:errors});
}
