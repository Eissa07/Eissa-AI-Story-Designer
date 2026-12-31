const themes = [
  {id:"spiritual",category:"روحاني وإسلامي",names:["محراب زمردي","هلال ذهبي","فسيفساء السكينة","ليلة ذكر"],colors:["#082b25","#0f5b48","#d8b36a"],ink:"#f8e7b2",mark:"☾ ✦"},
  {id:"luxury",category:"فاخر وأسود",names:["ذهب ملكي","أونيكس داكن","رخام فاخر","ليل برونزي"],colors:["#090909","#292524","#b7791f"],ink:"#ffe7a3",mark:"◆ ✧"},
  {id:"flowers",category:"ورود وزهور",names:["بتلات وردية","حديقة ناعمة","زهور الفجر","ورود مخملية"],colors:["#4a1835","#a34c72","#f6b5c8"],ink:"#fff0f5",mark:"✿ ❀"},
  {id:"night",category:"نجوم وسماء",names:["سماء بنفسجية","درب النجوم","قمر هادئ","مجرة زرقاء"],colors:["#080d2b","#34266f","#a78bfa"],ink:"#fef3c7",mark:"✦ ✧"},
  {id:"nature",category:"طبيعة وخضرة",names:["غابة مطيرة","أوراق زيتونية","حديقة زمرد","ندى الصباح"],colors:["#052e1b","#176b45","#a3c66b"],ink:"#e8f5cf",mark:"❧ ✿"},
  {id:"ocean",category:"محيط وكريستال",names:["موج أزرق","كريستال جليدي","بحر عميق","لؤلؤة المحيط"],colors:["#082f49","#087eaa","#67e8f9"],ink:"#e0fbff",mark:"◇ ✧"},
  {id:"celebration",category:"احتفالات وتهاني",names:["ليلة بهجة","كونفيتي ذهبي","عيد ملون","فرحة مضيئة"],colors:["#4c1d65","#b83270","#f59e0b"],ink:"#fff7ed",mark:"✧ ✨"},
  {id:"minimal",category:"بسيط وأنيق",names:["ضباب أبيض","رمادي لؤلؤي","لافندر هادئ","رمل ناعم"],colors:["#e2e8f0","#a5b4fc","#64748b"],ink:"#172554",mark:"— ◇"},
  {id:"geometric",category:"هندسي وتجريدي",names:["مضلعات ليلية","شبكة نحاسية","زوايا حديثة","تجريد بنفسجي"],colors:["#17152d","#4c1d95","#38bdf8"],ink:"#f5eaff",mark:"⬡ ◈"},
  {id:"sunset",category:"غروب وألوان",names:["غروب مرجاني","شفق بنفسجي","شمس ذهبية","أفق دافئ"],colors:["#43144f","#c24168","#fb923c"],ink:"#fff1e6",mark:"☼ ✧"}
];
const freeLibrary = themes.flatMap((theme, ti) => theme.names.map((name, vi) => {
  const [a,b,c] = theme.colors;
  const angle = [132,148,116,164][vi];
  const spots = [
    "18% 16%", "82% 24%", "50% 78%", "22% 82%"
  ];
  const spot = spots[vi];
  const patterns = {
    spiritual: `radial-gradient(circle at ${spot},${c}99 0,transparent 32%),repeating-radial-gradient(circle at 50% 50%,transparent 0 32px,${c}12 33px 34px),linear-gradient(${angle}deg,${a},${b} 58%,#111827)`,
    luxury: `radial-gradient(ellipse at ${spot},${c}bb 0,transparent 35%),linear-gradient(${angle}deg,${a},#292524 55%,${b})`,
    flowers: `radial-gradient(ellipse at ${spot},${c}bb 0 8%,transparent 38%),radial-gradient(ellipse at 80% 82%,#f9a8d466 0 10%,transparent 40%),linear-gradient(${angle}deg,${a},${b} 58%,#f0b6c8)`,
    night: `radial-gradient(circle at 15% 18%,#fff 0 1px,transparent 2px),radial-gradient(circle at 78% 28%,${c} 0 1.5px,transparent 3px),radial-gradient(circle at 62% 76%,#fff 0 1px,transparent 2px),linear-gradient(${angle}deg,${a},${b} 58%,#17123f)`,
    nature: `radial-gradient(ellipse at ${spot},${c}99 0,transparent 34%),radial-gradient(ellipse at 85% 78%,#65a30d55 0,transparent 38%),linear-gradient(${angle}deg,${a},${b} 58%,#243b20)`,
    ocean: `radial-gradient(circle at ${spot},${c}bb 0,transparent 35%),radial-gradient(ellipse at 82% 78%,#fff5 0,transparent 28%),linear-gradient(${angle}deg,${a},${b} 58%,#172554)`,
    celebration: `radial-gradient(circle at 14% 17%,${c} 0 2px,transparent 3px),radial-gradient(circle at 83% 28%,#f9a8d4 0 2px,transparent 3px),radial-gradient(circle at 68% 82%,#fde68a 0 2px,transparent 3px),linear-gradient(${angle}deg,${a},${b} 58%,${c})`,
    minimal: `radial-gradient(ellipse at ${spot},#fff9 0,transparent 38%),linear-gradient(${angle}deg,${a},${b} 58%,#f8fafc)`,
    geometric: `repeating-linear-gradient(${angle}deg,transparent 0 34px,${c}22 35px 36px),repeating-linear-gradient(90deg,transparent 0 46px,#fff1 47px 48px),linear-gradient(${angle}deg,${a},${b} 58%,#111827)`,
    sunset: `radial-gradient(circle at ${spot},${c}cc 0,transparent 38%),radial-gradient(ellipse at 82% 80%,#f472b655 0,transparent 34%),linear-gradient(${angle}deg,${a},${b} 58%,${c})`
  };
  return {id:`${theme.id}-${vi+1}`,name,category:theme.category,bg:patterns[theme.id],color:theme.ink,title:"",sub:"",dec:theme.mark};
}));
export { freeLibrary };
