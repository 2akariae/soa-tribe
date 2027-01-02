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
  const light=document.documentElement.dataset.theme==="light";
  const canvas=document.createElement("canvas");
  canvas.width=1080;canvas.height=260+lines.length*96;
  const ctx=canvas.getContext("2d");
  const bg=ctx.createLinearGradient(0,0,1080,canvas.height);
  if(light){bg.addColorStop(0,"#f4f8f8");bg.addColorStop(1,"#e3efed");}
  else{bg.addColorStop(0,"#10262e");bg.addColorStop(1,"#090f15");}
  ctx.fillStyle=bg;ctx.fillRect(0,0,1080,canvas.height);
  ctx.fillStyle=light?"#007565":"#70e1c9";
  ctx.font="700 44px 'IBM Plex Sans Arabic',system-ui,sans-serif";
  ctx.fillText("SOA",72,108);
  ctx.direction="rtl";ctx.textAlign="right";
  lines.forEach((s,i)=>{
    ctx.fillStyle=i===0?(light?"#00594f":"#70e1c9"):(light?"#112935":"#eef6fa");
    ctx.font=(i===0?"700 46px":"600 38px")+" 'IBM Plex Sans Arabic',system-ui,sans-serif";
    ctx.fillText(s,1008,210+i*96,936);
  });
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
      return h("div",{className:"form"},
        h("div",{className:"row",style:{justifyContent:"space-between"}},
          h("strong",null,"للمراجعة · ",pending.length),
          h("span",{className:"sub"},"أقل من ",THRESHOLD," أو غير مسجّل")),
        pending.length ? h("div",{className:"card card-flush divide"},pending.map(({m,pts})=>
          h("button",{type:"button",key:m.id,className:"list-row pick-item-row",onClick:()=>{show("");openMember(m.id);}},
            h("div",{className:"lr-main"},h("bdi",{className:"lr-name"},m.name),h("div",{className:"lr-sub"},m.rank)),
            h(Badge,{tone:pts==null?"mute":"danger"},pts==null?"غير مسجل":"ينقصه "+(THRESHOLD-pts)),
            h(Icon,{n:"ChevronLeft",size:16,className:"t-mute"})))) :
          h(Empty,{icon:"CheckCircle2",title:"كل الأعضاء ضمن الهدف"}),
        db.audit.length>0 && h(React.Fragment,null,
          h("h3",{className:"h-sec"},"آخر التعديلات"),
          h("div",{className:"card card-flush divide"},db.audit.slice(0,6).map(a=>
            h("div",{key:a.id,className:"list-row"},
              h("div",{className:"lr-main"},h("div",{className:"lr-name",style:{whiteSpace:"normal"}},a.text),h("div",{className:"lr-sub"},a.by)))))),
        can.leader(me)&&h("details",{className:"panel-v4"},h("summary",null,"العمليات حسب المسؤول"),
          Array.from(counts,([name,n])=>h("div",{key:name,className:"kv"},h("span",null,name),h("strong",{className:"mono"},n)))));
    }
    if(tab===tabs[1]){
      const sum=map=>Object.entries(map||{}).filter(([w])=>w.startsWith(month+"-")).reduce((n,[,v])=>n+db.members.reduce((s,m)=>s+(Number(v[m.id])||0),0),0);
      const lines=["تقرير "+month,"نقاط النشاط: "+nf(sum(db.activity)),"التبرعات: "+nf(sum(db.donations)),"الصناديق: "+db.chests.filter(c=>c.date?.startsWith(month+"-")).length,"السرقات (تراكمي): "+nf(stealAllMembers(db))];
      return h("div",{className:"form"},
        h("input",{type:"month",className:"input","aria-label":"الشهر",value:month,onChange:e=>change(e.target.value)}),
        month&&h("div",{className:"card",style:{paddingBlock:4}},lines.slice(1).map(s=>{
          const [k,v]=s.split(": ");
          return h("div",{key:s,className:"kv"},h("span",null,k),h("strong",{className:"mono"},v));
        })),
        h(Btn,{kind:"gold",icon:"Download",className:"btn-block",disabled:!month,onClick:()=>reportImage(lines)},"تنزيل التقرير كصورة"));
    }
    if(tab===tabs[2])return h("div",{className:"form"},[0,1].map(i=>{
      const r=rows.find(x=>x.m.id===pair[i]);
      return h("div",{key:i,className:"panel-v4"},h("select",{className:"input","aria-label":"العضو "+(i+1),value:r?.m.id||"",onChange:e=>{const next=pair.slice();next[i]=e.target.value;compare(next);}},
        h("option",{value:""},"اختر عضواً"),rows.map(({m})=>h("option",{value:m.id,key:m.id,disabled:pair[1-i]===m.id},m.name+" · "+m.weid))),
        r&&h("p",{className:"compare-meta"},"النشاط: ",nf(r.pts??0)," · التبرعات: ",nf(db.donations?.[wk]?.[r.m.id]??0)," · السرقات: ",nf(r.steal)," · الإنذارات: ",r.warns),
        r&&h(Trend,{member:r.m,wk}));
    }));
    return h("div",{className:"form"},
      h("div",{className:"motion-grid"},[["full","كاملة"],["reduced","خفيفة"],["off","متوقفة"]].map(([key,title])=>
        h(Btn,{key,kind:key===motion?"gold":"ghost","aria-pressed":key===motion,onClick:()=>{
          setMotion(key);document.documentElement.dataset.motion=key;
          try{localStorage.setItem("soa-motion",key);}catch{}
        }},title))),
      h("button",{key:"replay",type:"button",className:"btn btn-ghost btn-block gate-replay",disabled:motion!=="full"||matchMedia("(prefers-reduced-motion: reduce)").matches,onClick:()=>window.dispatchEvent(new Event("soa-replay"))},"إعادة المقدمة"));
  }
  return h("section",{className:"panel-v4 command-v4"},
    h("button",{type:"button",className:"goal-v4",onClick:()=>go("activity")},
      h("strong",{style:{"--pct":pct+"%"}},pct+"%"),
      h("span",null,"هدف الأسبوع · "+THRESHOLD+" نقطة",h("small",null,met+" من "+eligible.length+" بلغوا الهدف · فتح النشاط"))),
    h("div",{className:"tools-v4"},tabs.map((t,i)=>h("button",{type:"button",key:t,onClick:()=>show(t)},t,i===0?" "+pending.length:""))),
    tab&&h(Sheet,{title:tab,onClose:()=>show("")},content()));
}
