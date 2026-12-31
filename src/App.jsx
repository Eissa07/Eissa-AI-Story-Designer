import React,{useEffect,useRef,useState} from 'react';
import {freeLibrary} from './backgrounds.js';
import html2canvas from 'html2canvas';
import {WandSparkles,ImagePlus,Type,Download,Save,FolderOpen,Settings2,Languages,Plus,X,Trash2,Copy,Layers,Palette,AlignCenter,Bold,Move,LoaderCircle,Check,Upload,LockKeyhole,LayoutTemplate,Heart,ChevronDown,RefreshCw,Sparkles,Undo2,Redo2} from 'lucide-react';
const KEY='eissa-story-designer-v1';
const templates=[
{id:'night',name:'ليلة أنيقة',bg:'linear-gradient(145deg,#111827,#4338ca 58%,#db2777)',color:'#fef08a',title:'اصنع حضورك\nبأسلوب مختلف',sub:'أفكارك تستحق أن تُرى'},
{id:'sun',name:'إشراقة',bg:'linear-gradient(145deg,#fb923c,#f43f5e 55%,#7c3aed)',color:'#fff7ed',title:'كل يوم\nفرصة جديدة',sub:'ابدأ الآن ولا تنتظر الكمال'},
{id:'green',name:'طبيعة هادئة',bg:'linear-gradient(145deg,#064e3b,#15803d 55%,#a3e635)',color:'#ecfccb',title:'ازرع أثرًا\nطيبًا أينما كنت',sub:'البدايات الصغيرة تصنع فرقًا'},
{id:'blue',name:'أزرق عصري',bg:'linear-gradient(145deg,#082f49,#0369a1 55%,#22d3ee)',color:'#e0f2fe',title:'فكرتك القادمة\nتبدأ من هنا',sub:'حوّل الرؤية إلى إنجاز'},
{id:'light',name:'بساطة',bg:'linear-gradient(145deg,#f8fafc,#e2e8f0)',color:'#0f172a',title:'مساحة لأفكار\nكبيرة',sub:'التصميم الجيد يبدأ بالوضوح'},
{id:'gold',name:'ذهبي فاخر',bg:'linear-gradient(145deg,#18181b,#44403c 60%,#a16207)',color:'#fde68a',title:'تميّز يليق\nبك',sub:'تفاصيل تصنع الانطباع'}];
const uid=()=>crypto.randomUUID?.()||String(Date.now()+Math.random());
const makeElements=t=>[{id:uid(),type:'text',text:t.title,x:8,y:37,w:84,font:38,color:t.color,weight:800,align:'center'},{id:uid(),type:'text',text:t.sub,x:10,y:61,w:80,font:15,color:t.color,weight:500,align:'center'},{id:uid(),type:'text',text:'EISSA AI STUDIO  •  2026',x:10,y:91,w:80,font:9,color:t.color,weight:600,align:'center'}];
const stickers=[['⭐','نجوم'],['✨','لمعة'],['🌸','ورود'],['🌹','وردة'],['🌷','زهرة'],['🌳','شجرة'],['🌿','أوراق'],['🍃','ورقة'],['🦋','فراشة'],['💖','قلب'],['☁️','سحابة'],['🌙','قمر'],['🪄','سحر'],['🎀','فيونكة'],['🕊️','حمامة'],['🔥','لهب']];
const defaults={model:'openai/gpt-oss-120b',hfModel:'black-forest-labs/FLUX.1-schnell'};
export default function App(){
const [lang,L]=useState('ar'),en=lang==='en',tr=(a,b)=>en?b:a;
const [adminPassword,AdminPassword]=useState(''),[adminSession,AdminSession]=useState(false),[adminInfo,AdminInfo]=useState(null),[adminBusy,AdminBusy]=useState(false),[providerTests,ProviderTests]=useState({}),[modelLists,ModelLists]=useState({}),[providerBusy,ProviderBusy]=useState('');
const [size,S]=useState('story'),[template,T]=useState(templates[0]),[librarySearch,LS]=useState(''),[formattedPages,SetPages]=useState([]),[pageIndex,SetPageIndex]=useState(0),[,HistoryVersion]=useState(0),[bg,B]=useState(templates[0].bg),[els,E]=useState([]),[sel,Q]=useState(null),[name,N]=useState('تصميم جديد'),[prompt,P]=useState(''),[settings,SS]=useState(defaults),[projects,SP]=useState([]),[prompts,SR]=useState([]),[tab,TB]=useState('templates'),[modal,M]=useState(''),[busy,Busy]=useState(''),[toast,Toast]=useState('');
const canvas=useRef(null),current=els.find(e=>e.id===sel),historyRef=useRef({undo:[],redo:[],last:null,skip:false});
useEffect(()=>{const h=historyRef.current;if(h.skip){h.skip=false;h.last=els;return}if(h.last&&h.last!==els){h.undo.push(h.last);if(h.undo.length>60)h.undo.shift();h.redo=[];HistoryVersion(v=>v+1)}h.last=els},[els]);
function undo(){const h=historyRef.current;if(!h.undo.length)return;h.redo.push(els);const previous=h.undo.pop();h.skip=true;E(previous);Q(null);HistoryVersion(v=>v+1)}
function redo(){const h=historyRef.current;if(!h.redo.length)return;h.undo.push(els);const next=h.redo.pop();h.skip=true;E(next);Q(null);HistoryVersion(v=>v+1)}
useEffect(()=>{try{const x=JSON.parse(localStorage.getItem(KEY)||'{}');if(x.settings)SS({...defaults,...x.settings,apiKey:undefined,hfToken:undefined});if(x.projects)SP(x.projects);if(x.prompts)SR(x.prompts)}catch{}},[]);
useEffect(()=>{localStorage.setItem(KEY,JSON.stringify({settings:{model:settings.model,hfModel:settings.hfModel},projects,prompts}))},[settings.model,settings.hfModel,projects,prompts]);
useEffect(()=>{if(!toast)return;const id=setTimeout(()=>Toast(''),3200);return()=>clearTimeout(id)},[toast]);
const patch=(id,v)=>E(old=>old.map(e=>e.id===id?{...e,...v}:e));
function choose(t){SetPages([]);SetPageIndex(0);T(t);B(t.bg);Q(null);N(t.name);Toast('تم تغيير القالب مع الاحتفاظ بالنصوص والعناصر الحالية')}
function generateBackground(){const choices=freeLibrary.filter(t=>t.id!==template.id);const t=choices[Math.floor(Math.random()*choices.length)];SetPages([]);SetPageIndex(0);T({id:t.id,name:t.name,bg:t.bg,color:t.color});B(t.bg);Toast(tr('تم توليد خلفية جديدة مع الاحتفاظ بنصك وعناصرك','A new background was generated while keeping your text and elements'));}
function useLibraryDesign(t){SetPages([]);SetPageIndex(0);T({id:t.id,name:t.name,bg:t.bg,color:t.color});B(t.bg);const ornaments=[{id:uid(),type:'sticker',text:'✦',x:50,y:12,font:34,opacity:90},{id:uid(),type:'sticker',text:'✧',x:12,y:18,font:27,opacity:80},{id:uid(),type:'sticker',text:'✧',x:88,y:18,font:27,opacity:80},{id:uid(),type:'sticker',text:'❋',x:14,y:84,font:26,opacity:75},{id:uid(),type:'sticker',text:'❋',x:86,y:84,font:26,opacity:75}];E(old=>[...old,...ornaments]);Q(null);N(t.name);TB('ai');Toast('تم تطبيق الخلفية مع الاحتفاظ بعناصر النص والصور الموجودة. الصق نصك أو واصل التحرير.')}
function addText(text=tr('اكتب رسالتك هنا','Write your message here')){const e={id:uid(),type:'text',text,x:10,y:44,w:80,font:26,color:'#fff',weight:700,align:'center'};E(old=>[...old,e]);Q(e.id)}
function drag(ev,id){ev.stopPropagation();Q(id);const el=els.find(x=>x.id===id),rect=canvas.current.getBoundingClientRect(),sx=ev.clientX,sy=ev.clientY,ox=el.x,oy=el.y;const move=e=>patch(id,{x:Math.max(0,Math.min(95,ox+(e.clientX-sx)/rect.width*100)),y:Math.max(0,Math.min(95,oy+(e.clientY-sy)/rect.height*100))});const up=()=>{window.removeEventListener('pointermove',move);window.removeEventListener('pointerup',up)};window.addEventListener('pointermove',move);window.addEventListener('pointerup',up)}
function save(){const p={id:uid(),name,updated:new Date().toISOString(),size,bg,els,pages:formattedPages.map((p,i)=>i===pageIndex?{...p,els}:p),pageIndex};SP(old=>[p,...old.filter(x=>x.name!==name)].slice(0,40));Toast(tr('تم حفظ المشروع على هذا الجهاز','Project saved on this device'))}
function open(p){N(p.name);S(p.size);B(p.bg);E(p.els);SetPages(p.pages||[]);SetPageIndex(p.pageIndex||0);Q(null);M('')}
async function exportImage(format='png'){try{Busy('export');await document.fonts?.ready;const c=await html2canvas(canvas.current,{scale:3,backgroundColor:null,useCORS:true,logging:false});const a=document.createElement('a');a.download=(name||'eissa-design')+'.'+(format==='jpg'?'jpg':'png');a.href=c.toDataURL(format==='jpg'?'image/jpeg':'image/png',0.96);a.click();Toast(format==='jpg'?tr('تم تصدير التصميم JPG','JPG exported successfully'):tr('تم تصدير التصميم PNG','PNG exported successfully'))}catch(e){Toast(tr('تعذر التصدير. تحقق من الصور والخطوط.','Export failed. Check images and fonts.'))}finally{Busy('')}}
async function aiText(){if(!prompt.trim()){Toast(tr('اكتب فكرة التصميم أولًا','Describe your design idea first'));return}try{Busy('text');const target=size==='story'?'قصة عمودية 9:16':size==='landscape'?'منشور أفقي 1200×630':'منشور مربع 1:1';const task='أنشئ نصًا بصريًا جاهزًا لتصميم '+target+'. فكرة المستخدم: '+prompt+'\\nاجعل النص مناسبًا للمساحة المرئية، واضحًا ومترابطًا مع الفكرة. اكتب عنوانًا في سطر مستقل ثم متنًا قصيرًا، ويمكن إضافة خاتمة قصيرة. لا تكتب شرحًا. ';const r=await fetch('/api/ai/text',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({prompt:task,format:size})});const d=await r.json();if(!r.ok)throw Error(d.error||'HTTP '+r.status);const bg=size==='story'?'linear-gradient(150deg,#101735,#4338ca 55%,#a21caf)':'linear-gradient(145deg,#092f2a,#14532d 55%,#a16207)';const mainText=String(d.text||'').replace(/\\\\n/g,'\\n').trim();P(mainText);const font=size==='story'?30:27;const textEl={id:uid(),type:'text',text:mainText,x:9,y:size==='story'?31:29,w:82,font,color:'#fff7df',weight:750,align:'center',fontFamily:'Cairo',effect:'shadow',lineHeight:1.55};const deco=size==='story'?[{id:uid(),type:'sticker',text:'✨',x:12,y:13,font:30},{id:uid(),type:'sticker',text:'🌸',x:80,y:76,font:36}]:[{id:uid(),type:'sticker',text:'✦',x:13,y:13,font:32},{id:uid(),type:'sticker',text:'✦',x:83,y:80,font:32}];B(bg);E([textEl,...deco]);Q(textEl.id);N(size==='story'?'قصة مولّدة بالذكاء الاصطناعي':'منشور مولّد بالذكاء الاصطناعي');TB('effects');Toast(tr('تم إنشاء '+target+' تلقائيًا بواسطة '+d.provider+' · '+d.model+(d.fallbackUsed?' · استخدم البديل':''),'Auto-created '+target+' with '+d.provider+' · '+d.model+(d.fallbackUsed?' · fallback':'')))}catch(e){Toast(tr('تعذر إنشاء التصميم تلقائيًا: ','Auto design failed: ')+e.message)}finally{Busy('')}}
async function aiImage(){if(!prompt.trim())return;try{Busy('image');const r=await fetch('/api/ai/image',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({prompt})});const d=await r.json();if(!r.ok)throw Error(d.error||'Image request failed');addImage(d.image);Toast(tr('تمت إضافة الصورة','Image added'))}catch(e){Toast(tr('تعذر توليد الصورة: ','Image generation failed: ')+e.message)}finally{Busy('')}}
function addSticker(emoji){const e={id:uid(),type:'sticker',text:emoji,x:40,y:40,font:48,opacity:100,rotation:0};E(old=>[...old,e]);Q(e.id)}
function addShape(shape='circle'){const e={id:uid(),type:'shape',shape,x:40,y:40,size:72,color:'#fbbf24',opacity:85,rotation:0};E(old=>[...old,e]);Q(e.id)}
function addImage(src){const e={id:uid(),type:'image',src,x:8,y:18,w:84,h:52};E(old=>[...old,e]);Q(e.id)}
function upload(file){if(!file?.type.startsWith('image/'))return;const r=new FileReader();r.onload=()=>addImage(r.result);r.readAsDataURL(file)}
function applyTextEffect(effect,color){if(current?.type==='text'){patch(sel,{effect,color:color||current.color});Toast(tr('تم تطبيق التأثير على النص المحدد','Effect applied to selected text'))}else Toast(tr('حدد عنصرًا نصيًا أولًا من المعاينة','Select a text element on the canvas first'))}
function applyFrame(frame){if(current?.type==='image'){patch(sel,{frame});Toast(tr('تم تطبيق إطار الصورة','Image frame applied'))}else Toast(tr('حدد صورة أولًا من المعاينة','Select an image on the canvas first'))}
function savePrompt(){if(prompt.trim()){SR(old=>[{id:uid(),text:prompt},...old]);Toast(tr('تم حفظ البرومبت','Prompt saved'))}}
function prepareArabicText(raw){
 let value=String(raw||'').replace(/\r\n?/g,'\n').replace(/[\t\u00a0 ]+/g,' ').trim();
 if(!value)return {text:'',removedDuplicate:false};
 let removedDuplicate=false;
 const compact=value.replace(/\s+/g,' ').trim();
 if(compact.length>80&&compact.length%2===0){
  const half=compact.slice(0,compact.length/2).trim();
  if(half===compact.slice(compact.length/2).trim()){value=half;removedDuplicate=true;}
 }
 const paragraphs=value.split(/\n\s*\n/).map(p=>p.replace(/\s*\n\s*/g,' ').trim()).filter(Boolean);
 const unique=[];
 for(const p of paragraphs){if(!unique.length||p!==unique[unique.length-1])unique.push(p);else removedDuplicate=true;}
 value=unique.join('\n\n').replace(/\s+([،؛؟.!…])/g,'$1').replace(/([،؛؟.!…])(?=\S)/g,'$1 ');
 return {text:value,removedDuplicate};
}
function wrapArabicText(value,maxChars){
 const paragraphs=value.split(/\n+/).map(p=>p.trim()).filter(Boolean),lines=[];
 for(const paragraph of paragraphs){
  const words=paragraph.split(/\s+/);let line='';
  for(const word of words){if(!line){line=word;continue}if((line+' '+word).length>maxChars){lines.push(line);line=word}else line+=' '+word;}
  if(line)lines.push(line);
 }
 return lines.join('\n').trim();
}
function autoStyleForText(value){
 const s=value.toLowerCase();
 if(/جمعة|الله|دعاء|ذكر|قرآن|الصلاة|اللهم|استغفار/.test(s))return {id:'auto-islamic',name:'ذهبي إسلامي تلقائي',bg:'radial-gradient(circle at 50% 18%,#8a6420 0,transparent 36%),linear-gradient(145deg,#071d19,#0b3b30 58%,#171326)',color:'#ffe7a3',dec:'☪ ✦'};
 if(/صباح|مساء|ورد|زهور|حب|تهنئة|عيد|مبارك/.test(s))return {id:'auto-rose',name:'ورود ناعمة تلقائي',bg:'radial-gradient(ellipse at 15% 15%,#f9a8d4 0,transparent 34%),radial-gradient(ellipse at 85% 80%,#fda4af 0,transparent 36%),linear-gradient(145deg,#4a1835,#9d456a 55%,#f2b8c8)',color:'#fff1f5',dec:'✿ ❀'};
 if(/نجاح|هدف|حلم|ابدأ|إنجاز|قوة|تحدي|تحفيز/.test(s))return {id:'auto-night',name:'نجوم الليل تلقائي',bg:'radial-gradient(circle at 20% 20%,#c4b5fd 0 1px,transparent 2px),radial-gradient(circle at 80% 30%,#fde68a 0 1px,transparent 2px),linear-gradient(145deg,#090b27,#25215d 58%,#5b2175)',color:'#fff4bd',dec:'✦ ✧'};
 return {id:'auto-blue',name:'أزرق أنيق تلقائي',bg:'radial-gradient(circle at 50% 15%,#67e8f9 0,transparent 32%),linear-gradient(145deg,#082f49,#164e83 58%,#312e81)',color:'#e0fbff',dec:'◇ ✧'};
}
function formatPost(raw){
 const prepared=prepareArabicText(raw),value=prepared.text;
 if(!value){Toast(tr('الصق النص أولًا','Paste your text first'));return}
 const targetSize=size,maxChars=targetSize==='story'?25:targetSize==='landscape'?42:34;
 const allLines=wrapArabicText(value,maxChars).split('\n').filter(Boolean);
 const perPage=targetSize==='story'?10:targetSize==='landscape'?7:8;
 const chunks=[];for(let i=0;i<allLines.length;i+=perPage)chunks.push(allLines.slice(i,i+perPage).join('\n'));
 const style=autoStyleForText(value);
 const customTemplate=template&&template.id!=='night'&&!String(template.id).startsWith('auto-');
 const chosen=customTemplate?template:style;
 const pages=chunks.map((chunk,index)=>{
  const lineCount=chunk.split('\n').length;
  const font=targetSize==='story'?(lineCount>8?48:lineCount>6?58:68):(lineCount>6?47:lineCount>4?57:68);
  const textEl={id:uid(),type:'text',text:chunk,x:7,y:targetSize==='story'?39:35,w:86,font,color:chosen.color||style.color,weight:800,align:'center',fontFamily:'Cairo',effect:'shadow',lineHeight:1.58};
  const deco=[{id:uid(),type:'sticker',text:style.dec,x:50,y:12,font:34,opacity:90},{id:uid(),type:'sticker',text:'✧',x:12,y:18,font:27,opacity:80},{id:uid(),type:'sticker',text:'✧',x:88,y:18,font:27,opacity:80}];
  return {name:(targetSize==='story'?'قصة':targetSize==='landscape'?'منشور أفقي':'منشور')+' · '+(index+1),bg:chosen.bg,els:[textEl,...deco]};
 });
 SetPages(pages);SetPageIndex(0);T(chosen);B(pages[0].bg);E(pages[0].els);Q(pages[0].els[0].id);
 N(pages.length>1?'تصميم متعدد الصفحات':'تصميم منسق تلقائيًا');TB('effects');
 Toast(pages.length>1?tr('تم تقسيم النص تلقائيًا إلى '+pages.length+' صفحات للحفاظ على وضوح الخط','Long text split into '+pages.length+' pages to preserve readability'):tr('تم تنسيق النص العربي تلقائيًا دون الحاجة إلى AI','Arabic text formatted automatically without AI'));
}
function goPage(next){
 if(next<0||next>=formattedPages.length||next===pageIndex)return;
 SetPages(old=>old.map((p,i)=>i===pageIndex?{...p,els}:p));
 const target=formattedPages[next];SetPageIndex(next);E(target.els);B(target.bg);N(target.name);Q(null);
}

