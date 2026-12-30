import {isAdmin} from '../../lib/admin.js';
const configs=[
 {id:'groq',name:'Groq',env:'GROQ_API_KEY',kind:'openai',base:'https://api.groq.com/openai/v1'},
 {id:'openrouter',name:'OpenRouter',env:'OPENROUTER_API_KEY',kind:'openai',base:'https://openrouter.ai/api/v1'},
 {id:'gemini',name:'Google Gemini',env:'GEMINI_API_KEY',kind:'gemini'}
];
export default async function handler(req,res){
 if(req.method!=='GET')return res.status(405).json({error:'Method not allowed'});
 if(!isAdmin(req))return res.status(401).json({error:'Unauthorized'});
 const providers=configs.map(p=>({id:p.id,name:p.name,configured:Boolean(process.env[p.env]),kind:p.kind,base:p.base||null,defaultModel:process.env[p.id.toUpperCase()+'_MODEL']||({groq:'llama-3.3-70b-versatile',openrouter:'openai/gpt-oss-120b',gemini:'gemini-2.5-flash'}[p.id])}));
 return res.status(200).json({providers,primary:process.env.AI_PRIMARY_PROVIDER||'groq',fallbackEnabled:process.env.AI_FALLBACK_ENABLED!=='false'});
}
