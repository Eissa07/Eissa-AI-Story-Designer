import crypto from 'node:crypto';
export function sign(value, secret) {
  return crypto.createHmac('sha256', secret).update(value).digest('hex');
}
export function safeEqual(a, b) {
  const aa=Buffer.from(String(a||'')), bb=Buffer.from(String(b||''));
  return aa.length===bb.length && crypto.timingSafeEqual(aa,bb);
}
export function setSession(res) {
  const secret=process.env.ADMIN_SESSION_SECRET;
  if(!secret) throw new Error('ADMIN_SESSION_SECRET is not configured');
  const payload=Buffer.from(JSON.stringify({exp:Date.now()+8*60*60*1000,nonce:crypto.randomBytes(16).toString('hex')})).toString('base64url');
  const token=payload+'.'+sign(payload,secret);
  res.setHeader('Set-Cookie', 'eissa_admin='+token+'; HttpOnly; Secure; SameSite=Strict; Path=/api/admin; Max-Age=28800');
}
export function clearSession(res) {
  res.setHeader('Set-Cookie','eissa_admin=; HttpOnly; Secure; SameSite=Strict; Path=/api/admin; Max-Age=0');
}
export function isAdmin(req) {
  const secret=process.env.ADMIN_SESSION_SECRET;
  if(!secret) return false;
  const cookie=(req.headers.cookie||'').split(';').map(x=>x.trim()).find(x=>x.startsWith('eissa_admin='));
  if(!cookie) return false;
  const token=cookie.slice('eissa_admin='.length), parts=token.split('.');
  if(parts.length!==2 || !safeEqual(sign(parts[0],secret),parts[1])) return false;
  try { return JSON.parse(Buffer.from(parts[0],'base64url').toString()).exp>Date.now(); } catch { return false; }
}