const story=size==='story';
return <div className="app" dir={en?'ltr':'rtl'}>
<header className="top"><div className="brand"><div className="logo"><WandSparkles/></div><div><b>Eissa AI</b><small>STORY DESIGNER</small></div></div><div className="top-actions"><span className="local"><i/> {tr('حفظ محلي','Local workspace')}</span><button className="icon" onClick={()=>L(en?'ar':'en')}><Languages size={17}/>{en?'AR':'EN'}</button><button className="icon" onClick={()=>M('admin')} title={tr('إعدادات المالك','Owner settings')}><LockKeyhole size={17}/></button><button className="primary" onClick={save}><Save size={15}/>{tr('حفظ المشروع','Save project')}</button></div></header>
<main className="layout">
<aside className="panel left"><div className="panel-title"><div><small>CREATIVE SPACE</small><h2>{tr('أدوات التصميم','Design tools')}</h2></div><Palette/></div>
<nav className="tabs"><button className={tab==='templates'?'active':''} onClick={()=>TB('templates')}><LayoutTemplate size={15}/>{tr('قوالب','Templates')}</button><button className={tab==='elements'?'active':''} onClick={()=>TB('elements')}><Layers size={15}/>{tr('عناصر','Elements')}</button><button className={tab==='effects'?'active':''} onClick={()=>TB('effects')}><Sparkles size={15}/>{tr('التأثيرات','Effects')}</button><button className={tab==='ai'?'active':''} onClick={()=>TB('ai')}><WandSparkles size={15}/>{tr('الذكاء','AI')}</button><button className={tab==='library'?'active':''} onClick={()=>TB('library')}><FolderOpen size={15}/>{tr('المكتبة','Library')}</button></nav>
{tab==='templates'&&<section><h3>{tr('ابدأ بقالب جاهز','Start with a template')}</h3><div className="templates">{templates.map(t=><button key={t.id} className={'template '+(t.id===template.id?'chosen':'')} onClick={()=>choose(t)}><div style={{background:t.bg,color:t.color}}>{t.title.split('\n')[0]}</div><span>{t.name}</span></button>)}</div><h3>{tr('مقاس التصميم','Canvas size')}</h3><div className="sizes"><button className={story?'chosen':''} onClick={()=>S('story')}>▯ {tr('قصة','Story')} <small>9:16</small></button><button className={!story?'chosen':''} onClick={()=>S('post')}>▢ {tr('مربع','Square')} <small>1:1</small></button><button className={size==='landscape'?'chosen':''} onClick={()=>S('landscape')}>▱ {tr('أفقي','Landscape')} <small>1200×630</small></button></div></section>}
{tab==='library'&&<section className="library-panel"><div className="library-intro"><b>✦ مكتبة التصميم المجانية</b><p>نماذج جاهزة تعمل فورًا دون توليد صور أو مفاتيح API. اضغط على أي نموذج لمعاينته وتعديله.</p><span>{freeLibrary.length} خلفية أصلية · مجانية · بلا نصوص جاهزة</span></div><button className="secondary wide background-generate" onClick={generateBackground}><RefreshCw size={15}/>{tr('ولّد خلفية أخرى','Generate another background')}</button><input className="library-search" value={librarySearch} onChange={e=>LS(e.target.value)} placeholder={tr('ابحث عن خلفية أو فئة...','Search backgrounds or categories...')} /><div className="library-grid">{freeLibrary.filter(t=>(t.name+' '+t.category).toLowerCase().includes(librarySearch.toLowerCase())).map(t=><button className="library-card" key={t.id} onClick={()=>useLibraryDesign(t)}><div className="library-preview blank-preview" style={{background:t.bg,color:t.color}}><span className="preview-ornament">{t.dec}</span><i>✦ EISSA AI</i></div><span className="library-card-name">{t.name}</span><small className="library-category">{t.category} · معاينة وتعديل</small></button>)}</div><p className="hint">هذه نماذج أصلية مصنوعة من CSS؛ لا تحتاج صورًا خارجية أو خدمة توليد. ويمكن إضافة حزم تصميم جديدة لاحقًا.</p></section>}
{tab==='elements'&&<section><h3>{tr('إضافة عناصر','Add elements')}</h3><h3>{tr('زخارف وملصقات','Stickers & decorations')}</h3><div className="sticker-grid">{stickers.map(([emoji,label])=><button key={emoji} title={label} onClick={()=>addSticker(emoji)}>{emoji}</button>)}</div><h3>{tr('أشكال هندسية','Geometric shapes')}</h3><div className="shape-grid"><button onClick={()=>addShape('circle')}>●<small>دائرة</small></button><button onClick={()=>addShape('square')}>■<small>مربع</small></button><button onClick={()=>addShape('star')}>★<small>نجمة</small></button><button onClick={()=>addShape('diamond')}>◆<small>ماسة</small></button><button onClick={()=>addShape('heart')}>♥<small>قلب</small></button><button onClick={()=>addShape('line')}>━<small>خط</small></button></div><h3>{tr('إضافة عناصر','Add elements')}</h3><button className="tool" onClick={()=>addText()}><Type/><span><b>{tr('إضافة نص','Add text')}</b><small>{tr('عنوان أو وصف','Title or description')}</small></span><Plus/></button><label className="tool"><ImagePlus/><span><b>{tr('رفع صورة','Upload image')}</b><small>PNG / JPG / WEBP</small></span><Upload/><input hidden type="file" accept="image/*" onChange={e=>upload(e.target.files?.[0])}/></label><h3>{tr('الخلفية','Background')}</h3><div className="swatches">{['linear-gradient(135deg,#312e81,#c026d3)','linear-gradient(135deg,#0f766e,#a3e635)','linear-gradient(135deg,#0f172a,#475569)','linear-gradient(135deg,#f97316,#db2777)','linear-gradient(135deg,#1d4ed8,#06b6d4)'].map((c,i)=><button key={i} style={{background:c}} onClick={()=>B(c)}/>)}</div><label className="field">لون مخصص<input type="color" onChange={e=>B(e.target.value)}/></label></section>}
{tab==='effects'&&<section><h3>{tr('تأثيرات النصوص','Typography effects')}</h3><p className="hint">{tr('اختر عنصرًا نصيًا من المعاينة ثم طبّق التأثير أو اللون.','Select a text element on the canvas, then apply an effect or color.')}</p><div className="effect-grid"><button onClick={()=>applyTextEffect('neon')}>✨<b>{tr('نيون','Neon')}</b></button><button onClick={()=>applyTextEffect('gradient')}>🌈<b>{tr('متدرج','Gradient')}</b></button><button onClick={()=>applyTextEffect('outline')}>🔠<b>{tr('حدود','Outline')}</b></button><button onClick={()=>applyTextEffect('shadow')}>🌑<b>{tr('ظل عميق','Deep shadow')}</b></button><button onClick={()=>applyTextEffect('sparkle')}>✨<b>{tr('نجوم متلألئة','Sparkling stars')}</b></button><button onClick={()=>applyTextEffect('floral')}>🌸<b>{tr('وهج الأزهار','Floral glow')}</b></button><button onClick={()=>applyTextEffect('normal')}>Aa<b>{tr('عادي','Normal')}</b></button></div><h3>{tr('ألوان جاهزة','Color palettes')}</h3><div className="palette-grid">{['#ffffff','#fde68a','#fbbf24','#f472b6','#c084fc','#67e8f9','#86efac','#fb7185','#111827','#0f172a'].map(c=><button key={c} style={{background:c}} title={c} onClick={()=>applyTextEffect(current?.effect||'normal',c)}/>)}</div><h3>{tr('إطارات الصور','Image frames')}</h3><p className="hint">{tr('حدد صورة من مساحة التصميم ثم اختر الإطار.','Select an image on the canvas, then choose a frame.')}</p><div className="frame-grid"><button onClick={()=>applyFrame('none')}>{tr('بدون','None')}</button><button onClick={()=>applyFrame('gold')}>✨ {tr('ذهبي','Gold')}</button><button onClick={()=>applyFrame('neon')}>💜 {tr('نيون','Neon')}</button><button onClick={()=>applyFrame('soft')}>◻ {tr('ناعم','Soft')}</button></div><h3>{tr('خلفيات سريعة','Quick backgrounds')}</h3><div className="background-grid">{[{n:'Midnight',v:'linear-gradient(145deg,#09090b,#312e81 55%,#c026d3)'},{n:'Rose',v:'linear-gradient(145deg,#4c0519,#e11d48 55%,#f9a8d4)'},{n:'Ocean',v:'linear-gradient(145deg,#082f49,#0369a1 55%,#67e8f9)'},{n:'Forest',v:'linear-gradient(145deg,#052e16,#15803d 55%,#bef264)'},{n:'Gold',v:'linear-gradient(145deg,#18181b,#78350f 55%,#facc15)'},{n:'Dream',v:'linear-gradient(145deg,#312e81,#7e22ce 55%,#f0abfc)'}].map(x=><button key={x.n} style={{background:x.v}} title={x.n} onClick={()=>B(x.v)}/>)}</div><h3>{tr('زخارف سريعة','Quick decorations')}</h3><div className="sticker-grid">{stickers.map(([emoji,label])=><button key={emoji} title={label} onClick={()=>addSticker(emoji)}>{emoji}</button>)}</div></section>}{tab==='ai'&&<section><div className="ai-tag">✦ CREATIVE AI</div><label className="field">{tr('اكتب أو الصق النص هنا','Write or paste your text here')}</label><textarea className="story-input" rows="8" value={prompt} onChange={e=>P(e.target.value)} onKeyDown={e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();formatPost(prompt)}}} placeholder={tr('الصق الدعاء أو المنشور كاملًا هنا... ثم اضغط زر تنسيق النص.','Paste your full prayer or post here, then tap Format text.')}/><div className="text-actions"><button className="primary wide" disabled={!prompt.trim()||!!busy} onClick={()=>formatPost(prompt)}><Sparkles size={15}/>{tr('نسّق النص وضعه على التصميم','Format text on the design')}</button><button className="secondary" disabled={!prompt} onClick={()=>P('')}>{tr('مسح النص','Clear text')}</button></div><p className="hint">{tr('اختصار التنفيذ: Ctrl + Enter. بعد التنسيق ستظهر الكتابة على مساحة التصميم ويمكنك تحديدها وتعديلها.','Shortcut: Ctrl + Enter. The formatted text appears on the canvas and remains editable.')}</p><p className="hint">{tr('يلائم حجم الخط طول النص، ويقسّم النص الطويل إلى صفحات قابلة للتحرير. النص الأصلي محفوظ.','Font size adapts to text length and long text is split into editable pages. Original wording is preserved.')}</p>{formattedPages.length>1&&<div className="page-nav"><button className="secondary" disabled={pageIndex===0} onClick={()=>goPage(pageIndex-1)}>‹ {tr('السابق','Previous')}</button><b>{tr('صفحة','Page')} {pageIndex+1} / {formattedPages.length}</b><button className="secondary" disabled={pageIndex===formattedPages.length-1} onClick={()=>goPage(pageIndex+1)}>{tr('التالي','Next')} ›</button></div>}<button className="primary wide" disabled={!!busy} onClick={aiText}>{busy==='text'?<LoaderCircle className="spin"/>:<WandSparkles size={15}/>} {tr('أنشئ القصة/المنشور تلقائيًا','Auto-create story/post')}</button><button className="secondary wide" disabled={!!busy} onClick={aiImage}>{busy==='image'?<LoaderCircle className="spin"/>:<ImagePlus size={15}/>} {tr('ولّد صورة','Generate image')}</button><button className="secondary wide" onClick={savePrompt}><Heart size={15}/>{tr('حفظ البرومبت','Save prompt')}</button><button className="secondary wide" onClick={()=>M('prompts')}>{tr('مكتبتي للبرومبتات','Prompt library')} ({prompts.length})</button><p className="hint">{tr('يمكن للنص استخدام Groq أو OpenRouter أو Gemini مع التحويل التلقائي عند تعطل المزوّد الأساسي. الصور تحتاج Hugging Face Token.','Text generation requires an OpenAI-compatible API. Image generation needs a Hugging Face token and may be rate limited.')}</p></section>}
<div className="tip"><WandSparkles/><span><b>{tr('نصيحة','Quick tip')}</b><small>{tr('اضغط على عنصر في المعاينة لتعديله وتحريكه.','Select a canvas item to edit and move it.')}</small></span></div></aside>
<section className="stage"><div className="stagebar"><div className="project-name"><i/><input value={name} onChange={e=>N(e.target.value)}/><ChevronDown size={14}/></div><span className="dimensions">{story?'1080 × 1920':size==='landscape'?'1200 × 630':'1080 × 1080'} · 100%</span><div className="stage-buttons"><button className="icon" onClick={undo} title={tr('تراجع','Undo')} disabled={!historyRef.current.undo.length}><Undo2 size={16}/></button><button className="icon" onClick={redo} title={tr('إعادة','Redo')} disabled={!historyRef.current.redo.length}><Redo2 size={16}/></button><button className="icon" onClick={()=>M('projects')}><FolderOpen size={16}/></button><button className="icon" onClick={()=>{B(template.bg);Q(null);Toast('تمت استعادة خلفية القالب دون حذف النصوص')}}><RefreshCw size={15}/></button><button className="export" onClick={()=>exportImage('png')} disabled={!!busy}>{busy==='export'?<LoaderCircle className="spin"/>:<Download size={15}/>} {tr('تصدير PNG','Export PNG')}</button><button className="export secondary" onClick={()=>exportImage('jpg')} disabled={!!busy}>{tr('تصدير JPG','Export JPG')}</button></div></div>
<div className="canvas-area"><div className={'canvas-frame '+(story?'story':size==='landscape'?'landscape':'post')}><div ref={canvas} className="canvas" style={{background:bg}} onClick={()=>Q(null)}><div className="glow"/>{els.map(e=>e.type==='text'?<div key={e.id} className={'text-el effect-'+(e.effect||'normal')+' '+(sel===e.id?'selected':'')} style={{left:e.x+'%',top:e.y+'%',width:(e.w||80)+'%',fontSize:(e.font/1080*100)+'cqw',color:e.color,fontWeight:e.weight,textAlign:e.align,background:e.effect==='gradient'?'linear-gradient(90deg,#f0abfc,#67e8f9,#fde68a)':undefined,WebkitBackgroundClip:e.effect==='gradient'?'text':undefined,WebkitTextFillColor:e.effect==='gradient'?'transparent':undefined,fontFamily:e.fontFamily||'Cairo'}} onPointerDown={ev=>drag(ev,e.id)} onClick={ev=>{ev.stopPropagation();Q(e.id)}}>{e.text}</div>:e.type==='sticker'?<div key={e.id} className={'sticker-el '+(sel===e.id?'selected':'')} style={{left:e.x+'%',top:e.y+'%',fontSize:(e.font/1080*100)+'cqw',opacity:(e.opacity??100)/100,transform:`translate(-50%,-50%) rotate(${e.rotation||0}deg)`}} onPointerDown={ev=>drag(ev,e.id)} onClick={ev=>{ev.stopPropagation();Q(e.id)}}>{e.text}</div>:e.type==='shape'?<div key={e.id} className={'shape-el shape-'+e.shape+' '+(sel===e.id?'selected':'')} style={{left:e.x+'%',top:e.y+'%',width:(e.size/1080*100)+'cqw',height:(e.shape==='line'?Math.max(3,e.size/18/1080*100):e.size/1080*100)+'cqw',background:e.shape==='line'?'none':e.color,borderColor:e.color,opacity:(e.opacity??100)/100,transform:`translate(-50%,-50%) rotate(${e.rotation||0}deg)`}} onPointerDown={ev=>drag(ev,e.id)} onClick={ev=>{ev.stopPropagation();Q(e.id)}}/>:<img key={e.id} className={'image-el '+(sel===e.id?'selected':'')} src={e.src} alt="Design element" draggable="false" style={{left:e.x+'%',top:e.y+'%',width:e.w+'%',height:e.h+'%',border:e.frame==='gold'?'5px solid #fbbf24':e.frame==='neon'?'3px solid #d946ef':e.frame==='soft'?'8px solid #ffffffcc':'none',boxShadow:e.frame==='neon'?'0 0 12px #d946ef,0 0 28px #a855f7':e.frame==='gold'?'0 0 0 2px #713f12,0 6px 18px #0008':'none'}} onPointerDown={ev=>drag(ev,e.id)} onClick={ev=>{ev.stopPropagation();Q(e.id)}}/>)}<div className="watermark-ticker" aria-label="عيسى علي Eissa Aly AI"><div className="watermark-track"><span>✦ عيسى علي · Eissa Aly AI ✦</span><span>✦ عيسى علي · Eissa Aly AI ✦</span><span>✦ عيسى علي · Eissa Aly AI ✦</span><span>✦ عيسى علي · Eissa Aly AI ✦</span></div></div></div></div><div className="stage-foot"><span><Move size={13}/> {tr('اسحب العناصر لتحريكها','Drag elements to move')}</span><span>WORKSPACE · LOCAL</span></div></div></section>
<aside className="panel right"><div className="panel-title"><div><small>ELEMENT PROPERTIES</small><h2>{tr('خصائص العنصر','Inspector')}</h2></div><Settings2/></div>{current?<div className="inspector"><div className="selected-label">● {current.type==='text'?tr('عنصر نصي','Text element'):tr('عنصر صورة','Image element')}</div>{current.type==='text'?<><label className="field">{tr('النص','Text')}<textarea rows="4" value={current.text} onChange={e=>patch(sel,{text:e.target.value})}/></label><label className="field">{tr('حجم الخط','Font size')}<input type="range" min="12" max="64" value={current.font} onChange={e=>patch(sel,{font:+e.target.value})}/><small>{current.font}px</small></label><label className="field">{tr('لون النص','Text color')}<input type="color" value={current.color} onChange={e=>patch(sel,{color:e.target.value})}/></label><label className="field">{tr('تأثير الكتابة','Text effect')}<select value={current.effect||'normal'} onChange={e=>patch(sel,{effect:e.target.value})}><option value="normal">{tr('عادي','Normal')}</option><option value="neon">{tr('نيون مضيء','Neon glow')}</option><option value="gradient">{tr('تدرج لوني','Gradient')}</option><option value="outline">{tr('حدود خارجية','Outline')}</option><option value="shadow">{tr('ظل عميق','Deep shadow')}</option><option value="stars">{tr('حروف من النجوم','Star-filled letters')}</option><option value="floral">{tr('حروف من الأزهار','Flower-filled letters')}</option><option value="gold3d">{tr('ذهب ثلاثي الأبعاد','3D gold')}</option><option value="crystal">{tr('كريستال','Crystal')}</option><option value="light">{tr('خيوط من النور','Light threads')}</option></select></label><label className="field">{tr('نوع الخط','Font family')}<select value={current.fontFamily||'Cairo'} onChange={e=>patch(sel,{fontFamily:e.target.value})}><option value="Cairo">Cairo</option><option value="Arial">Arial</option><option value="Georgia">Georgia</option><option value="serif">Serif</option><option value="monospace">Monospace</option></select></label><label className="field">{tr('المحاذاة','Alignment')}<div className="align"><button onClick={()=>patch(sel,{align:'right'})}>⇥</button><button onClick={()=>patch(sel,{align:'center'})}><AlignCenter size={16}/></button><button onClick={()=>patch(sel,{align:'left'})}>⇤</button></div></label><label className="field">{tr('سُمك الخط','Weight')}<div className="align"><button onClick={()=>patch(sel,{weight:500})}>500</button><button onClick={()=>patch(sel,{weight:700})}><Bold size={15}/></button><button onClick={()=>patch(sel,{weight:900})}>900</button></div></label></>:current.type==='sticker'?<><label className="field">{tr('الرمز','Sticker')}<input value={current.text} onChange={e=>patch(sel,{text:e.target.value})}/></label><label className="field">{tr('الحجم','Size')}<input type="range" min="16" max="180" value={current.font} onChange={e=>patch(sel,{font:+e.target.value})}/></label><label className="field">{tr('الشفافية','Opacity')}<input type="range" min="10" max="100" value={current.opacity??100} onChange={e=>patch(sel,{opacity:+e.target.value})}/></label><label className="field">{tr('الدوران','Rotation')}<input type="range" min="-180" max="180" value={current.rotation||0} onChange={e=>patch(sel,{rotation:+e.target.value})}/></label></>:current.type==='shape'?<><label className="field">{tr('نوع الشكل','Shape')}<select value={current.shape} onChange={e=>patch(sel,{shape:e.target.value})}><option value="circle">دائرة</option><option value="square">مربع</option><option value="star">نجمة</option><option value="diamond">ماسة</option><option value="heart">قلب</option><option value="line">خط</option></select></label><label className="field">{tr('الحجم','Size')}<input type="range" min="12" max="220" value={current.size} onChange={e=>patch(sel,{size:+e.target.value})}/></label><label className="field">{tr('اللون','Color')}<input type="color" value={current.color} onChange={e=>patch(sel,{color:e.target.value})}/></label><label className="field">{tr('الشفافية','Opacity')}<input type="range" min="5" max="100" value={current.opacity??100} onChange={e=>patch(sel,{opacity:+e.target.value})}/></label><label className="field">{tr('الدوران','Rotation')}<input type="range" min="-180" max="180" value={current.rotation||0} onChange={e=>patch(sel,{rotation:+e.target.value})}/></label></>:<><label className="field">{tr("إطار الصورة","Image frame")}<select value={current.frame||"none"} onChange={e=>patch(sel,{frame:e.target.value})}><option value="none">{tr("بدون","None")}</option><option value="gold">{tr("ذهبي","Gold")}</option><option value="neon">{tr("نيون","Neon")}</option><option value="soft">{tr("ناعم","Soft")}</option></select></label><label className="field">Width<input type="range" min="15" max="100" value={current.w} onChange={e=>patch(sel,{w:+e.target.value})}/></label><label className="field">Height<input type="range" min="10" max="90" value={current.h} onChange={e=>patch(sel,{h:+e.target.value})}/></label></>}<div className="xy"><label>X<input type="number" min="0" max="100" value={Math.round(current.x)} onChange={e=>patch(sel,{x:+e.target.value})}/></label><label>Y<input type="number" min="0" max="100" value={Math.round(current.y)} onChange={e=>patch(sel,{y:+e.target.value})}/></label></div><div className="element-actions"><button onClick={()=>{const c={...current,id:uid(),x:Math.min(90,current.x+3),y:Math.min(90,current.y+3)};E(old=>[...old,c]);Q(c.id)}}><Copy size={14}/>{tr('نسخ','Duplicate')}</button><button className="danger" onClick={()=>{E(old=>old.filter(x=>x.id!==sel));Q(null)}}><Trash2 size={14}/>{tr('حذف','Delete')}</button></div></div>:<div className="empty"><Layers size={28}/><b>{tr('لا يوجد عنصر محدد','Nothing selected')}</b><p>{tr('اختر نصًا أو صورة من مساحة التصميم لعرض خصائصها.','Select a text or image element to edit its properties.')}</p><button className="secondary" onClick={()=>addText()}><Plus size={14}/>{tr('إضافة نص','Add text')}</button></div>}<div className="right-tip"><Palette size={15}/>{tr('تظهر التغييرات مباشرة في المعاينة.','Changes appear live in the preview.')}</div></aside>
</main>
{modal==='admin' && (
  <div className="overlay" onMouseDown={e => e.target===e.currentTarget && M('')}>
    <div className="modal admin-modal">
      <div className="modal-head">
        <div><small>OWNER CONTROL CENTER · AI ROUTER</small><h2>{tr('إدارة مزوّدي الذكاء الاصطناعي','AI provider control center')}</h2></div>
        <button className="icon" onClick={() => M('')}><X/></button>
      </div>
      {!adminSession ? (
        <>
          <div className="security"><LockKeyhole size={18}/>{tr('دخول المالك فقط. كلمة المرور تتحقق على الخادم ولا تُحفظ في المتصفح.','Owner only. Password is checked server-side and never stored in the browser.')}</div>
          <label className="field">{tr('كلمة مرور المالك','Owner password')}
            <input type="password" autoComplete="current-password" value={adminPassword} onChange={e => AdminPassword(e.target.value)} placeholder="••••••••••"/>
          </label>
          <button className="primary wide" disabled={adminBusy || !adminPassword} onClick={async () => {
            try {
              AdminBusy(true);
              const r=await fetch('/api/admin/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({password:adminPassword})});
              const d=await r.json();
              if(!r.ok) throw Error(d.error || 'Login failed');
              AdminSession(true); AdminPassword('');
              const status=await fetch('/api/admin/providers');
              if(!status.ok) throw Error('تعذر تحميل إعدادات المزوّدين');
              AdminInfo(await status.json());
            } catch(e) { Toast(e.message); }
            finally { AdminBusy(false); }
          }}>{adminBusy ? tr('جارٍ التحقق...','Checking...') : tr('دخول لوحة المالك','Enter owner panel')}</button>
        </>
      ) : (
        <>
          <div className="security"><Check size={18}/>{tr('المفاتيح تبقى سرية على الخادم. الاختبار يتحقق من قبول المفتاح وإمكانية قراءة قائمة النماذج.','Keys stay server-side. Tests verify key acceptance and model-catalog access.')}</div>
          <div className="provider-toolbar">
            <b>{tr('المزوّدون المتاحون','Available providers')}</b>
            <button className="secondary" onClick={async () => { const r=await fetch('/api/admin/providers'); if(r.ok) AdminInfo(await r.json()); }}><RefreshCw size={13}/>{tr('تحديث','Refresh')}</button>
          </div>
          {(adminInfo?.providers || [
            {id:'groq',name:'Groq',configured:false,defaultModel:'llama-3.3-70b-versatile'},
            {id:'openrouter',name:'OpenRouter',configured:false,defaultModel:'openai/gpt-oss-120b'},
            {id:'gemini',name:'Google Gemini',configured:false,defaultModel:'gemini-2.5-flash'}
          ]).map(p => (
            <div className="provider-card" key={p.id}>
              <div className="provider-top">
                <div><b>{p.name}</b><small>{p.configured ? tr('المفتاح مضاف','Key configured') : tr('المفتاح غير مضاف','Key not added')}</small></div>
                <span className={'provider-dot ' + (providerTests[p.id]?.ok ? 'ok' : p.configured ? 'configured' : 'off')}>
                  {providerTests[p.id]?.ok ? tr('ناجح','Passed') : p.configured ? tr('لم يُختبر','Not tested') : tr('غير متصل','Not configured')}
                </span>
              </div>
              <div className="provider-actions">
                <button className="secondary" disabled={!p.configured || providerBusy===p.id} onClick={async () => {
                  try {
                    ProviderBusy(p.id);
                    const r=await fetch('/api/admin/test',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({provider:p.id})});
                    const d=await r.json();
                    ProviderTests(v => ({...v,[p.id]:{ok:r.ok,...d}}));
                    if(!r.ok) Toast(d.error || 'Test failed');
                  } catch(e) { ProviderTests(v => ({...v,[p.id]:{ok:false,error:e.message}})); }
                  finally { ProviderBusy(''); }
                }}>{providerBusy===p.id ? <LoaderCircle className="spin" size={13}/> : <Check size={13}/>} {tr('اختبار المفتاح','Test key')}</button>
                <button className="secondary" disabled={!p.configured || providerBusy==='generate-'+p.id} onClick={async () => {
                  try {
                    ProviderBusy('generate-'+p.id);
                    const r=await fetch('/api/ai/test',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({provider:p.id})});
                    const d=await r.json();
                    ProviderTests(v => ({...v,[p.id]:{...(v[p.id]||{}),generation:{ok:r.ok,...d}}}));
                    if(!r.ok) Toast(d.error || 'Generation test failed');
                    else Toast(tr('اختبار التوليد ناجح: ','Generation test passed: ')+d.model+' · '+d.latencyMs+'ms');
                  } catch(e) { ProviderTests(v => ({...v,[p.id]:{...(v[p.id]||{}),generation:{ok:false,error:e.message}}})); }
                  finally { ProviderBusy(''); }
                }}>{providerBusy==='generate-'+p.id ? <LoaderCircle className="spin" size={13}/> : <WandSparkles size={13}/>} {tr('اختبار توليد حقيقي','Test generation')}</button>
                <button className="secondary" disabled={!p.configured || providerBusy==='models-'+p.id} onClick={async () => {
                  try {
                    ProviderBusy('models-'+p.id);
                    const r=await fetch('/api/admin/models?provider='+p.id);
                    const d=await r.json();
                    if(!r.ok) throw Error(d.error || 'Models unavailable');
                    ModelLists(v => ({...v,[p.id]:d.models || []}));
                    Toast(tr('تم تحميل '+d.count+' نموذج','Loaded '+d.count+' models'));
                  } catch(e) { Toast(e.message); }
                  finally { ProviderBusy(''); }
                }}><Layers size={13}/>{tr('عرض النماذج','List models')}</button>
              </div>
              {providerTests[p.id] && (
                <p className={'provider-result ' + (providerTests[p.id].ok ? 'success' : 'error')}>
                  {providerTests[p.id].ok
                    ? tr('المفتاح مقبول · نماذج متاحة: ','Key accepted · models available: ')+providerTests[p.id].modelsAvailable
                    : providerTests[p.id].error}
                </p>
              )}
              {providerTests[p.id]?.generation && (
                <p className={'provider-result ' + (providerTests[p.id].generation.ok ? 'success' : 'error')}>
                  {providerTests[p.id].generation.ok
                    ? tr('التوليد يعمل · ','Generation works · ')+providerTests[p.id].generation.model+' · '+providerTests[p.id].generation.latencyMs+'ms · '+providerTests[p.id].generation.text
                    : tr('فشل اختبار التوليد: ','Generation test failed: ')+providerTests[p.id].generation.error}
                </p>
              )}
              {modelLists[p.id] && (
                <div className="model-list">
                  <b>{tr('نماذج يمكن اختيارها','Available model IDs')}</b>
                  {modelLists[p.id].slice(0,30).map(m => (
                    <button key={m.id} onClick={() => GenUI.copy(m.id)} title={tr('اضغط لنسخ معرف النموذج','Tap to copy model ID')}>
                      <span>{m.name}</span><code>{m.id}</code><Copy size={12}/>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="provider-note">
            <b>{tr('كيف تختار النموذج؟','How to choose a model')}</b>
            <p>{tr('انسخ معرف النموذج من القائمة، ثم ضعه في متغير المزوّد المناسب داخل Vercel. لن تحتاج إلى تعديل الكود.','Copy a model ID and put it in the matching Vercel provider variable. No code changes required.')}</p>
            <code>GROQ_MODEL · OPENROUTER_MODEL · GEMINI_MODEL</code>
            <p>{tr('الأولوية الحالية: ','Current primary: ')}<b>{adminInfo?.primary || 'groq'}</b> · {tr('التحويل الاحتياطي: ','Fallback: ')}<b>{adminInfo?.fallbackEnabled ? 'مفعّل' : 'متوقف'}</b></p>
          </div>
          <div className="provider-note">
            <b>{tr('متغيرات المزوّدين الإضافيين','Additional provider variables')}</b>
            <p><code>OPENROUTER_API_KEY</code> و <code>GEMINI_API_KEY</code> أضفهما في Vercel إذا أردت استخدامهما.</p>
            <p>{tr('الاختبار يفحص صلاحية المفتاح والوصول إلى فهرس النماذج، ولا يضمن وجود رصيد أو أن كل نموذج سيقبل التوليد.','The test checks key validity and model-catalog access; it does not guarantee credit or generation access for every model.')}</p>
          </div>
          <div className="modal-actions">
            <button className="secondary" onClick={async () => { await fetch('/api/admin/logout',{method:'POST'}); AdminSession(false); AdminInfo(null); ProviderTests({}); ModelLists({}); }}>{tr('تسجيل الخروج','Sign out')}</button>
            <button className="primary" onClick={() => window.open('https://vercel.com/eissaaly07-7086s-projects/eissa-ai-story-designer/settings/environment-variables','_blank','noopener,noreferrer')}>{tr('فتح متغيرات Vercel','Open Vercel variables')}</button>
          </div>
        </>
      )}
    </div>
  </div>
)}{(modal==='prompts'||modal==='projects')&&<div className="overlay" onMouseDown={e=>e.target===e.currentTarget&&M('')}><div className="modal"><div className="modal-head"><div><small>MY WORKSPACE</small><h2>{modal==='prompts'?tr('البرومبتات المحفوظة','Saved prompts'):tr('مشاريعي المحفوظة','Saved projects')}</h2></div><button className="icon" onClick={()=>M('')}><X/></button></div>{modal==='prompts'?(prompts.length?prompts.map(p=><div className="saved-row" key={p.id}><p>{p.text}</p><button className="secondary" onClick={()=>{P(p.text);M('')}}>{tr('استخدام','Use')}</button><button className="icon" onClick={()=>SR(old=>old.filter(x=>x.id!==p.id))}><Trash2 size={14}/></button></div>):<p className="empty-msg">{tr('لا توجد برومبتات محفوظة.','No saved prompts.')}</p>):(projects.length?projects.map(p=><button className="project-row" key={p.id} onClick={()=>open(p)}><span style={{background:p.bg}}/><b>{p.name}</b><small>{new Date(p.updated).toLocaleDateString()}</small></button>):<p className="empty-msg">{tr('لا توجد مشاريع محفوظة.','No saved projects.')}</p>)}</div></div>}
{toast&&<div className="toast"><Check size={16}/>{toast}</div>}<footer className="footer">EISSA AI STORY DESIGNER <span>v1.0.0 · {tr('نسخة أولية','MVP')}</span></footer></div>
}