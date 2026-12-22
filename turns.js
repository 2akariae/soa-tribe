import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getFirestore, doc, onSnapshot } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const el = id => document.getElementById(id);
const token = location.hash.slice(1);
let rows = [], phase = "", timer;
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
function show(data) {
  clearTimeout(timer);
  const reveal = phase === "waiting" && data?.phase === "running" &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches;
  phase = data?.phase || "closed";
  rows = data?.names || [];
  const live = phase === "running";
  el("count").textContent = live ? rows.length : "SOA";
  el("week").textContent = live ? "أسبوع " + data.week : "";
  el("results").hidden = true;
  document.body.classList.toggle("revealing", reveal);
  render();
  const ready = () => {
    document.body.classList.remove("revealing");
    el("status").textContent = live ? "ترتيب الانتظار" : phase === "waiting" ?
      "في انتظار بدء الدورة" : phase === "done" ? "اكتملت الدورة" : "الرابط غير متاح";
    el("results").hidden = !live;
  };
  if (reveal) {
    el("status").textContent = "جارٍ عرض الترتيب…";
    timer = setTimeout(ready, 2400);
  } else ready();
}
el("find").addEventListener("input", render);
window.addEventListener("hashchange", () => location.reload());
if (/^[a-f0-9]{48}$/.test(token)) {
  const db = getFirestore(initializeApp(firebaseConfig, "turn-view"));
  onSnapshot(doc(db, "turnViews", token), snap => show(snap.data()), () => show(null));
} else show(null);
