import {safeEqual,setSession} from '../../lib/admin.js';
export default function handler(req,res) {
  if(req.method!=='POST') return res.status(405).json({error:'Method not allowed'});
  const expected=process.env.ADMIN_PASSWORD;
  if(!expected || !process.env.ADMIN_SESSION_SECRET) return res.status(503).json({error:'Set ADMIN_PASSWORD and ADMIN_SESSION_SECRET in Vercel first.'});
  const password=req.body?.password;
  if(!password || !safeEqual(password,expected)) return res.status(401).json({error:'كلمة المرور غير صحيحة'});
  setSession(res);
  return res.status(200).json({ok:true});
}
