import {isAdmin} from '../../lib/admin.js';
export default function handler(req,res) {
  if(req.method!=='GET') return res.status(405).json({error:'Method not allowed'});
  if(!isAdmin(req)) return res.status(401).json({error:'Unauthorized'});
  return res.status(200).json({
    textProvider:'Groq',
    textModel:process.env.TEXT_MODEL||'llama-3.3-70b-versatile',
    groqConfigured:Boolean(process.env.GROQ_API_KEY),
    hfConfigured:Boolean(process.env.HF_TOKEN),
    adminConfigured:Boolean(process.env.ADMIN_PASSWORD&&process.env.ADMIN_SESSION_SECRET)
  });
}
