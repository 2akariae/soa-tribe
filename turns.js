import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getFirestore, doc, onSnapshot } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const el = id => document.getElementById(id);
const token = location.hash.slice(1);
let rows = [], phase = "", timer, current;
function render() {
  const query = el("find").value.trim().toLowerCase();
  const list = document.createDocumentFragment();
  rows.forEach((label, i) => {
    if (!label.toLowerCase().includes(query)) return;
    const li = document.createElement("li");
    li.className = "turn-row";
    const rank = document.createElement("b");
    rank.className = "turn-index";
    rank.textContent = i + 1;
    const name = document.createElement("bdi");
    name.textContent = label;
    li.append(rank, name);
    list.append(li);
  });
  el("empty").hidden = !!list.childElementCount;
  el("names").replaceChildren(list);
}
function show(data, replay = false) {
  current = data;
  if (timer && data?.phase === "running") return;
  clearTimeout(timer);
  timer = null;
  const motion = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  const reveal = (replay || phase === "waiting") && data?.phase === "running";
  phase = data?.phase || "closed";
  rows = data?.names || [];
  const live = phase === "running";
  el("count").textContent = live ? rows.length : "SOA";
  el("week").textContent = live ? "أسبوع " + data.week : "";
  el("results").hidden = true;
  el("first").textContent = rows[0] || "";
  el("play").hidden = true;
  el("play").onclick = null;
  el("presentation").hidden = !reveal;
  el("status").hidden = reveal;
  document.body.classList.toggle("revealing", reveal);
  render();
  const ready = () => {
    timer = null;
    if (current !== data) return show(current);
    el("presentation").hidden = true;
    el("status").hidden = false;
    el("play").hidden = !live || !motion;
    el("play").onclick = () => show(current,true);
    document.body.classList.remove("revealing");
    el("status").textContent = live ? "ترتيب الانتظار" : phase === "waiting" ?
      "في انتظار بدء الدورة" : phase === "done" ? "اكتملت الدورة" : "الرابط غير متاح";
    el("results").hidden = !live;
  };
  if (reveal) {
    el("status").textContent = "جارٍ عرض الترتيب…";
    timer = setTimeout(ready, 12000);
  } else ready();
}
el("find").addEventListener("input", render);
window.addEventListener("hashchange", () => location.reload());
if (/^[a-f0-9]{48}$/.test(token)) {
  const db = getFirestore(initializeApp(firebaseConfig, "turn-view"));
  onSnapshot(doc(db, "turnViews", token), snap => show(snap.data()), () => show(null));
} else show(null);
