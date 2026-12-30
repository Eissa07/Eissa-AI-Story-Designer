export default async function handler(req,res) {
  if(req.method!=='POST') return res.status(405).json({error:'Method not allowed'});
  const prompt=String(req.body?.prompt||'').trim();
  if(!prompt) return res.status(400).json({error:'اكتب وصف الصورة أولاً'});
  const token=process.env.HF_TOKEN;
  if(!token) return res.status(503).json({error:'أضف HF_TOKEN في Vercel Environment Variables'});
  const model=process.env.IMAGE_MODEL||'black-forest-labs/FLUX.1-schnell';
  try {
    const response=await fetch('https://router.huggingface.co/hf-inference/models/'+model.split('/').map(encodeURIComponent).join('/'),{
      method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},
      body:JSON.stringify({inputs:prompt})
    });
    if(!response.ok) {
      const message=await response.text();
      return res.status(response.status).json({error:message.slice(0,500)||'Image provider error'});
    }
    const bytes=Buffer.from(await response.arrayBuffer());
    const type=response.headers.get('content-type')||'image/png';
    if(!type.startsWith('image/')) return res.status(502).json({error:'مزود الصور لم يرجع ملف صورة'});
    return res.status(200).json({image:'data:'+type+';base64,'+bytes.toString('base64'),model});
  } catch { return res.status(502).json({error:'تعذر الاتصال بمزود الصور'}); }
}
