// Loaded before app.js. Components share the app's React context.
function sessionValue(key, fallback) {
  try { return JSON.parse(sessionStorage.getItem("soa:"+key)) ?? fallback; } catch { return fallback; }
}
function clearSessionEdits(id) {
  try {
    for (const key of Object.keys(sessionStorage))
      if(key.startsWith("soa:"+id+":") || key==="soa:recent:"+id) sessionStorage.removeItem(key);
  } catch {}
}
function remember(key,value) {
  try {
    if(value==null) sessionStorage.removeItem("soa:"+key);
    else sessionStorage.setItem("soa:"+key,JSON.stringify(value));
  } catch {}
}
try { document.documentElement.dataset.motion=localStorage.getItem("soa-motion") || "full"; } catch {}
function calmMotion(){return document.documentElement.dataset.motion==="off" || document.documentElement.dataset.motion==="reduced";}
function swipe(action, vertical=false) {
  let start;
  return {
    onTouchStart:e=>{start=e.touches.length===1 ? e.touches[0] : null;},
    onTouchEnd:e=>{
      if(!start)return;
      const x=e.changedTouches[0].clientX-start.clientX,y=e.changedTouches[0].clientY-start.clientY;
      start=null;
      if(vertical ? y>75 && y>2*Math.abs(x) : Math.abs(x)>60 && Math.abs(x)>2*Math.abs(y)) action(x);
    }
  };
}
function useRosterMotion(){
  const grid=useRef(null),previous=useRef(new Map());
  React.useLayoutEffect(()=>{
    const positions=new Map();
    if(grid.current && !calmMotion() && !matchMedia("(prefers-reduced-motion: reduce)").matches){
      for(const node of grid.current.children){
        const x=node.offsetLeft,y=node.offsetTop;
        const last=previous.current.get(node);
        positions.set(node,{x,y});
        if(last && (x!==last.x || y!==last.y) && node.animate)
          node.animate([{translate:(last.x-x)+"px "+(last.y-y)+"px"},{translate:"0px 0px"}],
            {duration:220,easing:"cubic-bezier(.2,.8,.2,1)"});
      }
    }
    previous.current=positions;
  });
  return grid;
}
function Trend({member,wk}) {
  const {db}=useApp();
  const id=member.id;
  const weeks=Array.from({length:8},(_,i)=>addDays(wk,(i-7)*7));
  const points=weeks.map(w=>db.activity[w]?.[id]);
  const peak=Math.max(THRESHOLD,...points.map(v=>v||0));
  let streak=0;
  while(streak<Object.keys(db.activity).length && db.activity[addDays(wk,-7*streak)]?.[id]>=THRESHOLD) streak++;
  const days=Object.keys(db.attendance).filter(d=>d>=weeks[0] && d<=todayKey() && Object.keys(db.attendance[d]).length);
  const present=days.filter(d=>db.attendance[d][id]).length;
  const scores=db.members.map(m=>db.activity[wk]?.[m.id]).filter(Number.isFinite);
  const avg=scores.length ? Math.round(scores.reduce((a,b)=>a+b,0)/scores.length) : null;
  return h("details",{className:"panel-v4"},
    h("summary",null,"أداء العضو · آخر ٨ أسابيع"),
    h("div",{className:"trend-v4",dir:"ltr"},weeks.map((w,i)=>h("div",{key:w},
      h("small",null,points[i]??"—"),h("i",{style:{height:Math.max(2,70*(points[i]||0)/peak)+"px",opacity:points[i]==null?.15:1}}),
      h("small",null,w.slice(5))))),
    h("p",null,"أفضل نتيجة: ",points.some(Number.isFinite)?nf(Math.max(...points.map(v=>v||0))):"—"," · متوسط القبيلة هذا الأسبوع: ",avg??"—"),
    h("p",null,"الحضور في الأيام المسجلة: ",days.length?Math.round(present*100/days.length)+"%":"—"," · سلسلة بلوغ الهدف: ",streak),
    streak>=3 && h("b",null,"★ وسام الاستمرارية"),
    h("details",null,h("summary",null,"سجل التبرعات"),weeks.map(w=>h("p",{key:w},fmtShort(w)," · ",db.donations?.[w]?.[id]??"—"))));
}
function BulkPoints({rows,draft}) {
  const [expanded,expand]=useState(false);
  const [picked,pick]=useState([]),[value,set]=useState("");
  const selected=rows.filter(m=>picked.includes(m.id));
  return h("details",{className:"panel-v4",onToggle:e=>expand(e.currentTarget.open)},h("summary",null,"تسجيل جماعي · ",selected.length),
    expanded && h(React.Fragment,null,
    h("div",{className:"bulk-v4"},rows.map(m=>h("label",{key:m.id},
      h("input",{type:"checkbox",checked:picked.includes(m.id),onChange:e=>pick(e.target.checked?[...picked,m.id]:picked.filter(id=>id!==m.id))}),m.name," · ",draft.val(m.id)||"—"))),
    h("input",{className:"input",inputMode:"numeric",placeholder:"النقاط للمحددين",value,onChange:e=>set(digitsOnly(e.target.value).slice(0,5))}),
    h(Btn,{disabled:!value||!selected.length,onClick:()=>{selected.forEach(m=>draft.set(m.id,value));pick([]);set("");}},"تطبيق على المسودة")));
}
function reportImage(lines){
  const canvas=document.createElement("canvas");
  canvas.width=1080;canvas.height=240+lines.length*92;
  const ctx=canvas.getContext("2d");
  const bg=ctx.createLinearGradient(0,0,1080,canvas.height);
  bg.addColorStop(0,"#202d40");bg.addColorStop(1,"#07090e");
  ctx.fillStyle=bg;ctx.fillRect(0,0,1080,canvas.height);
  ctx.fillStyle="#afcdec";ctx.font="bold 48px sans-serif";ctx.fillText("S O A",70,100);
  ctx.direction="rtl";ctx.textAlign="right";
  lines.forEach((s,i)=>{ctx.fillStyle=i?"#e2eaf5":"#a8c9ef";ctx.font="bold 42px sans-serif";ctx.fillText(s,1000,200+i*92,920);});
  const link=document.createElement("a");link.download="SOA-report.png";link.href=canvas.toDataURL();link.click();
}
function CommandCenter({wk,rows,go,openMember}){
  const {db,me}=useApp();
  const [tab,show]=useState("");
  const [month,change]=useState(todayKey().slice(0,7));
  const [pair,compare]=useState([]);
  const [motion,setMotion]=useState(document.documentElement.dataset.motion||"full");
  const eligible=rows.filter(r=>needsActivity(r.m));
  const met=eligible.filter(r=>r.pts>=THRESHOLD).length;
  const pct=eligible.length?Math.round(100*met/eligible.length):0;
  const pending=eligible.filter(r=>r.pts==null||r.pts<THRESHOLD);
  const tabs=["التنبيهات","تقرير الشهر","مقارنة","الحركة"];
  function content(){
    if(tab===tabs[0]){
      const counts=new Map();
      db.audit.forEach(a=>counts.set(a.by,(counts.get(a.by)||0)+1));
      return h(React.Fragment,null,h("b",null,"للمراجعة · ",pending.length),
        pending.map(({m,pts})=>h(Btn,{key:m.id,onClick:()=>{show("");openMember(m.id);}},m.name," · ",pts==null?"غير مسجل":"ينقصه "+(THRESHOLD-pts))),
        h("h3",null,"آخر التعديلات"),db.audit.slice(0,6).map(a=>h("div",{key:a.id},a.by," · ",a.text)),
        can.leader(me)&&h("details",null,h("summary",null,"العمليات حسب الاسم في السجل المتاح"),Array.from(counts,([name,n])=>h("p",{key:name},name," · ",n))));
    }
    if(tab===tabs[1]){
      const sum=map=>Object.entries(map||{}).filter(([w])=>w.startsWith(month+"-")).reduce((n,[,v])=>n+db.members.reduce((s,m)=>s+(Number(v[m.id])||0),0),0);
      const lines=["تقرير "+month,"نقاط النشاط: "+nf(sum(db.activity)),"التبرعات: "+nf(sum(db.donations)),"الصناديق: "+db.chests.filter(c=>c.date?.startsWith(month+"-")).length,"النشاط والتبرعات حسب بداية الأسبوع للأعضاء الحاليين"];
      return h(React.Fragment,null,h("input",{type:"month",className:"input","aria-label":"الشهر",value:month,onChange:e=>change(e.target.value)}),
        month&&lines.map(s=>h("div",{key:s},s)),h(Btn,{kind:"gold",disabled:!month,onClick:()=>reportImage(lines)},"تنزيل التقرير كصورة"));
    }
    if(tab===tabs[2])return [0,1].map(i=>{
      const r=rows.find(x=>x.m.id===pair[i]);
      return h("div",{key:i,className:"panel-v4"},h("select",{className:"input","aria-label":"العضو "+(i+1),value:r?.m.id||"",onChange:e=>{const next=pair.slice();next[i]=e.target.value;compare(next);}},
        h("option",{value:""},"اختر عضواً"),rows.map(({m})=>h("option",{value:m.id,key:m.id,disabled:pair[1-i]===m.id},m.name+" · "+m.weid))),
        r&&h("p",null,"النشاط: ",r.pts??"—"," · التبرعات: ",db.donations?.[wk]?.[r.m.id]??"—"," · الإنذارات الكلية: ",r.warns),
        r&&h(Trend,{member:r.m,wk}));
    });
    return [["full","كاملة"],["reduced","خفيفة"],["off","متوقفة"]].map(([key,title])=>h(Btn,{key,kind:key===motion?"gold":"ghost","aria-pressed":key===motion,onClick:()=>{
      setMotion(key);document.documentElement.dataset.motion=key;
      try{localStorage.setItem("soa-motion",key);}catch{}
    }},title)).concat(h("button",{key:"replay",type:"button",className:"btn btn-ghost gate-replay",disabled:motion!=="full"||matchMedia("(prefers-reduced-motion: reduce)").matches,onClick:()=>window.dispatchEvent(new Event("soa-replay"))},"\u0625\u0639\u0627\u062f\u0629 \u0627\u0644\u0645\u0642\u062f\u0645\u0629"));
  }
  return h("section",{className:"panel-v4 command-v4"},
    h("button",{className:"goal-v4",onClick:()=>go("activity")},
      h("strong",{style:{"--pct":pct+"%"}},pct+"%"),
      h("span",null,"هدف الأسبوع · "+THRESHOLD+" نقطة",h("small",null,met+" من "+eligible.length+" بلغوا الهدف · فتح النشاط"))),
    h("div",{className:"tools-v4"},tabs.map((t,i)=>h("button",{key:t,onClick:()=>show(t)},t,i===0?" "+pending.length:""))),
    tab&&h(Sheet,{title:tab,onClose:()=>show("")},content()));
}
