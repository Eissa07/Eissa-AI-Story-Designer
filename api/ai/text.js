export default async function handler(req,res) {
  if(req.method!=='POST') return res.status(405).json({error:'Method not allowed'});
  const prompt=String(req.body?.prompt||'').trim();
  if(!prompt) return res.status(400).json({error:'اكتب وصف المنشور أولاً'});
  if(prompt.length>6000) return res.status(413).json({error:'النص طويل جدًا؛ الحد الأقصى 6000 حرف'});
  const key=process.env.GROQ_API_KEY;
  if(!key) return res.status(503).json({error:'أضف GROQ_API_KEY في Vercel Environment Variables'});
  const model=process.env.TEXT_MODEL||'llama-3.3-70b-versatile';
  try {
    const response=await fetch('https://api.groq.com/openai/v1/chat/completions',{
      method:'POST',
      headers:{'Authorization':'Bearer '+key,'Content-Type':'application/json'},
      body:JSON.stringify({
        model,
        temperature:0.75,
        max_tokens:1200,
        messages:[
          {role:'system',content:'أنت مدير إبداعي وكاتب محتوى عربي محترف. افهم نوع المنشور والجمهور والنبرة من طلب المستخدم. اكتب نصًا عربيًا متناسقًا مع الفكرة، واضحًا وقابلًا للتصميم، دون مقدمات أو شرح أو اختراع معلومات. حافظ على المعنى والحقائق التي يذكرها المستخدم. اجعل الطول مناسبًا لقصة أو منشور حسب المقاس المرسل.'},
          {role:'user',content:'مقاس التصميم: '+String(req.body?.format||'post')+'\nالمطلوب: '+prompt}
        ]
      })
    });
    const data=await response.json();
    if(!response.ok) return res.status(response.status).json({error:data?.error?.message||'Groq request failed'});
    const text=data.choices?.[0]?.message?.content?.trim();
    if(!text) return res.status(502).json({error:'لم يرجع الموديل نصًا'});
    return res.status(200).json({text,model:data.model||model,provider:'Groq'});
  } catch(error) {
    return res.status(502).json({error:'تعذر الاتصال بمزود الذكاء الاصطناعي'});
  }
}
