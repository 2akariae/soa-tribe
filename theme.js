(() => {
  const root=document.documentElement;
  const system=matchMedia("(prefers-color-scheme: light)");
  const storageKey="soa-theme";
  let choice;
  try { choice=localStorage.getItem(storageKey); } catch {}
  function apply(value){
    choice=["dark","light"].includes(value)?value:null;
    const light=choice?choice==="light":system.matches;
    root.dataset.theme=light?"light":"dark";
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content",light?"#f3f6f7":"#090f15");
    document.querySelector('meta[name="color-scheme"]')?.setAttribute("content",root.dataset.theme);
    document.querySelectorAll("soa-theme").forEach(el=>el.render?.());
  }
  apply(choice);
  system.addEventListener("change",()=>apply(choice));
  window.addEventListener("storage",e=>{if(e.key===storageKey || e.key===null)apply(e.newValue);});
  customElements.define("soa-theme",class extends HTMLElement{
    connectedCallback(){
      if(!this.firstChild){
        const button=document.createElement("button");
        button.className="theme-toggle";
        button.type="button";
        button.onclick=()=>{
          const toggle=()=>{
            apply(root.dataset.theme==="light"?"dark":"light");
            try{localStorage.setItem(storageKey,choice);}catch{}
          };
          if(document.startViewTransition && !["off","reduced"].includes(root.dataset.motion)
            && matchMedia("(prefers-reduced-motion:no-preference)").matches)
            document.startViewTransition(toggle);
          else toggle();
        };
        this.append(button);
      }
      this.render();
    }
    render(){
      const light=root.dataset.theme==="light";
      const button=this.firstChild;
      button.title=light?"تفعيل الوضع الداكن":"تفعيل الوضع الفاتح";
      button.setAttribute("aria-label",button.title);
      const moon='<path d="M20.7 14A9 9 0 0 1 10 3.3 9 9 0 1 0 20.7 14Z"/>';
      const sun='<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>';
      button.innerHTML='<svg class="soa-icon" aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+(light?moon:sun)+'</svg>';
    }
  });
})();
