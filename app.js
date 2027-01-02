const { useState, useEffect, useMemo, useRef, createContext, useContext } = React;
/* SVG geometry from Lucide 0.263.1.
ISC License

Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
*/
const ICONS = {
  Activity: [["path",{"d":"M22 12h-4l-3 9L9 3l-3 9H2"}]],
  AlertTriangle: [["path",{"d":"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"}],["path",{"d":"M12 9v4"}],["path",{"d":"M12 17h.01"}]],
  ArrowRight: [["path",{"d":"M5 12h14"}],["path",{"d":"m12 5 7 7-7 7"}]],
  ArrowUpDown: [["path",{"d":"m21 16-4 4-4-4"}],["path",{"d":"M17 20V4"}],["path",{"d":"m3 8 4-4 4 4"}],["path",{"d":"M7 4v16"}]],
  Ban: [["circle",{"cx":"12","cy":"12","r":"10"}],["path",{"d":"m4.9 4.9 14.2 14.2"}]],
  CalendarDays: [["rect",{"width":"18","height":"18","x":"3","y":"4","rx":"2","ry":"2"}],["line",{"x1":"16","x2":"16","y1":"2","y2":"6"}],["line",{"x1":"8","x2":"8","y1":"2","y2":"6"}],["line",{"x1":"3","x2":"21","y1":"10","y2":"10"}],["path",{"d":"M8 14h.01"}],["path",{"d":"M12 14h.01"}],["path",{"d":"M16 14h.01"}],["path",{"d":"M8 18h.01"}],["path",{"d":"M12 18h.01"}],["path",{"d":"M16 18h.01"}]],
  Check: [["polyline",{"points":"20 6 9 17 4 12"}]],
  CheckCircle2: [["path",{"d":"M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"}],["path",{"d":"m9 12 2 2 4-4"}]],
  ChevronDown: [["path",{"d":"m6 9 6 6 6-6"}]],
  ChevronLeft: [["path",{"d":"m15 18-6-6 6-6"}]],
  ChevronRight: [["path",{"d":"m9 18 6-6-6-6"}]],
  Clock: [["circle",{"cx":"12","cy":"12","r":"10"}],["polyline",{"points":"12 6 12 12 16 14"}]],
  Copy: [["rect",{"width":"14","height":"14","x":"8","y":"8","rx":"2","ry":"2"}],["path",{"d":"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]],
  Crown: [["path",{"d":"m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14"}]],
  Download: [["path",{"d":"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["polyline",{"points":"7 10 12 15 17 10"}],["line",{"x1":"12","x2":"12","y1":"15","y2":"3"}]],
  Eye: [["path",{"d":"M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"}],["circle",{"cx":"12","cy":"12","r":"3"}]],
  EyeOff: [["path",{"d":"M9.88 9.88a3 3 0 1 0 4.24 4.24"}],["path",{"d":"M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"}],["path",{"d":"M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"}],["line",{"x1":"2","x2":"22","y1":"2","y2":"22"}]],
  Gem: [["path",{"d":"M6 3h12l4 6-10 13L2 9Z"}],["path",{"d":"M11 3 8 9l4 13 4-13-3-6"}],["path",{"d":"M2 9h20"}]],
  Gift: [["polyline",{"points":"20 12 20 22 4 22 4 12"}],["rect",{"width":"20","height":"5","x":"2","y":"7"}],["line",{"x1":"12","x2":"12","y1":"22","y2":"7"}],["path",{"d":"M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"}],["path",{"d":"M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"}]],
  HelpCircle: [["circle",{"cx":"12","cy":"12","r":"10"}],["path",{"d":"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"}],["path",{"d":"M12 17h.01"}]],
  Info: [["circle",{"cx":"12","cy":"12","r":"10"}],["path",{"d":"M12 16v-4"}],["path",{"d":"M12 8h.01"}]],
  KeyRound: [["path",{"d":"M2 18v3c0 .6.4 1 1 1h4v-3h3v-3h2l1.4-1.4a6.5 6.5 0 1 0-4-4Z"}],["circle",{"cx":"16.5","cy":"7.5","r":".5"}]],
  LayoutGrid: [["rect",{"width":"7","height":"7","x":"3","y":"3","rx":"1"}],["rect",{"width":"7","height":"7","x":"14","y":"3","rx":"1"}],["rect",{"width":"7","height":"7","x":"14","y":"14","rx":"1"}],["rect",{"width":"7","height":"7","x":"3","y":"14","rx":"1"}]],
  List: [["line",{"x1":"8","x2":"21","y1":"6","y2":"6"}],["line",{"x1":"8","x2":"21","y1":"12","y2":"12"}],["line",{"x1":"8","x2":"21","y1":"18","y2":"18"}],["line",{"x1":"3","x2":"3.01","y1":"6","y2":"6"}],["line",{"x1":"3","x2":"3.01","y1":"12","y2":"12"}],["line",{"x1":"3","x2":"3.01","y1":"18","y2":"18"}]],
  Lock: [["rect",{"width":"18","height":"11","x":"3","y":"11","rx":"2","ry":"2"}],["path",{"d":"M7 11V7a5 5 0 0 1 10 0v4"}]],
  LogIn: [["path",{"d":"M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"}],["polyline",{"points":"10 17 15 12 10 7"}],["line",{"x1":"15","x2":"3","y1":"12","y2":"12"}]],
  LogOut: [["path",{"d":"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}],["polyline",{"points":"16 17 21 12 16 7"}],["line",{"x1":"21","x2":"9","y1":"12","y2":"12"}]],
  Minus: [["path",{"d":"M5 12h14"}]],
  MoreHorizontal: [["circle",{"cx":"12","cy":"12","r":"1"}],["circle",{"cx":"19","cy":"12","r":"1"}],["circle",{"cx":"5","cy":"12","r":"1"}]],
  Package: [["path",{"d":"M16.5 9.4 7.55 4.24"}],["path",{"d":"M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"}],["polyline",{"points":"3.29 7 12 12 20.71 7"}],["line",{"x1":"12","x2":"12","y1":"22","y2":"12"}]],
  Pencil: [["path",{"d":"M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"}],["path",{"d":"m15 5 4 4"}]],
  Plus: [["path",{"d":"M5 12h14"}],["path",{"d":"M12 5v14"}]],
  RotateCcw: [["path",{"d":"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{"d":"M3 3v5h5"}]],
  RotateCw: [["path",{"d":"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{"d":"M21 3v5h-5"}]],
  Save: [["path",{"d":"M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"}],["polyline",{"points":"17 21 17 13 7 13 7 21"}],["polyline",{"points":"7 3 7 8 15 8"}]],
  ScrollText: [["path",{"d":"M8 21h12a2 2 0 0 0 2-2v-2H10v2a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v3h4"}],["path",{"d":"M19 17V5a2 2 0 0 0-2-2H4"}],["path",{"d":"M15 8h-5"}],["path",{"d":"M15 12h-5"}]],
  Search: [["circle",{"cx":"11","cy":"11","r":"8"}],["path",{"d":"m21 21-4.3-4.3"}]],
  Share2: [["circle",{"cx":"18","cy":"5","r":"3"}],["circle",{"cx":"6","cy":"12","r":"3"}],["circle",{"cx":"18","cy":"19","r":"3"}],["line",{"x1":"8.59","x2":"15.42","y1":"13.51","y2":"17.49"}],["line",{"x1":"15.41","x2":"8.59","y1":"6.51","y2":"10.49"}]],
  Shield: [["path",{"d":"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}]],
  ShieldAlert: [["path",{"d":"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}],["path",{"d":"M12 8v4"}],["path",{"d":"M12 16h.01"}]],
  ShieldCheck: [["path",{"d":"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}],["path",{"d":"m9 12 2 2 4-4"}]],
  Skull: [["circle",{"cx":"9","cy":"12","r":"1"}],["circle",{"cx":"15","cy":"12","r":"1"}],["path",{"d":"M8 20v2h8v-2"}],["path",{"d":"m12.5 17-.5-1-.5 1h1z"}],["path",{"d":"M16 20a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20"}]],
  Swords: [["polyline",{"points":"14.5 17.5 3 6 3 3 6 3 17.5 14.5"}],["line",{"x1":"13","x2":"19","y1":"19","y2":"13"}],["line",{"x1":"16","x2":"20","y1":"16","y2":"20"}],["line",{"x1":"19","x2":"21","y1":"21","y2":"19"}],["polyline",{"points":"14.5 6.5 18 3 21 3 21 6 17.5 9.5"}],["line",{"x1":"5","x2":"9","y1":"14","y2":"18"}],["line",{"x1":"7","x2":"4","y1":"17","y2":"20"}],["line",{"x1":"3","x2":"5","y1":"19","y2":"21"}]],
  Trash2: [["path",{"d":"M3 6h18"}],["path",{"d":"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"}],["path",{"d":"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"}],["line",{"x1":"10","x2":"10","y1":"11","y2":"17"}],["line",{"x1":"14","x2":"14","y1":"11","y2":"17"}]],
  Trophy: [["path",{"d":"M6 9H4.5a2.5 2.5 0 0 1 0-5H6"}],["path",{"d":"M18 9h1.5a2.5 2.5 0 0 0 0-5H18"}],["path",{"d":"M4 22h16"}],["path",{"d":"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"}],["path",{"d":"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"}],["path",{"d":"M18 2H6v7a6 6 0 0 0 12 0V2Z"}]],
  Upload: [["path",{"d":"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["polyline",{"points":"17 8 12 3 7 8"}],["line",{"x1":"12","x2":"12","y1":"3","y2":"15"}]],
  UserCheck: [["path",{"d":"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["circle",{"cx":"9","cy":"7","r":"4"}],["polyline",{"points":"16 11 18 13 22 9"}]],
  UserMinus: [["path",{"d":"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["circle",{"cx":"9","cy":"7","r":"4"}],["line",{"x1":"22","x2":"16","y1":"11","y2":"11"}]],
  UserPlus: [["path",{"d":"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["circle",{"cx":"9","cy":"7","r":"4"}],["line",{"x1":"19","x2":"19","y1":"8","y2":"14"}],["line",{"x1":"22","x2":"16","y1":"11","y2":"11"}]],
  UserX: [["path",{"d":"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["circle",{"cx":"9","cy":"7","r":"4"}],["line",{"x1":"17","x2":"22","y1":"8","y2":"13"}],["line",{"x1":"22","x2":"17","y1":"8","y2":"13"}]],
  Users: [["path",{"d":"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["circle",{"cx":"9","cy":"7","r":"4"}],["path",{"d":"M22 21v-2a4 4 0 0 0-3-3.87"}],["path",{"d":"M16 3.13a4 4 0 0 1 0 7.75"}]],
  X: [["path",{"d":"M18 6 6 18"}],["path",{"d":"m6 6 12 12"}]]
};
const h = React.createElement;
function Icon({ n, size = 20, sw = 1.8, className = "" }) {
  const shapes = ICONS[n] || ICONS.HelpCircle;
  return h("svg", {
    className: "soa-icon " + className, width: size, height: size, "data-icon": n,
    viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: sw,
    strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, focusable: false
  }, shapes.map(([tag, props], key) => h(tag, { ...props, key })));
}
// L-logo: logo-emblem.webp (shaffaf, bla background). Ila bddlti l-logo 3awd nfs smiya. Fallback: logo.jpeg
function Logo({ size = 120 }) {
  return /* @__PURE__ */ React.createElement("span", { className: "logo-img", role: "img", "aria-label": "شعار القبيلة", style: { width: Math.round(size * 0.8316), height: size } }, /* @__PURE__ */ React.createElement("img", {
    src: "logo-emblem.webp", alt: "", decoding: "async", draggable: false,
    onError: (e) => {
      const img = e.currentTarget;
      if (img.getAttribute("src") === "logo.jpeg") img.hidden = true;
      else img.src = "logo.jpeg";
    }
  }));
}
const THRESHOLD = 900;
const needsActivity = m => !m.fake && !m.excused;
const lowActivity = (m, points) => needsActivity(m) && points != null && points < THRESHOLD;
const GACHA_TARGET = 18;
const MIN_PW = 6;
const ROLES = {
  leader: { label: "الرئيس", icon: "Crown" },
  admin: { label: "مسؤول", icon: "Shield" },
  legacy: { label: "حساب قديم", icon: "Shield" }
};
const RANKS = ["عضو", "مشرف", "نائب", "شيخ"];
const LEADER_RANK = "رئيس";
const RANK_ORDER = [LEADER_RANK, "نائب", "شيخ", "مشرف", "عضو"];
const rankIdx = (r) => { const i = RANK_ORDER.indexOf(r); return i < 0 ? RANK_ORDER.length : i; };
const acctOf = (db, weid) => { const k = norm(weid).toLowerCase(); return k ? db.users.find((u) => norm(u.weid).toLowerCase() === k) : void 0; };
const TIERS = {
  normal: { label: "عادي", sub: "ألعاب مصغّرة", icon: "Package" },
  advanced: { label: "متقدم", sub: "النشاط والدعم", icon: "Gift" },
  rare: { label: "نادر", sub: "النشاط والدعم", icon: "Gem" }
};
const WARN_REASONS = ["غياب عن فعالية", "عدم التفاعل", "مخالفة القوانين", "نشاط أقل من 900"];
const hasPerm = (me, p) => !!me && (me.role === "leader" || (me.role === "admin" && Array.isArray(me.perms) && me.perms.includes(p)));
const can = {
  members: (me) => hasPerm(me, "members"),
  activity: (me) => hasPerm(me, "activity"),
  chests: (me) => hasPerm(me, "chests"),
  steal: (me) => hasPerm(me, "steal"),
  events: (me) => hasPerm(me, "events"),
  kickAdd: (me) => hasPerm(me, "members"),
  leader: (me) => !!me && me.role === "leader"
};
const pad = (n) => String(n).padStart(2, "0");
const dkey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const todayKey = () => {
  const p = moroccoParts(Date.now());
  return `${p.year}-${pad(p.month)}-${pad(p.day)}`;
};
const parseKey = (k) => {
  const [y, m, d] = k.split("-").map(Number);
  return new Date(y, m - 1, d);
};
const addDays = (k, n) => {
  const d = parseKey(k);
  d.setDate(d.getDate() + n);
  return dkey(d);
};
const weekStart = (k) => {
  const d = parseKey(k);
  d.setDate(d.getDate() - (d.getDay() + 1) % 7);
  return dkey(d);
};
// أسبوع WePlay: من السبت 21:00 إلى السبت 21:00 بتوقيت المغرب (Africa/Casablanca) مهما كان توقيت الجهاز
const MA_FMT = new Intl.DateTimeFormat("en-US", { timeZone: "Africa/Casablanca", hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" });
const moroccoParts = (ts) => {
  const o = {};
  MA_FMT.formatToParts(new Date(ts)).forEach((p) => { if (p.type !== "literal") o[p.type] = Number(p.value); });
  return o;
};
const currentWeekKey = (ts = Date.now()) => {
  const p = moroccoParts(ts), base = Date.UTC(p.year, p.month - 1, p.day), dow = new Date(base).getUTCDay();
  let back = (dow + 1) % 7;
  if (dow === 6 && p.hour < 21) back = 7;
  const d = new Date(base - back * 864e5);
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
};
// Resolve the next Saturday at 21:00 in Casablanca using the offset on that date.
function weekDeadline(wk) {
  const [year, month, day] = wk.split("-").map(Number);
  const target = Date.UTC(year, month - 1, day + 7, 21);
  const p = moroccoParts(target);
  const offset = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - target;
  return target - offset;
}
function WeekTimer({ wk, onWeekChange }) {
  const end = useMemo(() => weekDeadline(wk), [wk]);
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    let timer;
    function sync() {
      clearTimeout(timer);
      if (document.hidden) return;
      const ts = Date.now();
      const week = currentWeekKey(ts);
      if (week !== wk) onWeekChange(week);
      setNow(ts);
      timer = setTimeout(sync, 1000 - ts % 1000);
    }
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [wk, onWeekChange]);
  const left = Math.max(0, Math.ceil((end - now) / 1000));
  const parts = [Math.floor(left / 86400), Math.floor(left / 3600) % 24, Math.floor(left / 60) % 60, left % 60];
  const units = ["يوم", "ساعة", "دقيقة", "ثانية"];
  return h("div", { className:"week-timer" + (left <= 21600 ? " urgent" : ""), role:"timer", dir:"ltr",
    "aria-label":"الوقت المتبقي لنهاية الأسبوع", "aria-live":"off" },
    parts.map((value, index) => h("div", { className:"timer-unit", key:index },
      h("span", { className:"timer-value" }, pad(value).split("").map((digit, place) =>
        h("span", { className:"timer-digit", key:place }, h("b", { key:digit }, digit)))),
      h("small", { dir:"rtl" }, units[index]))));
}
// السرقات: تراكمية بالكامل (لا تُصفَّر مع الأسبوع).
// الرصيد الموحّد يُخزَّن تحت المفتاح "total"، مع جمع أي مفاتيح قديمة (w:* أو أيام) تلقائياً لضمان عدم ضياع أي بيانات.
const STEAL_TOTAL = "total";
const STEAL_W = "w:";
const sumObj = (o) => Object.values(o || {}).reduce((a, v) => a + (parseInt(v, 10) || 0), 0);
const sumMembers = (db, o) => { const ids = new Set(db.members.map((x) => x.id)); return Object.keys(o || {}).reduce((a, id) => a + (ids.has(id) ? parseInt(o[id], 10) || 0 : 0), 0); };
const chestWeek = (c) => c.week || weekStart(c.date);
const warnWeek = (w) => w.week || weekStart(w.date);
function stealTotals(stealing) {
  const totals = new Map();
  for (const period of Object.values(stealing || {}))
    for (const [id, value] of Object.entries(period || {}))
      totals.set(id, (totals.get(id) || 0) + (parseInt(value, 10) || 0));
  return totals;
}
const stealLegacyKeys = (stealing) => Object.keys(stealing || {}).filter((k) => k !== STEAL_TOTAL);
const stealPurge = (n) => {
  const ids = new Set(n.members.map((x) => x.id));
  Object.keys(n.stealing || {}).forEach((k) => {
    Object.keys(n.stealing[k] || {}).forEach((id) => { if (!ids.has(id)) delete n.stealing[k][id]; });
    if (!Object.keys(n.stealing[k] || {}).length) delete n.stealing[k];
  });
};
const stealLife = (db, id) => Object.keys(db.stealing || {}).reduce((s, k) => s + (parseInt((db.stealing[k] || {})[id], 10) || 0), 0);
const stealWeek = (db, wk, id) => parseInt(((db.stealing || {})[STEAL_W + wk] || {})[id], 10) || 0;
const stealAllMembers = (db) => {
  const totals = stealTotals(db.stealing);
  return db.members.reduce((s, m) => s + (totals.get(m.id) || 0), 0);
};
const gachaCount = (db, wk, id) => parseInt(((db.gacha || {})[wk] || {})[id], 10) || 0;
const gachaPurge = (n) => {
  if (!n.gacha) return;
  const ids = new Set(n.members.map((x) => x.id));
  Object.keys(n.gacha).forEach((wk) => {
    Object.keys(n.gacha[wk] || {}).forEach((id) => {
      if (!ids.has(id) || !(parseInt(n.gacha[wk][id], 10) > 0)) delete n.gacha[wk][id];
    });
    if (!Object.keys(n.gacha[wk] || {}).length) delete n.gacha[wk];
  });
};
const fmt = (k, o) => parseKey(k).toLocaleDateString("ar-u-nu-latn", o);
const fmtShort = (k) => fmt(k, { day: "numeric", month: "short" });
const fmtFull = (k) => fmt(k, { day: "numeric", month: "long", year: "numeric" });
const fmtTs = (ts) => new Date(ts).toLocaleString("ar-u-nu-latn", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
const nf = (n) => Number(n || 0).toLocaleString("en");
const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-3);
const norm = (s) => String(s == null ? "" : s).replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d)).trim();
const digitsOnly = (s) => norm(s).replace(/[^\d]/g, "");
const initial = name => (String(name || "").match(/[\p{L}\p{N}]/u)?.[0] || [...String(name || "؟")][0]).toUpperCase();
const searchKey = value => norm(value).normalize("NFKC").toLowerCase()
  .replace(/[\s\u0640\u064b-\u065f]/g, "").replace(/[أإآ]/g, "ا");
const matchQ = (m, q) => {
  const s = searchKey(q);
  return !s || searchKey(m.name).includes(s) || validId(m.weid) && norm(m.weid).toLowerCase().includes(s);
};
const ID_RE = /^[A-Za-z0-9]{4,20}$/;
const validId = (s) => ID_RE.test(norm(s));
function haptic(pattern = 12) {
  try { if (typeof navigator !== "undefined" && navigator.vibrate) navigator.vibrate(pattern); } catch (e) {}
}
function flashReaper() {
  if (typeof document === "undefined" || !document.body.animate || calmMotion() || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  // Subtle ghost-with-eyes pass across tab switches without blocking content.
  if (document.querySelector(".reaper-flash")) return;
  const wrap = document.createElement("div");
  wrap.className = "reaper-flash";
  wrap.setAttribute("aria-hidden", "true");
  const img = document.createElement("img");
  img.src = "logo-emblem.webp";
  img.alt = "";
  img.decoding = "async";
  img.onerror = () => { if (!img.dataset.fb) { img.dataset.fb = "1"; img.src = "logo.jpeg"; } };
  const mark = document.createElement("span");
  mark.className = "reaper-emblem";
  mark.appendChild(img);
  wrap.appendChild(mark);
  document.body.appendChild(wrap);
  const duration = 560;
  mark.animate([
    { transform: "translateY(10px) scale(.94)" },
    { transform: "translateY(-10px) scale(1.03)" }
  ], { duration, easing: "cubic-bezier(.22,1,.36,1)", fill: "both" });
  const fade = wrap.animate([
    { opacity: 0, easing: "cubic-bezier(.25,.1,.25,1)" },
    { opacity: .34, offset: .32, easing: "cubic-bezier(.4,0,.2,1)" },
    { opacity: 0 }
  ], { duration, fill: "both" });
  fade.onfinish = fade.oncancel = () => wrap.remove();
}
function burstParticles(el, tone = "platinum") {
  if (typeof document === "undefined" || calmMotion() || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const r = el && el.getBoundingClientRect ? el.getBoundingClientRect() : null;
  const cx = r ? r.left + r.width / 2 : window.innerWidth / 2;
  const cy = r ? r.top + r.height / 2 : window.innerHeight * 0.35;
  const palette = tone === "rare"
    ? ["#ffe3a5", "#f1f4f9", "#c792ff", "#ffcf70"]
    : tone === "ok"
      ? ["#74b97f", "#a9e5b3", "#f1f4f9", "#ffe3a5"]
      : ["#f1f4f9", "#c9cfda", "#ffe3a5"];
  const count = tone === "rare" ? 22 : 16;
  for (let i = 0; i < count; i++) {
    const dot = document.createElement("i");
    dot.className = "fx-spark";
    dot.setAttribute("aria-hidden", "true");
    const size = 4 + Math.random() * 5;
    dot.style.width = size + "px";
    dot.style.height = size + "px";
    dot.style.left = cx + "px";
    dot.style.top = cy + "px";
    dot.style.background = palette[i % palette.length];
    dot.style.borderRadius = i % 3 === 0 ? "2px" : "50%";
    document.body.appendChild(dot);
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const dist = 46 + Math.random() * (tone === "rare" ? 110 : 72);
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist - (tone === "rare" ? 28 : 16);
    const rot = (Math.random() - 0.5) * 320;
    const anim = dot.animate([
      { opacity: 1, transform: "translate(-50%,-50%) scale(.4) rotate(0deg)" },
      { opacity: 0.95, transform: `translate(calc(-50% + ${dx * 0.72}px),calc(-50% + ${dy * 0.72}px)) scale(1.1) rotate(${rot * 0.7}deg)`, offset: 0.55 },
      { opacity: 0, transform: `translate(calc(-50% + ${dx}px),calc(-50% + ${dy + 34}px)) scale(.2) rotate(${rot}deg)` }
    ], { duration: 640 + Math.random() * 280, easing: "cubic-bezier(.16,.84,.44,1)" });
    anim.onfinish = anim.oncancel = () => dot.remove();
  }
}
function AnimatedNum({ value }) {
  const target = Number(value) || 0;
  const [shown, setShown] = useState(target);
  const prev = useRef(target);
  useEffect(() => {
    const from = prev.current;
    prev.current = target;
    if (from === target) return;
    if (calmMotion() || typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(target);
      return;
    }
    const start = performance.now(), dur = 420;
    let raf = 0;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      setShown(Math.round(from + (target - from) * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return nf(shown);
}
async function copyText(text, notify) {
  try {
    await navigator.clipboard.writeText(text);
    notify("تم النسخ");
  } catch (e) {
    notify("تعذّر النسخ تلقائياً، حدّد النص وانسخه يدوياً", "warn");
  }
}
const fmtTime = (ts) => new Date(ts).toLocaleTimeString("ar-u-nu-latn", { hour: "2-digit", minute: "2-digit" });
function emptyDb() {
  return { demo: false, users: [], members: [], activity: {}, donations: {}, stealing: {}, gacha: {}, chests: [], rotation: {}, warnings: [], events: [], attendance: {}, kicks: [], audit: [] };
}
function demoData() {
  const t = todayKey(), w = currentWeekKey(), pw = addDays(w, -7);
  const base = [
    ["ذئب الصحراء", "48213907", "نائب"],
    ["الفهد الأسود", "39157264", "نائب"],
    ["ظل الليل", "51073482", "شيخ"],
    ["صقر الشمال", "27649135", "مشرف"],
    ["حارس الظلام", "60418829", "شيخ"],
    ["رعد", "33902716", "عضو"],
    ["نمر الجبل", "71526043", "عضو"],
    ["شبح الغابة", "44871350", "عضو"],
    ["الجوكر", "58209417", "عضو"],
    ["فارس الليل", "66034871", "عضو"],
    ["زائر_2291", "90817723", "عضو"]
  ];
  const members = base.map((b, i) => ({ id: "m" + (i + 1), name: b[0], weid: b[1], rank: b[2], joined: addDays(t, -(25 + i * 19)), fake: i === 10 }));
  const cur = [1320, 1105, 980, 1240, 860, 905, 720, 1010, 640, 870];
  const prev = [1180, 990, 1020, 870, 940, 760, 1105, 905, 880, 910];
  const activity = { [w]: {}, [pw]: {} };
  members.forEach((m, i) => {
    if (i < 10) {
      activity[w][m.id] = cur[i];
      activity[pw][m.id] = prev[i];
    }
  });
  const stealing = { [STEAL_TOTAL]: {} };
  members.forEach((m, i) => {
    if (i < 10) {
      const v = (i * 4 + 7) % 23 + 2;
      stealing[STEAL_TOTAL][m.id] = v;
    }
  });
  const mk = (type, i, date, note) => ({ id: uid(), type, memberId: members[i].id, memberName: members[i].name, date, note, by: "نائب الصناديق" });
  const att = {};
  members.slice(0, 6).forEach((m, i) => {
    att[m.id] = { in: Date.now() - (i + 2) * 36e5, out: i === 4 ? Date.now() - 36e5 : null };
  });
  return {
    demo: true,
    members,
    activity,
    stealing,
    chests: [
      mk("rare", 0, addDays(t, -1), "أعلى نشاط في الأسبوع"),
      mk("advanced", 3, addDays(t, -1), "دعم مستمر للقبيلة"),
      mk("normal", 5, addDays(t, -2), "فائز لعبة الأسرار"),
      mk("normal", 7, addDays(t, -2), "فائز لعبة الأسرار"),
      mk("advanced", 1, addDays(t, -8), "نشاط الأسبوع الماضي")
    ],
    warnings: [
      { id: uid(), memberId: "m9", memberName: members[8].name, reason: "نشاط أقل من 900", date: addDays(t, -3), by: "مشرف" },
      { id: uid(), memberId: "m7", memberName: members[6].name, reason: "غياب عن فعالية", date: addDays(t, -9), by: "نائب النشاط" }
    ],
    events: [
      { id: uid(), title: "هجوم القبيلة الكبير", date: addDays(t, 2), desc: "التجمع قبل الهجوم بنصف ساعة. الحضور إلزامي لأصحاب فرص السرقات.", by: "الرئيس" },
      { id: uid(), title: "بطولة الأسرار المصغّرة", date: addDays(t, 6), desc: "مسابقة أسبوعية، والجوائز صناديق عادية للفائزين.", by: "نائب النشاط" },
      { id: uid(), title: "اجتماع المشرفين", date: addDays(t, -4), desc: "مراجعة النشاط الأسبوعي وتوزيع المهام.", by: "الرئيس" }
    ],
    attendance: { [t]: att },
    kicks: [
      { id: uid(), name: "مخرّب_الأسرار", weid: "12345678", reason: "نشر روابط مخالفة داخل القبيلة", date: addDays(t, -12), by: "الرئيس" }
    ]
  };
}
const Ctx = createContext(null);
const useApp = () => useContext(Ctx);
const Badge = ({ tone = "gold", icon, children }) => /* @__PURE__ */ React.createElement("span", { className: `badge badge-${tone}` }, icon ? /* @__PURE__ */ React.createElement(Icon, { n: icon, size: 12, sw: 2.2 }) : null, children);
const Btn = ({ kind = "ghost", icon, children, className = "", ...p }) => /* @__PURE__ */ React.createElement("button", { type: "button", className: `btn btn-${kind} ${className}`, ...p }, icon ? /* @__PURE__ */ React.createElement(Icon, { n: icon, size: 18 }) : null, children);
function applyPastedText(e, onChange) {
  const el = e.currentTarget, text = e.clipboardData && e.clipboardData.getData("text");
  if (text == null || ["date", "number", "checkbox", "radio", "time", "month", "week"].includes(el.type)) return;
  e.preventDefault();
  const start = el.selectionStart == null ? el.value.length : el.selectionStart;
  const end = el.selectionEnd == null ? start : el.selectionEnd;
  const max = el.maxLength > -1 ? el.maxLength : Infinity;
  const next = (el.value.slice(0, start) + text + el.value.slice(end)).slice(0, max);
  onChange({ target: { value: next } });
  const caret = Math.min(start + text.length, next.length);
  requestAnimationFrame(() => { if (el.isConnected && el.setSelectionRange) { try { el.setSelectionRange(caret, caret); } catch (_) {} } });
}
const Field = ({ label, hint, children }) => {
  const control = React.isValidElement(children) && (children.type === "input" || children.type === "textarea") && children.props.onChange
    ? React.cloneElement(children, { onPaste: (e) => applyPastedText(e, children.props.onChange) })
    : children;
  return /* @__PURE__ */ React.createElement("label", { className: "field" }, /* @__PURE__ */ React.createElement("span", { className: "field-label" }, label), control, hint ? /* @__PURE__ */ React.createElement("span", { className: "field-hint" }, hint) : null);
}
function SearchBox({ id, value, onChange, placeholder = "ابحث بالاسم أو المعرّف" }) {
  const ref = useRef(null);
  const h = React.createElement;
  const clear = () => { onChange(""); ref.current.focus(); };
  return h("div", { className: "search" }, h(Icon, { n: "Search", size: 19 }),
    h("input", { id, ref, value, placeholder, "aria-label": placeholder, autoComplete: "off", dir: "auto",
      enterKeyHint: "search", onChange: e => onChange(e.target.value),
      onPaste: e => applyPastedText(e, event => onChange(event.target.value)),
      onKeyDown: e => {
        if (e.key === "Escape" && value) { e.stopPropagation(); clear(); }
        if (e.key === "Enter") e.currentTarget.blur();
      } }),
    value ? h("button", { type: "button", className: "icon-btn", onClick: clear, "aria-label": "مسح البحث" },
      h(Icon, { n: "X", size: 18 })) : null);
}
const Empty = ({ icon = "Skull", title, text }) => /* @__PURE__ */ React.createElement("div", { className: "empty" }, /* @__PURE__ */ React.createElement(Icon, { n: icon, size: 32, className: "t-gold" }), /* @__PURE__ */ React.createElement("b", null, title), text ? /* @__PURE__ */ React.createElement("span", null, text) : null);
const SheetStack = [];
let ignorePop = 0;
let replacingSheet = null;
window.addEventListener("popstate", () => {
  if (ignorePop > 0) {
    ignorePop--;
    return;
  }
  const top = SheetStack[SheetStack.length - 1];
  if (top) {
    top.popped = true;
    top.close();
    setTimeout(() => {
      if (SheetStack.includes(top)) {
        history.pushState({ sheet: 1 }, "");
        top.popped = false;
      }
    }, 0);
    return;
  }
  if (window.__appBack) window.__appBack();
});
function Sheet({ title, onClose, children, back, viewId }) {
  const closeRef = useRef(back || onClose);
  closeRef.current = back || onClose;
  const dialog = useRef(null);
  useEffect(() => {
    const entry = { close: () => closeRef.current(), popped: false };
    SheetStack.push(entry);
    if (replacingSheet) replacingSheet = null;
    else history.pushState({ sheet: 1 }, "");
    return () => {
      const i = SheetStack.indexOf(entry);
      if (i >= 0) SheetStack.splice(i, 1);
      // A replacement dialog in the same commit inherits this history entry.
      if (!entry.popped && history.state?.sheet) {
        replacingSheet = entry;
        queueMicrotask(() => {
          if (replacingSheet !== entry) return;
          replacingSheet = null;
          if (!history.state?.sheet) return;
          ignorePop++;
          history.back();
        });
      }
    };
  }, []);
  useEffect(() => {
    const node = dialog.current;
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const k = (e) => {
      if (!node.contains(document.activeElement)) return;
      if (e.key === "Escape") closeRef.current();
      if (e.key !== "Tab") return;
      const items = [...node.querySelectorAll("button,input,textarea,select,a[href],[tabindex='0']")]
        .filter(el => !el.disabled && el.getClientRects().length);
      const first = items[0], last = items[items.length - 1];
      if (document.activeElement === node || document.activeElement === (e.shiftKey ? first : last)) {
        e.preventDefault();
        (e.shiftKey ? last : first)?.focus();
      }
    };
    window.addEventListener("keydown", k);
    return () => {
      window.removeEventListener("keydown", k);
      document.body.style.overflow = overflow;
      previous?.focus({ preventScroll: true });
    };
  }, []);
  useEffect(() => {
    dialog.current.querySelector(".sheet-body").scrollTop = 0;
    dialog.current.focus({ preventScroll: true });
  }, [title, viewId]);
  const downOnBackdrop = useRef(false);
  return ReactDOM.createPortal(h("div", { className: "sheet-wrap", onPointerDown: (e) => {
    downOnBackdrop.current = e.target === e.currentTarget;
  }, onClick: (e) => {
    if (e.target === e.currentTarget && downOnBackdrop.current) onClose();
  } }, h("div", { className: "sheet", ref: dialog, tabIndex: -1, role: "dialog", "aria-modal": "true", "aria-label": title, onClick: (e) => e.stopPropagation() }, h("div", { className: "sheet-head", ...swipe(onClose,true) }, h("button", { type: "button", className: "icon-btn back-action sheet-back", onClick: back || onClose, "aria-label": "\u0631\u062C\u0648\u0639" }, h(Icon, { n: "ArrowRight", size: 23, sw: 2.2 })), h("h2", { className: "sheet-title" }, title), h("button", { type: "button", className: "icon-btn close-action", onClick: onClose, "aria-label": "\u0625\u063A\u0644\u0627\u0642" }, h(Icon, { n: "X" }))), h("div", { className: "sheet-body" }, children))), document.body);
}
function OptionsPopup({ title, icon = "List", children }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return h(React.Fragment, null,
    h(Btn, { icon, className:"options-trigger", "aria-haspopup":"dialog", onClick:()=>setOpen(true) },
      title, h(Icon, { n:"ChevronLeft", size:17 })),
    open && h(Sheet, { title, onClose:close },
      typeof children === "function" ? children(close) : children));
}
const PERMS = [
  { k: "members", label: "\u0625\u0636\u0627\u0641\u0629 \u0648\u062A\u0639\u062F\u064A\u0644 \u0648\u0637\u0631\u062F \u0627\u0644\u0623\u0639\u0636\u0627\u0621", icon: "UserPlus" },
  { k: "activity", label: "\u0627\u0644\u0646\u0634\u0627\u0637 \u0627\u0644\u0623\u0633\u0628\u0648\u0639\u064A", icon: "Activity" },
  { k: "chests", label: "\u0627\u0644\u0635\u0646\u0627\u062F\u064A\u0642", icon: "Package" },
  { k: "steal", label: "\u0627\u0644\u0633\u0631\u0642\u0627\u062A", icon: "Swords" },
  { k: "events", label: "\u0627\u0644\u0641\u0639\u0627\u0644\u064A\u0627\u062A \u0648\u0627\u0644\u062D\u0636\u0648\u0631", icon: "CalendarDays" }
];
const ALL_PERMS = PERMS.map((p) => p.k);
const R = (k) => ROLES[k] || ROLES.legacy;
const isFull = (p) => ALL_PERMS.every((k) => (p || []).includes(k));
const permsLabel = (p) => isFull(p) ? "\u062A\u062D\u0643\u0645 \u0643\u0627\u0645\u0644" : p && p.length ? PERMS.filter((x) => p.includes(x.k)).map((x) => x.label).join(" \xB7 ") : "\u0628\u062F\u0648\u0646 \u0645\u0647\u0627\u0645";
function PermPicker({ value, onChange }) {
  const full = isFull(value);
  const toggle = (k) => onChange(value.includes(k) ? value.filter((x) => x !== k) : [...value, k]);
  return /* @__PURE__ */ React.createElement("div", { className: "perm-box" }, /* @__PURE__ */ React.createElement("button", { type: "button", className: `perm-full ${full ? "on" : ""}`, onClick: () => onChange(full ? [] : ALL_PERMS), "aria-pressed": full }, /* @__PURE__ */ React.createElement(Icon, { n: "ShieldCheck", size: 20 }), /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement("b", null, "\u062A\u062D\u0643\u0645 \u0643\u0627\u0645\u0644"), /* @__PURE__ */ React.createElement("small", null, "\u0643\u0644 \u0627\u0644\u0645\u0647\u0627\u0645 \u0645\u0627 \u0639\u062F\u0627 \u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u062D\u0633\u0627\u0628\u0627\u062A \u0648\u0633\u062C\u0644 \u0627\u0644\u0639\u0645\u0644\u064A\u0627\u062A")), /* @__PURE__ */ React.createElement("i", { className: "perm-check" }, full ? /* @__PURE__ */ React.createElement(Icon, { n: "Check", size: 16 }) : null)), /* @__PURE__ */ React.createElement("div", { className: "perm-grid" }, PERMS.map((p) => {
    const on = value.includes(p.k);
    return /* @__PURE__ */ React.createElement("button", { type: "button", key: p.k, className: `perm-item ${on ? "on" : ""}`, onClick: () => toggle(p.k), "aria-pressed": on }, /* @__PURE__ */ React.createElement(Icon, { n: p.icon, size: 18 }), /* @__PURE__ */ React.createElement("span", null, p.label), /* @__PURE__ */ React.createElement("i", { className: "perm-check" }, on ? /* @__PURE__ */ React.createElement(Icon, { n: "Check", size: 14 }) : null));
  })));
}
function DeleteBtn({ onDelete, label = "حذف", icon = "Trash2" }) {
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    if (!armed) return;
    const t = setTimeout(() => setArmed(false), 3500);
    return () => clearTimeout(t);
  }, [armed]);
  return armed ? /* @__PURE__ */ React.createElement(Btn, { kind: "danger", className: "btn-sm", icon: "AlertTriangle", onClick: onDelete }, "تأكيد") : /* @__PURE__ */ React.createElement("button", { type: "button", className: "icon-btn", "aria-label": label, onClick: () => setArmed(true) }, /* @__PURE__ */ React.createElement(Icon, { n: icon, size: 18, className: "t-mute" }));
}
function ConfirmBtn({ onConfirm, label, icon = "Trash2", ...p }) {
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    if (!armed) return;
    const t = setTimeout(() => setArmed(false), 3500);
    return () => clearTimeout(t);
  }, [armed]);
  return /* @__PURE__ */ React.createElement(Btn, { kind: "danger", icon: armed ? "AlertTriangle" : icon, onClick: () => { if (armed) { setArmed(false); onConfirm(); } else setArmed(true); }, ...p }, armed ? "اضغط مرة أخرى للتأكيد" : label);
}
function IdText({ id }) {
  return validId(id) ? /* @__PURE__ */ React.createElement("span", { className: "mono" }, norm(id)) : /* @__PURE__ */ React.createElement(Badge, { tone: "danger", icon: "AlertTriangle" }, "معرّف تالف");
}
function IdError({ value }) {
  if (!norm(value)) return null;
  return validId(value) ? null : /* @__PURE__ */ React.createElement("div", { className: "status-line bad", role: "alert" }, /* @__PURE__ */ React.createElement(Icon, { n: "AlertTriangle", size: 16 }), "المعرّف يجب أن يكون من 4 إلى 20 خانة، أرقاماً أو أحرفاً إنجليزية فقط، بلا مسافات.");
}
function DayNav({ day, setDay }) {
  const t = todayKey();
  return /* @__PURE__ */ React.createElement("div", { className: "daynav" }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "icon-btn", "aria-label": "اليوم السابق", onClick: () => setDay(addDays(day, -1)) }, /* @__PURE__ */ React.createElement(Icon, { n: "ChevronRight" })), /* @__PURE__ */ React.createElement("div", { className: "daynav-mid" }, /* @__PURE__ */ React.createElement("strong", null, day === t ? "اليوم" : fmt(day, { weekday: "long" })), /* @__PURE__ */ React.createElement("span", null, fmtFull(day))), /* @__PURE__ */ React.createElement("button", { type: "button", className: "icon-btn", "aria-label": "اليوم التالي", disabled: day >= t, onClick: () => setDay(addDays(day, 1)) }, /* @__PURE__ */ React.createElement(Icon, { n: "ChevronLeft" })));
}
function WeekNav({ wk, setWk }) {
  const cur = currentWeekKey();
  return /* @__PURE__ */ React.createElement("div", { className: "daynav", ...swipe(x=>{if(x<0||wk<cur)setWk(addDays(wk,x<0?-7:7));}) }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "icon-btn", "aria-label": "الأسبوع السابق", onClick: () => setWk(addDays(wk, -7)) }, /* @__PURE__ */ React.createElement(Icon, { n: "ChevronRight" })), /* @__PURE__ */ React.createElement("div", { className: "daynav-mid" }, /* @__PURE__ */ React.createElement("strong", null, wk === cur ? "الأسبوع الحالي" : "أسبوع سابق"), /* @__PURE__ */ React.createElement("span", null, fmtShort(wk), " 21:00 – ", fmtShort(addDays(wk, 7)), " 21:00")), /* @__PURE__ */ React.createElement("button", { type: "button", className: "icon-btn", "aria-label": "الأسبوع التالي", disabled: wk >= cur, onClick: () => setWk(addDays(wk, 7)) }, /* @__PURE__ */ React.createElement(Icon, { n: "ChevronLeft" })));
}
function SaveBar({ count, onSave, onCancel, label }) {
  const shown = count > 0;
  useEffect(() => {
    if (!shown) return;
    const t = setTimeout(() => {
      const el = window.__lastTap, bar = document.querySelector(".savebar");
      if (!el || !el.isConnected || !bar) return;
      const nav = document.querySelector(".nav"), navTop = nav ? nav.getBoundingClientRect().top : window.innerHeight, limit = navTop - 10 - bar.offsetHeight - 14, r = el.getBoundingClientRect();
      if (r.bottom > limit) window.scrollBy({ top: r.bottom - limit, behavior: "smooth" });
    }, 60);
    return () => clearTimeout(t);
  }, [shown]);
  if (!count) return null;
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "savebar-spacer", "aria-hidden": "true" }), /* @__PURE__ */ React.createElement("div", { className: "savebar-wrap gutter" }, /* @__PURE__ */ React.createElement("div", { className: "savebar col" }, /* @__PURE__ */ React.createElement("div", { className: "grow" }, count, " ", count === 1 ? "تعديل غير محفوظ" : "تعديلات غير محفوظة"), /* @__PURE__ */ React.createElement(Btn, { className: "btn-sm", onClick: onCancel }, "تراجع"), /* @__PURE__ */ React.createElement(Btn, { kind: "gold", className: "btn-sm", icon: "Check", onClick: onSave }, label))));
}
function useDraft(src, key, section) {
  const { drafts, db, me } = useApp();
  const cacheKey = section && section + ":" + key;
  const storeKey=cacheKey && me.id+":"+cacheKey;
  if(cacheKey && !drafts.current.has(cacheKey)) drafts.current.set(cacheKey,sessionValue(storeKey,{}));
  const [local, setLocal] = useState({});
  const base = (id) => src[id] === void 0 ? "" : String(src[id]);
  // Only resume weekly edits if the saved values still match what the editor saw.
  const d = cacheKey ? {} : local;
  if (cacheKey) {
    const saved = drafts.current.get(cacheKey);
    if (saved) for (const { id } of db.members) {
      if (saved[id] && saved[id].base === base(id)) d[id] = saved[id].value;
    }
  }
  const val = (id) => d[id] !== void 0 ? d[id] : base(id);
  const set = (id, v) => {
    if (!cacheKey) return setLocal(p => ({ ...p, [id]: v }));
    const saved = drafts.current.get(cacheKey) || {};
    if (v === base(id)) delete saved[id];
    else saved[id] = { base: base(id), value: v };
    drafts.current.set(cacheKey, saved);
    remember(storeKey,saved);
    setLocal({});
  };
  const reset = () => {
    if (cacheKey) drafts.current.delete(cacheKey);
    if(cacheKey) remember(storeKey,null);
    setLocal({});
  };
  const dirty = Object.keys(d).filter((id) => d[id] !== base(id));
  return { d, val, set, dirty, reset };
}
function Splash({ onDone }) {
  const sound = React.useRef(null);
  const [audible, setAudible] = useState(false);
  function toggleSound() {
    const audio = sound.current;
    if (!audio.paused) { audio.pause(); setAudible(false); return; }
    audio.currentTime = (performance.now() - started.current) / 1000;
    audio.play().then(() => setAudible(true)).catch(() => setAudible(false));
  }
  const started = React.useRef(0);
  const h = React.createElement;
  const [ready, setReady] = useState(false);
  const base = document.querySelector('link[href$="style.css"]')?.href || document.baseURI;
  const finish = () => {
    document.documentElement.classList.remove("booting");
    onDone();
  };
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || calmMotion()) { finish(); return; }
    let cancelled = false;
    const photo = new Image();
    photo.src = new URL("assets/old-wooden-gate.jpg", base).href;
    const timeout = setTimeout(finish, 3500);
    photo.decode().then(() => {
      if (cancelled) return;
      clearTimeout(timeout);
      setReady(true);
    }).catch(() => { if (!cancelled) finish(); });
    motion.addEventListener("change", finish);
    return () => {
      cancelled = true;
      clearTimeout(timeout);
      motion.removeEventListener("change", finish);
    };
  }, []);
  useEffect(() => {
    if (!ready) return;
    started.current = performance.now();
    const audio = new Audio();
    audio.preload = "none";
    audio.src = new URL("assets/gate.wav",base).href;
    sound.current = audio;
    const reveal=setTimeout(()=>document.documentElement.classList.remove("booting"),5150);
    const end=setTimeout(finish,5900);
    const hide=()=>{if(document.hidden)finish();};
    document.addEventListener("visibilitychange",hide);
    return ()=>{
      document.removeEventListener("visibilitychange",hide);
      audio.pause();
      [reveal,end].forEach(clearTimeout);
    };
  },[ready]);
  return h("div",{className:"splash"+(ready?" gate-playing":"")},
    h("div",{className:"gate-wall","aria-hidden":true},
      h("div",{className:"gate-frame"},
        h("div",{className:"gate-haze"}),
        h("div",{className:"gate-dust"}),
        h("div",{className:"gate-leaf gate-left"}),
        h("div",{className:"gate-leaf gate-right"}),
        h("div",{className:"gate-light"}))),
    h("div",{className:"night-stage","aria-hidden":true},
      h("div",{className:"gate-brand"},
        h("div",{className:"reaper-emblem"},h(Logo,{size:168})),
        h("strong",{dir:"ltr"},"SOA"))),
    ready && h("button",{type:"button",className:"gate-sound","aria-pressed":audible,onClick:toggleSound},audible?"\u0643\u062a\u0645":"\u062a\u0634\u063a\u064a\u0644 \u0627\u0644\u0635\u0648\u062a"),
    h("button", { type:"button", className:"splash-skip", onClick:finish }, "\u062a\u062e\u0637\u064a", h(Icon, { n:"ArrowRight", size:16 })));
}

function useClickFeedback() {
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const feedback = e => {
      const button = e.target.closest?.("button:enabled, [role='button']:not([aria-disabled='true']), .mcard, .chest-card, .menu-item");
      if (!button || calmMotion() || reduced.matches || !button.animate) return;
      const rect = button.getBoundingClientRect();
      const x = e.detail ? e.clientX : rect.left + rect.width / 2;
      const y = e.detail ? e.clientY : rect.top + rect.height / 2;
      const spot = document.createElement("i");
      spot.className = "tap-light soul-ripple";
      spot.setAttribute("aria-hidden", "true");
      spot.style.left = x + "px";
      spot.style.top = y + "px";
      document.body.appendChild(spot);
      const wave = spot.animate([
        { opacity: 0.92, transform: "scale(.18)" },
        { opacity: 0.45, transform: "scale(1.05)", offset: 0.45 },
        { opacity: 0, transform: "scale(1.65)" }
      ], { duration: 480, easing: "cubic-bezier(.16,.84,.44,1)" });
      wave.onfinish = wave.oncancel = () => spot.remove();
      if(navigator.hardwareConcurrency<=4 || navigator.deviceMemory<=4) return;
      for (let i = 0; i < 2; i++) {
        const wisp = document.createElement("i");
        wisp.className = "soul-wisp";
        wisp.setAttribute("aria-hidden", "true");
        wisp.style.left = x + "px";
        wisp.style.top = y + "px";
        const a = Math.random() * Math.PI * 2;
        const d = 18 + Math.random() * 26;
        document.body.appendChild(wisp);
        const wa = wisp.animate([
          { opacity: 0.85, transform: "translate(-50%,-50%) scale(.9)" },
          { opacity: 0, transform: `translate(calc(-50% + ${Math.cos(a) * d}px),calc(-50% + ${Math.sin(a) * d - 12}px)) scale(.2)` }
        ], { duration: 420 + Math.random() * 180, easing: "cubic-bezier(.22,1,.36,1)" });
        wa.onfinish = wa.oncancel = () => wisp.remove();
      }
    };
    document.addEventListener("click", feedback, true);
    return () => document.removeEventListener("click", feedback, true);
  }, []);
}
function AuthShell({ sub, children }) {
  return /* @__PURE__ */ React.createElement("div", { className: "login gutter" }, h("soa-theme"), /* @__PURE__ */ React.createElement("div", { className: "col" }, /* @__PURE__ */ React.createElement("div", { className: "login-logo" }, /* @__PURE__ */ React.createElement(Logo, { size: 100 }), React.createElement("strong", { className:"auth-mark", dir:"ltr" }, "SOA"), /* @__PURE__ */ React.createElement("div", { className: "disp gold-text", style: { fontSize: 30, fontWeight: 700, lineHeight: 1.2 } }, "أبناء الفوضى"), /* @__PURE__ */ React.createElement("div", { className: "sub" }, sub)), children));
}
function PwInput({ id, value, onChange, show, setShow, placeholder = "••••••••", autoComplete = "off" }) {
  return /* @__PURE__ */ React.createElement("div", { className: "pw-wrap" }, /* @__PURE__ */ React.createElement("input", { id, className: "input", type: show ? "text" : "password", value, autoComplete, autoCapitalize: "off", onChange: (e) => onChange(e.target.value), onPaste: (e) => applyPastedText(e, (event) => onChange(event.target.value)), placeholder }), /* @__PURE__ */ React.createElement("button", { type: "button", className: "icon-btn", onClick: () => setShow((s) => !s), "aria-label": show ? "إخفاء كلمة المرور" : "إظهار كلمة المرور" }, /* @__PURE__ */ React.createElement(Icon, { n: show ? "EyeOff" : "Eye", size: 20 })));
}
function Setup({ onCreate, error }) {
  const [f, setF] = useState({ name: "", weid: "", pw: "", pw2: "", demo: false });
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const idOk = validId(f.weid);
  const pwShort = f.pw.length > 0 && f.pw.length < MIN_PW;
  const mismatch = f.pw2.length > 0 && f.pw !== f.pw2;
  const ok = f.name.trim() && idOk && f.pw.length >= MIN_PW && f.pw === f.pw2;
  const submit = async (e) => {
    e.preventDefault();
    if (!ok || busy) return;
    setBusy(true);
    await onCreate({ name: f.name.trim(), weid: norm(f.weid), pw: f.pw, demo: f.demo });
    setBusy(false);
  };
  return /* @__PURE__ */ React.createElement(AuthShell, { sub: "إعداد النظام لأول مرة" }, /* @__PURE__ */ React.createElement("form", { className: "login-card", onSubmit: submit }, /* @__PURE__ */ React.createElement("h1", { className: "h-sec", style: { fontSize: 19 } }, "تسجيل الرئيس"), /* @__PURE__ */ React.createElement("div", { className: "note gold" }, /* @__PURE__ */ React.createElement(Icon, { n: "Crown", size: 20 }), /* @__PURE__ */ React.createElement("div", null, "أنت أول مسجّل، فستصبح الرئيس بكامل الصلاحيات. ومن «إدارة الحسابات» تنشئ حسابات «مسؤول» وتحدد لكل واحد ما يتحكم فيه.")), /* @__PURE__ */ React.createElement(Field, { label: "اسم الرئيس" }, /* @__PURE__ */ React.createElement("input", { id: "su-name", className: "input", maxLength: 40, value: f.name, onChange: (e) => setF({ ...f, name: e.target.value }), placeholder: "اسمك داخل اللعبة" })), /* @__PURE__ */ React.createElement(Field, { label: "معرّف WePlay" }, /* @__PURE__ */ React.createElement("input", { id: "su-weid", className: "input mono", maxLength: 24, autoComplete: "off", autoCapitalize: "off", spellCheck: false, inputMode: "text", value: f.weid, onChange: (e) => setF({ ...f, weid: e.target.value }), placeholder: "مثال: 48213907" })), /* @__PURE__ */ React.createElement(IdError, { value: f.weid }), /* @__PURE__ */ React.createElement(Field, { label: `كلمة المرور (${MIN_PW} أحرف على الأقل)` }, /* @__PURE__ */ React.createElement(PwInput, { id: "su-pw", value: f.pw, onChange: (v) => setF({ ...f, pw: v }), show, setShow, autoComplete: "new-password" })), /* @__PURE__ */ React.createElement(Field, { label: "تأكيد كلمة المرور" }, /* @__PURE__ */ React.createElement(PwInput, { id: "su-pw2", value: f.pw2, onChange: (v) => setF({ ...f, pw2: v }), show, setShow, autoComplete: "new-password" })), pwShort ? /* @__PURE__ */ React.createElement("div", { className: "status-line bad" }, /* @__PURE__ */ React.createElement(Icon, { n: "AlertTriangle", size: 16 }), "كلمة المرور قصيرة.") : null, mismatch ? /* @__PURE__ */ React.createElement("div", { className: "status-line bad" }, /* @__PURE__ */ React.createElement(Icon, { n: "AlertTriangle", size: 16 }), "كلمتا المرور غير متطابقتين.") : null, error ? /* @__PURE__ */ React.createElement("div", { className: "status-line bad", role: "alert" }, /* @__PURE__ */ React.createElement(Icon, { n: "AlertTriangle", size: 16 }), error) : null, /* @__PURE__ */ React.createElement("label", { className: "row", style: { gap: 10, fontSize: 14 } }, /* @__PURE__ */ React.createElement("input", { id: "su-demo", type: "checkbox", checked: f.demo, onChange: (e) => setF({ ...f, demo: e.target.checked }), style: { width: 20, height: 20, accentColor: "var(--gold)" } }), "ابدأ بأعضاء وبيانات تجريبية للمعاينة"), /* @__PURE__ */ React.createElement(Btn, { kind: "gold", className: "btn-block", icon: "Crown", type: "submit", disabled: !ok || busy }, "تسجيل وبدء النظام"), /* @__PURE__ */ React.createElement("div", { className: "sub", style: { textAlign: "center" } }, "احفظ كلمة المرور في مكان آمن. لا يمكن استرجاعها لاحقاً.")));
}
function Login({ db, onLogin, onFail }) {
  const [weid, setWeid] = useState("");
  const [pw, setPw] = useState("");
  const [show, setShow] = useState(false);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [fails, setFails] = useState(0);
  const [lock, setLock] = useState(0);
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    if (!lock) return;
    const t = setInterval(() => {
      const n = Date.now();
      setNow(n);
      if (n >= lock) {
        setLock(0);
        setFails(0);
        setErr("");
      }
    }, 500);
    return () => clearInterval(t);
  }, [lock]);
  const locked = lock > 0 && now < lock;
  const submit = async (e) => {
    e.preventDefault();
    if (locked || busy) return;
    setBusy(true);
    let ok = false, code = "";
    try {
      await window.FB.signIn(norm(weid), pw);
      ok = true;
    } catch (e2) {
      code = e2 && e2.code || "";
    }
    setBusy(false);
    if (!ok) {
      if (/network|unavailable/.test(code)) {
        setErr("تعذّر الاتصال. تحقق من الإنترنت وأعد المحاولة.");
        return;
      }
      if (/too-many-requests/.test(code)) {
        setLock(Date.now() + 6e4);
        setNow(Date.now());
        setErr("");
        return;
      }
      const nf2 = fails + 1;
      setFails(nf2);
      if (nf2 >= 5) {
        setLock(Date.now() + 3e4);
        setNow(Date.now());
      }
      setErr("المعرّف أو كلمة المرور غير صحيحة. استخدم البيانات التي سلّمها لك الرئيس.");
      return;
    }
    onLogin();
  };
  return /* @__PURE__ */ React.createElement(AuthShell, { sub: "نظام إدارة القبيلة" }, /* @__PURE__ */ React.createElement("form", { className: "login-card", onSubmit: submit }, /* @__PURE__ */ React.createElement(Field, { label: "معرّف WePlay" }, /* @__PURE__ */ React.createElement("input", { id: "login-weid", className: "input mono", maxLength: 24, autoComplete: "username", autoCapitalize: "off", value: weid, onChange: (e) => {
    setWeid(e.target.value);
    setErr("");
  }, placeholder: "مثال: 48213907" })), /* @__PURE__ */ React.createElement(Field, { label: "كلمة المرور" }, /* @__PURE__ */ React.createElement(PwInput, { id: "login-pw", value: pw, onChange: (v) => {
    setPw(v);
    setErr("");
  }, show, setShow, autoComplete: "current-password" })), locked ? /* @__PURE__ */ React.createElement("div", { className: "status-line bad", role: "alert" }, /* @__PURE__ */ React.createElement(Icon, { n: "Lock", size: 16 }), "محاولات كثيرة. انتظر ", Math.ceil((lock - now) / 1e3), " ثانية ثم حاول مجدداً.") : err ? /* @__PURE__ */ React.createElement("div", { className: "status-line bad", role: "alert" }, /* @__PURE__ */ React.createElement(Icon, { n: "AlertTriangle", size: 16 }), err) : null, /* @__PURE__ */ React.createElement(Btn, { kind: "gold", className: "btn-block", icon: "Lock", type: "submit", disabled: locked || busy || !weid.trim() || !pw }, "دخول"), /* @__PURE__ */ React.createElement("div", { className: "sub", style: { textAlign: "center" } }, "لكل مسؤول معرّف وكلمة مرور يحددهما الرئيس. لا تشاركهما مع أحد.")));
}
function WarnForm({ member, onDone }) {
  const { me, mutate, notify, db } = useApp();
  const [reason, setReason] = useState("");
  const count = db.warnings.filter((w) => w.memberId === member.id).length;
  const submit = () => {
    const r = reason.trim();
    if (!r) return;
    mutate((n) => {
      n.warnings.unshift({ id: uid(), memberId: member.id, memberName: member.name, reason: r, date: todayKey(), week: currentWeekKey(), by: me.name });
    }, `إنذار للعضو ${member.name}: ${r}`);
    notify(`تم إصدار إنذار لـ ${member.name}`);
    onDone();
  };
  return /* @__PURE__ */ React.createElement("div", { className: "form" }, /* @__PURE__ */ React.createElement("div", { className: "row" }, /* @__PURE__ */ React.createElement("div", { className: "avatar" }, initial(member.name)), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 600 } }, member.name), /* @__PURE__ */ React.createElement("div", { className: "sub" }, "إنذارات سابقة: ", count))), /* @__PURE__ */ React.createElement("div", { className: "chips", role: "group", "aria-label": "أسباب جاهزة" }, WARN_REASONS.map((r) => /* @__PURE__ */ React.createElement("button", { type: "button", key: r, className: `chip ${reason === r ? "on" : ""}`, onClick: () => setReason(r) }, r))), /* @__PURE__ */ React.createElement(Field, { label: "سبب الإنذار" }, /* @__PURE__ */ React.createElement("textarea", { id: "warn-reason", className: "input", value: reason, onChange: (e) => setReason(e.target.value), placeholder: "اكتب السبب بوضوح" })), /* @__PURE__ */ React.createElement(Btn, { kind: "danger", icon: "ShieldAlert", className: "btn-block", disabled: !reason.trim(), onClick: submit }, "إصدار الإنذار"));
}
function setStealCount(db, period, id, count) {
  db.stealing ||= {};
  if (count > 0) {
    db.stealing[period] ||= {};
    db.stealing[period][id] = count;
  } else if (db.stealing[period]) {
    delete db.stealing[period][id];
    if (!Object.keys(db.stealing[period]).length) delete db.stealing[period];
  }
}
function setStealTotal(db, id, count) {
  db.stealing ||= {};
  for (const k of Object.keys(db.stealing)) {
    if (k === STEAL_TOTAL) continue;
    if (db.stealing[k] && Object.hasOwn(db.stealing[k], id)) {
      delete db.stealing[k][id];
      if (!Object.keys(db.stealing[k]).length) delete db.stealing[k];
    }
  }
  setStealCount(db, STEAL_TOTAL, id, count);
}
function MemberStealing({ member, back }) {
  const { db, me, mutate, notify } = useApp();
  const currentTotal = stealLife(db, member.id);
  const legacyCount = stealLegacyKeys(db.stealing).reduce((s, k) => s + (parseInt((db.stealing[k] || {})[member.id], 10) || 0), 0);
  const draft = useDraft({ [STEAL_TOTAL]: currentTotal }, member.id);
  if (!can.steal(me)) return null;
  const raw = draft.val(STEAL_TOTAL);
  const validFormat = /^\d{1,4}$/.test(raw);
  const nextTotal = validFormat ? Number(raw) : currentTotal;
  const delta = nextTotal - currentTotal;
  const valid = draft.dirty.includes(STEAL_TOTAL) && validFormat;
  const setNum = (v) => draft.set(STEAL_TOTAL, String(Math.max(0, Math.min(9999, v))));
  const save = () => {
    if (!valid || !can.steal(me)) return;
    mutate(n => {
      setStealTotal(n, member.id, nextTotal);
    }, `تعديل سرقات ${member.name} من ${currentTotal} إلى ${nextTotal}`);
    notify("تم تحديث رصيد السرقات");
    back();
  };
  const h = React.createElement;
  return h("div", { className: "form" },
    h("div", { className: "steal-edit-hero" },
      h("small", { className: "sub" }, "الرصيد التراكمي للسرقات"),
      h("strong", { className: "steal-edit-num" }, nf(nextTotal)),
      delta !== 0 && validFormat ? h("span", { className: "badge " + (delta > 0 ? "badge-ok" : "badge-danger") },
        delta > 0 ? `+${nf(delta)} عن ${nf(currentTotal)}` : `${nf(delta)} عن ${nf(currentTotal)}`) : null),
    h("div", { className: "steal-edit-controls" },
      h("div", { className: "stepper" },
        h("button", { type: "button", className: "step", disabled: nextTotal <= 0, "aria-label": "إنقاص 1", onClick: () => { haptic(10); setNum(nextTotal - 1); } }, h(Icon, { n: "Minus", size: 18 })),
        h("input", { className: "input", inputMode: "numeric", dir: "ltr", "aria-label": `سرقات ${member.name}`,
          value: raw, onFocus: e => e.target.select(),
          onChange: e => {
            const value = norm(e.target.value);
            if (/^\d{0,4}$/.test(value)) draft.set(STEAL_TOTAL, value);
          } }),
        h("button", { type: "button", className: "step plus", disabled: nextTotal >= 9999, "aria-label": "زيادة 1", onClick: () => { haptic(12); setNum(nextTotal + 1); } }, h(Icon, { n: "Plus", size: 18 }))),
      h("button", { type: "button", className: "gacha-fill", disabled: nextTotal >= 9999, "aria-label": "زيادة 2", onClick: () => { haptic(16); setNum(nextTotal + 2); } }, "+2")),
    legacyCount > 0 && h("div", { className: "note" }, h(Icon, { n: "Info", size: 18 }),
      h("div", null, "يُدمج رصيد قديم (", nf(legacyCount), ") تلقائياً عند الحفظ في رصيد تراكمي واحد.")),
    !validFormat && h("div", { className: "status-line bad", role: "alert" }, h(Icon, { n: "AlertTriangle", size: 16 }), "أدخل رقماً من 0 إلى 9999."),
    h(Btn, { kind: "gold", icon: "Save", className: "btn-block", disabled: !valid, onClick: save }, "حفظ السرقات"));
}
function originalAccount(members, member) {
  return member.fake && members.find(x => x.id === member.ownerId && !x.fake);
}
function removeFromRoster(db, id) {
  db.members = db.members.filter(x => x.id !== id);
  for (const x of db.members) if (x.ownerId === id) delete x.ownerId;
}
function OwnerPicker({ member, members, save }) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState("");
  const options = members.filter(x => !x.fake && x.id !== member.id);
  const chosen = options.find(x => x.id === selected);
  const results = options.filter(x => matchQ(x, query)).sort((a,b) => a.name.localeCompare(b.name, "ar"));
  return h("div", { className: "form" },
      h("div", { className: "sub" }, "الحساب الوهمي · ", h("bdi", null, member.name), " · ", h(IdText, {id:member.weid})),
      h(SearchBox, { id: "owner-search", value: query, onChange: q => { setQuery(q); setSelected(""); } }),
      h("div", { className: "pick-list" }, results.length ? results.map(x =>
        h("button", { key:x.id, type:"button", className:"pick-item", "aria-pressed":x.id === selected, onClick:()=>setSelected(x.id) },
          h("span", { className:"pick-avatar" }, initial(x.name)),
          h("span", { className:"pick-label" }, h("bdi", null, x.name), h("small", {dir:"ltr"}, "ID · ", x.weid)),
          x.id === selected && h(Icon, {n:"Check", size:20}))) : h("span", {className:"sub"}, "لا توجد حسابات مطابقة")),
      h(Btn, {kind:"gold", icon:"Check", disabled:!chosen, onClick:()=>save(chosen)}, chosen ? "تأكيد الربط مع " + chosen.name : "اختر الحساب الأصلي"),
      (!member.fake || member.ownerId) && h(Btn, {icon:"UserX", onClick:()=>save(null)}, member.fake ? "إلغاء الربط فقط" : "تحديد صاحب الحساب لاحقاً"));
}
function GlobalSearch({ close, openMember }) {
  const { db, me } = useApp();
  const recentKey="recent:"+me.id;
  const [recent,updateRecent]=useState(()=>sessionValue(recentKey,[]));
  const [q,setQ] = useState("");
  const [detail,setDetail] = useState(null);
  const [limit,setLimit] = useState(24);
  const query = searchKey(q);
  const results = useMemo(() => {
    if (!query) return [];
    const rows = [];
    function add(item, category, icon, name, extra) {
      const id = searchKey(item.weid);
      const text = searchKey(name);
      if (![id,text,...extra.map(searchKey)].some(s=>s.includes(query))) return;
      rows.push({ item, category, icon, name, extra, score:id===query || text===query ? 0 : text.startsWith(query) ? 1 : 2 });
    }
    db.members.forEach(m=>add(m,"عضو","Users",m.name,[m.weid,m.rank]));
    db.kicks.forEach(k=>add(k,"طرد","Ban",k.name,[k.weid,k.date,k.reason,k.by]));
    db.events.forEach(e=>add(e,"فعالية","CalendarDays",e.title || e.name,[e.date,e.time,e.desc,e.by]));
    return rows.sort((a,b)=>a.score-b.score);
  },[db.members,db.kicks,db.events,query]);
  useEffect(()=>{
    if (!detail) document.getElementById("global-query")?.focus({preventScroll:true});
  },[detail]);
  return h(Sheet,{title:detail ? detail.category : "البحث الشامل",onClose:close,back:detail ? ()=>setDetail(null) : close},
    detail ? h("article",{className:"result-detail"},
      h("h3",null,detail.name),detail.extra.map((s,i)=>s && h("p",{key:i,dir:"auto"},s))) :
    h(React.Fragment,null,
      h(SearchBox,{id:"global-query",value:q,onChange:v=>{setQ(v);setLimit(24);},placeholder:"اسم أو معرّف أو عنوان فعالية"}),
      !query && recent.length>0 && h("div",{className:"chips"},recent.map(s=>h("button",{key:s,className:"chip",onClick:()=>setQ(s)},s)),h(Btn,{onClick:()=>{remember(recentKey,null);updateRecent([]);}},"مسح")),
      h("small",{className:"sub",role:"status"},query ? results.length+" نتيجة" : "الأعضاء · قائمة الطرد · الفعاليات"),
      h("div",{className:"search-results"},results.slice(0,limit).map(r=>
        h("button",{key:r.icon+r.item.id,className:"pick-item",type:"button",
          onClick:()=>{remember(recentKey,[q,...recent.filter(s=>s!==q)].slice(0,4));return r.icon==="Users" ? openMember(r.item.id) : setDetail(r)}},
          h(Icon,{n:r.icon,size:18}),h("span",{className:"pick-label"},h("bdi",null,r.name),
            h("small",null,r.category," · ",r.extra[0])),h(Icon,{n:"ChevronLeft",size:16})))),
      results.length>limit && h(Btn,{onClick:()=>setLimit(limit+24)},"عرض المزيد")));
}

function memberEvents(db,m) {
  const rows = [];
  const add = (date,icon,title,detail,tag) => { if(date || tag) rows.push({date:date||"",icon,title,detail,tag}); };
  add(m.joined,"UserPlus","الانضمام إلى القبيلة",m.weid);
  for (const [field,label,icon] of [["activity","نشاط الأسبوع","Activity"],["donations","تبرعات الأسبوع","Trophy"],["gacha","غاتشا","Gem"]]) {
    for (const [key,values] of Object.entries(db[field] || {})) {
      if (values?.[m.id] != null) add(key.replace(/^w:/,""),icon,label,nf(values[m.id]));
    }
  }
  const totalSteal = stealLife(db, m.id);
  if (totalSteal > 0) add("","Swords","إجمالي السرقات (تراكمي)",nf(totalSteal),"تراكمي");
  for(const [date,day] of Object.entries(db.attendance)) {
    const record = day[m.id];
    if(record) add(date,"CheckCircle2","الحضور",[record.in,record.out].filter(Boolean).map(fmtTime).join(" – "));
  }
  for(const c of db.chests) if((c.memberIds?.length ? c.memberIds : [c.memberId]).includes(m.id))
    add(c.date || c.week,"Package",TIERS[c.type]?.label || "صندوق",c.note);
  for(const w of db.warnings) if(w.memberId===m.id) add(w.date,"ShieldAlert","إنذار",w.reason);
  for(const e of db.rotation?.history || []) if(e.member?.id===m.id) add(e.week,"CalendarDays","الدور الأسبوعي");
  return rows.sort((a,b)=>(b.tag ? "9999" : b.date).localeCompare(a.tag ? "9999" : a.date));
}
function MemberTimeline({member}) {
  const {db} = useApp();
  const [limit,setLimit] = useState(25);
  const rows = useMemo(()=>memberEvents(db,member),[db,member]);
  return h(React.Fragment,null,h("strong",null,member.name),
    h("small",{className:"sub"},"السجلات المتاحة من الأحدث للأقدم · الأرقام الأسبوعية بتاريخ بداية الأسبوع والسرقات تراكمية"),
    h("ol",{className:"member-history"},rows.slice(0,limit).map((row,i)=>
      h("li",{key:i},h(Icon,{n:row.icon,size:17}),h("div",null,h("time",{dir:row.tag?"rtl":"ltr"},row.tag||row.date),
        h("b",null,row.title),row.detail && h("span",null,row.detail))))),
    rows.length>limit && h(Btn,{onClick:()=>setLimit(limit+25)},"عرض المزيد"));
}
function weekStats(db,wk) {
  const recorded = db.members.map(m=>db.activity[wk]?.[m.id]).filter(Number.isFinite);
  return {wk,count:recorded.length,avg:recorded.length ? Math.round(recorded.reduce((n,v)=>n+v,0)/recorded.length) : null};
}
function decliningMembers(db,wk) {
  const weeks = [-21,-14,-7].map(d=>db.activity[addDays(wk,d)] || {});
  return db.members.filter(needsActivity).map(m=>({m,values:weeks.map(w=>w[m.id])}))
    .filter(({values:v})=>v.every(Number.isFinite) && v[0]>v[1] && v[1]>v[2])
    .sort((a,b)=>(b.values[0]-b.values[2])-(a.values[0]-a.values[2]));
}
function Comparison({openMember}) {
  const {db} = useApp();
  const wk = currentWeekKey();
  const weeks = useMemo(()=>Array.from({length:9},(_,i)=>weekStats(db,addDays(wk,(i-8)*7))),[db.activity,db.members,wk]);
  const [index,select] = useState(8);
  const row=weeks[index],prev=weeks[index-1];
  const delta=row.avg===null || prev.avg===null ? null : row.avg-prev.avg;
  const max=Math.max(1,...weeks.slice(1).map(w=>w.avg||0));
  const falling=useMemo(()=>decliningMembers(db,wk),[db.activity,db.members,wk]);
  return h(React.Fragment,null,
    h("section",{className:"card comparison"},
      h("h2",{className:"h-sec"},"متوسط نقاط النشاط"),
      h("div",{className:"trend-head","aria-live":"polite"},
        h("b",null,row.avg===null ? "—" : nf(row.avg)),
        h("span",{className:delta<0?"t-danger":delta>0?"t-ok":"sub"},delta===null ? "لا توجد مقارنة" :
          (delta>0?"↑ ":delta<0?"↓ ":"")+nf(Math.abs(delta))+" عن الأسبوع السابق")),
      h("p",{className:"sub"},fmtFull(row.wk)," · ",row.count," عضو مسجّل",index===8?" · أسبوع جارٍ":""),
      h("div",{className:"trend-bars",dir:"ltr"},weeks.slice(1).map((w,i)=>
        h("button",{type:"button",key:w.wk,"aria-pressed":index===i+1,onClick:()=>select(i+1),
          "aria-label":fmtFull(w.wk)+" · "+(w.avg===null?"غير مسجل":nf(w.avg))},
          h("i",{style:{height:w.avg===null?"0":Math.max(2,100*w.avg/max)+"%"}}),
          h("small",null,w.wk.slice(8)+"/"+w.wk.slice(5,7))))),
      h("small",{className:"sub"},"اختر أسبوعاً للمقارنة. لا تُحتسب النقاط غير المسجّلة.")),
    h("section",{className:"card"},h("h2",{className:"h-sec"},"تراجع النشاط"),
      h("p",{className:"sub"},"انخفاض متتالٍ في آخر 3 أسابيع مكتملة، باستثناء الإجازات والحسابات الوهمية."),
      falling.length===0 ? h("p",null,"لا توجد حالات مطابقة") :
      falling.map(({m,values})=>h("button",{key:m.id,className:"pick-item",type:"button",onClick:()=>openMember(m.id)},
        h("bdi",{className:"flex-fill"},m.name),h("span",{className:"trend-values",dir:"ltr"},values.map(nf).join(" → ")),h(Icon,{n:"ChevronLeft",size:16})))));
}
function sameData(a,b) {
  if (a===b) return true;
  if (!a || !b || typeof a!=="object" || typeof b!=="object" || Array.isArray(a)!==Array.isArray(b)) return false;
  const keys=Object.keys(a);
  return keys.length===Object.keys(b).length && keys.every(k=>Object.hasOwn(b,k) && sameData(a[k],b[k]));
}
// Rebase only the original edits. Never replay a stale section over another editor.
function retryPatch(latest,{before,patch}) {
  const result={};
  for(const [section,next] of Object.entries(patch)){
    const old=before[section], current=latest[section] ?? emptyDb()[section];
    if(sameData(current,next)) continue;
    if(section==="audit" && next[0]?.id && sameData(next.slice(1),old.slice(0,next.length-1))){
      if(!current.some(a=>a.id===next[0].id)) result.audit=[next[0],...current].slice(0,300);
      continue;
    }
    if(!["activity","donations","attendance","stealing","gacha"].includes(section)){
      if(!sameData(old,current)) return null;
      result[section]=next;
      continue;
    }
    const merged={...current};
    for(const period of new Set([...Object.keys(old),...Object.keys(next)])){
      const from=old[period]||{}, to=next[period]||{}, live=current[period]||{};
      if(sameData(from,to)) continue;
      const values={...live};
      for(const id of new Set([...Object.keys(from),...Object.keys(to)])){
        if(sameData(from[id],to[id]) || sameData(live[id],to[id])) continue;
        if(!sameData(live[id],from[id])) return null;
        if(Object.hasOwn(to,id)) values[id]=to[id];
        else delete values[id];
      }
      if(Object.keys(values).length) merged[period]=values;
      else delete merged[period];
    }
    if(!sameData(merged,current))result[section]=merged;
  }
  return result;
}
function undoPatch(latest,action,me) {
  if (action.owner!==me.id || !Object.keys(action.after).every(k=>sameData(latest[k],action.after[k]))) return null;
  const entry={id:uid(),ts:Date.now(),by:me.name,role:me.role,text:"تراجع عن "+action.label};
  return {...action.before,audit:[entry,...(latest.audit || [])].slice(0,300)};
}
function useUndo(me,notify,setToast) {
  const [action,setAction]=useState(null);
  const [busy,setBusy]=useState(false);
  const active=useRef(null);
  useEffect(()=>{
    active.current=me?.id;
    setAction(null);
    return ()=>{active.current=null;};
  },[me?.id]);
  useEffect(()=>{
    if(!action) return;
    setToast(current=>current?.kind==="ok" ? null : current);
    const timer=setTimeout(()=>setAction(null),Math.max(0,action.until-Date.now()));
    return ()=>clearTimeout(timer);
  },[action,setToast]);
  const offerUndo=(prev,patch,label)=>{
    if(!me || active.current!==me.id) return;
    const before={},after={};
    for(const key of Object.keys(patch)) {
      if(key==="audit") continue;
      before[key]=prev[key];
      after[key]=patch[key];
    }
    if(Object.keys(after).length) setAction({before,after,label,owner:me.id,until:Date.now()+10000});
  };
  const undo=async()=>{
    if(!action || busy || Date.now()>=action.until) return;
    setBusy(true);
    try {
      const ok=await window.FB.restoreChange(latest=>undoPatch(latest,action,me));
      if(active.current!==me.id) return;
      setAction(current=>current===action ? null : current);
      if(ok) notify("تم التراجع");
      else notify("تغيّرت البيانات، تعذّر التراجع دون فقدان تعديل آخر","warn");
    } catch(e) { if(active.current===me.id) notify(window.FB.errMsg(e),"warn"); }
    finally { setBusy(false); }
  };
  const undoBar=action && action.owner===me?.id && h("div",{key:action.until,className:"undo-bar",title:action.label},
    h("span",{role:"status"},action.label),h(Btn,{icon:"RotateCcw",disabled:busy,onClick:undo},busy?"جارٍ التراجع":"تراجع"),
    h("button",{type:"button",className:"icon-btn","aria-label":"إغلاق",onClick:()=>setAction(null)},h(Icon,{n:"X",size:16})));
  return {offerUndo,undoBar};
}
function backupPayload(db) {
  const data={app:"soa-tribe",version:1,exportedAt:new Date().toISOString()};
  for(const key of DATA_KEYS) data[key]=db[key];
  return data;
}
// One local snapshot per leader and Casablanca week. Keep the first confirmed state.
function weeklyArchive(owner,week,db) {
  return new Promise((resolve,reject)=>{
    const req=indexedDB.open("soa-weekly-v1",1);
    req.onupgradeneeded=()=>req.result.createObjectStore("snapshots");
    req.onerror=()=>reject(req.error);
    req.onsuccess=()=>{
      const archive=req.result;
      const tx=archive.transaction("snapshots","readwrite");
      const store=tx.objectStore("snapshots");
      const read=store.getAllKeys(IDBKeyRange.bound([owner,""],[owner,"9999-12-31"]));
      let list;
      read.onsuccess=()=>{
        list=read.result.map(key=>key[1]);
        if(!list.includes(week)){
          const data=backupPayload(db);
          data.rotation={...data.rotation};
          delete data.rotation.share;
          delete data.rotation.pins;
          store.add(data,[owner,week]);
          list.push(week);
        }
        list.sort().reverse();
        for(const old of list.splice(8)) store.delete([owner,old]);
      };
      tx.oncomplete=()=>{archive.close();resolve(list);};
      tx.onabort=()=>{archive.close();reject(tx.error);};
    };
  });
}
function readWeeklyBackup(owner,week) {
  return new Promise((resolve,reject)=>{
    const req=indexedDB.open("soa-weekly-v1",1);
    req.onupgradeneeded=()=>req.result.createObjectStore("snapshots");
    req.onerror=()=>reject(req.error);
    req.onsuccess=()=>{
      const archive=req.result;
      if(!archive.objectStoreNames.contains("snapshots")){archive.close();reject();return;}
      const read=archive.transaction("snapshots").objectStore("snapshots").get([owner,week]);
      read.onsuccess=()=>read.result ? resolve(read.result) : reject();
      read.onerror=()=>reject(read.error);
      archive.close();
    };
  });
}
function useWeeklyArchive(me,confirmed,dbRef) {
  const [info,setInfo]=useState(null);
  const owner=me?.role==="leader" ? me.id : null;
  const week=currentWeekKey();
  useEffect(()=>{
    if(!owner || !confirmed) return;
    let live=true;
    weeklyArchive(owner,week,dbRef.current).then(list=>{
      if(live) setInfo({owner,list});
    }).catch(()=>{if(live) setInfo({owner,error:true});});
    return ()=>{live=false;};
  },[owner,confirmed,week,dbRef]);
  return owner && info?.owner===owner ? info : null;
}
function ArchivePanel({onRestore,download}) {
  const {archive,me,notify}=useApp();
  const [selected,setSelected]=useState("");
  const week=archive?.list?.includes(selected) ? selected : archive?.list?.[0];
  const load=async restore=>{
    try {
      const d=await readWeeklyBackup(me.id,week);
      if(restore) onRestore({d,at:d.exportedAt,name:fmtFull(week),members:d.members.length});
      else download(d,week);
    } catch { notify("تعذّرت قراءة النسخة المحلية","warn"); }
  };
  return h("section",{className:"card archive-panel"},
    h("h2",{className:"h-sec"},"النسخ الأسبوعية التلقائية"),
    h("p",{className:"sub"},"أول مزامنة للرئيس كل أسبوع تحفظ نسخة على هذا المتصفح فقط. آخر 8 نسخ متاحة دون حسابات الدخول أو روابط المتابعة. مسح بيانات المتصفح يحذفها."),
    !archive ? h("p",{className:"sub"},"بانتظار المزامنة") : archive.error ?
      h("p",{className:"t-danger",role:"alert"},"تعذّر الحفظ المحلي. نزّل نسخة يدوية.") :
      h(React.Fragment,null,h("select",{className:"input",value:week,"aria-label":"أسبوع النسخة",onChange:e=>setSelected(e.target.value)},
        archive.list.map(k=>h("option",{value:k,key:k},fmtFull(k)))),
      h("div",{className:"btn-pair"},
        h(Btn,{icon:"Download",onClick:()=>load(false)},"تنزيل"),
        h(Btn,{icon:"RotateCcw",onClick:()=>load(true)},"مراجعة الاسترجاع"))));
}

function MemberSheet({ id, onClose }) {
  const { db, me, mutate, notify } = useApp();
  const [trail, setTrail] = useState([]);
  const visit = next => {
    setKickReason("");
    const path = [id, ...trail];
    const index = path.indexOf(next);
    setTrail(index < 0 ? [...trail, next] : path.slice(1, index + 1));
  };
  const previous = trail.length ? () => visit(trail.length > 1 ? trail[trail.length - 2] : id) : onClose;
  const [mode, setMode] = useState("view");
  const [form, setForm] = useState({});
  const [kickReason, setKickReason] = useState("");
  const [rk, setRk] = useState("عضو");
  const [ar, setAr] = useState("");
  const [pm, setPm] = useState([]);
  const [busy, setBusy] = useState(false);
  const [cred, setCred] = useState(null);
  const currentId = trail.length ? trail[trail.length - 1] : id;
  const m = db.members.find((x) => x.id === currentId);
  useEffect(() => {
    if (!m) {
      setMode("view");
      previous();
    }
  }, [currentId, !!m]);
  if (!m) return null;
  const t = todayKey(), wk = currentWeekKey();
  const pts = db.activity[wk] ? db.activity[wk][m.id] : void 0;
  const low = lowActivity(m, pts);
  const steal = stealLife(db, m.id);
  const warns = db.warnings.filter((w) => w.memberId === m.id);
  const attRec = (db.attendance[t] || {})[m.id];
  const present = !!attRec;
  const canEdit = can.members(me);
  const isL = !!m.leader;
  const acct = acctOf(db, m.weid);
  const canAdmin = can.leader(me) && !isL;
  if (mode === "stealing" && can.steal(me)) {
    const back = () => setMode("view");
    return React.createElement(Sheet, { title: m.name, onClose, back },
      React.createElement(MemberStealing, { member: m, back }));
  }
  const resetMemberSteal = () => {
    mutate.undoable((n) => {
      Object.keys(n.stealing).forEach((k) => { delete n.stealing[k][m.id]; if (!Object.keys(n.stealing[k]).length) delete n.stealing[k]; });
    }, `تصفير سرقات ${m.name} (كان ${steal})`);
    notify(`صُفّرت سرقات ${m.name}`);
  };
  const openRank = () => {
    setRk(m.rank === LEADER_RANK ? "عضو" : m.rank);
    setAr(acct ? "admin" : "");
    setPm(acct ? acct.perms || [] : []);
    setCred(null);
    setMode("rank");
  };
  const applyRank = async () => {
    if (busy) return;
    setBusy(true);
    try {
      let made = null;
      if (ar && !acct) {
        const pw = genPw();
        await window.FB.saveUser({ id: null, name: m.name, weid: m.weid, role: "admin", perms: pm, password: pw });
        made = { weid: m.weid, password: pw, role: "admin", perms: pm };
      } else if (ar && acct && acct.role !== "leader") {
        await window.FB.saveUser({ ...acct, name: m.name, role: "admin", perms: pm, password: "" });
      } else if (!ar && acct) {
        await window.FB.deleteUser(acct);
      }
      mutate((n) => {
        const x = n.members.find((y) => y.id === m.id);
        if (x) x.rank = rk;
      }, `الرتبة والصلاحية: ${m.name} ← ${rk}${ar ? " + مسؤول (" + permsLabel(pm) + ")" : " (بدون حساب)"}`);
      if (made) { setCred(made); notify("أُنشئ الحساب وحُدّثت الرتبة"); }
      else { notify("تم تحديث الرتبة والصلاحية"); setMode("view"); }
    } catch (e) {
      notify(window.FB.errMsg(e), "warn");
    }
    setBusy(false);
  };
  const removeAdmin = async () => {
    if (busy) return;
    setBusy(true);
    try {
      if (acct) await window.FB.deleteUser(acct);
      mutate((n) => {
        const x = n.members.find((y) => y.id === m.id);
        if (x) x.rank = "عضو";
      }, `إزالة ${m.name} من الإدارة (رتبة ${m.rank}${acct ? " + حساب " + R(acct.role).label : ""})`);
      notify(`أُزيل ${m.name} من الإدارة`);
      setMode("view");
    } catch (e) {
      notify(window.FB.errMsg(e), "warn");
    }
    setBusy(false);
  };
  const startEdit = () => {
    setForm({ name: m.name, weid: m.weid, rank: m.rank, joined: m.joined });
    setMode("edit");
  };
  const idn = norm(form.weid || "").toLowerCase();
  const dupMember = idn && db.members.find((x) => x.id !== m.id && norm(x.weid).toLowerCase() === idn);
  const banned = idn && db.kicks.find((k) => norm(k.weid).toLowerCase() === idn);
  const saveEdit = () => {
    mutate((n) => {
      const x = n.members.find((y) => y.id === m.id);
      if (!x.leader) {
        x.name = form.name.trim();
        x.weid = norm(form.weid);
        x.rank = form.rank;
      }
      x.joined = form.joined;
    }, `تعديل بيانات العضو ${m.name}`);
    notify("تم حفظ التعديلات");
    setMode("view");
  };
  const togglePresent = () => {
    const update=present ? mutate.undoable : mutate;
    update((n) => {
      const a = n.attendance[t] || {};
      if (a[m.id]) delete a[m.id];
      else a[m.id] = { in: Date.now(), out: null };
      n.attendance[t] = a;
    },present ? "إلغاء حضور "+m.name : null);
    notify(present ? "أُلغي حضور اليوم" : `سُجّل حضور ${m.name}`);
  };
  const owner = originalAccount(db.members, m);
  const linked = db.members.filter(x => x.fake && x.ownerId === m.id);
  const setFake = (fake, account) => {
    if (!canEdit || isL || (fake && linked.length)) return;
    mutate((n) => {
      const x = n.members.find((y) => y.id === m.id);
      x.fake = fake;
      if (fake && account) x.ownerId = account.id;
      else delete x.ownerId;
    }, account ? `ربط الحساب الوهمي ${m.name} بالحساب الأصلي ${account.name} (${account.weid})` :
      `${fake ? "حساب وهمي بدون ربط" : "إزالة وسم الوهمي"} · ${m.name}`);
    setMode("view");
    notify(account ? "تم الربط مع " + account.name : "تم تحديث الحساب");
  };
  if (mode === "owner" && canEdit && !isL && !linked.length)
    return h(Sheet, {title:"اختيار الحساب الأصلي", onClose:()=>setMode("view")},
      h(OwnerPicker, {member:m, members:db.members, save:account=>setFake(true, account)}));
  const remove = () => {
    mutate.undoable((n) => {
      removeFromRoster(n, m.id);
    }, `حذف سجل العضو ${m.name} (خطأ إدخال)`);
    notify("حُذف سجل العضو");
    previous();
  };
  const kick = () => {
    const r = kickReason.trim() || "غير محدد";
    mutate.undoable((n) => {
      removeFromRoster(n, m.id);
      n.kicks.unshift({ id: uid(), name: m.name, weid: m.weid, reason: r, date: todayKey(), by: me.name });
    }, `طرد العضو ${m.name} (${r})`);
    notify(`نُقل ${m.name} إلى قائمة الطرد`);
    previous();
  };
  if (mode === "rank") return /* @__PURE__ */ React.createElement(Sheet, { title: cred ? "تم إنشاء الحساب" : "الرتبة والصلاحية", onClose: () => { setCred(null); setMode("view"); } }, cred ? /* @__PURE__ */ React.createElement("div", { className: "form" }, /* @__PURE__ */ React.createElement("div", { className: "note warn" }, /* @__PURE__ */ React.createElement(Icon, { n: "AlertTriangle", size: 20 }), /* @__PURE__ */ React.createElement("div", null, "انسخ البيانات الآن وسلّمها لـ ", m.name, ". لن تظهر كلمة المرور مرة أخرى.")), /* @__PURE__ */ React.createElement("div", { className: "card", style: { paddingBlock: 4 } }, /* @__PURE__ */ React.createElement("div", { className: "kv" }, /* @__PURE__ */ React.createElement("span", null, "الصلاحية"), /* @__PURE__ */ React.createElement("span", null, (cred.role === "leader" ? "الرئيس" : permsLabel(cred.perms)))), /* @__PURE__ */ React.createElement("div", { className: "kv" }, /* @__PURE__ */ React.createElement("span", null, "معرّف WePlay"), /* @__PURE__ */ React.createElement("span", { className: "mono" }, cred.weid)), /* @__PURE__ */ React.createElement("div", { className: "kv" }, /* @__PURE__ */ React.createElement("span", null, "كلمة المرور"), /* @__PURE__ */ React.createElement("span", { className: "mono" }, cred.password))), /* @__PURE__ */ React.createElement(Btn, { kind: "gold", icon: "Copy", className: "btn-block", onClick: () => copyText(`المعرّف: ${cred.weid}\nكلمة المرور: ${cred.password}`, notify) }, "نسخ بيانات الدخول"), /* @__PURE__ */ React.createElement(Btn, { className: "btn-block", onClick: () => { setCred(null); setMode("view"); } }, "تم")) : /* @__PURE__ */ React.createElement("div", { className: "form" }, /* @__PURE__ */ React.createElement("div", { className: "note" }, /* @__PURE__ */ React.createElement(Icon, { n: "ShieldCheck", size: 20 }), /* @__PURE__ */ React.createElement("div", null, "\u0627\u0644\u0631\u062A\u0628\u0629 \u0647\u064A \u0645\u0648\u0642\u0639\u0647 \u0641\u064A \u0627\u0644\u0642\u0628\u064A\u0644\u0629. \u0623\u0645\u0627 \xAB\u062D\u0633\u0627\u0628 \u0645\u0633\u0624\u0648\u0644\xBB \u0641\u064A\u0639\u0637\u064A\u0647 \u062F\u062E\u0648\u0644\u0627\u064B \u0644\u0644\u062A\u0637\u0628\u064A\u0642 \u0628\u0627\u0644\u0645\u0647\u0627\u0645 \u0627\u0644\u062A\u064A \u062A\u062E\u062A\u0627\u0631\u0647\u0627.")), /* @__PURE__ */ React.createElement(Field, { label: "\u0627\u0644\u0631\u062A\u0628\u0629" }, /* @__PURE__ */ React.createElement("select", { id: "rk-rank", className: "input", value: rk, onChange: (e) => setRk(e.target.value) }, RANKS.map((r) => /* @__PURE__ */ React.createElement("option", { key: r }, r)))), /* @__PURE__ */ React.createElement("label", { className: `perm-full ${ar ? "on" : ""}`, style: { cursor: "pointer" } }, /* @__PURE__ */ React.createElement(Icon, { n: "Shield", size: 20 }), /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement("b", null, "\u062D\u0633\u0627\u0628 \u0645\u0633\u0624\u0648\u0644"), /* @__PURE__ */ React.createElement("small", null, "\u064A\u062F\u062E\u0644 \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0648\u064A\u062A\u062D\u0643\u0645 \u0641\u064A\u0645\u0627 \u062A\u062E\u062A\u0627\u0631\u0647")), /* @__PURE__ */ React.createElement("input", { id: "rk-role", type: "checkbox", checked: !!ar, onChange: (e) => {
    setAr(e.target.checked ? "admin" : "");
    if (e.target.checked && !pm.length) setPm(ALL_PERMS);
  }, style: { width: 22, height: 22, accentColor: "var(--gold)" } })), ar ? /* @__PURE__ */ React.createElement(PermPicker, { value: pm, onChange: setPm }) : null, ar && !acct ? /* @__PURE__ */ React.createElement("div", { className: "sub" }, "\u0633\u064A\u064F\u0646\u0634\u0623 \u0644\u0647 \u062D\u0633\u0627\u0628 \u0628\u0645\u0639\u0631\u0651\u0641\u0647 \u0627\u0644\u062D\u0627\u0644\u064A \u0648\u0643\u0644\u0645\u0629 \u0645\u0631\u0648\u0631 \u062A\u0638\u0647\u0631 \u0645\u0631\u0629 \u0648\u0627\u062D\u062F\u0629.") : null, !ar && acct ? /* @__PURE__ */ React.createElement("div", { className: "status-line bad" }, /* @__PURE__ */ React.createElement(Icon, { n: "AlertTriangle", size: 16 }), "\u0633\u064A\u064F\u062D\u0630\u0641 \u062D\u0633\u0627\u0628\u0647 \u0648\u0644\u0646 \u064A\u0633\u062A\u0637\u064A\u0639 \u0627\u0644\u062F\u062E\u0648\u0644 \u0644\u0644\u062A\u0637\u0628\u064A\u0642.") : null, ar && !pm.length ? /* @__PURE__ */ React.createElement("div", { className: "status-line bad" }, /* @__PURE__ */ React.createElement(Icon, { n: "AlertTriangle", size: 16 }), "\u0627\u062E\u062A\u0631 \u0645\u0647\u0645\u0629 \u0648\u0627\u062D\u062F\u0629 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644.") : null, ar && !acct && !validId(m.weid) ? /* @__PURE__ */ React.createElement("div", { className: "status-line bad" }, /* @__PURE__ */ React.createElement(Icon, { n: "AlertTriangle", size: 16 }), "\u0645\u0639\u0631\u0651\u0641 \u0647\u0630\u0627 \u0627\u0644\u0639\u0636\u0648 \u062A\u0627\u0644\u0641. \u0639\u062F\u0651\u0644\u0647 \u0623\u0648\u0644\u0627\u064B.") : null, /* @__PURE__ */ React.createElement("div", { className: "btn-pair" }, /* @__PURE__ */ React.createElement(Btn, { kind: "gold", icon: "Check", disabled: busy || ar && (!pm.length || !acct && !validId(m.weid)), onClick: applyRank }, "\u062D\u0641\u0638"), /* @__PURE__ */ React.createElement(Btn, { icon: "X", onClick: () => setMode("view") }, "\u0625\u0644\u063A\u0627\u0621")), m.rank !== "\u0639\u0636\u0648" || acct ? /* @__PURE__ */ React.createElement(Btn, { kind: "danger", icon: "UserMinus", className: "btn-block", onClick: () => setMode("demote") }, "\u0625\u0632\u0627\u0644\u0629 \u0645\u0646 \u0627\u0644\u0625\u062F\u0627\u0631\u0629") : null));
  if (mode === "demote") return /* @__PURE__ */ React.createElement(Sheet, { title: "إزالة من الإدارة", onClose: () => setMode("rank") }, /* @__PURE__ */ React.createElement("div", { className: "form" }, /* @__PURE__ */ React.createElement("div", { className: "note warn" }, /* @__PURE__ */ React.createElement(Icon, { n: "UserMinus", size: 20 }), /* @__PURE__ */ React.createElement("div", null, "سيرجع ", m.name, " إلى رتبة «عضو»", acct ? ` ويُحذف حسابه (${R(acct.role) ? R(acct.role).label : "إداري"}) فلا يستطيع الدخول للتطبيق.` : ".")), /* @__PURE__ */ React.createElement(Btn, { kind: "danger", icon: "UserMinus", className: "btn-block", disabled: busy, onClick: removeAdmin }, "تأكيد الإزالة")));
  if (mode === "warn") return /* @__PURE__ */ React.createElement(Sheet, { title: "إصدار إنذار", onClose: () => setMode("view") }, /* @__PURE__ */ React.createElement(WarnForm, { member: m, onDone: () => setMode("view") }));
  if (mode === "edit") return /* @__PURE__ */ React.createElement(Sheet, { title: "تعديل العضو", onClose: () => setMode("view") }, /* @__PURE__ */ React.createElement("div", { className: "form" }, /* @__PURE__ */ React.createElement(Field, { label: "الاسم" }, /* @__PURE__ */ React.createElement("input", { id: "edit-name", className: "input", maxLength: 40, disabled: isL, value: form.name, onChange: (e) => setForm({ ...form, name: e.target.value }) })), /* @__PURE__ */ React.createElement(Field, { label: "معرّف WePlay" }, /* @__PURE__ */ React.createElement("input", { id: "edit-weid", className: "input mono", maxLength: 24, disabled: isL, autoComplete: "off", autoCapitalize: "off", spellCheck: false, value: form.weid, onChange: (e) => setForm({ ...form, weid: e.target.value }) })), /* @__PURE__ */ React.createElement(IdError, { value: form.weid }), dupMember ? /* @__PURE__ */ React.createElement("div", { className: "status-line bad" }, /* @__PURE__ */ React.createElement(Icon, { n: "AlertTriangle", size: 16 }), "هذا المعرّف مسجّل للعضو ", dupMember.name) : null, banned ? /* @__PURE__ */ React.createElement("div", { className: "status-line bad" }, /* @__PURE__ */ React.createElement(Icon, { n: "Ban", size: 16 }), "هذا المعرّف موجود في قائمة الطرد") : null, /* @__PURE__ */ React.createElement(Field, { label: "الرتبة" }, /* @__PURE__ */ React.createElement("select", { id: "edit-rank", className: "input", disabled: isL, value: form.rank, onChange: (e) => setForm({ ...form, rank: e.target.value }) }, (isL ? [LEADER_RANK] : RANKS).map((r) => /* @__PURE__ */ React.createElement("option", { key: r }, r)))), /* @__PURE__ */ React.createElement(Field, { label: "تاريخ الانضمام" }, /* @__PURE__ */ React.createElement("input", { id: "edit-joined", type: "date", className: "input", value: form.joined, onChange: (e) => setForm({ ...form, joined: e.target.value }) })), /* @__PURE__ */ React.createElement(Btn, { kind: "gold", icon: "Check", className: "btn-block", disabled: !form.name.trim() || !validId(form.weid) || !!dupMember || !!banned, onClick: saveEdit }, "حفظ")));
  if (mode === "kick" && canEdit && !isL) return h(Sheet, { title:"طرد العضو", onClose:()=>setMode("view") },
    h("strong", null, m.name, " · ", m.weid),
    h("div", {className:"note warn"}, "سيُحذف العضو ويُمنع تسجيل معرّفه من جديد."),
    !validId(m.weid) ? h("div", {className:"status-line bad",role:"alert"}, "عدّل المعرّف التالف أولاً.") :
      h(React.Fragment, null,
        h("div", {className:"kick-reasons"}, ["غياب طويل", "ضعف النشاط", "مخالفة القوانين"].map(reason =>
          h("button", {type:"button", key:reason, className:"chip" + (kickReason===reason ? " on" : ""),
            "aria-pressed":kickReason===reason, onClick:()=>setKickReason(kickReason===reason ? "" : reason)}, reason))),
        h(Field, {label:"سبب الطرد (اختياري)"}, h("textarea", {id:"kick-reason", className:"input", rows:2,
          value:kickReason, onChange:e=>setKickReason(e.target.value), placeholder:"اختر سبباً أو اكتب سبباً آخر"}))),
    h("div", {className:"btn-pair"},
      h(Btn, {onClick:()=>setMode("view")}, "إلغاء"),
      h(Btn, {kind:"danger", icon:"UserX", disabled:!validId(m.weid), onClick:kick}, "تأكيد الطرد")));
  const stat = (icon, label, value) => h("div", null,
    h(Icon, { n: icon, size: 18 }), h("strong", null, value), h("small", null, label));
  if(mode==="timeline") return h(Sheet,{title:"سجل العضو",onClose:()=>setMode("view")},h(MemberTimeline,{member:m}));
  const canReset = can.steal(me) && steal > 0;
  if (mode === "manage") return h(Sheet, { title:"التصفير والحذف", onClose:()=>setMode("view") },
    h("strong", null, m.name, " · ", m.weid),
    canReset && h(ConfirmBtn, { icon:"RotateCcw", label:"تصفير سرقات العضو", onConfirm:()=>{resetMemberSteal(); setMode("view");} }),
    canEdit && !isL && h(ConfirmBtn, { label:"حذف التسجيل (خطأ إدخال)", onConfirm:remove }));
  return h(Sheet, { title: "بطاقة العضو", onClose, back:previous, viewId:m.id },
    h("div", { className: "profile-lead" },
      h(MemberSeal,{m}),
      h("div", { className: "flex-fill" },
        h("bdi", { className: "profile-name" }, m.name),
        h("div", { className: "member-badges" },
          h(Badge, { tone: "gold" }, m.rank),
          acct && !isL && h(Badge, { tone: "mute", icon: "Shield" }, R(acct.role).label),
          m.fake && h(Badge, { tone: "fake", icon: "UserX" }, "حساب وهمي"),
          m.excused && h(Badge, { tone: "mute", icon: "Clock" }, "إجازة"),
          low && h(Badge, { tone: "danger" }, "تحذير"),
          pts !== undefined && !low && !m.fake && !m.excused && h(Badge, { tone: "ok" }, "نشط"))),
      validId(m.weid) ? h("button", { type: "button", className: "copy-id", "aria-label": "نسخ المعرّف " + m.weid,
        onClick: () => copyText(m.weid, notify) }, h(Icon, { n: "Copy", size: 16 }), h(IdText, { id: m.weid })) : h(IdText, { id: m.weid })),
    h(Trend,{member:m,wk}),
    (canReset || (canEdit && !isL)) && h("div", {className:"profile-management"},
      canEdit && !isL && h(Btn, { kind:"danger", icon:"Ban", "aria-haspopup":"dialog", onClick:()=>{setKickReason(""); setMode("kick");} }, "طرد العضو"),
      h(Btn, { icon:"List", "aria-haspopup":"dialog", onClick:()=>setMode("manage") }, canReset && canEdit && !isL ? "التصفير والحذف" : canReset ? "تصفير السرقات" : "حذف التسجيل")),
    (m.fake || linked.length > 0) && h("div", { className:"card owner-info" },
      h("strong", {className:"t-gold"}, m.fake ? "الحساب الأصلي" : "الحسابات الوهمية المرتبطة (" + linked.length + ")"),
      (m.fake ? (owner ? [owner] : []) : linked).map(x =>
        h("button", {type:"button", className:"pick-item linked-profile", key:x.id, onClick:()=>visit(x.id)},
          h("span", {className:"pick-avatar", "aria-hidden":true}, initial(x.name)),
          h("span", {className:"pick-label"}, h("bdi", null, x.name), h(IdText, {id:x.weid})),
          h(Icon, {n:"ChevronLeft", size:18}))),
      m.fake && !owner && h("span", {className:"sub"}, "لم يُحدّد بعد"),
      m.fake && canEdit && !isL && h(Btn, {icon:"Search", onClick:()=>setMode("owner")}, owner ? "تغيير الحساب الأصلي" : "اختيار الحساب الأصلي")),
    h(Btn,{className:"timeline-trigger",icon:"ScrollText",onClick:()=>setMode("timeline")},"سجل العضو"),
    h("div", { className: "profile-stats" },
      stat("Activity", "نشاط الأسبوع", pts === undefined ? "—" : nf(pts)),
      stat("Gem", `غاتشا (/${GACHA_TARGET})`, `${gachaCount(db, wk, m.id)}/${GACHA_TARGET}`),
      stat("Swords", "السرقات (تراكمي)", nf(steal)),
      stat("ShieldAlert", "الإنذارات", warns.length)),
    h("div", { className: "profile-dates" },
      h("span", null, h(Icon, { n: "CalendarDays", size: 16 }), "انضم في ", fmtFull(m.joined)),
      h("span", null, h(Icon, { n: "Clock", size: 16 }),
        !attRec ? "لم يسجل الحضور اليوم" : attRec.out ? "انصرف " + fmtTime(attRec.out) : attRec.in ? "حاضر منذ " + fmtTime(attRec.in) : "حاضر")),
    h("div", { className: "account-grid account-grid-2 profile-actions" },
      can.steal(me) && h(Btn, { kind: "gold", icon: "Swords", onClick: () => setMode("stealing") }, "تعديل السرقات"),
      can.events(me) && h(Btn, { icon: present ? "RotateCcw" : "UserCheck", onClick: togglePresent }, present ? "إلغاء الحضور" : "تسجيل حضور"),
      canEdit && h(Btn, { icon: "Pencil", onClick: startEdit }, "تعديل البيانات"),
      canAdmin && h(Btn, { icon: "ShieldCheck", onClick: openRank }, "الرتبة والصلاحية"),
      !isL && h(Btn, { icon: "ShieldAlert", onClick: () => setMode("warn") }, "إصدار إنذار"),
      canEdit && !isL && h(Btn, { icon: "Clock", onClick: () => mutate((n) => { const x = n.members.find((y) => y.id === m.id); if (x) x.excused = !x.excused; }, m.excused ? `إلغاء إجازة ${m.name}` : `تفعيل إجازة ${m.name}`) }, m.excused ? "إلغاء الإجازة" : "إجازة / غياب بعذر"),
      canEdit && !isL && !linked.length && h(Btn, { icon: "UserX", onClick: () => m.fake ? setFake(false) : setMode("owner") }, m.fake ? "إزالة وسم الوهمي" : "وسم حساب وهمي")),
    warns.length ? h("div", null, h("h3", { className: "h-sec", style: { fontSize: 15, marginBottom: 6 } }, "سجل الإنذارات"), h("div", { className: "card card-flush divide" }, warns.slice(0, 5).map((w) => h("div", { key: w.id, className: "list-row" }, h("div", { className: "lr-main" }, h("div", { className: "lr-name", style: { whiteSpace: "normal" } }, w.reason), h("div", { className: "lr-sub" }, fmtFull(w.date), " · بواسطة ", w.by)))))) : null);
}
function MemberSeal({m,podium}){
  const letters=String(m.name||"").trim().split(/\s+/).slice(0,2).map(s=>Array.from(s)[0]).join("");
  return h("span",{className:"avatar soa-avatar seal", "aria-hidden":true,
    style:{"--seal-hue":(String(m.id).split("").reduce((v,c)=>(v*31+c.charCodeAt(0))%360,0))}},
    podium ? h("b",{className:"podium-num"},podium) : m.leader ? h(Icon,{n:"Crown",size:21}) : letters||"·");
}
function MemberCard({ row, low, onOpen, podium }) {
  const { m, pts, steal, warns } = row;
  const mark = m.leader ? "Crown" : m.rank === "عضو" ? null : "Shield";
  const label = m.fake ? "وهمي" : m.excused ? "إجازة" : pts === null ? "غير مسجّل" : low ? "تحذير" : "نشط";
  const tone = m.fake || m.excused ? "fake" : pts === null ? "mute" : low ? "danger" : "ok";
  const stat = (n, title, value, color = "") => h("span", { className: "member-value " + color },
    h(Icon, { n, size: 15 }), h("span", null, title), h("b", null, value));
  return h("button", { type: "button", className: "mcard" + (low ? " low" : "") + (m.leader ? " chief" : "") + (podium ? " podium podium-" + podium : ""),
    onClick: () => onOpen(m.id), "aria-haspopup": "dialog" },
    h("span", { className: "person" },
      h(MemberSeal,{m,podium}),
      h("span", { className: "person-text" },
        h("bdi", { className: "mc-name" }, m.name),
        m.fake && h("small", {className:"owner-label t-gold"}, row.owner ? h(React.Fragment, null, "الأصلي · ", h("bdi", null, row.owner.name), " · ", h("bdi", null, row.owner.weid)) : "الحساب الأصلي غير محدد"),
        h("span", { className: "mc-sub" }, h("span", { className: mark ? "t-gold" : "" }, m.rank),
          h("span", { className: "dot" }), h(IdText, { id: m.weid }))),
      h(Badge, { tone, icon: low ? "AlertTriangle" : undefined }, label),
      h(Icon, { n: "ChevronLeft", size: 17, className: "t-mute" })),
    h("span", { className: "member-values" },
      stat("Activity", "النشاط", pts === null ? "—" : nf(pts), low ? "t-danger" : ""),
      stat("Swords", "السرقات", nf(steal), "t-gold"),
      stat("ShieldAlert", warns >= 3 ? "إنذارات متكررة" : "إنذارات", warns, warns ? "t-danger" : "")));
}

function Home({ openMember, go, view }) {
  const roster=useRosterMotion();
  const [folded,fold]=useState(()=>sessionValue("summary-folded",false));
  const { db, me, mutate, notify } = useApp();
  const [wk, setWeek] = useState(() => currentWeekKey());
  const [q, setQ] = useState(view.current.q || "");
  const [f, setF] = useState(view.current.filter || "all");
  const [sortBy, setSortBy] = useState(view.current.sortBy || "rank");
  const [compact, setCompact] = useState(!!view.current.compact);
  useEffect(() => {
    view.current = { q, filter: f, sortBy, compact };
  }, [q, f, sortBy, compact, view]);
  const warnCount = useMemo(() => {
    const c = {};
    db.warnings.forEach((w) => {
      c[w.memberId] = (c[w.memberId] || 0) + 1;
    });
    return c;
  }, [db.warnings]);
  const rows = useMemo(()=>{
    const members=new Map(db.members.map(m=>[m.id,m]));
    const totals=stealTotals(db.stealing);
    return db.members.map(m=>{
      const owner=m.fake && members.get(m.ownerId);
      return {m,owner:owner && !owner.fake ? owner : null,pts:db.activity[wk]?.[m.id] ?? null,
        steal:totals.get(m.id)||0,warns:warnCount[m.id]||0};
    }).sort((x,y)=>rankIdx(x.m.rank)-rankIdx(y.m.rank));
  },[db.members,db.activity,db.stealing,wk,warnCount]);
  const rankSort = (x, y) => rankIdx(x.m.rank) - rankIdx(y.m.rank);
  const actSort = (dir) => (x, y) => {
    if (x.pts === null && y.pts === null) return rankSort(x, y);
    if (x.pts === null) return 1;
    if (y.pts === null) return -1;
    return (dir === "desc" ? y.pts - x.pts : x.pts - y.pts) || rankSort(x, y);
  };
  const ordered = sortBy === "rank" ? rows : [...rows].sort(actSort(sortBy === "act_desc" ? "desc" : "asc"));
  const low = (r) => lowActivity(r.m, r.pts);
  const counts = { all: rows.length, staff: rows.filter((r) => r.m.rank !== "عضو").length, active: rows.filter((r) => r.pts !== null && !low(r) && needsActivity(r.m)).length, warn: rows.filter(low).length, fake: rows.filter((r) => r.m.fake).length, bad: rows.filter((r) => !validId(r.m.weid)).length };
  const ff = f === "bad" && !counts.bad ? "all" : f;
  const shown = ordered.filter((r) => (matchQ(r.m, q) || ff === "fake" && r.owner && matchQ(r.owner, q)) && (ff === "all" || ff === "staff" && r.m.rank !== "عضو" || ff === "active" && r.pts !== null && !low(r) && needsActivity(r.m) || ff === "warn" && low(r) || ff === "fake" && r.m.fake || ff === "bad" && !validId(r.m.weid)));
  const recorded = rows.filter((r) => r.pts !== null);
  const avg = recorded.length ? Math.round(recorded.reduce((s, r) => s + r.pts, 0) / recorded.length) : 0;
  const pw = addDays(wk, -7);
  const prevRec = db.members.map((m) => (db.activity[pw] || {})[m.id]).filter((v) => v !== void 0);
  const prevAvg = prevRec.length ? Math.round(prevRec.reduce((s, v) => s + v, 0) / prevRec.length) : null;
  const avgDelta = recorded.length && prevAvg !== null ? avg - prevAvg : null;
  const stealAll = stealAllMembers(db);
  const chestsWeek = db.chests.filter((c) => chestWeek(c) === wk).length;
  const clearDemo = () => {
    mutate.undoable((n) => {
      n.demo = false;
      n.members = n.members.filter((x) => x.leader);
      n.activity = {};
      n.stealing = {};
      n.chests = [];
      n.warnings = [];
      n.events = [];
      n.attendance = {};
      n.kicks = [];
    }, "مسح البيانات التجريبية");
    notify("تم مسح البيانات التجريبية، ابدأ بتسجيل الأعضاء");
  };
  const [askClear, setAskClear] = useState(false);
  const filter = key => { setQ(""); setF(key); };
  const metric = (icon, label, value, action) => h("button", { type: "button", onClick: action },
    h(Icon, { n: icon, size: 18 }), h("strong", null, h(AnimatedNum, { value })), h("span", null, label));
  const filters = [["all","الكل"], ["staff","الإدارة"], ["active","نشط"], ["warn","تحذير"], ["fake","وهمي"]];
  if (counts.bad) filters.push(["bad", "معرّف تالف"]);
  return h(React.Fragment, null,
    h("div",{className:"atlas-board"+(folded?" folded":"")},
    h("section", { className: "overview", "aria-label": "ملخص القبيلة" },
      h("div", { className:"week-summary" },
        h("div", { className: "overview-head" },
          h("div", null, h("h2", null, h("button",{type:"button",className:"fold-summary","aria-expanded":!folded,
            onClick:()=>{remember("summary-folded",!folded);fold(!folded);}},"ملخص الأسبوع",h(Icon,{n:"ChevronDown",size:18}))),
            h("div", { className:"period" }, h(Icon, { n:"CalendarDays", size:14 }), fmtShort(wk), " – ", fmtShort(addDays(wk,7)))),
          h("div", { className:"crest", "aria-hidden":true }, h("span", { dir:"ltr" }, "S O A"))),
        h(WeekTimer, { wk, onWeekChange:setWeek })),
      h("div", { className: "metrics" },
        metric("Users", "الأعضاء", counts.all, () => filter("all")),
        metric("Swords", "السرقات (كلي)", stealAll, () => go("steal")),
        metric("Package", "الصناديق", chestsWeek, () => go("chests")),
        metric("AlertTriangle", "تحت " + THRESHOLD, counts.warn, () => filter("warn")))),
    h(CommandCenter,{wk,rows,go,openMember})),
    h(Alerts, { go: key => key === "bad" ? filter("bad") : go(key) }),
    db.demo ? h("div", { className: "note gold" }, h(Icon, { n: "Info", size: 20 }), h("div", { style: { flex: 1 } }, "بيانات تجريبية للمعاينة. ", can.leader(me) ? "امسحها عند البدء بالبيانات الفعلية." : "يمسحها الرئيس عند البدء.", can.leader(me) ? h("div", { style: { marginTop: 8 } }, h(Btn, { className:"btn-sm", icon:"Trash2", onClick:()=>setAskClear(true) }, "مسح البيانات التجريبية"),
      askClear && h(Sheet, { title:"مسح البيانات التجريبية", onClose:()=>setAskClear(false) },
        h("p", null, "سيتم حذف البيانات التجريبية والإبقاء على حساب الرئيس."),
        h(Btn, {kind:"danger", icon:"Trash2", onClick:()=>{setAskClear(false);clearDemo();}}, "تأكيد المسح"))) : null)) : null,
    recorded.length ? h("div", { className: "sub avg-line" }, "متوسط النشاط هذا الأسبوع ", h("b", { className: "mono t-gold" }, nf(avg)),
      avgDelta !== null && avgDelta !== 0 ? h("span", { className: "delta " + (avgDelta > 0 ? "up" : "down") }, avgDelta > 0 ? `↑ +${nf(avgDelta)}` : `↓ ${nf(avgDelta)}`, " عن الأسبوع الماضي") : null) : null,
    rows.length ? (() => {
      const eligible = rows.filter((r) => needsActivity(r.m));
      const recEl = eligible.filter((r) => r.pts !== null).length;
      const pct = eligible.length ? Math.round((recEl / eligible.length) * 100) : 0;
      const exempt = rows.length - eligible.length;
      return h("div", { className: "week-progress", role: "progressbar", "aria-valuenow": pct, "aria-valuemin": 0, "aria-valuemax": 100, "aria-label": "نسبة تسجيل نشاط الأسبوع" },
        h("div", { className: "wp-meta" }, h("span", null, "تسجيل نشاط الأسبوع", exempt ? ` (${exempt} معفى/وهمي)` : ""), h("b", { className: "mono" }, `${pct}% · ${recEl}/${eligible.length}`)),
        h("div", { className: "wp-track" }, h("i", { style: { width: pct + "%" } })));
    })() : null,
    h("div", { className: "sticky-bar" },
      h("div", { className: "directory-actions" },
        h(SearchBox, { id: "member-search", value: q, onChange: setQ }),
        can.members(me) ? h(Btn, { kind: "gold", icon: "UserPlus", onClick: () => go("recruit"), "aria-label": "تسجيل عضو جديد" }, "إضافة") : null),
      h("div", { className: "chips", role: "group", "aria-label": "تصفية الأعضاء" },
        filters.map(([k,l]) => h("button", { type: "button", key: k, className: "chip" + (ff === k ? " on" : ""),
          "aria-pressed": ff === k, onClick: () => setF(k) }, l, h("b", null, counts[k]))))),
    h("div", { className: "roster-tools" },
      h("span", { role: "status" }, "النتائج ", shown.length, " / ", rows.length),
      h("label", { className: "sort-control" },
        h(Icon, { n: "ArrowUpDown", size: 16 }),
        h("select", { "aria-label": "ترتيب القائمة", value: sortBy, onChange: e => setSortBy(e.target.value) },
          h("option", { value: "rank" }, "حسب الرتبة"),
          h("option", { value: "act_desc" }, "الأكثر نشاطاً"),
          h("option", { value: "act_asc" }, "الأقل نشاطاً"))),
      h("button", { type: "button", className: "icon-btn density", "aria-label": "عرض مختصر",
        "aria-pressed": compact, onClick: () => setCompact(!compact) }, h(Icon, { n: compact ? "LayoutGrid" : "List" }))),
    shown.length ? h("div", { ref:roster, className: "roster-grid" + (compact ? " compact" : "") },
      shown.map((row, idx) => h(MemberCard, {
        key: row.m.id, row, low: low(row), onOpen: openMember,
        podium: sortBy === "act_desc" && ff === "all" && !q.trim() && row.pts !== null && idx < 3 ? idx + 1 : 0
      }))) :
      rows.length ? h("div", { className: "empty" },
        h(Icon, { n: "Search", size: 30 }), h("b", null, "لا نتائج مطابقة"),
        h(Btn, { icon: "RotateCcw", onClick: () => filter("all") }, "عرض الكل")) :
        h(Empty, { icon: "Users", title: "لا يوجد أعضاء بعد", text: can.members(me) ? "اضغط على إضافة لتسجيل أول عضو." : "" }));
}
function Stealing() {
  const { db, me, mutate, notify, drafts } = useApp();
  const edit = can.steal(me);
  const [q, setQ] = useState("");
  const [flt, setFlt] = useState("all");
  const [sortBy, setSortBy] = useState("desc");
  const [detail, setDetail] = useState(false);
  const members = db.members;
  const totals = useMemo(() => stealTotals(db.stealing), [db.stealing]);
  const baseTotals = useMemo(() => {
    const o = {};
    for (const m of members) {
      const v = totals.get(m.id) || 0;
      if (v > 0) o[m.id] = v;
    }
    return o;
  }, [members, totals]);
  const dr = useDraft(baseTotals, STEAL_TOTAL, "stealing");
  const stored = (id) => totals.get(id) || 0;
  const cnt = (id) => {
    const v = dr.val(id);
    if (v === "") return 0;
    const n = parseInt(v, 10);
    return Number.isFinite(n) ? n : 0;
  };
  const blankErrors = dr.dirty.filter((id) => dr.d[id] === "" && stored(id) > 0);
  const allTotal = members.reduce((s, m) => s + (dr.d[m.id] === "" ? stored(m.id) : cnt(m.id)), 0);
  const holders = members.filter((m) => (dr.d[m.id] === "" ? stored(m.id) : cnt(m.id)) > 0).length;
  const topRow = useMemo(() => {
    const ranked = members.map((m) => ({ m, v: dr.d[m.id] === "" ? stored(m.id) : cnt(m.id) }))
      .filter((x) => x.v > 0).sort((a, b) => b.v - a.v || rankIdx(a.m.rank) - rankIdx(b.m.rank));
    return ranked[0] || null;
  }, [members, totals, dr.d]);
  const legacyKeys = useMemo(() => stealLegacyKeys(db.stealing), [db.stealing]);
  const legacyPeriods = useMemo(() => legacyKeys.map((k) => {
    const isWeekly = k.startsWith(STEAL_W), d = isWeekly ? k.slice(2) : k;
    return { k, d, isWeekly, total: sumMembers(db, db.stealing[k]), label: isWeekly ? `أرشيف أسبوع ${fmtShort(d)}` : `إدخال قديم · ${fmtShort(k)}` };
  }).filter((x) => x.total > 0).sort((x, y) => y.d.localeCompare(x.d)), [legacyKeys, db.stealing, members]);
  const shown = members.filter((m) => {
    if (!matchQ(m, q)) return false;
    const v = dr.d[m.id] === "" ? stored(m.id) : cnt(m.id);
    if (flt === "has") return v > 0;
    if (flt === "zero") return v === 0;
    return true;
  }).sort((a, b) => {
    const va = dr.d[a.id] === "" ? stored(a.id) : cnt(a.id);
    const vb = dr.d[b.id] === "" ? stored(b.id) : cnt(b.id);
    if (sortBy === "desc") return (vb - va) || rankIdx(a.rank) - rankIdx(b.rank) || a.name.localeCompare(b.name, "ar");
    if (sortBy === "asc") return (va - vb) || rankIdx(a.rank) - rankIdx(b.rank) || a.name.localeCompare(b.name, "ar");
    return rankIdx(a.rank) - rankIdx(b.rank) || a.name.localeCompare(b.name, "ar");
  });
  const save = () => {
    if (blankErrors.length) {
      notify("أدخل 0 لتصفير رصيد العضو بدل ترك الخانة فارغة", "warn");
      return;
    }
    const dirtyIds = dr.dirty;
    if (!dirtyIds.length) return;
    mutate((n) => {
      dirtyIds.forEach((id) => {
        const next = Math.max(0, Math.min(9999, parseInt(dr.d[id], 10) || 0));
        setStealTotal(n, id, next);
      });
      stealPurge(n);
    }, `تحديث السرقات التراكمية (${dirtyIds.length} عضو · الإجمالي ${allTotal})`);
    dr.reset();
    notify("تم حفظ السرقات");
  };
  const consolidateLegacy = () => {
    mutate((n) => {
      const merged = stealTotals(n.stealing);
      const ids = new Set(n.members.map((x) => x.id));
      const next = {};
      for (const [id, v] of merged) if (ids.has(id) && v > 0) next[id] = v;
      n.stealing = Object.keys(next).length ? { [STEAL_TOTAL]: next } : {};
    }, `دمج الأرشيف القديم للسرقات في الرصيد التراكمي (الإجمالي ${allTotal})`);
    for (const k of drafts.current.keys()) {
      if (k.startsWith("stealing:")) drafts.current.delete(k);
    }
    dr.reset();
    setDetail(false);
    notify("تم دمج الأرشيف القديم في الرصيد التراكمي");
  };
  const resetAll = () => {
    const was = members.reduce((s, m) => s + stored(m.id), 0);
    mutate.undoable((n) => {
      n.stealing = {};
    }, `تصفير كل السرقات التراكمية (كان ${was})`);
    for (const k of drafts.current.keys()) {
      if (k.startsWith("stealing:")) drafts.current.delete(k);
    }
    dr.reset();
    notify("صُفّرت كل السرقات");
  };
  const iso = (s) => "\u2066" + String(s) + "\u2069";
  const stealSummaryText = () => {
    const ranked = members.map((m) => ({ m, v: dr.d[m.id] === "" ? stored(m.id) : cnt(m.id) }))
      .filter((x) => x.v > 0).sort((a, b) => b.v - a.v || rankIdx(a.m.rank) - rankIdx(b.m.rank));
    const lines = [
      `\u200F🗡️ إجمالي السرقات (تراكمي): ${iso(nf(allTotal))}`,
      `\u200F👥 أعضاء لديهم رصيد: ${iso(holders + "/" + members.length)}`
    ];
    if (ranked.length) {
      lines.push("", "الأعلى رصيداً:");
      ranked.slice(0, 10).forEach((x, i) => lines.push(`\u200F${i + 1}. ${iso(x.m.name)} — ${iso(nf(x.v))}`));
    }
    return lines.join("\n");
  };
  const zeroCount = members.length - holders;
  const filterChip = (k, label, n) => h("button", {
    type: "button", key: k, className: "chip" + (flt === k ? " on" : ""),
    "aria-pressed": flt === k, onClick: () => setFlt(k)
  }, label, h("b", null, n));
  return h(React.Fragment, null,
    h("div", { className: "hero-total" },
      h("span", { className: "sub" }, "الرصيد الكلي للسرقات · تراكمي لا يُصفَّر"),
      h("span", { className: "big" }, h(AnimatedNum, { value: allTotal })),
      h("div", { className: "hero-sub hero-sub-3" },
        h("div", null, h("small", null, "لديهم رصيد"), h("strong", null, h(AnimatedNum, { value: holders }), h("span", { className: "t-mute", style: { fontSize: 13 } }, "/", members.length))),
        h("div", null, h("small", null, "الأعلى سرقات"), h("strong", { className: "hero-top-name" }, topRow ? h("span", { className: "hero-top-val" }, h("bdi", null, topRow.m.name), h("span", { className: "mono t-gold" }, nf(topRow.v))) : "—"))),
      h("div", { className: "hero-actions" },
        h(Btn, { className: "btn-sm", icon: "Copy", onClick: () => copyText(stealSummaryText(), notify) }, "نسخ"),
        h(Btn, { className: "btn-sm", icon: "Share2", onClick: () => window.open("https://wa.me/?text=" + encodeURIComponent(stealSummaryText()), "_blank", "noopener") }, "واتساب"),
        legacyPeriods.length > 0 ? h(Btn, { className: "btn-sm", icon: "List", onClick: () => setDetail(true) }, "الأرشيف") : null)),
    !edit ? h("div", { className: "note" }, h(Icon, { n: "Lock", size: 18 }), "العرض فقط. يلزم إذن السرقات لتعديل الرصيد.") : null,
    edit ? h(OptionsPopup, { title: "خيارات السرقات", icon: "RotateCcw" }, close => h(React.Fragment, null,
      legacyPeriods.length > 0 && h(Btn, { icon: "Save", onClick: () => { consolidateLegacy(); close(); } }, `دمج الأرشيف القديم (${legacyPeriods.length}) في الرصيد الموحّد`),
      h(ConfirmBtn, { icon: "RotateCcw", label: "تصفير الكل", onConfirm: () => { resetAll(); close(); } }))) : null,
    h("div", { className: "sticky-bar" },
      h(SearchBox, { id: "steal-search", value: q, onChange: setQ }),
      h("div", { className: "chips-row" },
        h("div", { className: "chips", role: "group", "aria-label": "تصفية السرقات" },
          filterChip("all", "الكل", members.length),
          filterChip("has", "لديهم رصيد", holders),
          filterChip("zero", "صفر", zeroCount)),
        h("label", { className: "sort-control" },
          h(Icon, { n: "ArrowUpDown", size: 16 }),
          h("select", { "aria-label": "ترتيب السرقات", value: sortBy, onChange: e => setSortBy(e.target.value) },
            h("option", { value: "desc" }, "الأعلى سرقات"),
            h("option", { value: "rank" }, "حسب الرتبة"),
            h("option", { value: "asc" }, "الأقل سرقات"))))),
    blankErrors.length > 0 && h("div", { className: "status-line bad", role: "alert" },
      h(Icon, { n: "AlertTriangle", size: 16 }),
      "هناك خانة فارغة لعضو لديه رصيد سابق. أدخل 0 للتصفير أو أعد القيمة قبل الحفظ."),
    members.length === 0 ? h(Empty, { icon: "Swords", title: "لا يوجد أعضاء", text: "سجّل الأعضاء أولاً ليظهروا هنا." }) :
    !shown.length ? h(Empty, { icon: "Search", title: "لا نتائج مطابقة" }) :
    h("div", { className: "card card-flush divide" }, shown.map((m) => {
      const base = stored(m.id);
      const isBlank = dr.d[m.id] === "";
      const val = isBlank ? 0 : cnt(m.id);
      const isDirty = dr.dirty.includes(m.id);
      const diff = val - base;
      const setVal = (next) => dr.set(m.id, String(Math.max(0, Math.min(9999, next))));
      return h("div", { key: m.id, className: "list-row steal-row" + (isDirty ? " dirty" : "") },
        h(MemberSeal, { m }),
        h("div", { className: "lr-main" },
          h("div", { className: "lr-name" }, h("bdi", null, m.name)),
          h("div", { className: "lr-sub" }, m.rank,
            isDirty && !isBlank && diff !== 0 ? h("span", { className: diff > 0 ? "t-ok" : "t-danger" }, ` · ${nf(base)} ← ${nf(val)} (${diff > 0 ? "+" : ""}${nf(diff)})`) :
            isBlank && base > 0 ? h("span", { className: "t-danger" }, ` · كان ${nf(base)}`) : null)),
        edit ? h("div", { className: "gacha-ctrl" },
          h("div", { className: "stepper" },
            h("button", { type: "button", className: "step", disabled: val <= 0, "aria-label": `إنقاص ${m.name}`, onClick: () => { haptic(10); setVal(val - 1); } }, h(Icon, { n: "Minus", size: 18 })),
            h("input", { id: `st-${m.id}`, inputMode: "numeric", "aria-label": `سرقات ${m.name}`, placeholder: "0", onFocus: e => e.target.select(), value: dr.val(m.id), onChange: (e) => dr.set(m.id, digitsOnly(e.target.value).slice(0, 4)) }),
            h("button", { type: "button", className: "step plus", disabled: val >= 9999, "aria-label": `زيادة ${m.name}`, onClick: () => { haptic(12); setVal(val + 1); } }, h(Icon, { n: "Plus", size: 18 }))),
          h("button", { type: "button", className: "gacha-fill", disabled: val >= 9999, "aria-label": `زيادة 2 لـ ${m.name}`, onClick: () => { haptic(16); setVal(val + 2); } }, "+2")) :
        h("strong", { className: "mono t-gold steal-val" }, nf(val)));
    })),
    h(SaveBar, { count: dr.dirty.length, onSave: save, onCancel: dr.reset, label: "حفظ السرقات" }),
    detail ? h(Sheet, { title: "أرشيف السرقات القديم", onClose: () => setDetail(false) },
      h("div", { className: "form" },
        h("div", { className: "note" }, h(Icon, { n: "Info", size: 20 }),
          h("div", null, "السرقات صارت تراكمية بالكامل. هذه السجلات القديمة مدمجة تلقائياً داخل الرصيد الكلي لكل عضو.")),
        h("div", { className: "card card-flush divide" }, legacyPeriods.map((p) =>
          h("div", { key: p.k, className: "list-row" },
            h("div", { className: "lr-main" },
              h("div", { className: "lr-name" }, p.label),
              h("div", { className: "lr-sub" }, p.isWeekly ? "سجل أسبوعي سابق" : "إدخال يومي سابق")),
            h("strong", { className: "mono t-gold" }, nf(p.total))))),
        edit ? h(Btn, { kind: "gold", icon: "Save", className: "btn-block", onClick: consolidateLegacy }, "دمج كل الأرشيف في الرصيد الموحّد") : null)) : null);
}
// Free opt-in turn schedule. Only the initial order is shuffled.
const ROTATION_TARGET = 1500;
function shuffleTurns(ids) {
  const order = ids.slice();
  const random = new Uint32Array(1);
  for (let size = order.length; size > 1; size--) {
    const limit = Math.floor(2 ** 32 / size) * size;
    do { crypto.getRandomValues(random); } while (random[0] >= limit);
    const j = random[0] % size;
    [order[size - 1], order[j]] = [order[j], order[size - 1]];
  }
  return order;
}
function arrangeTurns(ids, pins) {
  const fixed = new Set(pins.map(p => p.id));
  const places = new Map(pins.map(p => [p.place, p.id]));
  if (fixed.size !== pins.length || places.size !== pins.length ||
      pins.some(p => !ids.includes(p.id) || !Number.isInteger(p.place) || p.place < 1 || p.place > ids.length)) return null;
  const random = shuffleTurns(ids.filter(id => !fixed.has(id)));
  return ids.map((_, i) => places.get(i + 1) ?? random.pop());
}
function resetRotation(db, previous, id) {
  const r = db.rotation;
  if (!r?.queue?.length || r.id !== previous.id || r.week !== previous.week ||
      JSON.stringify(r.queue) !== JSON.stringify(previous.queue)) return null;
  return { id, queue: [], history: r.history || [] };
}
function appendTurn(db, cycle, id, week) {
  const r = db.rotation;
  if (!r?.queue?.length || r.id !== cycle || r.order.includes(id) || r.queue.includes(id) ||
      !db.members.some(m => m.id === id)) return null;
  return { ...r, queue: [...r.queue, id], order: [...r.order, id],
    additions: [...(r.additions || []), { id, week }] };
}
function startRotation(db, order, week, id) {
  const old = db.rotation || {};
  const known = new Set(db.members.map(m => m.id));
  if (old.queue?.length || order.length < 2 || new Set(order).size !== order.length ||
      order.some(mid => !known.has(mid))) return null;
  return { id, start: week, week, order, queue: order, history: old.history || [],
    ...(old.share && old.waiting ? {share:old.share} : {}) };
}
function turnPoints(db, week, id) {
  const value = db.activity?.[week]?.[id];
  if (value == null || value === "") return null;
  return Number.isFinite(Number(value)) ? Number(value) : null;
}
function advanceRotation(db, current) {
  const prior = db.rotation;
  if (!prior?.queue?.length) return null;
  const members = new Map(db.members.map(m => [m.id, m]));
  const joined = new Map((prior.additions || []).map(a => [a.id, a.week]));
  let queue = prior.queue.filter(id => members.has(id));
  const history = [...prior.history];
  let week = prior.week;
  while (queue.length && week < current) {
    const points = id => turnPoints(db, week, id);
    const later = queue.filter(id => joined.get(id) > week);
    if (queue.some(id => !later.includes(id) && points(id) === null)) break;
    queue = queue.filter(id => !later.includes(id));
    if (!queue.length) {
      queue = later;
      week = addDays(week, 7);
      continue;
    }
    // Walk backwards so a run of missed targets moves down by one place each.
    const moved = [];
    for (let i = queue.length - 2; i >= 0; i--) {
      if (points(queue[i]) < ROTATION_TARGET && points(queue[i+1]) >= ROTATION_TARGET) {
        moved.push(queue[i]);
        [queue[i], queue[i+1]] = [queue[i+1], queue[i]];
      }
    }
    const first = points(queue[0]) >= ROTATION_TARGET ? members.get(queue.shift()) : null;
    history.unshift({ week, cycle: prior.id, moved, member: first ?
      { id: first.id, name: first.name, weid: first.weid, points: points(first.id) } : null });
    queue.push(...later);
    week = addDays(week, 7);
  }
  if (week === prior.week && queue.length === prior.queue.length) return null;
  return { ...prior, week, queue, history: history.slice(0, 104) };
}
function rotationChange(db, me, rotation, text) {
  if (!rotation || !can.chests(me)) return null;
  const entry = { id: uid(), ts: Date.now(), by: me.name, role: me.role, text };
  return { rotation, audit: [entry, ...(db.audit || [])].slice(0, 300) };
}
function useRotationSync(db, me, online, notify) {
  const pending = useRef(false);
  const current = currentWeekKey();
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    const old = db.rotation;
    if (!online || !can.leader(me) || !old?.pins || !old.id) return;
    window.FB.changeRotation(snapshot => {
      if (snapshot.rotation?.id !== old.id || !snapshot.rotation.pins) return null;
      const {pins, ...rotation} = snapshot.rotation;
      const audit = (snapshot.audit || []).map(e => e.text?.startsWith("بدء دورة · ") ?
        {...e,text:e.text.split(" مشارك")[0] + " مشارك"} : e);
      return {rotation, audit};
    }, old.pins).catch(error => notify(window.FB.errMsg(error), "warn"));
  }, [online, me?.role, db.rotation?.id, !!db.rotation?.pins]);
  useEffect(() => {
    if (!online || pending.current || !can.chests(me) || !advanceRotation(db, current)) return;
    pending.current = true;
    window.FB.changeRotation(snapshot => rotationChange(snapshot, me,
      advanceRotation(snapshot, current), "تحديث ترتيب الأدوار حسب النشاط الأسبوعي"))
      .catch(error => {
        notify(window.FB.errMsg(error), "warn");
        setTimeout(() => setRetry(v => v + 1), 60000);
      }).finally(() => { pending.current = false; });
  }, [db, me, online, current, retry]);
}

function TurnWheel({ members }) {
  const count = members.length;
  const sections = Math.max(2, count);
  const step = 360 / sections;
  const slice = "M100 100 L100 4 A96 96 0 0 1 " +
    (100 + 96 * Math.sin(step * Math.PI / 180)) + " " + (100 - 96 * Math.cos(step * Math.PI / 180)) + " Z";
  return h("div", { className: "turn-wheel", "aria-hidden": true },
    h("svg", { viewBox: "0 0 200 200" },
      Array.from({ length: sections }, (_, i) => h("g", { key: i, transform: "rotate(" + (step * i) + " 100 100)" },
        h("path", { d: slice, transform: "rotate(" + (-step / 2) + " 100 100)",
          fill: ["#604293","#315571","#9b7342","#343254"][i % 4], stroke: "#171321", strokeWidth: .8 }),
        count <= 18 && members[i] && h("text", { x:100, y:31, textAnchor:"middle", fill:"#fff", fontSize:13 },
          initial(members[i].name))))),
    h("span", { className: "turn-hub" }, count));
}

function MemberPicker({ members, value, onChange, disabled, id, title }) {
  const [term, setTerm] = useState("");
  const [open, setOpen] = useState(false);
  const chosen = members.find(m=>m.id===value);
  const close = () => { setOpen(false); setTerm(""); };
  const choose = m => { onChange(m.id); close(); };
  const exact = m => norm(m.weid).toLowerCase() === searchKey(term);
  const results = open ? members.filter(m=>matchQ(m,term)).sort((a,b)=>
    Number(exact(b))-Number(exact(a)) || a.name.localeCompare(b.name,"ar")) : [];
  const label = m => h("span",{className:"pick-label"},
    h("bdi",null,m.name), h("small",{dir:"ltr"},"ID · ",m.weid));
  return h(React.Fragment,null,
    h("button",{type:"button",className:"pick-choice",disabled:disabled || !members.length,
      "aria-haspopup":"dialog",onClick:()=>setOpen(true)},
      h(Icon,{n:"Search",size:18}), chosen ? label(chosen) : title,
      chosen && h("span",{className:"t-gold"},"تغيير")),
    open && h(Sheet,{title,onClose:close},
      h("div",{className:"search",onKeyDown:e=>{
        if(e.key==="Enter" && !e.nativeEvent.isComposing && e.target.tagName==="INPUT" && results.length &&
          (results.length===1 || exact(results[0]))) { e.preventDefault(); choose(results[0]); }
      }}, h(Icon,{n:"Search",size:19}),
        h("input",{id,type:"search",autoComplete:"off",dir:"auto",placeholder:"ابحث بالاسم أو المعرّف",
          "aria-label":"بحث عن عضو بالاسم أو ID",value:term,onChange:e=>setTerm(e.target.value)})),
      h("div",{className:"pick-list",key:term},
        h("small",{className:"sub",role:"status"},results.length ? "نتائج البحث · "+results.length : "لا يوجد عضو مطابق"),
        results.map(m=>h("button",{type:"button",key:m.id,disabled,className:"pick-item",onClick:()=>choose(m)},
          label(m),h(Icon,{n:"Plus",size:18}))))));
}

function RotationPanel() {
  const { db, me, notify, offerUndo } = useApp();
  const [picked, setPicked] = useState([]);
  const [pins, setPins] = useState([]);
  const [secret, setSecret] = useState(null);
  const leader = can.leader(me);
  const [candidate, setCandidate] = useState("");
  const [place, setPlace] = useState("");
  const [query, setQuery] = useState("");
  const [busy, setBusy] = useState(false);
  const [spin, setSpin] = useState(false);
  const timer = useRef(null);
  const panel = useRef(null);
  const r = db.rotation || {};
  const active = !!r.queue?.length;
  const allowed = can.chests(me);
  const byId = new Map(db.members.map(m => [m.id, m]));
  const remaining = (r.queue || []).map(id => byId.get(id)).filter(Boolean);
  const selected = picked.filter(id => byId.has(id));
  const visible = (active ? remaining : db.members).filter(m => matchQ(m, query));
  const allVisible = visible.length > 0 && visible.every(m => selected.includes(m.id));
  const later = new Set((r.additions || []).filter(a => a.week > r.week).map(a => a.id));
  const missing = remaining.filter(m => !later.has(m.id) && turnPoints(db, r.week, m.id) === null);
  const slots = !leader ? [] : active ? (secret?.id === r.id ? secret.pins : []) : pins;
  useEffect(() => {
    if (leader && active && r.id && window.FB.watchPriority)
      return window.FB.watchPriority(r.id, pins => setSecret({id:r.id,pins}),
        error => notify(window.FB.errMsg(error), "warn"));
  }, [r.id, active, leader]);
  const shareUrl = r.share ? new URL("turns.html#" + r.share, location.href).href : "";
  const share = async () => {
    if (!leader || busy) return;
    const token = Array.from(crypto.getRandomValues(new Uint8Array(24)), b => b.toString(16).padStart(2,"0")).join("");
    setBusy(true);
    try {
      const ok = await window.FB.changeRotation(snapshot => {
        const old = snapshot.rotation || {};
        if (old.id !== r.id || old.share !== r.share) return null;
        const rotation = {...old};
        if (r.share) { delete rotation.share; delete rotation.waiting; }
        else {
          if (!old.queue?.length) rotation.waiting = true;
          rotation.share = token;
        }
        return rotationChange(snapshot, me, rotation, r.share ? "إيقاف رابط المتابعة" : "فتح رابط متابعة الأدوار");
      });
      if (!ok) notify("تغيّرت الدورة. راجع الرابط.", "warn");
    } catch (error) { notify(window.FB.errMsg(error), "warn"); }
    finally { setBusy(false); }
  };
  const available = db.members.filter(m => active ? !r.order.includes(m.id) :
    selected.includes(m.id) && !pins.some(p => p.id === m.id));
  const invalid = pins.some(p => p.place > selected.length || !selected.includes(p.id));
  const overdue = active && r.week < currentWeekKey();
  const history = r.history || [];
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (spin) panel.current.scrollIntoView({ block: "start", behavior:"instant" });
  }, [spin]);
  useEffect(() => { setQuery(""); setPicked([]); setPins([]); setCandidate(""); setPlace(""); }, [r.id, active]);
  const choose = ids => {
    setPicked(ids);
    setPins(pins.filter(p => ids.includes(p.id)));
    setPlace("");
    if (!ids.includes(candidate)) setCandidate("");
  };
  const manage = async reset => {
    const member = available.find(m => m.id === candidate);
    if (!allowed || busy || !active || (!reset && !member)) return;
    const id = uid();
    setBusy(true);
    try {
      let recovery;
      const ok = await window.FB.changeRotation(snapshot => {
        const next=reset ? resetRotation(snapshot,r,id) : appendTurn(snapshot,r.id,member.id,currentWeekKey());
        if (reset && next) {
          const rotation={...snapshot.rotation};
          delete rotation.share;
          delete rotation.pins;
          recovery=[{rotation},{rotation:next}];
        }
        return rotationChange(snapshot,me,next,reset ? "إلغاء ترتيب الدورة والعودة إلى التسجيل" : "إضافة في آخر الصف · "+member.name+" · "+member.weid);
      });
      if(ok && recovery) offerUndo(...recovery,"تصفير الأدوار دون إعادة الرابط");
      if (!ok) return notify("تغيّر الترتيب، راجع القائمة وحاول مجدداً", "warn");
      setCandidate("");
      setQuery("");
      notify(reset ? "تم فتح التسجيل من جديد" : "تمت إضافة " + member.name + " في آخر الصف");
    } catch (error) { notify(window.FB.errMsg(error), "warn"); }
    finally { setBusy(false); }
  };
  const toggleAll = () => {
    const ids = new Set(visible.map(m => m.id));
    choose(allVisible ? selected.filter(id => !ids.has(id)) : [...new Set([...selected, ...ids])]);
  };
  const start = async () => {
    if (!allowed || active || busy || spin || selected.length < 2 || (pins.length && !leader)) return;
    const order = arrangeTurns(selected, pins);
    if (!order) return;
    const cycle = uid();
    setBusy(true);
    try {
      const ok = await window.FB.changeRotation(snapshot => {
        if (snapshot.rotation?.id !== r.id) return null;
        return rotationChange(snapshot, me, startRotation(snapshot, order, currentWeekKey(), cycle),
          "بدء دورة · " + order.length + " مشارك");
      }, pins);
      if (!ok) {
        setSpin(false);
        notify("تغيّرت القائمة أو بدأت الدورة على جهاز آخر", "warn");
        return;
      }
      setSpin(true);
      timer.current = setTimeout(() => setSpin(false), 12000);
    } catch (error) {
      setSpin(false);
      notify(window.FB.errMsg(error), "warn");
    } finally { setBusy(false); }
  };
  const participant = m => {
    const checked = selected.includes(m.id);
    const pts = turnPoints(db, r.week, m.id);
    const props = active ? {} : { type: "button", "aria-pressed": checked,
      onClick: () => choose(checked ? selected.filter(id => id !== m.id) : [...selected, m.id]) };
    return h(active ? "div" : "button", { ...props, key: m.id, className: "turn-row" },
      active ? h("b", { className: "turn-index" }, remaining.indexOf(m)+1) :
        h("span", { className: "turn-check" }, checked && h(Icon, { n:"Check", size:16 })),
      h("span", { className: "lr-main" }, h("bdi", { className: "lr-name" }, m.name),
        h("span", { className: "lr-sub mono" }, m.weid)),
      active && h("span", { className: pts === null ? "sub" : pts >= ROTATION_TARGET ? "t-ok" : "t-gold" },
        later.has(m.id) ? "يبدأ لاحقاً" : pts === null ? "غير مسجّل" : nf(pts) + " / 1,500"));
  };
  const last = history[0];
  return h("div", { className: "turn-panel", ref: panel },
    h("section", { className: "turn-intro" + (spin ? " turn-live" : "") },
      h("div", { className:"turn-copy" },
        h("h2", null, "ترتيب الأدوار"),
        h("p", null, "لكل عضو دور واحد. تُحدَّد مقاعد الأولوية قبل البدء ويُرتَّب باقي المشاركين عشوائياً."),
        h("p", null, "كل سبت 21:00 بتوقيت المغرب، من لم يبلغ 1,500 نقطة يتراجع مرتبة إذا وُجد مؤهّل بعده. يأخذ أول مؤهّل دور الأسبوع.")),
      spin ? h("div", {className:"turn-stage", "aria-hidden":true},
        h("div",{className:"view-clock"},h("b",null,remaining.length),
          [3,2,1].map((n,i)=>h("i",{className:"roll-digit",key:n,style:{"--beat":i}},n))),
        h("span",{className:"roll-sparks"}),h("span",{className:"roll-gem"})) :
        active ? h("div", { className: "turn-count" }, h("b", null, remaining.length), "في الانتظار") :
        h(TurnWheel, { members: selected.filter(id => !pins.some(p => p.id === id)).map(id => byId.get(id)) })),
    spin ? h("div",{className:"turn-show"},
      h("div",{className:"show-caption",role:"status"},"عرض ترتيب المشاركين"),
      h("div",{className:"show-first"},h("small",null,"أول الصف"),h("bdi",null,remaining[0]?.name)),
      h("div",{className:"show-progress"})) :
    h(React.Fragment, null,
      last && h("section", { className:"card" }, h("div", { className:"sub" }, "آخر دور · أسبوع ", fmtFull(last.week)),
        h("strong", { className:"t-gold" }, last.member ? last.member.name + " · " + last.member.weid : "لم يتأهل أحد")),
      active && h("div", { className:"turn-info" },
        h("h3", { className:"h-sec" }, "أسبوع ", fmtShort(r.week), " – ", fmtShort(addDays(r.week, 7))),
        h("p", { className:"sub" }, "الأول في الترتيب الحالي · ", remaining[0]?.name || "—", " · ", remaining[0]?.weid),
        overdue && h("div", { className:"note" }, missing.length ?
          "في انتظار تسجيل نشاط " + missing.length + " من المشاركين. سجّل 0 لمن لم ينشط." : "بانتظار مزامنة مسؤول الصناديق")),
      leader && h("section", { className:"card turn-admin" },
        h("strong", null, "متابعة الأعضاء · للقراءة فقط"),
        h("small", {className:"sub"}, "أي شخص يملك الرابط يرى الأسماء والأدوار وآخر 3 أرقام للتمييز بين الأسماء المتطابقة. يُغلق الرابط عند إعادة الضبط."),
        r.share && !active && !r.waiting && h("small", null, "انتهت الدورة. أوقف الرابط وأنشئ رابطاً جديداً للدورة القادمة."),
        shareUrl && h("input", {className:"input", dir:"ltr", readOnly:true, value:shareUrl,
          "aria-label":"رابط المتابعة", onFocus:e=>e.target.select()}),
        shareUrl && h(Btn, {kind:"gold", onClick:()=>copyText(shareUrl,notify)}, "نسخ رابط المتابعة"),
        h(Btn, {className:"turn-share", disabled:busy, onClick:share}, shareUrl ? "إيقاف الرابط" : "إنشاء رابط المتابعة")),
      allowed && (active || (leader && selected.length >= 2)) && h("section", { className:"card turn-admin" },
        h("strong", null, active ? "إدارة الدورة" : "مقاعد الأولوية · اختياري"),
        !active && h("small", { className:"sub" }, "اختر عضواً ورقم دوره ثم اضغط تثبيت. الأولوية تخص الترتيب الأول فقط."),
        available.length > 0 && h("div", { className:"turn-edit" },
          h(MemberPicker, {id:"turn-member", title:"اختيار عضو", members:available, value:candidate, onChange:setCandidate, disabled:busy}),
          !active && h("select", { className:"input", id:"turn-place", "aria-label":"رقم الدور", value:place,
            onChange:e => setPlace(e.target.value) }, h("option", {value:""}, "الدور"),
            selected.map((_,i) => h("option", {key:i,value:i+1,disabled:pins.some(p=>p.place===i+1)}, i+1))),
          h(Btn, { className:"turn-apply", disabled:busy || !available.some(m=>m.id===candidate) || (!active && !place),
            onClick:() => {
              if (active) return manage(false);
              setPins([...pins,{id:candidate,place:Number(place)}].sort((a,b)=>a.place-b.place));
              setCandidate(""); setPlace("");
            } }, active ? "إضافة في آخر الصف" : "تثبيت")),
        active && h("small", { className:"sub" }, "إعادة الضبط تلغي الصف الحالي وتفتح التسجيل من جديد. يبقى سجل الأدوار السابقة والنشاط محفوظين."),
        active && h(ConfirmBtn, { key:JSON.stringify([r.week,r.queue]), className:"turn-reset", disabled:busy,
          label:"إعادة ضبط الدورة", onConfirm:()=>manage(true) })),
      slots.length > 0 && h("section", { className:"card turn-admin" },
        h("strong", null, "مقاعد الأولوية عند البداية"),
        slots.map(p => h("div", { key:p.id, className:"turn-slot" },
          h("b", {className:"t-gold"}, p.place),
          h("bdi", null, byId.get(p.id)?.name || "عضو سابق", " · ", byId.get(p.id)?.weid),
          !active && allowed && h(Btn, {onClick:()=>setPins(pins.filter(s=>s.id!==p.id))}, "إلغاء"))),
        !active && invalid && h("small", {role:"alert"}, "راجع المقاعد أو أضف مشاركين لتصحيح أرقام الأدوار.")),
      !active && !allowed ? h(Empty, { icon:"Users", title:"لا توجد دورة جارية" }) :
      h(React.Fragment, null,
        h("label", {className:"turn-search-title",htmlFor:"turn-search"},
          active ? "البحث في صف الانتظار" : "تسجيل المشاركين", h("span",null,visible.length)),
        h(SearchBox, { id:"turn-search", value:query, onChange:setQuery, placeholder:active ? "ابحث عن الدور بالاسم أو ID" : "ابحث بالاسم أو ID للتسجيل" }),
        !active && h("p", { className:"sub turn-hint" },
          selected.length < 2 ? "اختر مشاركين على الأقل بالاسم أو المعرّف." : "تأكّد من المشاركين قبل البدء. يبقى الترتيب محفوظاً حتى تنتهي الدورة."),
        !active && h("div", { className:"turn-controls" },
          h(Btn, { onClick:toggleAll, disabled:!visible.length }, allVisible ? "إلغاء تحديد الظاهر" : "تحديد الظاهر"),
          h(Btn, { kind:"gold", className:"turn-start", icon:"RotateCw", disabled:selected.length < 2 || busy || invalid, onClick:start }, busy ? "…" : "ROLL · ", selected.length)),
        h("div", { className:"turn-list card card-flush" }, visible.length ? visible.map(participant) :
          h(Empty, { icon:"Search", title:"لا نتائج مطابقة" }))),
      r.order?.length > 0 && h(OptionsPopup, { title:"ترتيب البداية والإضافات · " + fmtFull(r.start) },
        h("ol", null, r.order.map(id => h("li", { key:id }, byId.get(id)?.name || "عضو سابق", " · ", byId.get(id)?.weid,
          r.additions?.some(a=>a.id===id) && " · انضم لاحقاً")))),
      history.length > 0 && h(OptionsPopup, { title:"سجل الأدوار" },
        history.map(e => h("div", { key:e.week, className:"turn-record" },
          h("strong", null, fmtFull(e.week), " · ", e.member ? e.member.name + " · " + e.member.weid : "لا أحد"),
          e.moved.length > 0 && h("p", { className:"sub" }, "تأخر بمركز واحد: ", e.moved.map(id => byId.get(id)?.name || "عضو سابق").join("، ")))))));
}

function Chests() {
  const [view, setView] = useState("chests");
  const idx = view === "chests" ? 0 : view === "gacha" ? 1 : 2;
  return h(React.Fragment, null,
    h("div", { className: "seg turn-tabs", role: "group", "aria-label": "الصناديق والغاتشا والأدوار", style: { "--tab-idx": idx } },
      h("span", { className: "turn-pill", "aria-hidden": true }),
      h("button", { type: "button", className: view === "chests" ? "on" : "", "aria-pressed": view === "chests", onClick: () => setView("chests") },
        h(Icon, { n: "Package", size: 18 }), "الصناديق"),
      h("button", { type: "button", className: view === "gacha" ? "on" : "", "aria-pressed": view === "gacha", onClick: () => setView("gacha") },
        h(Icon, { n: "Gem", size: 18 }), "غاتشا"),
      h("button", { type: "button", className: view === "turns" ? "on" : "", "aria-pressed": view === "turns", onClick: () => setView("turns") },
        h(Icon, { n: "RotateCw", size: 18 }), "الأدوار · ROLL")),
    view === "turns" ? h(RotationPanel) : view === "gacha" ? h(GachaPanel) : h(ChestRecords));
}
function GachaPanel() {
  const { db, me, mutate, notify, drafts } = useApp();
  const edit = can.chests(me);
  const [wkSel, setWkSel] = useState(null);
  const [q, setQ] = useState("");
  const [flt, setFlt] = useState("all");
  const cw = currentWeekKey();
  const wk = wkSel || cw;
  const setWk = (k) => setWkSel(k >= cw ? null : k);
  const savedWeek = (db.gacha || {})[wk] || {};
  const dr = useDraft(savedWeek, wk, "gacha");
  const members = [...db.members].sort((a, b) => rankIdx(a.rank) - rankIdx(b.rank) || a.name.localeCompare(b.name, "ar"));
  const cnt = (id) => parseInt(dr.val(id), 10) || 0;
  const totalCards = members.reduce((s, m) => s + cnt(m.id), 0);
  const eligible = members.filter((m) => cnt(m.id) >= GACHA_TARGET);
  const inProgress = members.filter((m) => cnt(m.id) > 0 && cnt(m.id) < GACHA_TARGET);
  const none = members.filter((m) => cnt(m.id) === 0);
  const shown = members.filter((m) => {
    if (!matchQ(m, q)) return false;
    const c = cnt(m.id);
    if (flt === "eligible") return c >= GACHA_TARGET;
    if (flt === "progress") return c > 0 && c < GACHA_TARGET;
    if (flt === "none") return c === 0;
    return true;
  });
  const save = () => {
    mutate((n) => {
      if (!n.gacha) n.gacha = {};
      if (!n.gacha[wk]) n.gacha[wk] = {};
      dr.dirty.forEach((id) => {
        const v = Math.max(0, Math.min(999, parseInt(dr.d[id], 10) || 0));
        if (v > 0) n.gacha[wk][id] = v;
        else delete n.gacha[wk][id];
      });
      gachaPurge(n);
    }, `حفظ بطاقات غاتشا أسبوع ${fmtShort(wk)} (مؤهلون: ${eligible.length})`);
    dr.reset();
    notify("تم حفظ بطاقات غاتشا الأسبوع");
  };
  const resetWeek = () => {
    const was = Object.values(savedWeek).reduce((a, v) => a + (parseInt(v, 10) || 0), 0);
    mutate.undoable((n) => {
      if (n.gacha) delete n.gacha[wk];
    }, `تصفير بطاقات غاتشا أسبوع ${fmtShort(wk)} (كان ${was})`);
    drafts.current.delete("gacha:" + wk);
    dr.reset();
    notify("صُفّرت بطاقات غاتشا هذا الأسبوع");
  };
  const gachaSummaryText = () => {
    const lines = [
      `💎 غاتشا أسبوع ${fmtShort(wk)} – ${fmtShort(addDays(wk, 7))}`,
      `الشرط: ${GACHA_TARGET} كارت للصندوق النادر`,
      `المؤهلون (${eligible.length}):`,
      ...(eligible.length ? eligible.map((m) => `• ${m.name} (${cnt(m.id)}/${GACHA_TARGET})`) : ["• لا أحد بعد"])
    ];
    if (inProgress.length) {
      lines.push("", `قيد التقدم (${inProgress.length}):`);
      inProgress.forEach((m) => lines.push(`• ${m.name} (${cnt(m.id)}/${GACHA_TARGET})`));
    }
    return lines.join("\n");
  };
  const copySummary = () => copyText(gachaSummaryText(), notify);
  const filterChip = (k, label, count) => h("button", {
    type: "button", key: k, className: "chip" + (flt === k ? " on" : ""),
    "aria-pressed": flt === k, onClick: () => setFlt(k)
  }, label, h("b", null, count));
  return h(React.Fragment, null,
    h(WeekNav, { wk, setWk }),
    h("div", { className: "hero-total" },
      h("span", { className: "sub" }, wk === cw ? `مؤهلون للصندوق النادر (${GACHA_TARGET} كارت غاتشا)` : "مؤهلون في الأسبوع المحدد"),
      h("span", { className: "big gold-text" }, h(AnimatedNum, { value: eligible.length })),
      h("div", { className: "hero-sub" },
        h("div", null, h("small", null, "مجموع الكروت"), h("strong", null, h(AnimatedNum, { value: totalCards }))),
        h("div", null, h("small", null, "قيد التقدم"), h("strong", null, h(AnimatedNum, { value: inProgress.length })))),
      h("div", { className: "hero-actions" },
        h(Btn, { className: "btn-sm", icon: "Copy", onClick: copySummary }, "نسخ"),
        inProgress.length ? h(Btn, { className: "btn-sm", icon: "AlertTriangle", onClick: () => copyText(`💎 تذكير غاتشا (الشرط ${GACHA_TARGET} كارت للصندوق النادر):\n` + inProgress.map((m) => `• ${m.name} (${cnt(m.id)}/${GACHA_TARGET} · باقي ${GACHA_TARGET - cnt(m.id)})`).join("\n"), notify) }, "تذكير") : null,
        h(Btn, { className: "btn-sm", icon: "Share2", onClick: () => window.open("https://wa.me/?text=" + encodeURIComponent(gachaSummaryText()), "_blank", "noopener") }, "واتساب"))),
    !edit ? h("div", { className: "note" }, h(Icon, { n: "Lock", size: 18 }), "العرض فقط. يلزم إذن الصناديق لتعديل بطاقات الغاتشا.") : null,
    edit ? h(OptionsPopup, { title:"خيارات التصفير", icon:"RotateCcw" }, close =>
      h(ConfirmBtn, { icon:"RotateCcw", label:"تصفير غاتشا هذا الأسبوع", onConfirm:()=>{resetWeek(); close();} })) : null,
    h("div", { className: "sticky-bar" },
      h("div", { className: "chips", role: "group", "aria-label": "تصفية الغاتشا" },
        filterChip("all", "الكل", members.length),
        filterChip("eligible", "مؤهل (18+)", eligible.length),
        filterChip("progress", "قيد التقدم", inProgress.length),
        filterChip("none", "لم يشترِ", none.length)),
      h(SearchBox, { id: "gacha-search", value: q, onChange: setQ })),
    members.length === 0 ? h(Empty, { icon: "Gem", title: "لا يوجد أعضاء", text: "سجّل الأعضاء أولاً ليظهروا هنا." }) :
    !shown.length ? h(Empty, { icon: "Search", title: "لا نتائج مطابقة" }) :
    h("div", { className: "card card-flush divide" }, shown.map((m) => {
      const c = cnt(m.id);
      const ok = c >= GACHA_TARGET;
      const pct = Math.min(100, Math.round((c / GACHA_TARGET) * 100));
      const rem = Math.max(0, GACHA_TARGET - c);
      return h("div", { key: m.id, className: "list-row gacha-row" + (dr.dirty.includes(m.id) ? " dirty" : "") + (ok ? " gacha-ok" : "") },
        h("div", { className: "lr-main" },
          h("div", { className: "lr-name gacha-name" },
            h("bdi", null, m.name),
            ok ? h(Badge, { tone: "ok", icon: "Check" }, "مؤهل") : c > 0 ? h("small", { className: "gacha-rem" }, `باقي ${rem}`) : null),
          h("div", { className: "lr-sub" }, m.rank, " · ", h("span", { className: "mono" }, `${c}/${GACHA_TARGET}`)),
          h("div", { className: "gacha-bar", "aria-hidden": true }, h("i", { style: { width: pct + "%" } }))),
        edit ? h("div", { className: "gacha-ctrl" },
          h("div", { className: "stepper" },
            h("button", { type: "button", className: "step", disabled: !c, "aria-label": `إنقاص ${m.name}`, onClick: () => dr.set(m.id, String(Math.max(0, c - 1))) }, h(Icon, { n: "Minus", size: 18 })),
            h("input", { id: `gc-${m.id}`, inputMode: "numeric", "aria-label": `كروت غاتشا ${m.name}`, placeholder: "0", onFocus: (e) => e.target.select(), value: dr.val(m.id), onChange: (e) => dr.set(m.id, digitsOnly(e.target.value).slice(0, 3)) }),
            h("button", { type: "button", className: "step plus", disabled: c >= 999, "aria-label": `زيادة ${m.name}`, onClick: (e) => { const next = Math.min(999, c + 1); dr.set(m.id, String(next)); if (c < GACHA_TARGET && next >= GACHA_TARGET) { haptic([15, 35, 22]); burstParticles(e.currentTarget, "ok"); } else haptic(12); } }, h(Icon, { n: "Plus", size: 18 }))),
          !ok ? h("button", { type: "button", className: "gacha-fill", onClick: (e) => { dr.set(m.id, String(GACHA_TARGET)); haptic([15, 35, 22]); burstParticles(e.currentTarget, "ok"); }, "aria-label": `ضبط ${m.name} على ${GACHA_TARGET}` }, "18") : null) :
        h("strong", { className: "mono " + (ok ? "t-ok" : "t-gold"), style: { fontSize: 18 } }, `${c}/${GACHA_TARGET}`));
    })),
    h(SaveBar, { count: dr.dirty.length, onSave: save, onCancel: dr.reset, label: "حفظ الغاتشا" }));
}
function ChestRecords() {
  const { db, me, mutate, notify } = useApp();
  const edit = can.chests(me);
  const t = todayKey(), cw = currentWeekKey();
  const [wkSel, setWkSel] = useState(null);
  const wk = wkSel || cw;
  const [type, setType] = useState("normal");
  const [mids, setMids] = useState([]);
  const [note, setNote] = useState("");
  const [date, setDate] = useState(t);
  const [flt, setFlt] = useState("all");
  const [view, setView] = useState("week");
  const [open, setOpen] = useState(null);
  const setWk = (k) => {
    const nk = k >= cw ? null : k;
    setWkSel(nk);
    setDate(nk ? addDays(nk, 6) : t);
    setMids([]);
  };
  const weekChests = db.chests.filter((c) => chestWeek(c) === wk);
  const weekCounts = { normal: 0, advanced: 0, rare: 0 };
  weekChests.forEach((c) => {
    if (weekCounts[c.type] !== void 0) weekCounts[c.type]++;
  });
  const top = db.members.map((m) => ({ m, p: db.activity[wk] ? db.activity[wk][m.id] : void 0 })).filter((x) => x.p !== void 0).sort((a, b) => b.p - a.p).slice(0, 5);
  const gachaEligible = db.members.map((m) => ({ m, c: gachaCount(db, wk, m.id) })).filter((x) => x.c >= GACHA_TARGET).sort((a, b) => b.c - a.c);
  const sorted = [...db.members].sort((a, b) => a.name.localeCompare(b.name, "ar"));
  const toggleM = (id) => setMids((p) => p.includes(id) ? p.filter((x) => x !== id) : [...p, id]);
  const give = (e) => {
    const ms = mids.map((id) => db.members.find((x) => x.id === id)).filter(Boolean);
    if (!ms.length) return;
    const names = ms.map((x) => x.name).join("، ");
    mutate((n) => {
      n.chests.unshift({ id: uid(), type, memberId: ms[0].id, memberName: names, memberIds: ms.map((x) => x.id), week: wk, date, note: note.trim(), by: me.name });
    }, `تسليم صندوق ${TIERS[type].label} إلى ${names}`);
    notify(`سُلّم صندوق ${TIERS[type].label} إلى ${names}`);
    if (type === "rare") { haptic([18, 40, 26]); burstParticles(e && e.currentTarget, "rare"); }
    else haptic(14);
    setNote("");
    setMids([]);
  };
  const pool = view === "all" ? db.chests : weekChests;
  const list = pool.filter((c) => flt === "all" || c.type === flt).sort((a, b) => chestWeek(b).localeCompare(chestWeek(a)) || b.date.localeCompare(a.date));
  const groups = [];
  list.forEach((c) => {
    const w = chestWeek(c);
    let g = groups.find((x) => x.w === w);
    if (!g) { g = { w, items: [] }; groups.push(g); }
    g.items.push(c);
  });
  const idsOf = (c) => c.memberIds && c.memberIds.length ? c.memberIds : [c.memberId];
  const winnersOf = (c) => {
    const cwk = chestWeek(c), ids = idsOf(c);
    return ids.map((id) => {
      const m = db.members.find((x) => x.id === id), raw = (db.activity[cwk] || {})[id], n = parseInt(raw, 10);
      return { id, name: m ? m.name : ids.length === 1 ? c.memberName : "عضو محذوف", rank: m ? m.rank : "", p: raw === void 0 || raw === "" || isNaN(n) ? null : n };
    }).sort((x, y) => (y.p === null ? -1 : y.p) - (x.p === null ? -1 : x.p) || rankIdx(x.rank) - rankIdx(y.rank) || x.name.localeCompare(y.name, "ar"));
  };
  const openC = open ? db.chests.find((c) => c.id === open) : null;
  const moveChest = (c, delta) => {
    const to = addDays(chestWeek(c), delta * 7);
    mutate((n) => {
      const x = n.chests.find((y) => y.id === c.id);
      if (x) x.week = to;
    }, `نقل صندوق ${TIERS[c.type].label} إلى أسبوع ${fmtShort(to)}`);
    notify("نُقل الصندوق");
    setOpen(null);
  };
  const moveAllPrev = () => {
    const to = addDays(wk, -7), ids = weekChests.map((c) => c.id);
    mutate((n) => {
      n.chests.forEach((x) => { if (ids.includes(x.id)) x.week = to; });
    }, `نقل ${ids.length} صندوق من أسبوع ${fmtShort(wk)} إلى أسبوع ${fmtShort(to)}`);
    notify("نُقلت صناديق هذا الأسبوع إلى الأسبوع السابق");
    setWk(to);
  };
  const chestCard = (c) => {
    const n = idsOf(c).length;
    return React.createElement("button", { type: "button", key: c.id, className: `chest-card tier-${c.type}`, onClick: () => setOpen(c.id), "aria-label": `صندوق ${TIERS[c.type].label} ${fmtShort(c.date)}` },
      React.createElement("span", { className: "cc-icon" }, React.createElement(Icon, { n: TIERS[c.type].icon, size: 28 })),
      React.createElement("strong", null, TIERS[c.type].label),
      React.createElement("small", null, fmtShort(c.date)),
      React.createElement("span", { className: "cc-n" }, n, " ", n === 1 ? "فائز" : "فائزين"));
  };
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(WeekNav, { wk, setWk }), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h2", { className: "h-sec", style: { marginBottom: 8 } }, wk === cw ? "صناديق هذا الأسبوع" : "صناديق الأسبوع المحدد"), /* @__PURE__ */ React.createElement("div", { className: "account-grid account-grid-3" }, Object.entries(TIERS).map(([k, v]) => /* @__PURE__ */ React.createElement("div", { key: k, className: `tier tier-${k} ${k === "rare" ? "rare" : ""}` }, /* @__PURE__ */ React.createElement(Icon, { n: v.icon, size: 22 }), /* @__PURE__ */ React.createElement("strong", null, weekCounts[k]), /* @__PURE__ */ React.createElement("small", null, v.label))))), edit ? /* @__PURE__ */ React.createElement("div", { className: "card form" }, /* @__PURE__ */ React.createElement("h2", { className: "h-sec" }, "تسليم صندوق"), /* @__PURE__ */ React.createElement("div", { className: "type-pick", role: "group", "aria-label": "نوع الصندوق" }, Object.entries(TIERS).map(([k, v]) => /* @__PURE__ */ React.createElement("button", { type: "button", key: k, className: `tier-${k} ${type === k ? "on" : ""}`, onClick: () => setType(k) }, /* @__PURE__ */ React.createElement(Icon, { n: v.icon, size: 22 }), /* @__PURE__ */ React.createElement("span", { style: { color: "var(--text)" } }, v.label), /* @__PURE__ */ React.createElement("small", null, v.sub)))), type === "rare" && gachaEligible.length ? /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "sub", style: { marginBottom: 6 } }, `المؤهلون بـ ${GACHA_TARGET}+ كارت غاتشا هذا الأسبوع (اضغط للاختيار)`), /* @__PURE__ */ React.createElement("div", { className: "sugg" }, gachaEligible.map((x) => /* @__PURE__ */ React.createElement("button", { type: "button", key: x.m.id, className: mids.includes(x.m.id) ? "on" : "", onClick: () => toggleM(x.m.id) }, /* @__PURE__ */ React.createElement("span", { style: { fontWeight: 600 } }, x.m.name), /* @__PURE__ */ React.createElement("small", { className: "mono" }, `${x.c}/${GACHA_TARGET}`))))) : null, type !== "normal" && top.length ? /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "sub", style: { marginBottom: 6 } }, "الأعلى نشاطاً هذا الأسبوع (اضغط للاختيار)"), /* @__PURE__ */ React.createElement("div", { className: "sugg" }, top.map((x) => /* @__PURE__ */ React.createElement("button", { type: "button", key: x.m.id, className: mids.includes(x.m.id) ? "on" : "", onClick: () => toggleM(x.m.id) }, /* @__PURE__ */ React.createElement("span", { style: { fontWeight: 600 } }, x.m.name), /* @__PURE__ */ React.createElement("small", { className: "mono" }, nf(x.p), " نقطة"))))) : null, /* @__PURE__ */ React.createElement(Field, { label: "المستلمون (يمكن اختيار أكثر من شخص)" }, h("div", { className: "chest-picker" },
    h(MemberPicker, { id:"chest-member-search", title:"إضافة مستلم", members:sorted.filter(m=>!mids.includes(m.id)),
      onChange:id=>setMids(p=>p.includes(id) ? p : [...p,id]) }))), mids.length ? /* @__PURE__ */ React.createElement("div", { className: "sugg" }, mids.map((id) => { const m = db.members.find((x) => x.id === id); return m ? /* @__PURE__ */ React.createElement("button", { type: "button", key: id, className: "on", onClick: () => toggleM(id), "aria-label": `إزالة ${m.name}` }, /* @__PURE__ */ React.createElement("span", { style: { fontWeight: 600 } }, m.name), /* @__PURE__ */ React.createElement("small", null, "إزالة ×")) : null; })) : null, /* @__PURE__ */ React.createElement(Field, { label: "سبب الاستحقاق (اختياري)" }, /* @__PURE__ */ React.createElement("input", { id: "chest-note", className: "input", value: note, onChange: (e) => setNote(e.target.value), placeholder: type === "normal" ? "مثال: فائز لعبة الأسرار" : "مثال: أعلى نشاط ودعم" })), /* @__PURE__ */ React.createElement(Field, { label: "التاريخ" }, /* @__PURE__ */ React.createElement("input", { id: "chest-date", type: "date", className: "input", value: date, max: t, onChange: (e) => setDate(e.target.value) })), /* @__PURE__ */ React.createElement(Btn, { kind: "gold", icon: "Gift", className: "btn-block", disabled: !mids.length || !date, onClick: give }, mids.length > 1 ? `تسليم الصندوق (${mids.length} أشخاص)` : "تسليم الصندوق")) : /* @__PURE__ */ React.createElement("div", { className: "note" }, /* @__PURE__ */ React.createElement(Icon, { n: "Lock", size: 18 }), "العرض فقط. يوزّع نائب الصناديق والرئيس الصناديق."), /* @__PURE__ */ React.createElement("div", { className: "row", style: { justifyContent: "space-between" } }, /* @__PURE__ */ React.createElement("h2", { className: "h-sec" }, "الصناديق المسلّمة"), /* @__PURE__ */ React.createElement("span", { className: "sub" }, list.length, " صندوق")), /* @__PURE__ */ React.createElement("div", { className: "chips", role: "group", "aria-label": "عرض الصناديق" }, [["week", "هذا الأسبوع"], ["all", "كل الأسابيع · سجل الفائزين"]].map(([k, l]) => /* @__PURE__ */ React.createElement("button", { type: "button", key: k, className: `chip ${view === k ? "on" : ""}`, onClick: () => setView(k) }, l))), /* @__PURE__ */ React.createElement("div", { className: "chips", role: "group", "aria-label": "تصفية الصناديق" }, [["all", "الكل"], ["normal", "عادي"], ["advanced", "متقدم"], ["rare", "نادر"]].map(([k, l]) => /* @__PURE__ */ React.createElement("button", { type: "button", key: k, className: `chip ${flt === k ? "on" : ""}`, onClick: () => setFlt(k) }, l))), edit && view === "week" && weekChests.length ? /* @__PURE__ */ React.createElement(ConfirmBtn, { className: "btn-sm", kind: "plain", icon: "RotateCcw", label: "نقل كل صناديق هذا الأسبوع إلى الأسبوع السابق", onConfirm: moveAllPrev }) : null, groups.length === 0 ? /* @__PURE__ */ React.createElement(Empty, { icon: "Gift", title: "لا توجد صناديق", text: view === "all" ? "ستظهر الصناديق المسلّمة هنا." : wk === cw ? "لم يُسلَّم أي صندوق هذا الأسبوع بعد." : "لا توجد صناديق مسلّمة في هذا الأسبوع." }) : groups.map((g) => /* @__PURE__ */ React.createElement("div", { key: g.w }, view === "all" ? /* @__PURE__ */ React.createElement("div", { className: "week-h" }, "أسبوع ", fmtShort(g.w), " – ", fmtShort(addDays(g.w, 7))) : null, /* @__PURE__ */ React.createElement("div", { className: "chest-grid" }, g.items.map(chestCard)))), openC ? /* @__PURE__ */ React.createElement(Sheet, { title: `صندوق ${TIERS[openC.type].label}`, onClose: () => setOpen(null) }, /* @__PURE__ */ React.createElement("div", { className: "form" }, /* @__PURE__ */ React.createElement("div", { className: `chest-hero tier-${openC.type}` }, /* @__PURE__ */ React.createElement(Icon, { n: TIERS[openC.type].icon, size: 34 }), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", null, TIERS[openC.type].label), /* @__PURE__ */ React.createElement("small", null, fmtShort(openC.date), " · أسبوع ", fmtShort(chestWeek(openC)), openC.note ? ` · ${openC.note}` : ""))), /* @__PURE__ */ React.createElement("div", { className: "sub" }, "الفائزون (مرتّبون حسب نشاطهم في ذلك الأسبوع)"), /* @__PURE__ */ React.createElement("div", { className: "card card-flush divide" }, winnersOf(openC).map((w, i) => /* @__PURE__ */ React.createElement("div", { key: w.id, className: "list-row" }, /* @__PURE__ */ React.createElement("span", { className: "win-n" }, i + 1), /* @__PURE__ */ React.createElement("div", { className: "lr-main" }, /* @__PURE__ */ React.createElement("div", { className: "lr-name" }, w.name), /* @__PURE__ */ React.createElement("div", { className: "lr-sub" }, w.rank || "—")), /* @__PURE__ */ React.createElement("strong", { className: "mono t-gold" }, w.p === null ? "—" : nf(w.p), w.p === null ? "" : " نقطة")))), edit ? /* @__PURE__ */ React.createElement("div", { className: "row", style: { gap: 8, flexWrap: "wrap" } }, /* @__PURE__ */ React.createElement(ConfirmBtn, { className: "btn-sm", kind: "plain", icon: "RotateCcw", label: "نقل للأسبوع السابق", onConfirm: () => moveChest(openC, -1) }), addDays(chestWeek(openC), 7) <= cw ? /* @__PURE__ */ React.createElement(ConfirmBtn, { className: "btn-sm", kind: "plain", icon: "RotateCw", label: "نقل للأسبوع التالي", onConfirm: () => moveChest(openC, 1) }) : null) : null, can.leader(me) ? /* @__PURE__ */ React.createElement(DeleteBtn, { label: "حذف الصندوق", onDelete: () => { mutate.undoable((n) => { n.chests = n.chests.filter((x) => x.id !== openC.id); }, `حذف سجل صندوق ${openC.memberName}`); notify("حُذف الصندوق"); setOpen(null); } }) : null)) : null);
}
function ActivityPage() {
  const { db, me, mutate, notify } = useApp();
  const edit = can.activity(me);
  const [seg, setSeg] = useState("points");
  const [wkSel, setWkSel] = useState(null);
  const wk = wkSel || currentWeekKey();
  const setWk = (k) => setWkSel(k >= currentWeekKey() ? null : k);
  const cw = currentWeekKey();
  const [q, setQ] = useState("");
  const [actFlt, setActFlt] = useState("all");
  const [warnAll, setWarnAll] = useState(false);
  const [warnFor, setWarnFor] = useState(null);
  const dr = useDraft(db.activity[wk] || {}, wk, "activity");
  const donationDraft = useDraft((db.donations || {})[wk] || {}, wk, "donations");
  const members = db.members;
  const pts = (id) => {
    const v = dr.val(id);
    return v === "" ? null : parseInt(v, 10);
  };
  const recorded = members.filter((m) => pts(m.id) !== null);
  const missingN = members.filter(m => needsActivity(m) && pts(m.id) === null).length;
  const lowMembers = recorded.filter((m) => lowActivity(m, pts(m.id)));
  const lowN = lowMembers.length;
  const avg = recorded.length ? Math.round(recorded.reduce((s, m) => s + pts(m.id), 0) / recorded.length) : 0;
  const shown = members.filter((m) => {
    if (!matchQ(m, q)) return false;
    const p = pts(m.id);
    if (actFlt === "low") return lowActivity(m, p);
    if (actFlt === "missing") return needsActivity(m) && p === null;
    return true;
  });
  const copyLate = () => copyText(`⚠️ تذكير النشاط الأسبوعي (تحت ${THRESHOLD}):\n` + lowMembers.map((m) => `• ${m.name} (${nf(pts(m.id))})`).join("\n"), notify);
  const save = () => {
    mutate((n) => {
      n.activity[wk] = n.activity[wk] || {};
      dr.dirty.forEach((id) => {
        const raw = dr.d[id];
        if (raw === "" || isNaN(parseInt(raw, 10))) delete n.activity[wk][id];
        else n.activity[wk][id] = parseInt(raw, 10);
      });
    }, `حفظ نشاط أسبوع ${fmtShort(wk)} (${recorded.length} عضو، ${lowN} تحت ${THRESHOLD})`);
    dr.reset();
    notify("تم حفظ نشاط الأسبوع");
  };
  const saveDonations = () => {
    mutate((n) => {
      n.donations = n.donations || {};
      n.donations[wk] = n.donations[wk] || {};
      donationDraft.dirty.forEach((id) => {
        const raw = donationDraft.d[id];
        if (raw === "" || isNaN(parseInt(raw, 10))) delete n.donations[wk][id];
        else n.donations[wk][id] = parseInt(raw, 10);
      });
    }, `حفظ تبرعات أسبوع ${fmtShort(wk)}`);
    donationDraft.reset();
    notify("تم حفظ تبرعات الأسبوع");
  };
  const moveAct = (delta) => {
    const to = addDays(wk, delta * 7), n0 = Object.keys(db.activity[wk] || {}).length;
    mutate((n) => {
      n.activity[to] = { ...n.activity[to] || {}, ...n.activity[wk] || {} };
      delete n.activity[wk];
    }, `نقل نشاط أسبوع ${fmtShort(wk)} إلى أسبوع ${fmtShort(to)} (${n0} عضو)`);
    dr.reset();
    setWk(to);
    notify("نُقل نشاط الأسبوع");
  };
  const weeks = Object.keys(db.activity).filter((k) => Object.keys(db.activity[k]).length).sort().reverse();
  const warnsSorted = [...db.warnings].filter((w) => warnAll || warnWeek(w) === wk).sort((a, b) => b.date.localeCompare(a.date));
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "seg", role: "tablist", "aria-label": "أقسام النشاط" }, [["points", "النقاط"], ["donations", "تبرعات"], ["warns", "الإنذارات"], ["hist", "سجل الأسابيع"]].map(([k, l]) => /* @__PURE__ */ React.createElement("button", { type: "button", role: "tab", "aria-selected": seg === k, key: k, className: seg === k ? "on" : "", onClick: () => setSeg(k) }, l))), seg !== "hist" ? /* @__PURE__ */ React.createElement(WeekNav, { wk, setWk }) : null, seg === "points" ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "strip", style: { gridTemplateColumns: "repeat(3,1fr)" } }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", null, recorded.length, /* @__PURE__ */ React.createElement("span", { className: "t-mute", style: { fontSize: 13 } }, "/", members.length)), /* @__PURE__ */ React.createElement("small", null, "سُجّل نشاطهم")), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", { className: lowN ? "t-danger" : "" }, lowN), /* @__PURE__ */ React.createElement("small", null, "تحت ", THRESHOLD)), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", { className: "t-gold" }, nf(avg)), /* @__PURE__ */ React.createElement("small", null, "المتوسط"))), !edit ? /* @__PURE__ */ React.createElement("div", { className: "note" }, /* @__PURE__ */ React.createElement(Icon, { n: "Lock", size: 18 }), "العرض فقط. يسجّل نائب النشاط والرئيس النقاط.") : null, edit && Object.keys(db.activity[wk] || {}).length ? h(OptionsPopup, { title:"نقل نقاط الأسبوع", icon:"RotateCcw" }, close =>
    h(React.Fragment,null,
      h("p",{className:"sub"},"ستُستبدل نقاط الأعضاء الموجودين في الأسبوعين."),
      h(ConfirmBtn,{icon:"RotateCcw",label:"إلى الأسبوع السابق · "+fmtShort(addDays(wk,-7)),onConfirm:()=>{moveAct(-1);close();}}),
      addDays(wk,7)<=cw && h(ConfirmBtn,{icon:"RotateCw",label:"إلى الأسبوع التالي · "+fmtShort(addDays(wk,7)),onConfirm:()=>{moveAct(1);close();}}))) : null, /* @__PURE__ */ React.createElement(SearchBox, { id: "act-search", value: q, onChange: setQ }), /* @__PURE__ */ React.createElement("div", { className: "chips" },
    [["all", "الكل", members.length], ["low", `تحت ${THRESHOLD}`, lowN], ["missing", "غير مسجّل", missingN]].map(([k, l, n]) =>
      h("button", { type: "button", key: k, className: `chip ${actFlt === k ? "on" : ""}`, onClick: () => setActFlt(k) }, l, h("b", null, n))),
    lowN ? h("button", { type: "button", className: "chip", onClick: copyLate }, h(Icon, { n: "Copy", size: 14 }), "نسخ المتأخرين") : null), edit && shown.length>0 && h(BulkPoints,{key:wk,rows:shown,draft:dr}), members.length === 0 ? /* @__PURE__ */ React.createElement(Empty, { icon: "Activity", title: "لا يوجد أعضاء", text: "سجّل الأعضاء أولاً ليظهروا هنا." }) : shown.length === 0 ? /* @__PURE__ */ React.createElement(Empty, { icon: "Search", title: "لا نتائج" }) : /* @__PURE__ */ React.createElement("div", { className: "card card-flush divide" }, shown.map((m) => {
    const p = pts(m.id);
    const isLow = lowActivity(m, p);
    return /* @__PURE__ */ React.createElement("div", { key: m.id, className: `list-row act-row ${isLow ? "low" : ""}` }, /* @__PURE__ */ React.createElement("div", { className: "lr-main" }, /* @__PURE__ */ React.createElement("div", { className: "lr-name" }, h("bdi", null, m.name), isLow ? /* @__PURE__ */ React.createElement(Badge, { tone: "danger", icon: "AlertTriangle" }, "تحذير") : null), /* @__PURE__ */ React.createElement("div", { className: "lr-sub" }, m.fake ? "حساب وهمي" : m.excused ? "إجازة" : isLow ? /* @__PURE__ */ React.createElement("span", { className: "t-danger" }, "ناقص ", nf(THRESHOLD - p), " عن الحد") : p === null ? "لم يُسجَّل" : /* @__PURE__ */ React.createElement("span", { className: "t-ok" }, "ضمن الحد"))), edit ? /* @__PURE__ */ React.createElement("input", { id: `ap-${m.id}`, className: "input num-input", inputMode: "numeric", "aria-label": `نقاط ${m.name}`, placeholder: "0", value: dr.val(m.id), onChange: (e) => dr.set(m.id, digitsOnly(e.target.value).slice(0, 5)) }) : /* @__PURE__ */ React.createElement("strong", { className: "mono", style: { fontSize: 17 } }, p === null ? "—" : nf(p)), h("button", { type: "button", className: "icon-btn bordered", "aria-label": `إنذار ${m.name}`, onClick: () => setWarnFor(m) }, /* @__PURE__ */ React.createElement(Icon, { n: "ShieldAlert", size: 18, className: isLow ? "t-danger" : "t-mute" })));
  })), /* @__PURE__ */ React.createElement(SaveBar, { count: dr.dirty.length, onSave: save, onCancel: dr.reset, label: "حفظ الأسبوع" })) : null, seg === "donations" ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "strip", style: { gridTemplateColumns: "repeat(2,1fr)" } }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", null, members.filter((m) => donationDraft.val(m.id) !== "").length, "/", members.length), /* @__PURE__ */ React.createElement("small", null, "سُجّل تبرعهم")), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", { className: "t-gold" }, nf(members.reduce((sum, m) => sum + (parseInt(donationDraft.val(m.id), 10) || 0), 0))), /* @__PURE__ */ React.createElement("small", null, "مجموع التبرعات"))), !edit ? /* @__PURE__ */ React.createElement("div", { className: "note" }, /* @__PURE__ */ React.createElement(Icon, { n: "Lock", size: 18 }), "العرض فقط. يسجّل نائب النشاط والرئيس التبرعات.") : null, /* @__PURE__ */ React.createElement(SearchBox, { id: "don-search", value: q, onChange: setQ }), members.filter((m) => matchQ(m, q)).length ? /* @__PURE__ */ React.createElement("div", { className: "card card-flush divide" }, members.filter((m) => matchQ(m, q)).map((m) => /* @__PURE__ */ React.createElement("div", { key: m.id, className: "list-row" }, /* @__PURE__ */ React.createElement("div", { className: "lr-main" }, /* @__PURE__ */ React.createElement("div", { className: "lr-name" }, m.name), /* @__PURE__ */ React.createElement("div", { className: "lr-sub" }, donationDraft.val(m.id) === "" ? "لم يُسجّل تبرع" : "تبرع هذا الأسبوع")), edit ? /* @__PURE__ */ React.createElement("input", { id: `dn-${m.id}`, className: "input num-input", inputMode: "numeric", "aria-label": `تبرع ${m.name}`, placeholder: "0", value: donationDraft.val(m.id), onChange: (e) => donationDraft.set(m.id, digitsOnly(e.target.value).slice(0, 8)) }) : /* @__PURE__ */ React.createElement("strong", { className: "mono" }, donationDraft.val(m.id) === "" ? "—" : nf(donationDraft.val(m.id)))))) : /* @__PURE__ */ React.createElement(Empty, { icon: "Gift", title: "لا يوجد أعضاء" }), edit ? /* @__PURE__ */ React.createElement(SaveBar, { count: donationDraft.dirty.length, onSave: saveDonations, onCancel: donationDraft.reset, label: "حفظ التبرعات" }) : null) : seg === "warns" ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "row", style: { justifyContent: "space-between" } }, /* @__PURE__ */ React.createElement("h2", { className: "h-sec" }, warnAll ? "كل الإنذارات" : "إنذارات الأسبوع"), /* @__PURE__ */ React.createElement("span", { className: "sub" }, warnsSorted.length, " إنذار")), /* @__PURE__ */ React.createElement("div", { className: "chips" }, [[false, "هذا الأسبوع"], [true, "كل الأسابيع"]].map(([v, l]) => /* @__PURE__ */ React.createElement("button", { type: "button", key: String(v), className: `chip ${warnAll === v ? "on" : ""}`, onClick: () => setWarnAll(v) }, l))), warnsSorted.length === 0 ? /* @__PURE__ */ React.createElement(Empty, { icon: "ShieldAlert", title: "لا توجد إنذارات", text: "تصدر الإنذارات من بطاقة العضو أو من قائمة النقاط." }) : /* @__PURE__ */ React.createElement("div", { className: "card card-flush divide" }, warnsSorted.map((w) => /* @__PURE__ */ React.createElement("div", { key: w.id, className: "list-row" }, /* @__PURE__ */ React.createElement(Icon, { n: "ShieldAlert", size: 22, className: "t-danger" }), /* @__PURE__ */ React.createElement("div", { className: "lr-main" }, /* @__PURE__ */ React.createElement("div", { className: "lr-name" }, w.memberName), /* @__PURE__ */ React.createElement("div", { className: "lr-sub", style: { whiteSpace: "normal" } }, w.reason, " · ", fmtShort(w.date), " · ", w.by)), can.leader(me) ? /* @__PURE__ */ React.createElement(DeleteBtn, { label: "حذف الإنذار", onDelete: () => {
    mutate.undoable((n) => {
      n.warnings = n.warnings.filter((x) => x.id !== w.id);
    }, `حذف إنذار ${w.memberName}`);
    notify("حُذف الإنذار");
  } }) : null)))) : null, seg === "hist" ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("h2", { className: "h-sec" }, "السجل التاريخي"), weeks.length === 0 ? /* @__PURE__ */ React.createElement(Empty, { icon: "ScrollText", title: "لا توجد أسابيع محفوظة", text: "احفظ نقاط أسبوع ليظهر هنا." }) : /* @__PURE__ */ React.createElement("div", { className: "card card-flush divide" }, weeks.map((k) => {
    const e = Object.entries(db.activity[k]).filter(([id]) => members.some((m) => m.id === id));
    const vals = e.map(([, v]) => v);
    const av = vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : 0;
    const lw = e.filter(([id,v]) => lowActivity(members.find(m=>m.id===id),v)).length;
    const best = e.sort((a, b) => b[1] - a[1])[0];
    const bm = best && members.find((m) => m.id === best[0]);
    return /* @__PURE__ */ React.createElement("button", { type: "button", key: k, className: "list-row", style: { width: "100%", textAlign: "start" }, onClick: () => {
      setWk(k);
      setSeg("points");
    } }, /* @__PURE__ */ React.createElement("div", { className: "lr-main" }, /* @__PURE__ */ React.createElement("div", { className: "lr-name" }, fmtShort(k), " – ", fmtShort(addDays(k, 6))), /* @__PURE__ */ React.createElement("div", { className: "lr-sub" }, vals.length, " عضو · متوسط ", nf(av), bm ? ` · الأعلى: ${bm.name}` : "")), lw ? /* @__PURE__ */ React.createElement(Badge, { tone: "danger" }, lw, " تحت ", THRESHOLD) : /* @__PURE__ */ React.createElement(Badge, { tone: "ok" }, "الكل ضمن الحد"), /* @__PURE__ */ React.createElement(Icon, { n: "ChevronLeft", size: 18, className: "t-mute" }));
  }))) : null, warnFor ? /* @__PURE__ */ React.createElement(Sheet, { title: "إصدار إنذار", onClose: () => setWarnFor(null) }, /* @__PURE__ */ React.createElement(WarnForm, { member: warnFor, onDone: () => setWarnFor(null) })) : null);
}
function Attendance() {
  const { db, me, mutate, notify } = useApp();
  const edit = can.events(me);
  const [day, setDay] = useState(todayKey());
  const [q, setQ] = useState("");
  const isToday = day === todayKey();
  const rec = db.attendance[day] || {};
  const shown = db.members.filter((m) => matchQ(m, q));
  const here = db.members.filter((m) => rec[m.id]).length;
  const left = db.members.filter((m) => rec[m.id] && rec[m.id].out).length;
  const checkIn = (id) => mutate((n) => {
    const a = n.attendance[day] || {};
    a[id] = { in: isToday ? Date.now() : null, out: null };
    n.attendance[day] = a;
  });
  const checkOut = (id) => mutate((n) => {
    const a = n.attendance[day] || {};
    if (a[id]) a[id].out = Date.now();
    n.attendance[day] = a;
  });
  const undo = (id) => mutate.undoable((n) => {
    const a = n.attendance[day] || {};
    delete a[id];
    n.attendance[day] = a;
  });
  const all = () => {
    mutate((n) => {
      const a = n.attendance[day] || {};
      db.members.forEach((m) => {
        if (!a[m.id]) a[m.id] = { in: isToday ? Date.now() : null, out: null };
      });
      n.attendance[day] = a;
    }, `تسجيل حضور الجميع ليوم ${fmtShort(day)}`);
    notify("سُجّل حضور الجميع");
  };
  const clear = () => {
    mutate.undoable((n) => {
      n.attendance[day] = {};
    }, `مسح حضور يوم ${fmtShort(day)}`);
    notify("مُسح حضور اليوم");
  };
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(DayNav, { day, setDay }), /* @__PURE__ */ React.createElement("div", { className: "card row", style: { justifyContent: "space-between" } }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "sub" }, "الحضور"), /* @__PURE__ */ React.createElement("strong", { className: "mono", style: { fontSize: 24 } }, /* @__PURE__ */ React.createElement("span", { className: "t-gold" }, here), /* @__PURE__ */ React.createElement("span", { className: "t-mute", style: { fontSize: 16 } }, " / ", db.members.length)), isToday ? /* @__PURE__ */ React.createElement("div", { className: "sub" }, "انصرف منهم ", left) : null), edit ? /* @__PURE__ */ React.createElement("div", { className: "row" }, /* @__PURE__ */ React.createElement(Btn, { className: "btn-sm", onClick: clear }, "مسح"), /* @__PURE__ */ React.createElement(Btn, { kind: "gold", className: "btn-sm", icon: "CheckCircle2", onClick: all }, "حضور الكل")) : null), /* @__PURE__ */ React.createElement(SearchBox, { id: "att-search", value: q, onChange: setQ }), db.members.length === 0 ? /* @__PURE__ */ React.createElement(Empty, { icon: "UserCheck", title: "لا يوجد أعضاء" }) : /* @__PURE__ */ React.createElement("div", { className: "card card-flush divide" }, shown.map((m) => {
    const r = rec[m.id];
    return /* @__PURE__ */ React.createElement("div", { key: m.id, className: `list-row ${r ? "" : ""}`, style: r && !r.out ? { background: "rgba(var(--accent-rgb),.06)" } : void 0 }, /* @__PURE__ */ React.createElement("div", { className: "lr-main" }, /* @__PURE__ */ React.createElement("div", { className: "lr-name" }, m.name), /* @__PURE__ */ React.createElement("div", { className: "lr-sub" }, !r ? m.rank : r.out ? `حضر ${r.in ? fmtTime(r.in) : ""} · انصرف ${fmtTime(r.out)}` : `حاضر${r.in ? " منذ " + fmtTime(r.in) : ""}`)), !r && edit ? /* @__PURE__ */ React.createElement(Btn, { kind: "gold", className: "btn-sm", icon: "LogIn", onClick: () => checkIn(m.id) }, "حضور") : null, r && !r.out && isToday && edit ? /* @__PURE__ */ React.createElement(Btn, { className: "btn-sm", icon: "LogOut", onClick: () => checkOut(m.id) }, "انصراف") : null, r && r.out ? /* @__PURE__ */ React.createElement(Badge, { tone: "mute" }, "انصرف") : null, r && (r.out || !isToday) ? /* @__PURE__ */ React.createElement(Badge, { tone: "ok", icon: "Check" }, "حضر") : null, r && edit ? /* @__PURE__ */ React.createElement("button", { type: "button", className: "icon-btn", "aria-label": `إلغاء تسجيل ${m.name}`, onClick: () => undo(m.id) }, /* @__PURE__ */ React.createElement(Icon, { n: "RotateCcw", size: 18, className: "t-mute" })) : null);
  })));
}
function Events() {
  const { db, me, mutate, notify } = useApp();
  const t = todayKey();
  const [open, setOpen] = useState(false);
  const [f, setF] = useState({ title: "", date: t, desc: "" });
  const up = db.events.filter((e) => e.date >= t).sort((a, b) => a.date.localeCompare(b.date));
  const past = db.events.filter((e) => e.date < t).sort((a, b) => b.date.localeCompare(a.date));
  const add = () => {
    mutate((n) => {
      n.events.push({ id: uid(), title: f.title.trim(), date: f.date, desc: f.desc.trim(), by: me.name });
    }, `إضافة فعالية: ${f.title.trim()}`);
    notify("أُضيفت الفعالية");
    setOpen(false);
    setF({ title: "", date: t, desc: "" });
  };
  const card = (e, isUp) => /* @__PURE__ */ React.createElement("div", { key: e.id, className: "list-row", style: { alignItems: "flex-start", opacity: isUp ? 1 : 0.7 } }, /* @__PURE__ */ React.createElement("div", { className: `date-block ${isUp ? "up" : ""}` }, /* @__PURE__ */ React.createElement("b", null, fmt(e.date, { day: "numeric" })), /* @__PURE__ */ React.createElement("small", null, fmt(e.date, { month: "short" }))), /* @__PURE__ */ React.createElement("div", { className: "lr-main" }, /* @__PURE__ */ React.createElement("div", { className: "lr-name", style: { whiteSpace: "normal" } }, e.title), /* @__PURE__ */ React.createElement("div", { className: "lr-sub", style: { whiteSpace: "normal" } }, fmt(e.date, { weekday: "long" }), " · أضافها ", e.by), e.desc ? /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13.5, marginTop: 4 } }, e.desc) : null), can.events(me) && (can.leader(me) || e.by === me.name) ? /* @__PURE__ */ React.createElement(DeleteBtn, { label: "حذف الفعالية", onDelete: () => {
    mutate.undoable((n) => {
      n.events = n.events.filter((x) => x.id !== e.id);
    }, `حذف فعالية: ${e.title}`);
    notify("حُذفت الفعالية");
  } }) : null);
  return /* @__PURE__ */ React.createElement(React.Fragment, null, can.events(me) ? /* @__PURE__ */ React.createElement(Btn, { kind: "gold", icon: "Plus", className: "btn-block", onClick: () => setOpen(true) }, "إضافة فعالية") : null, /* @__PURE__ */ React.createElement("h2", { className: "h-sec" }, "القادمة"), up.length === 0 ? /* @__PURE__ */ React.createElement(Empty, { icon: "CalendarDays", title: "لا توجد فعاليات قادمة", text: "أضف فعالية بتاريخها ووصفها ليراها الجميع." }) : /* @__PURE__ */ React.createElement("div", { className: "card card-flush divide" }, up.map((e) => card(e, true))), past.length ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("h2", { className: "h-sec" }, "السابقة"), /* @__PURE__ */ React.createElement("div", { className: "card card-flush divide" }, past.map((e) => card(e, false)))) : null, open ? /* @__PURE__ */ React.createElement(Sheet, { title: "فعالية جديدة", onClose: () => setOpen(false) }, /* @__PURE__ */ React.createElement("div", { className: "form" }, /* @__PURE__ */ React.createElement(Field, { label: "عنوان الفعالية" }, /* @__PURE__ */ React.createElement("input", { id: "ev-title", className: "input", value: f.title, onChange: (e) => setF({ ...f, title: e.target.value }), placeholder: "مثال: هجوم القبيلة" })), /* @__PURE__ */ React.createElement(Field, { label: "التاريخ" }, /* @__PURE__ */ React.createElement("input", { id: "ev-date", type: "date", className: "input", value: f.date, onChange: (e) => setF({ ...f, date: e.target.value }) })), /* @__PURE__ */ React.createElement(Field, { label: "الوصف" }, /* @__PURE__ */ React.createElement("textarea", { id: "ev-desc", className: "input", value: f.desc, onChange: (e) => setF({ ...f, desc: e.target.value }), placeholder: "الوقت، المطلوب من الأعضاء، الجوائز..." })), /* @__PURE__ */ React.createElement(Btn, { kind: "gold", icon: "Check", className: "btn-block", disabled: !f.title.trim() || !f.date, onClick: add }, "حفظ الفعالية"))) : null);
}
function Kicks() {
  const { db, me, mutate, notify } = useApp();
  const add = can.kickAdd(me);
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [f, setF] = useState({ name: "", weid: "", reason: "" });
  const idn = norm(f.weid).toLowerCase();
  const inKick = idn && db.kicks.find((k) => norm(k.weid).toLowerCase() === idn);
  const inMem = idn && db.members.find((m) => norm(m.weid).toLowerCase() === idn);
  const save = () => {
    mutate.undoable((n) => {
      n.kicks.unshift({ id: uid(), name: f.name.trim(), weid: norm(f.weid), reason: f.reason.trim() || "غير محدد", date: todayKey(), by: me.name });
    }, `إضافة ${f.name.trim()} إلى قائمة الطرد`);
    notify("أُضيف إلى قائمة الطرد");
    setOpen(false);
    setF({ name: "", weid: "", reason: "" });
  };
  const list = db.kicks.filter((k) => {
    const s = norm(q).toLowerCase();
    return !s || k.name.toLowerCase().includes(s) || norm(k.weid).toLowerCase().includes(s);
  });
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "note" }, /* @__PURE__ */ React.createElement(Icon, { n: "Ban", size: 20, className: "t-danger" }), /* @__PURE__ */ React.createElement("div", null, "أي معرّف في هذه القائمة لا يمكن تسجيله عضواً جديداً.")), add ? /* @__PURE__ */ React.createElement(Btn, { kind: "danger", icon: "Plus", className: "btn-block", onClick: () => setOpen(true) }, "إضافة إلى قائمة الطرد") : null, /* @__PURE__ */ React.createElement(SearchBox, { id: "kick-search", value: q, onChange: setQ }), list.length === 0 ? /* @__PURE__ */ React.createElement(Empty, { icon: "Ban", title: db.kicks.length ? "لا نتائج" : "القائمة فارغة", text: db.kicks.length ? "" : "لا يوجد أحد في قائمة الطرد حالياً." }) : /* @__PURE__ */ React.createElement("div", { className: "card card-flush divide" }, list.map((k) => /* @__PURE__ */ React.createElement("div", { key: k.id, className: "list-row", style: { alignItems: "flex-start" } }, /* @__PURE__ */ React.createElement("div", { className: "avatar", style: { borderColor: "rgba(239,106,91,.5)", color: "var(--danger)" } }, initial(k.name)), /* @__PURE__ */ React.createElement("div", { className: "lr-main" }, /* @__PURE__ */ React.createElement("div", { className: "lr-name" }, k.name), /* @__PURE__ */ React.createElement("div", { className: "lr-sub" }, /* @__PURE__ */ React.createElement(IdText, { id: k.weid }), " · ", fmtShort(k.date)), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13.5, marginTop: 2 } }, k.reason), /* @__PURE__ */ React.createElement("div", { className: "lr-sub" }, "أضافه ", k.by)), can.members(me) ? /* @__PURE__ */ React.createElement(ConfirmBtn, { label: "العفو وإرجاعه", icon: "RotateCcw", onConfirm: () => {
    mutate.undoable((n) => {
      n.kicks = n.kicks.filter((x) => x.id !== k.id);
      n.members.unshift({ id: uid(), name: k.name, weid: k.weid, rank: "عضو", joined: todayKey(), fake: false });
    }, `العفو عن ${k.name} وإرجاعه للقبيلة`);
    notify(`رُفع الحظر ورجع ${k.name} إلى قائمة الأعضاء`);
  } }) : null))), open ? /* @__PURE__ */ React.createElement(Sheet, { title: "إضافة إلى قائمة الطرد", onClose: () => setOpen(false) }, /* @__PURE__ */ React.createElement("div", { className: "form" }, /* @__PURE__ */ React.createElement(Field, { label: "الاسم" }, /* @__PURE__ */ React.createElement("input", { id: "k-name", className: "input", maxLength: 40, value: f.name, onChange: (e) => setF({ ...f, name: e.target.value }) })), /* @__PURE__ */ React.createElement(Field, { label: "معرّف WePlay" }, /* @__PURE__ */ React.createElement("input", { id: "k-weid", className: "input mono", maxLength: 24, autoComplete: "off", autoCapitalize: "off", spellCheck: false, value: f.weid, onChange: (e) => setF({ ...f, weid: e.target.value }) })), /* @__PURE__ */ React.createElement(IdError, { value: f.weid }), inKick ? /* @__PURE__ */ React.createElement("div", { className: "status-line bad" }, /* @__PURE__ */ React.createElement(Icon, { n: "AlertTriangle", size: 16 }), "هذا المعرّف موجود مسبقاً في القائمة") : null, inMem ? /* @__PURE__ */ React.createElement("div", { className: "status-line bad" }, /* @__PURE__ */ React.createElement(Icon, { n: "AlertTriangle", size: 16 }), "هذا المعرّف لعضو حالي (", inMem.name, "). استخدم زر «طرد العضو» من بطاقته.") : null, /* @__PURE__ */ React.createElement(Field, { label: "السبب" }, /* @__PURE__ */ React.createElement("textarea", { id: "k-reason", className: "input", value: f.reason, onChange: (e) => setF({ ...f, reason: e.target.value }) })), /* @__PURE__ */ React.createElement(Btn, { kind: "danger", icon: "Ban", className: "btn-block", disabled: !f.name.trim() || !validId(f.weid) || !!inKick || !!inMem, onClick: save }, "إضافة للقائمة"))) : null);
}
function Recruit() {
  const { db, me, mutate, notify } = useApp();
  const t = todayKey();
  const [f, setF] = useState({ name: "", weid: "", joined: t, rank: "عضو" });
  const idn = norm(f.weid).toLowerCase();
  const dup = idn && db.members.find((m) => norm(m.weid).toLowerCase() === idn);
  const ban = idn && db.kicks.find((k) => norm(k.weid).toLowerCase() === idn);
  const sameName = f.name.trim() && db.members.find((m) => m.name.trim() === f.name.trim());
  const ok = f.name.trim() && validId(f.weid) && !dup && !ban && f.joined;
  const submit = () => {
    mutate((n) => {
      n.members.push({ id: uid(), name: f.name.trim(), weid: norm(f.weid), rank: f.rank, joined: f.joined, fake: false });
    }, `تسجيل عضو جديد: ${f.name.trim()}`);
    notify(`تم تسجيل ${f.name.trim()}`);
    setF({ name: "", weid: "", joined: t, rank: "عضو" });
  };
  const recent = [...db.members].reverse().slice(0, 5);
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "card form" }, /* @__PURE__ */ React.createElement(Field, { label: "اسم العضو" }, /* @__PURE__ */ React.createElement("input", { id: "rc-name", className: "input", maxLength: 40, value: f.name, onChange: (e) => setF({ ...f, name: e.target.value }), placeholder: "الاسم داخل اللعبة" })), sameName ? /* @__PURE__ */ React.createElement("div", { className: "status-line bad" }, /* @__PURE__ */ React.createElement(Icon, { n: "AlertTriangle", size: 16 }), "يوجد عضو بنفس الاسم. تأكد أنه شخص مختلف.") : null, /* @__PURE__ */ React.createElement(Field, { label: "معرّف WePlay" }, /* @__PURE__ */ React.createElement("input", { id: "rc-weid", className: "input mono", maxLength: 24, autoComplete: "off", autoCapitalize: "off", spellCheck: false, value: f.weid, onChange: (e) => setF({ ...f, weid: e.target.value }), placeholder: "مثال: 48213907" })), /* @__PURE__ */ React.createElement(IdError, { value: f.weid }), ban ? /* @__PURE__ */ React.createElement("div", { className: "status-line bad", role: "alert" }, /* @__PURE__ */ React.createElement(Icon, { n: "Ban", size: 16 }), /* @__PURE__ */ React.createElement("span", null, "ممنوع التسجيل: المعرّف في قائمة الطرد (السبب: ", ban.reason, ").")) : null, dup ? /* @__PURE__ */ React.createElement("div", { className: "status-line bad", role: "alert" }, /* @__PURE__ */ React.createElement(Icon, { n: "AlertTriangle", size: 16 }), /* @__PURE__ */ React.createElement("span", null, "المعرّف مسجّل مسبقاً باسم ", dup.name, ".")) : null, !ban && !dup && validId(f.weid) ? /* @__PURE__ */ React.createElement("div", { className: "status-line good" }, /* @__PURE__ */ React.createElement(Icon, { n: "CheckCircle2", size: 16 }), "المعرّف غير مكرر وغير محظور.") : null, /* @__PURE__ */ React.createElement(Field, { label: "تاريخ الانضمام" }, /* @__PURE__ */ React.createElement("input", { id: "rc-date", type: "date", className: "input", value: f.joined, max: t, onChange: (e) => setF({ ...f, joined: e.target.value }) })), /* @__PURE__ */ React.createElement(Field, { label: "الرتبة" }, /* @__PURE__ */ React.createElement("select", { id: "rc-rank", className: "input", value: f.rank, onChange: (e) => setF({ ...f, rank: e.target.value }) }, RANKS.map((r) => /* @__PURE__ */ React.createElement("option", { key: r }, r)))), /* @__PURE__ */ React.createElement("div", { className: "btn-pair" }, /* @__PURE__ */ React.createElement(Btn, { kind: "gold", icon: "UserPlus", disabled: !ok, onClick: submit }, "تسجيل العضو"), /* @__PURE__ */ React.createElement(Btn, { icon: "X", onClick: () => setF({ name: "", weid: "", joined: t, rank: "عضو" }) }, "إلغاء"))), recent.length ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("h2", { className: "h-sec" }, "آخر المسجّلين"), /* @__PURE__ */ React.createElement("div", { className: "card card-flush divide" }, recent.map((m) => /* @__PURE__ */ React.createElement("div", { key: m.id, className: "list-row" }, /* @__PURE__ */ React.createElement("div", { className: "avatar" }, initial(m.name)), /* @__PURE__ */ React.createElement("div", { className: "lr-main" }, /* @__PURE__ */ React.createElement("div", { className: "lr-name" }, m.name), /* @__PURE__ */ React.createElement("div", { className: "lr-sub" }, /* @__PURE__ */ React.createElement(IdText, { id: m.weid }), " · انضم ", fmtShort(m.joined))))))) : null);
}
function genPw() {
  const a = "abcdefghjkmnpqrstuvwxyzABCDEFGHJKMNPQRSTUVWXYZ23456789";
  let s = "";
  const r = window.crypto && crypto.getRandomValues ? crypto.getRandomValues(new Uint32Array(10)) : Array.from({ length: 10 }, () => Math.floor(Math.random() * 1e9));
  for (let i = 0; i < 10; i++) s += a[r[i] % a.length];
  return s;
}
function Accounts() {
  const { db: db2, me: me2, mutate: mutate2, notify: notify2 } = useApp();
  const [edit, setEdit] = useState(null);
  const [created, setCreated] = useState(null);
  const [busy2, setBusy] = useState(false);
  const [show, setShow] = useState(false);
  const openNew = () => {
    setShow(true);
    setEdit({ id: null, name: "", weid: "", role: "admin", perms: [], password: genPw() });
  };
  const idn = edit ? norm(edit.weid).toLowerCase() : "";
  const clash = edit && idn && db2.users.find((u) => u.id !== edit.id && norm(u.weid).toLowerCase() === idn);
  const banned = edit && idn && db2.kicks.find((k) => norm(k.weid).toLowerCase() === idn);
  const pwBad = edit && (!edit.id || edit.password) && edit.password.length < MIN_PW;
  const isLeaderEdit = edit && edit.role === "leader";
  const permBad = edit && !isLeaderEdit && edit.perms.length === 0;
  const valid = edit && edit.name.trim() && validId(edit.weid) && !clash && !banned && !pwBad && !permBad;
  const pickable = db2.members.filter((x) => !x.leader && validId(x.weid) && !acctOf(db2, x.weid));
  const save = async () => {
    if (!valid || busy2) return;
    setBusy(true);
    const e = { ...edit, name: edit.name.trim(), weid: norm(edit.weid), perms: isLeaderEdit ? [] : edit.perms };
    try {
      await window.FB.saveUser(e);
    } catch (err) {
      setBusy(false);
      notify2(window.FB.errMsg(err), "warn");
      return;
    }
    mutate2((n) => {
      const k = norm(e.weid).toLowerCase();
      const x = n.members.find((y) => norm(y.weid).toLowerCase() === k);
      if (!x && e.role !== "leader") n.members.push({ id: uid(), name: e.name, weid: e.weid, rank: "\u0645\u0634\u0631\u0641", joined: todayKey(), fake: false });
    }, `${e.id ? e.password ? "\u062A\u0639\u062F\u064A\u0644 \u0648\u062A\u063A\u064A\u064A\u0631 \u0643\u0644\u0645\u0629 \u0645\u0631\u0648\u0631" : "\u062A\u0639\u062F\u064A\u0644" : "\u0625\u0646\u0634\u0627\u0621"} \u062D\u0633\u0627\u0628 \u0645\u0633\u0624\u0648\u0644 ${e.name} (${isLeaderEdit ? "\u0627\u0644\u0631\u0626\u064A\u0633" : permsLabel(e.perms)})`);
    setBusy(false);
    setEdit(null);
    if (e.password) setCreated({ name: e.name, weid: e.weid, role: e.role, perms: e.perms, password: e.password, isNew: !e.id });
    else notify2("\u062A\u0645 \u062A\u062D\u062F\u064A\u062B \u0627\u0644\u062D\u0633\u0627\u0628");
  };
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "note gold" }, /* @__PURE__ */ React.createElement(Icon, { n: "KeyRound", size: 20 }), /* @__PURE__ */ React.createElement("div", null, "\u0643\u0644 \u062D\u0633\u0627\u0628 \u0647\u0646\u0627 \u064A\u0643\u0648\u0646 \xAB\u0645\u0633\u0624\u0648\u0644\xBB \u0641\u0642\u0637. \u062A\u062E\u062A\u0627\u0631 \u0644\u0647 \u0648\u0642\u062A \u0627\u0644\u0625\u0646\u0634\u0627\u0621 \u0645\u0627 \u064A\u062A\u062D\u0643\u0651\u0645 \u0641\u064A\u0647: \u0643\u0644 \u0634\u064A\u0621\u060C \u0623\u0648 \u0645\u0647\u0627\u0645 \u0645\u062D\u062F\u0651\u062F\u0629 (\u0627\u0644\u0646\u0634\u0627\u0637\u060C \u0627\u0644\u0623\u0639\u0636\u0627\u0621\u060C \u0627\u0644\u0635\u0646\u0627\u062F\u064A\u0642\u060C \u0627\u0644\u0633\u0631\u0642\u0627\u062A\u060C \u0627\u0644\u0641\u0639\u0627\u0644\u064A\u0627\u062A). \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u0644\u0627 \u062A\u064F\u0639\u0631\u0636 \u0628\u0639\u062F \u0627\u0644\u062D\u0641\u0638.")), /* @__PURE__ */ React.createElement(Btn, { kind: "gold", icon: "UserPlus", className: "btn-block", onClick: openNew }, "\u0625\u0646\u0634\u0627\u0621 \u062D\u0633\u0627\u0628 \u0645\u0633\u0624\u0648\u0644"), /* @__PURE__ */ React.createElement("div", { className: "card card-flush divide" }, db2.users.map((u) => {
    const legacy = u.role !== "leader" && u.role !== "admin";
    return /* @__PURE__ */ React.createElement("div", { key: u.id, className: "list-row" }, /* @__PURE__ */ React.createElement("span", { className: "menu-ico" }, /* @__PURE__ */ React.createElement(Icon, { n: R(u.role).icon, size: 20 })), /* @__PURE__ */ React.createElement("div", { className: "lr-main" }, /* @__PURE__ */ React.createElement("div", { className: "lr-name" }, u.name, u.id === me2.id ? /* @__PURE__ */ React.createElement("span", { className: "t-gold", style: { fontSize: 12 } }, " (\u0623\u0646\u062A)") : null), /* @__PURE__ */ React.createElement("div", { className: "lr-sub" }, u.role === "leader" ? "\u0627\u0644\u0631\u0626\u064A\u0633 \xB7 \u0643\u0644 \u0627\u0644\u0635\u0644\u0627\u062D\u064A\u0627\u062A" : legacy ? "\u062D\u0633\u0627\u0628 \u0642\u062F\u064A\u0645 \xB7 \u0633\u064A\u064F\u062D\u0630\u0641 \u062A\u0644\u0642\u0627\u0626\u064A\u0627\u064B" : "\u0645\u0633\u0624\u0648\u0644 \xB7 " + permsLabel(u.perms), " \xB7 ", /* @__PURE__ */ React.createElement("span", { className: "mono" }, u.weid))), /* @__PURE__ */ React.createElement("button", { type: "button", className: "icon-btn bordered", "aria-label": `\u062A\u0639\u062F\u064A\u0644 ${u.name}`, onClick: () => {
      setShow(false);
      setEdit({ ...u, role: legacy ? "admin" : u.role, perms: u.perms || [], password: "" });
    } }, /* @__PURE__ */ React.createElement(Icon, { n: "Pencil", size: 18 })), u.id !== me2.id ? /* @__PURE__ */ React.createElement(DeleteBtn, { label: `\u062D\u0630\u0641 ${u.name}`, onDelete: () => {
      window.FB.deleteUser(u).then(() => {
        mutate2(() => {
        }, `\u062D\u0630\u0641 \u062D\u0633\u0627\u0628 ${u.name}`);
        notify2("\u062D\u064F\u0630\u0641 \u0627\u0644\u062D\u0633\u0627\u0628");
      }).catch((err) => notify2(window.FB.errMsg(err), "warn"));
    } }) : null);
  })), edit ? /* @__PURE__ */ React.createElement(Sheet, { title: edit.id ? "\u062A\u0639\u062F\u064A\u0644 \u0627\u0644\u062D\u0633\u0627\u0628" : "\u062D\u0633\u0627\u0628 \u0645\u0633\u0624\u0648\u0644 \u062C\u062F\u064A\u062F", onClose: () => setEdit(null) }, /* @__PURE__ */ React.createElement("div", { className: "form" }, !edit.id && pickable.length ? /* @__PURE__ */ React.createElement(Field, { label: "\u0627\u062E\u062A\u064A\u0627\u0631 \u0645\u0646 \u0627\u0644\u0623\u0639\u0636\u0627\u0621 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)" }, /* @__PURE__ */ React.createElement("select", { id: "ac-pick", className: "input", value: "", onChange: (e) => {
    const x = db2.members.find((y) => y.id === e.target.value);
    if (x) setEdit({ ...edit, name: x.name, weid: x.weid });
  } }, /* @__PURE__ */ React.createElement("option", { value: "" }, "\u2014 \u0627\u062E\u062A\u0631 \u0639\u0636\u0648\u0627\u064B \u2014"), pickable.map((x) => /* @__PURE__ */ React.createElement("option", { key: x.id, value: x.id }, x.name)))) : null, /* @__PURE__ */ React.createElement(Field, { label: "\u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u0624\u0648\u0644" }, /* @__PURE__ */ React.createElement("input", { id: "ac-name", className: "input", value: edit.name, onChange: (e) => setEdit({ ...edit, name: e.target.value }) })), /* @__PURE__ */ React.createElement(Field, { label: "\u0645\u0639\u0631\u0651\u0641 WePlay" }, /* @__PURE__ */ React.createElement("input", { id: "ac-weid", className: "input mono", autoCapitalize: "off", autoComplete: "off", value: edit.weid, onChange: (e) => setEdit({ ...edit, weid: e.target.value }) })), /* @__PURE__ */ React.createElement(IdError, { value: edit.weid }), clash ? /* @__PURE__ */ React.createElement("div", { className: "status-line bad" }, /* @__PURE__ */ React.createElement(Icon, { n: "AlertTriangle", size: 16 }), "\u0647\u0630\u0627 \u0627\u0644\u0645\u0639\u0631\u0651\u0641 \u0644\u0647 \u062D\u0633\u0627\u0628 \u0645\u0633\u0628\u0642\u0627\u064B (", clash.name, ").") : null, banned ? /* @__PURE__ */ React.createElement("div", { className: "status-line bad" }, /* @__PURE__ */ React.createElement(Icon, { n: "Ban", size: 16 }), "\u0647\u0630\u0627 \u0627\u0644\u0645\u0639\u0631\u0651\u0641 \u0641\u064A \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0637\u0631\u062F.") : null, isLeaderEdit ? /* @__PURE__ */ React.createElement("div", { className: "note gold" }, /* @__PURE__ */ React.createElement(Icon, { n: "Crown", size: 18 }), /* @__PURE__ */ React.createElement("div", null, "\u0627\u0644\u0631\u0626\u064A\u0633 \u0644\u0647 \u0643\u0644 \u0627\u0644\u0635\u0644\u0627\u062D\u064A\u0627\u062A \u062F\u0627\u0626\u0645\u0627\u064B.")) : /* @__PURE__ */ React.createElement(Field, { label: "\u0645\u0627\u0630\u0627 \u064A\u062A\u062D\u0643\u0651\u0645 \u0641\u064A\u0647 \u0647\u0630\u0627 \u0627\u0644\u0645\u0633\u0624\u0648\u0644\u061F" }, /* @__PURE__ */ React.createElement(PermPicker, { value: edit.perms, onChange: (v) => setEdit({ ...edit, perms: v }) })), permBad ? /* @__PURE__ */ React.createElement("div", { className: "status-line bad" }, /* @__PURE__ */ React.createElement(Icon, { n: "AlertTriangle", size: 16 }), "\u0627\u062E\u062A\u0631 \u0645\u0647\u0645\u0629 \u0648\u0627\u062D\u062F\u0629 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644 \u0623\u0648 \xAB\u062A\u062D\u0643\u0645 \u0643\u0627\u0645\u0644\xBB.") : null, /* @__PURE__ */ React.createElement(Field, { label: edit.id ? "\u0643\u0644\u0645\u0629 \u0645\u0631\u0648\u0631 \u062C\u062F\u064A\u062F\u0629 (\u0627\u062A\u0631\u0643\u0647\u0627 \u0641\u0627\u0631\u063A\u0629 \u062F\u0648\u0646 \u062A\u063A\u064A\u064A\u0631)" : "\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631", hint: `${MIN_PW} \u0623\u062D\u0631\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644.` }, /* @__PURE__ */ React.createElement("div", { className: "row" }, /* @__PURE__ */ React.createElement("div", { style: { flex: 1, minWidth: 0 } }, /* @__PURE__ */ React.createElement(PwInput, { id: "ac-pw", value: edit.password, onChange: (v) => setEdit({ ...edit, password: v }), show, setShow, placeholder: edit.id ? "\u0628\u062F\u0648\u0646 \u062A\u063A\u064A\u064A\u0631" : "", autoComplete: "new-password" })), /* @__PURE__ */ React.createElement(Btn, { className: "btn-sm", icon: "RotateCcw", onClick: () => {
    setShow(true);
    setEdit({ ...edit, password: genPw() });
  } }, "\u062A\u0648\u0644\u064A\u062F"))), pwBad ? /* @__PURE__ */ React.createElement("div", { className: "status-line bad" }, /* @__PURE__ */ React.createElement(Icon, { n: "AlertTriangle", size: 16 }), "\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u0642\u0635\u064A\u0631\u0629.") : null, /* @__PURE__ */ React.createElement("div", { className: "btn-pair" }, /* @__PURE__ */ React.createElement(Btn, { kind: "gold", icon: "Check", disabled: !valid || busy2, onClick: save }, "\u062D\u0641\u0638"), /* @__PURE__ */ React.createElement(Btn, { icon: "X", onClick: () => setEdit(null) }, "\u0625\u0644\u063A\u0627\u0621")))) : null, created ? /* @__PURE__ */ React.createElement(Sheet, { title: created.isNew ? "\u062A\u0645 \u0625\u0646\u0634\u0627\u0621 \u0627\u0644\u062D\u0633\u0627\u0628" : "\u062A\u0645 \u062A\u063A\u064A\u064A\u0631 \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631", onClose: () => setCreated(null) }, /* @__PURE__ */ React.createElement("div", { className: "note warn" }, /* @__PURE__ */ React.createElement(Icon, { n: "AlertTriangle", size: 20 }), /* @__PURE__ */ React.createElement("div", null, "\u0627\u0646\u0633\u062E \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0622\u0646 \u0648\u0633\u0644\u0651\u0645\u0647\u0627 \u0644\u0640 ", created.name, ". \u0644\u0646 \u062A\u0638\u0647\u0631 \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649.")), /* @__PURE__ */ React.createElement("div", { className: "card", style: { paddingBlock: 4 } }, /* @__PURE__ */ React.createElement("div", { className: "kv" }, /* @__PURE__ */ React.createElement("span", null, "\u0627\u0644\u0635\u0644\u0627\u062D\u064A\u0629"), /* @__PURE__ */ React.createElement("span", null, created.role === "leader" ? "\u0627\u0644\u0631\u0626\u064A\u0633" : permsLabel(created.perms))), /* @__PURE__ */ React.createElement("div", { className: "kv" }, /* @__PURE__ */ React.createElement("span", null, "\u0645\u0639\u0631\u0651\u0641 WePlay"), /* @__PURE__ */ React.createElement("span", { className: "mono" }, created.weid)), /* @__PURE__ */ React.createElement("div", { className: "kv" }, /* @__PURE__ */ React.createElement("span", null, "\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631"), /* @__PURE__ */ React.createElement("span", { className: "mono t-gold" }, created.password))), /* @__PURE__ */ React.createElement(Btn, { kind: "gold", icon: "Copy", className: "btn-block", onClick: () => copyText(`\u0642\u0628\u064A\u0644\u0629 \u0623\u0628\u0646\u0627\u0621 \u0627\u0644\u0641\u0648\u0636\u0649
\u0627\u0644\u0645\u0639\u0631\u0651\u0641: ${created.weid}
\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631: ${created.password}`, notify2) }, "\u0646\u0633\u062E \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062F\u062E\u0648\u0644")) : null);
}
function Audit() {
  const { db } = useApp();
  const [q, setQ] = useState("");
  const [who, setWho] = useState("all");
  const [lim, setLim] = useState(60);
  const names = useMemo(() => [...new Set(db.audit.map((a) => a.by))], [db.audit]);
  const s = norm(q).toLowerCase();
  const list = db.audit.filter((a) => (who === "all" || a.by === who) && (!s || a.text.toLowerCase().includes(s) || String(a.by).toLowerCase().includes(s)));
  if (db.audit.length === 0) return /* @__PURE__ */ React.createElement(Empty, { icon: "ScrollText", title: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0639\u0645\u0644\u064A\u0627\u062A \u0645\u0633\u062C\u0651\u0644\u0629", text: "\u062A\u0638\u0647\u0631 \u0647\u0646\u0627 \u0639\u0645\u0644\u064A\u0627\u062A \u0627\u0644\u062F\u062E\u0648\u0644 \u0648\u0627\u0644\u062A\u0639\u062F\u064A\u0644 \u0648\u0627\u0644\u062D\u0630\u0641 \u0648\u0627\u0644\u0625\u0646\u0630\u0627\u0631\u0627\u062A." });
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(SearchBox, { id: "audit-search", value: q, onChange: (v) => {
    setQ(v);
    setLim(60);
  } }), /* @__PURE__ */ React.createElement("div", { className: "chips", style: { display: "flex", gap: 8, overflowX: "auto", paddingBlock: 2 } }, /* @__PURE__ */ React.createElement("button", { type: "button", className: `chip ${who === "all" ? "on" : ""}`, onClick: () => setWho("all") }, "\u0627\u0644\u0643\u0644"), names.map((n) => /* @__PURE__ */ React.createElement("button", { type: "button", key: n, className: `chip ${who === n ? "on" : ""}`, onClick: () => setWho(n) }, n))), /* @__PURE__ */ React.createElement("div", { className: "sub" }, list.length, " \u0645\u0646 ", db.audit.length, " \u0639\u0645\u0644\u064A\u0629"), list.length === 0 ? /* @__PURE__ */ React.createElement(Empty, { icon: "Search", title: "\u0644\u0627 \u0646\u062A\u0627\u0626\u062C" }) : /* @__PURE__ */ React.createElement("div", { className: "card card-flush divide" }, list.slice(0, lim).map((a) => /* @__PURE__ */ React.createElement("div", { key: a.id, className: "list-row", style: { alignItems: "flex-start" } }, /* @__PURE__ */ React.createElement("span", { className: "menu-ico", style: { width: 36, height: 36 } }, /* @__PURE__ */ React.createElement(Icon, { n: R(a.role).icon, size: 17 })), /* @__PURE__ */ React.createElement("div", { className: "lr-main" }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14 } }, a.text), /* @__PURE__ */ React.createElement("div", { className: "lr-sub" }, a.by, " \xB7 ", fmtTs(a.ts)))))), list.length > lim ? /* @__PURE__ */ React.createElement(Btn, { className: "btn-block", onClick: () => setLim(lim + 60) }, "\u0639\u0631\u0636 \u0627\u0644\u0645\u0632\u064A\u062F") : null);
}
const BACKUP_ARR = ["members", "warnings", "events", "kicks", "chests", "audit"];
const BACKUP_OBJ = ["activity", "donations", "stealing", "gacha", "attendance", "rotation"];
function Backup() {
  const { db, mutate, notify } = useApp();
  const [pending, setPending] = useState(null);
  const [err, setErr] = useState("");
  const fileRef = useRef(null);
  const exportNow = () => download(backupPayload(db),todayKey());
  const download = (out,date) => {
    const blob = new Blob([JSON.stringify(out)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `soa-backup-${date}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2e3);
    notify("\u062A\u0645 \u062A\u0646\u0632\u064A\u0644 \u0627\u0644\u0646\u0633\u062E\u0629 \u0627\u0644\u0627\u062D\u062A\u064A\u0627\u0637\u064A\u0629");
  };
  const onFile = (e) => {
    const f = e.target.files && e.target.files[0];
    e.target.value = "";
    setErr("");
    setPending(null);
    if (!f) return;
    if (f.size > 5e6) {
      setErr("\u0627\u0644\u0645\u0644\u0641 \u0643\u0628\u064A\u0631 \u062C\u062F\u0627\u064B.");
      return;
    }
    const r = new FileReader();
    r.onload = () => {
      try {
        const d = JSON.parse(String(r.result));
        if (!d || d.app !== "soa-tribe") throw new Error("x");
        for (const k of BACKUP_ARR) if (d[k] !== void 0 && !Array.isArray(d[k])) throw new Error(k);
        for (const k of BACKUP_OBJ) if (d[k] !== void 0 && (typeof d[k] !== "object" || d[k] === null || Array.isArray(d[k]))) throw new Error(k);
        if (!Array.isArray(d.members) || !d.members.every((m) => m && m.id && typeof m.name === "string")) throw new Error("members");
        setPending({ d, name: f.name, members: d.members.length, at: d.exportedAt });
      } catch (x) {
        setErr("\u0627\u0644\u0645\u0644\u0641 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D. \u0627\u0633\u062A\u062E\u062F\u0645 \u0646\u0633\u062E\u0629 \u062A\u0645 \u062A\u0646\u0632\u064A\u0644\u0647\u0627 \u0645\u0646 \u0647\u0630\u0627 \u0627\u0644\u062A\u0637\u0628\u064A\u0642.");
      }
    };
    r.onerror = () => setErr("\u062A\u0639\u0630\u0651\u0631\u062A \u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0645\u0644\u0641.");
    r.readAsText(f);
  };
  const doImport = () => {
    const d = pending.d;
    mutate((n) => {
      DATA_KEYS.forEach((k) => {
        if (d[k] !== void 0) n[k] = d[k];
      });
    }, `\u0627\u0633\u062A\u0631\u062C\u0627\u0639 \u0646\u0633\u062E\u0629 \u0627\u062D\u062A\u064A\u0627\u0637\u064A\u0629 (${pending.members} \u0639\u0636\u0648)`);
    setPending(null);
    notify("\u062A\u0645 \u0627\u0633\u062A\u0631\u062C\u0627\u0639 \u0627\u0644\u0646\u0633\u062E\u0629 \u0627\u0644\u0627\u062D\u062A\u064A\u0627\u0637\u064A\u0629");
  };
  const dbPayload = {};
  DATA_KEYS.forEach((k) => { dbPayload[k] = db[k]; });
  const dbBytes = new Blob([JSON.stringify(dbPayload)]).size;
  const dbKb = Math.round(dbBytes / 1024);
  const dbPct = Math.min(100, Math.round((dbBytes / 1048576) * 100));
  const exportCsv = () => {
    const wk = currentWeekKey();
    const esc = (v) => `"${String(v == null ? "" : v).replace(/"/g, '""')}"`;
    const head = ["الاسم", "المعرّف", "الرتبة", `نشاط (${wk})`, `غاتشا (${wk})`, "إجمالي السرقات", "إجازة"];
    const rows = db.members.map((m) => [
      m.name, m.weid, m.rank,
      (db.activity[wk] || {})[m.id] ?? "",
      gachaCount(db, wk, m.id),
      stealLife(db, m.id),
      m.excused ? "نعم" : "لا"
    ].map(esc).join(","));
    const csv = "\uFEFF" + [head.map(esc).join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `soa-members-${wk}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2e3);
    notify("تم تنزيل ملف CSV");
  };
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "note gold" }, /* @__PURE__ */ React.createElement(Icon, { n: "ShieldCheck", size: 20 }), /* @__PURE__ */ React.createElement("div", null, "\u0627\u0644\u0646\u0633\u062E\u0629 \u0627\u0644\u0627\u062D\u062A\u064A\u0627\u0637\u064A\u0629 \u062A\u062D\u0641\u0638 \u0627\u0644\u0623\u0639\u0636\u0627\u0621 \u0648\u0627\u0644\u0646\u0634\u0627\u0637 \u0648\u0627\u0644\u0633\u0631\u0642\u0627\u062A \u0648\u0627\u0644\u0635\u0646\u0627\u062F\u064A\u0642 \u0648\u0627\u0644\u0625\u0646\u0630\u0627\u0631\u0627\u062A \u0648\u0627\u0644\u0641\u0639\u0627\u0644\u064A\u0627\u062A \u0648\u0627\u0644\u062D\u0636\u0648\u0631 \u0648\u0627\u0644\u0637\u0631\u062F \u0648\u0633\u062C\u0644 \u0627\u0644\u0639\u0645\u0644\u064A\u0627\u062A. \u0627\u0644\u062D\u0633\u0627\u0628\u0627\u062A \u0648\u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0645\u0631\u0648\u0631 \u0644\u0627 \u062A\u062F\u062E\u0644 \u0641\u064A\u0647\u0627.")),
    h(ArchivePanel,{onRestore:setPending,download}),
    h("div", { className: "card" },
      h("div", { className: "h-sec" }, "حجم قاعدة البيانات (Firestore)"),
      h("div", { className: "wp-meta", style: { marginBottom: 6 } },
        h("span", null, "الحد الأقصى للوثيقة الواحدة: 1,024 KB"),
        h("b", { className: "mono" }, `${dbKb} KB (${dbPct}%)`)),
      h("div", { className: "wp-track" }, h("i", { style: { width: dbPct + "%", background: dbPct >= 80 ? "var(--danger)" : dbPct >= 60 ? "var(--warn)" : undefined } }))),
    /* @__PURE__ */ React.createElement("div", { className: "card" }, /* @__PURE__ */ React.createElement("div", { className: "h-sec" }, "\u062A\u0646\u0632\u064A\u0644 \u0646\u0633\u062E\u0629"), /* @__PURE__ */ React.createElement("div", { className: "sub", style: { marginBottom: 12 } }, db.members.length, " \u0639\u0636\u0648 \xB7 ", db.audit.length, " \u0639\u0645\u0644\u064A\u0629 \u0645\u0633\u062C\u0651\u0644\u0629. \u0646\u0646\u0635\u062D \u0628\u0646\u0633\u062E\u0629 \u0643\u0644 \u0623\u0633\u0628\u0648\u0639."), h("div", { className: "btn-pair" }, /* @__PURE__ */ React.createElement(Btn, { kind: "gold", icon: "Download", onClick: exportNow }, "نسخة JSON"), h(Btn, { icon: "Download", onClick: exportCsv }, "تصدير CSV"))), /* @__PURE__ */ React.createElement("div", { className: "card" }, /* @__PURE__ */ React.createElement("div", { className: "h-sec" }, "\u0627\u0633\u062A\u0631\u062C\u0627\u0639 \u0646\u0633\u062E\u0629"), /* @__PURE__ */ React.createElement("div", { className: "sub", style: { marginBottom: 12 } }, "\u064A\u0633\u062A\u0628\u062F\u0644 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062D\u0627\u0644\u064A\u0629 \u0628\u0645\u062D\u062A\u0648\u0649 \u0627\u0644\u0645\u0644\u0641."), /* @__PURE__ */ React.createElement("input", { ref: fileRef, type: "file", accept: "application/json,.json", onChange: onFile, style: { display: "none" }, id: "bk-file" }), /* @__PURE__ */ React.createElement(Btn, { icon: "Upload", className: "btn-block", onClick: () => fileRef.current && fileRef.current.click() }, "\u0627\u062E\u062A\u064A\u0627\u0631 \u0645\u0644\u0641 \u0646\u0633\u062E\u0629"), err ? /* @__PURE__ */ React.createElement("div", { className: "status-line bad", style: { marginTop: 10 } }, /* @__PURE__ */ React.createElement(Icon, { n: "AlertTriangle", size: 16 }), err) : null), pending ? /* @__PURE__ */ React.createElement(Sheet, { title: "\u062A\u0623\u0643\u064A\u062F \u0627\u0644\u0627\u0633\u062A\u0631\u062C\u0627\u0639", onClose: () => setPending(null) }, /* @__PURE__ */ React.createElement("div", { className: "note warn" }, /* @__PURE__ */ React.createElement(Icon, { n: "AlertTriangle", size: 20 }), /* @__PURE__ */ React.createElement("div", null, "\u0633\u062A\u064F\u0633\u062A\u0628\u062F\u0644 \u0643\u0644 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062D\u0627\u0644\u064A\u0629. \u0647\u0630\u0627 \u0644\u0627 \u064A\u0645\u0643\u0646 \u0627\u0644\u062A\u0631\u0627\u062C\u0639 \u0639\u0646\u0647 \u0625\u0644\u0627 \u0628\u0646\u0633\u062E\u0629 \u0623\u062E\u0631\u0649. \u0646\u0632\u0651\u0644 \u0646\u0633\u062E\u0629 \u0645\u0646 \u0627\u0644\u062D\u0627\u0644\u064A \u0623\u0648\u0644\u0627\u064B \u0625\u0646 \u0644\u0632\u0645.")), /* @__PURE__ */ React.createElement("div", { className: "card", style: { paddingBlock: 4 } }, /* @__PURE__ */ React.createElement("div", { className: "kv" }, /* @__PURE__ */ React.createElement("span", null, "\u0627\u0644\u0645\u0644\u0641"), /* @__PURE__ */ React.createElement("span", { className: "mono", style: { fontSize: 12 } }, pending.name)), /* @__PURE__ */ React.createElement("div", { className: "kv" }, /* @__PURE__ */ React.createElement("span", null, "\u0627\u0644\u0623\u0639\u0636\u0627\u0621"), /* @__PURE__ */ React.createElement("span", null, pending.members)), pending.at ? /* @__PURE__ */ React.createElement("div", { className: "kv" }, /* @__PURE__ */ React.createElement("span", null, "\u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0646\u0633\u062E\u0629"), /* @__PURE__ */ React.createElement("span", null, fmtTs(Date.parse(pending.at)))) : null), /* @__PURE__ */ React.createElement("div", { className: "btn-pair" }, /* @__PURE__ */ React.createElement(Btn, { kind: "gold", icon: "Check", onClick: doImport }, "\u0627\u0633\u062A\u0631\u062C\u0627\u0639"), /* @__PURE__ */ React.createElement(Btn, { icon: "X", onClick: () => setPending(null) }, "\u0625\u0644\u063A\u0627\u0621"))) : null);
}
function buildReport(db, wk) {
  const iso = (s) => "\u2066" + String(s) + "\u2069";
  const rows = db.members.map((m) => ({ m, p: db.activity[wk] ? db.activity[wk][m.id] : void 0 }));
  const rec = rows.filter((r) => r.p !== void 0);
  const low = rec.filter((r) => lowActivity(r.m, r.p)).sort((a, b) => a.p - b.p);
  const top = [...rec].sort((a, b) => b.p - a.p).slice(0, 3);
  const avg = rec.length ? Math.round(rec.reduce((s, r) => s + r.p, 0) / rec.length) : 0;
  const steal = stealAllMembers(db);
  const gachaEl = db.members.filter((m) => gachaCount(db, wk, m.id) >= GACHA_TARGET);
  const chests = db.chests.filter((c) => chestWeek(c) === wk).length;
  const warns = db.warnings.filter((w) => warnWeek(w) === wk).length;
  const nxt = db.events.filter((e) => e.date >= todayKey()).sort((a, b) => (a.date + (a.time || "")).localeCompare(b.date + (b.time || ""))).slice(0, 3);
  const L = [];
  L.push("🏴 *أبناء الفوضى SOA*");
  L.push(`📅 تقرير الأسبوع الذي بدأ ${fmtFull(wk)}`);
  L.push("");
  L.push(`👥 الأعضاء: ${iso(db.members.length)}`);
  L.push(`⚡ مسجّل نشاطهم: ${iso(rec.length)} · المتوسط ${iso(nf(avg))}`);
  L.push(`📦 الصناديق: ${iso(chests)}`);
  L.push(`💎 مؤهلون للغاتشا (${iso(GACHA_TARGET + "+")}): ${iso(gachaEl.length)}${gachaEl.length ? " (" + gachaEl.map((m) => iso(m.name)).join("، ") + ")" : ""}`);
  L.push(`🗡️ السرقات (تراكمي): ${iso(nf(steal))}`);
  L.push(`⚠️ إنذارات هذا الأسبوع: ${iso(warns)}`);
  if (top.length) {
    L.push("");
    L.push("🏆 الأعلى نشاطاً:");
    top.forEach((r, i) => L.push(`\u200F${i + 1}. ${iso(r.m.name)} — ${iso(nf(r.p))}`));
  }
  if (low.length) {
    L.push("");
    L.push(`\u200F🔴 تحت ${iso(THRESHOLD)} (${iso(low.length)}):`);
    low.forEach((r) => L.push(`\u200F• ${iso(r.m.name)} — ${iso(nf(r.p))}`));
  } else if (rec.length) {
    L.push("");
    L.push(`\u200F✅ لا أحد تحت ${iso(THRESHOLD)}`);
  }
  if (nxt.length) {
    L.push("");
    L.push("📌 فعاليات قادمة:");
    nxt.forEach((e) => L.push(`\u200F• ${iso(e.title || e.name || "فعالية")} — ${fmtShort(e.date)}${e.time ? " " + iso(e.time) : ""}`));
  }
  return { text: L.join("\n"), low: low.length, rec: rec.length, avg, chests, steal, warns, gacha: gachaEl.length, top, lowRows: low, nxt };
}
function Report() {
  const { db, notify } = useApp();
  const [wkSel, setWkSel] = useState(null);
  const cw = currentWeekKey();
  const wk = wkSel || cw;
  const setWk = (k) => setWkSel(k >= cw ? null : k);
  const rep = buildReport(db, wk);
  return h(React.Fragment, null,
    h(WeekNav, { wk, setWk }),
    h("div", { className: "report-kpis" },
      h("div", { className: "card kpi-mini" }, h("small", null, "متوسط النشاط"), h("strong", { className: "mono" }, nf(rep.avg))),
      h("div", { className: "card kpi-mini" }, h("small", null, "السرقات (تراكمي)"), h("strong", { className: "mono t-gold" }, nf(rep.steal))),
      h("div", { className: "card kpi-mini" }, h("small", null, "الصناديق"), h("strong", { className: "mono" }, nf(rep.chests))),
      h("div", { className: "card kpi-mini" }, h("small", null, `تحت ${THRESHOLD}`), h("strong", { className: "mono " + (rep.low ? "t-danger" : "t-ok") }, nf(rep.low)))),
    rep.top.length > 0 && h("section", { className: "card" },
      h("h2", { className: "h-sec" }, "الأعلى نشاطاً"),
      h("div", { className: "divide" }, rep.top.map((r, i) =>
        h("div", { key: r.m.id, className: "list-row" },
          h("span", { className: "hof-rank hof-" + (i + 1) }, i + 1),
          h("div", { className: "lr-main" }, h("bdi", { className: "lr-name" }, r.m.name), h("div", { className: "lr-sub" }, r.m.rank)),
          h("strong", { className: "mono t-gold" }, nf(r.p)))))),
    h("section", { className: "card report-preview" },
      h("h2", { className: "h-sec" }, "معاينة رسالة واتساب"),
      h("pre", { id: "report-text", dir: "rtl" }, rep.text)),
    h("div", { className: "btn-pair" },
      h(Btn, { kind: "gold", icon: "Copy", onClick: () => copyText(rep.text, notify) }, "نسخ التقرير"),
      h(Btn, { icon: "Share2", onClick: () => window.open("https://wa.me/?text=" + encodeURIComponent(rep.text), "_blank", "noopener") }, "إرسال واتساب")));
}
function Alerts({ go }) {
  const { db } = useApp();
  const wk = currentWeekKey();
  const act = db.activity[wk] || {};
  const rec = db.members.filter((m) => act[m.id] !== void 0);
  const low = rec.filter((m) => lowActivity(m, act[m.id])).length;
  const missing = rec.length ? db.members.filter((m) => act[m.id] === void 0 && needsActivity(m)).length : 0;
  const bad = db.members.filter((m) => !validId(m.weid)).length;
  const gachaReady = db.members.filter((m) => gachaCount(db, wk, m.id) >= GACHA_TARGET).length;
  const soon = db.events.filter((e) => e.date === todayKey() || e.date === addDays(todayKey(), 1));
  const items = [];
  const falling=useMemo(()=>decliningMembers(db,wk),[db.members,db.activity,wk]);
  if(falling.length) items.push({icon:"Activity",tone:"bad",text:falling.length+" عضو تراجع نشاطهم خلال 3 أسابيع",to:"comparison"});
  if (gachaReady) items.push({ icon: "Gem", tone: "", text: `${gachaReady} عضو مؤهل للصندوق النادر (${GACHA_TARGET}+ غاتشا)`, to: "chests" });
  if (low) items.push({ icon: "AlertTriangle", tone: "bad", text: `${low} \u0639\u0636\u0648 \u062A\u062D\u062A ${THRESHOLD} \u0647\u0630\u0627 \u0627\u0644\u0623\u0633\u0628\u0648\u0639`, to: "activity" });
  if (missing > 0) items.push({ icon: "Activity", tone: "", text: `${missing} \u0639\u0636\u0648 \u0628\u062F\u0648\u0646 \u0646\u0634\u0627\u0637 \u0645\u0633\u062C\u0651\u0644 \u0647\u0630\u0627 \u0627\u0644\u0623\u0633\u0628\u0648\u0639`, to: "activity" });
  if (bad) items.push({ icon: "Ban", to: "bad", tone: "bad", text: `${bad} \u0645\u0639\u0631\u0651\u0641 \u062A\u0627\u0644\u0641 \u064A\u062D\u062A\u0627\u062C \u062A\u0635\u062D\u064A\u062D\u0627\u064B` });
  soon.forEach((e) => items.push({ icon: "CalendarDays", tone: "", text: `${e.title || e.name || "\u0641\u0639\u0627\u0644\u064A\u0629"} ${e.date === todayKey() ? "\u0627\u0644\u064A\u0648\u0645" : "\u063A\u062F\u0627\u064B"}${e.time ? " " + e.time : ""}` }));
  if (!items.length) return null;
  return /* @__PURE__ */ React.createElement("div", { className: "card alerts", style: { paddingBlock: 6 } }, items.map((a, i) => /* @__PURE__ */ React.createElement("button", { type: "button", key: i, className: "alert-row", disabled: !a.to, onClick: () => a.to && go(a.to) }, /* @__PURE__ */ React.createElement(Icon, { n: a.icon, size: 18, className: a.tone === "bad" ? "t-bad" : "t-gold" }), /* @__PURE__ */ React.createElement("span", null, a.text), a.to ? /* @__PURE__ */ React.createElement(Icon, { n: "ChevronLeft", size: 16, className: "t-mute" }) : null)));
}
function HallOfFame() {
  const { db } = useApp();
  const wk = currentWeekKey();
  const topAct = db.members.map((m) => ({ m, v: (db.activity[wk] || {})[m.id] })).filter((x) => x.v !== void 0).sort((a, b) => b.v - a.v).slice(0, 5);
  const topSteal = db.members.map((m) => ({ m, v: stealLife(db, m.id) })).filter((x) => x.v > 0).sort((a, b) => b.v - a.v).slice(0, 5);
  const rareCounts = {};
  db.chests.filter((c) => c.type === "rare").forEach((c) => {
    const ids = c.memberIds && c.memberIds.length ? c.memberIds : [c.memberId];
    ids.forEach((id) => { rareCounts[id] = (rareCounts[id] || 0) + 1; });
  });
  const topRare = db.members.map((m) => ({ m, v: rareCounts[m.id] || 0 })).filter((x) => x.v > 0).sort((a, b) => b.v - a.v).slice(0, 5);
  const board = (title, icon, list, unit) => h("section", { className: "card hof-sec" },
    h("div", { className: "row", style: { gap: 8, marginBottom: 8 } }, h(Icon, { n: icon, size: 19, className: "t-gold" }), h("h2", { className: "h-sec", style: { margin: 0 } }, title)),
    list.length === 0 ? h("div", { className: "sub" }, "لا توجد بيانات بعد.") :
    h("div", { className: "divide" }, list.map((x, i) => h("div", { key: x.m.id, className: "list-row" },
      h("span", { className: "hof-rank hof-" + (i + 1) }, i + 1),
      h("div", { className: "lr-main" }, h("bdi", { className: "lr-name" }, x.m.name), h("div", { className: "lr-sub" }, x.m.rank)),
      h("strong", { className: "mono t-gold" }, nf(x.v), unit ? " " + unit : "")))));
  return h(React.Fragment, null,
    board("أبطال النشاط (هذا الأسبوع)", "Activity", topAct, "نقطة"),
    board("أبطال السرقات (كل الأوقات)", "Swords", topSteal, ""),
    board("ملوك الصناديق النادرة", "Gem", topRare, "صندوق"));
}
function More({ onSub, onLogout }) {
  const { db, me } = useApp();
  const items = [
    { k:"comparison",icon:"Activity",title:"مقارنة الأسابيع",desc:"متوسط النشاط خلال 8 أسابيع والأعضاء المتراجعون",show:true },
    { k: "hof", icon: "Trophy", title: "لوحة الأبطال", desc: "أعلى 5 في النشاط والسرقات والصناديق النادرة", show: true },
    { k: "attend", icon: "CheckCircle2", title: "الحضور", desc: "تسجيل حضور الأعضاء اليومي", show: true },
    { k: "events", icon: "CalendarDays", title: "الأنشطة والفعاليات", desc: "جدول الفعاليات وتواريخها", show: true, n: db.events.filter((e) => e.date >= todayKey()).length },
    { k: "recruit", icon: "UserPlus", title: "تسجيل عضو جديد", desc: "مع فحص التكرار والحظر", show: can.members(me) },
    { k: "kicks", icon: "Ban", title: "قائمة الطرد", desc: "المعرّفات الممنوعة من الانضمام", show: true, n: db.kicks.length },
    { k: "accounts", icon: "KeyRound", title: "إدارة الحسابات", desc: "إنشاء الحسابات وتحديد الرموز", show: can.leader(me) },
    { k: "report", icon: "Share2", title: "تقرير الأسبوع", desc: "ملخص جاهز للنسخ والمشاركة", show: true },
    { k: "backup", icon: "Download", title: "نسخة احتياطية", desc: "تنزيل واسترجاع كل البيانات", show: can.leader(me) },
    { k: "audit", icon: "ScrollText", title: "سجل العمليات", desc: "من فعل ماذا ومتى", show: can.leader(me) }
  ].filter((i) => i.show);
  return h(React.Fragment, null, h("div", { className: "card row profile-lead" }, h("div", { className: "avatar" }, h(Icon, { n: R(me.role).icon, size: 22 })), h("div", { className: "flex-fill" }, h("div", { className: "font-semibold" }, me.name), h("div", { className: "sub" }, R(me.role).label, " · ", h("span", { className: "mono" }, me.weid)))), h("div", { className: "action-menu" }, items.map((i) => h("button", { type: "button", key: i.k, className: "menu-item", "data-route": i.k, onClick: () => onSub(i.k) }, h("span", { className: "menu-ico" }, h(Icon, { n: i.icon, size: 22 })), h("span", { style: { flex: 1, minWidth: 0 } }, h("span", { style: { display: "block", fontWeight: 600 } }, i.title), h("span", { className: "sub", style: { display: "block" } }, i.desc)), i.n ? h(Badge, { tone: "gold" }, i.n) : null, h(Icon, { n: "ChevronLeft", size: 18, className: "t-mute" })))), h(Btn, { icon: "LogOut", className: "btn-block", onClick: onLogout }, "تسجيل الخروج"));
}
const NAV = [
  { k: "home", label: "الرئيسية", icon: "Users" },
  { k: "steal", label: "السرقات", icon: "Swords" },
  { k: "chests", label: "الصناديق", icon: "Package" },
  { k: "activity", label: "النشاط", icon: "Activity" },
  { k: "more", label: "المزيد", icon: "MoreHorizontal" }
];
const TITLES = {
  comparison:"مقارنة الأسابيع",
  home: "قائمة الأعضاء",
  steal: "فرص السرقات",
  chests: "الصناديق الأسبوعية",
  activity: "النشاط الأسبوعي",
  more: "المزيد",
  attend: "الحضور",
  events: "الأنشطة والفعاليات",
  kicks: "قائمة الطرد",
  recruit: "تسجيل عضو جديد",
  accounts: "إدارة الحسابات",
  audit: "سجل العمليات",
  report: "تقرير الأسبوع",
  backup: "نسخة احتياطية",
  hof: "لوحة الأبطال"
};
const DATA_KEYS = ["demo", "members", "activity", "donations", "stealing", "gacha", "chests", "rotation", "warnings", "events", "attendance", "kicks", "audit"];
function Centered({ children }) {
  return /* @__PURE__ */ React.createElement("div", { style: { minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, padding: 24, textAlign: "center", color: "var(--muted)" } }, children);
}
function SkeletonScreen() {
  const block=name=>h("div",{className:"skel skel-"+name});
  return h("div",{className:"skel-screen gutter col",role:"status","aria-label":"جارٍ تحميل القائمة"},
    h("div",{className:"skel-head"},block("circle"),h("div",{className:"skel-stack"},block("lg"),block("sm"))),
    block("hero"),h("div",{className:"skel-chips"},[0,1,2,3].map(key=>h("i",{className:"skel",key}))),
    Array.from({length:5},(_,key)=>h("div",{key,className:"skel skel-card"})));
}
function App() {
  const FB = window.FB;
  const [db, setDb] = useState(emptyDb);
  const dbRef = useRef(db);
  const apply = (n) => {
    dbRef.current = n;
    setDb(n);
  };
  const [setupDone, setSetupDone] = useState(null);
  const [authUid, setAuthUid] = useState(void 0);
  const [ready, setReady] = useState({ data: false, users: false });
  const [fatal, setFatal] = useState("");
  const [setupErr, setSetupErr] = useState("");
  const direction=useRef(-1);
  const [tab, setTab] = useState("home");
  const [sub, setSub] = useState(null);
  const navHistory = useRef([]);
  const directory = useRef({});
  const drafts = useRef(new Map());
  useEffect(() => {
    drafts.current.clear();
    setMemberId(null);
    setSearchOpen(false);
    directory.current = {};
  }, [authUid]);
  const returnScroll = useRef(0);
  useEffect(() => {
    const old = history.scrollRestoration;
    history.scrollRestoration = "manual";
    return () => { history.scrollRestoration = old; };
  }, []);
  const [online, setOnline] = useState(() => navigator.onLine);
  const [saveState, setSaveState] = useState("saved");
  const pendingSaves = useRef(0);
  const failedSave = useRef(false);
  const failures = useRef([]);
  const [conflict,setConflict]=useState(false);
  useEffect(()=>{
    failures.current=[];
    pendingSaves.current=0;
    failedSave.current=false;
    setConflict(false);
    setSaveState("saved");
  },[authUid]);
  const hasDirtyDrafts = () => {
    for (const v of drafts.current.values()) {
      if (v && Object.keys(v).length > 0) return true;
    }
    return false;
  };
  useEffect(() => {
    const onUnload = (e) => {
      if (hasDirtyDrafts() || pendingSaves.current > 0 || failedSave.current) {
        e.preventDefault();
        e.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", onUnload);
    return () => window.removeEventListener("beforeunload", onUnload);
  }, []);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, window.scrollY / max));
      document.documentElement.style.setProperty("--scroll-p", p.toFixed(4));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => { window.removeEventListener("scroll", onScroll); if (raf) cancelAnimationFrame(raf); };
  }, [tab, sub]);
  // Refresh calendar-dependent screens on day/week rollover, not on every poll.
  const calendarKey=()=>todayKey()+currentWeekKey();
  const [,setCalendar]=useState(calendarKey);
  useEffect(()=>{
    const refresh=()=>{if(!document.hidden) setCalendar(calendarKey());};
    const id=setInterval(refresh,30000);
    document.addEventListener("visibilitychange",refresh);
    return ()=>{clearInterval(id);document.removeEventListener("visibilitychange",refresh);};
  },[]);
  useEffect(() => {
    const onOnline = () => setOnline(true);
    const onOffline = () => setOnline(false);
    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);
    return () => {
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
    };
  }, []);
  const [searchOpen,setSearchOpen]=useState(false);
  const [memberId, setMemberId] = useState(null);
  const [toast, setToast] = useState(null);
  const loginFlag = useRef(false);
  const me = db.users.find((u) => u.id === authUid) || null;
  useEffect(() => {
    FB.hasSetup().then(setSetupDone).catch(() => setSetupDone(true));
    return FB.onAuth((u) => setAuthUid(u ? u.uid : null));
  }, []);
  useEffect(() => {
    setFatal("");
    if (!authUid) {
      apply(emptyDb());
      setReady({ data: false, users: false });
      return;
    }
    const fail = (e) => setFatal(/permission/.test(e && e.code || "") ? "لا تملك صلاحية قراءة البيانات. إمّا أن الحساب غير مفعّل أو تم حذفه، أو لم تُنشر قواعد Firestore بعد." : FB.errMsg(e));
    const off1 = FB.watchData((data,confirmed=true) => {
      const n = { ...dbRef.current };
      DATA_KEYS.forEach((k) => {
        n[k] = data[k] !== void 0 ? data[k] : emptyDb()[k];
      });
      apply(n);
      setReady((r) => ({ ...r, data: true, confirmed }));
    }, fail);
    const off2 = FB.watchUsers((users) => {
      apply({ ...dbRef.current, users });
      setReady((r) => ({ ...r, users: true }));
    }, fail);
    return () => {
      off1();
      off2();
    };
  }, [authUid]);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);
  React.useLayoutEffect(() => {
    window.scrollTo(0, returnScroll.current);
    returnScroll.current = 0;
  }, [tab, sub]);
  const notify = (text, kind = "ok") => setToast({ text, kind, k: Math.random() });
  useRotationSync(db, me, online && ready.data && ready.users, notify);
  const {offerUndo,undoBar}=useUndo(me,notify,setToast);
  const archive=useWeeklyArchive(me,ready.users && ready.confirmed && !fatal,dbRef);
  const mutate = (fn, log, actor, undoLabel) => {
    const prev = dbRef.current;
    const n = JSON.parse(JSON.stringify(prev));
    fn(n);
    const who = actor || me;
    if (log && who) n.audit.unshift({ id: uid(), ts: Date.now(), by: who.name, role: who.role, text: log });
    n.audit = n.audit.slice(0, 300);
    const patch = {};
    DATA_KEYS.forEach(k=>{
      if (sameData(n[k],prev[k])) n[k]=prev[k];
      else patch[k]=n[k];
    });
    n.users=prev.users;
    apply(n);
    if (Object.keys(patch).length) {
      const queue=failures.current;
      const before=Object.fromEntries(Object.keys(patch).map(k=>[k,prev[k]]));
      pendingSaves.current += 1;
      setSaveState("saving");
      FB.save(patch,prev).then(() => {
        if(queue===failures.current && undoLabel) offerUndo(prev,patch,undoLabel);
      }).catch((e) => {
        if(queue!==failures.current) return;
        failedSave.current = true;
        queue.push({before,patch});
        notify(FB.errMsg(e), "warn");
      }).finally(() => {
        if(queue!==failures.current) return;
        pendingSaves.current = Math.max(0, pendingSaves.current - 1);
        if (pendingSaves.current === 0) setSaveState(failedSave.current ? "error" : "saved");
      });
    }
  };
  mutate.undoable=(fn,log)=>mutate(fn,log,null,log || "حذف الحضور");
  const retrySave = async () => {
    const queue=failures.current;
    if(!queue.length || pendingSaves.current) return;
    pendingSaves.current += 1;
    setSaveState("saving");
    try {
      const count=queue.length;
      for(let i=0;i<count;i++){
        const job=queue[0];
        const saved=await FB.restoreChange(data=>queue===failures.current ? retryPatch(data,job) : null);
        if(queue!==failures.current)return;
        if(!saved){setConflict(true);return;}
        queue.shift();
        setConflict(false);
      }
      notify("تمت إعادة الحفظ بنجاح");
    } catch(e) {
      if(queue===failures.current)notify(FB.errMsg(e),"warn");
    } finally {
      if(queue!==failures.current)return;
      failedSave.current=queue.length>0;
      pendingSaves.current = Math.max(0, pendingSaves.current - 1);
      if (pendingSaves.current === 0) setSaveState(failedSave.current ? "error" : "saved");
    }
  };
  useEffect(() => {
    if (!me || me.role !== "leader" || !ready.data) return;
    const k = norm(me.weid).toLowerCase();
    const ex = db.members.find((x) => x.leader || norm(x.weid).toLowerCase() === k);
    if (ex && ex.leader && ex.rank === LEADER_RANK && ex.name === me.name && ex.weid === me.weid) return;
    mutate((n) => {
      let x = n.members.find((y) => y.leader || norm(y.weid).toLowerCase() === k);
      if (!x) {
        n.members.unshift({ id: uid(), name: me.name, weid: me.weid, rank: LEADER_RANK, joined: todayKey(), fake: false, leader: true });
      } else {
        x.leader = true; x.rank = LEADER_RANK; x.name = me.name; x.weid = me.weid;
      }
    });
  }, [me && me.id, me && me.name, me && me.weid, ready.data, db.members.length]);
  useEffect(() => {
    if (me && ready.data && loginFlag.current) {
      loginFlag.current = false;
      mutate(() => {
      }, "تسجيل دخول", me);
    }
  }, [me && me.id, ready.data]);
  const cleaned = useRef(false);
  useEffect(() => {
    if (!me || me.role !== "leader" || !ready.users || cleaned.current) return;
    const old = db.users.filter((u) => u.role !== "leader" && u.role !== "admin");
    if (!old.length) return;
    cleaned.current = true;
    Promise.all(old.map((u) => FB.deleteUser(u).catch(() => null))).then(() => {
      mutate(() => {
      }, `\u062D\u0630\u0641 ${old.length} \u062D\u0633\u0627\u0628 \u0642\u062F\u064A\u0645 (\u0646\u0638\u0627\u0645 \xAB\u0645\u0633\u0624\u0648\u0644\xBB \u0627\u0644\u062C\u062F\u064A\u062F)`);
      notify(`\u062D\u064F\u0630\u0641\u062A ${old.length} \u062D\u0633\u0627\u0628\u0627\u062A \u0642\u062F\u064A\u0645\u0629. \u0623\u0646\u0634\u0626 \u062D\u0633\u0627\u0628\u0627\u062A \u0627\u0644\u0645\u0633\u0624\u0648\u0644\u064A\u0646 \u0645\u0646 \u062C\u062F\u064A\u062F`);
    });
  }, [me && me.id, ready.users, db.users.length]);
  const onLogin = () => {
    directory.current = {};
    loginFlag.current = true;
    navHistory.current = [];
    setTab("home");
    setSub(null);
  };
  const onFail = () => {
  };
  const onSetup = async ({ name, weid, pw, demo }) => {
    setSetupErr("");
    const data = { ...emptyDb(), ...demo ? demoData() : {} };
    delete data.users;
    data.members = [{ id: uid(), name, weid: norm(weid), rank: LEADER_RANK, joined: todayKey(), fake: false, leader: true }, ...data.members || []];
    data.audit = [{ id: uid(), ts: Date.now(), by: name, role: "leader", text: "تسجيل الرئيس وبدء النظام" }];
    try {
      await FB.setupFirst({ name, weid, pw, data });
      setSetupDone(true);
    } catch (e) {
      setSetupErr(FB.errMsg(e));
    }
  };
  const onLogout = () => {
    if(me?.id) clearSessionEdits(me.id);
    directory.current = {};
    FB.signOut();
    navHistory.current = [];
    setSub(null);
    setTab("home");
  };
  if (fatal) return /* @__PURE__ */ React.createElement(Centered, null, /* @__PURE__ */ React.createElement(Icon, { n: "AlertTriangle", size: 36, className: "t-danger" }), /* @__PURE__ */ React.createElement("div", { style: { maxWidth: 360 } }, fatal), /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn btn-gold", onClick: onLogout }, "تسجيل الخروج"));
  if (setupDone === null || authUid === void 0) return h(SkeletonScreen, null);
  if (!authUid) return setupDone ? /* @__PURE__ */ React.createElement(Login, { db, onLogin, onFail }) : /* @__PURE__ */ React.createElement(Setup, { onCreate: onSetup, error: setupErr });
  if (!ready.data || !ready.users) return h(SkeletonScreen, null);
  if (!me) return /* @__PURE__ */ React.createElement(Centered, null, "هذا الحساب غير مفعّل أو تم حذفه.", /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn btn-gold", onClick: onLogout }, "خروج"));
  const page = tab === "more" && sub ? sub : tab;
  const currentRoute = () => ({ tab, sub, y: window.scrollY });
  const goTab = (k) => {
    if (!NAV.some(n => n.k === k)) return goSub(k);
    if (k === tab && !sub) {
      window.scrollTo({ top: 0, behavior: calmMotion() || matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
      return;
    }
    const pos = key=>NAV.findIndex(n=>n.k===key);
    direction.current=pos(k)>pos(tab) ? -1 : 1;
    navHistory.current.push(currentRoute());
    history.pushState({ nav: 1 }, "");
    if (k!==tab) flashReaper();
    setTab(k);
    setSub(null);
  };
  const goSub = (k) => {
    direction.current=-1;
    navHistory.current.push(currentRoute());
    history.pushState({ nav: 1 }, "");
    setTab("more");
    setSub(k);
  };
  const popRoute = () => {
    const previous = navHistory.current.pop();
    if (!previous) return false;
    direction.current=previous.tab===tab || NAV.findIndex(n=>n.k===previous.tab)<NAV.findIndex(n=>n.k===tab) ? 1 : -1;
    returnScroll.current = previous.y;
    setTab(previous.tab);
    setSub(previous.sub);
    return true;
  };
  window.__appBack = popRoute;
  const goBack = () => {
    if (memberId) { setMemberId(null); return; }
    if (navHistory.current.length) history.back();
    else { setTab("home"); setSub(null); }
  };
  let body = null;
  if (page === "home") body = h(Home, { openMember: setMemberId, go: goTab, view: directory });
  else if (page === "steal") body = /* @__PURE__ */ React.createElement(Stealing, null);
  else if (page === "chests") body = /* @__PURE__ */ React.createElement(Chests, null);
  else if (page === "activity") body = /* @__PURE__ */ React.createElement(ActivityPage, null);
  else if (page === "more") body = /* @__PURE__ */ React.createElement(More, { onSub: goSub, onLogout });
  else if (page === "attend") body = /* @__PURE__ */ React.createElement(Attendance, null);
  else if (page === "events") body = /* @__PURE__ */ React.createElement(Events, null);
  else if (page === "kicks") body = /* @__PURE__ */ React.createElement(Kicks, null);
  else if (page === "recruit") body = can.members(me) ? /* @__PURE__ */ React.createElement(Recruit, null) : /* @__PURE__ */ React.createElement(Empty, { icon: "Lock", title: "لا تملك الصلاحية" });
  else if (page === "accounts") body = can.leader(me) ? /* @__PURE__ */ React.createElement(Accounts, null) : /* @__PURE__ */ React.createElement(Empty, { icon: "Lock", title: "لا تملك الصلاحية" });
  else if (page === "report") body = /* @__PURE__ */ React.createElement(Report, null);
  else if (page === "comparison") body = h(Comparison,{openMember:setMemberId});
  else if (page === "hof") body = h(HallOfFame, null);
  else if (page === "backup") body = can.leader(me) ? /* @__PURE__ */ React.createElement(Backup, null) : /* @__PURE__ */ React.createElement(Empty, { icon: "Lock", title: "لا تملك الصلاحية" });
  else if (page === "audit") body = can.leader(me) ? /* @__PURE__ */ React.createElement(Audit, null) : /* @__PURE__ */ React.createElement(Empty, { icon: "Lock", title: "لا تملك الصلاحية" });
  const atRoot = page === "home" && !navHistory.current.length;
  const sync = !online ? "بلا اتصال" : saveState === "saving" ? "جارٍ الحفظ" : saveState === "error" ? "تعذّر الحفظ" : "متصل · محفوظ";
  return h(Ctx.Provider, { value: { db, me, mutate, notify, drafts, offerUndo, archive } },
    h("header", { className: "header" },
      h("div", { className: "header-in gutter col" },
        atRoot ? h("span", { className: "brand-mark", "aria-hidden": true }) :
          h("button", { type: "button", className: "icon-btn back-action", "aria-label": "رجوع للصفحة السابقة", onClick: goBack },
            h(Icon, { n: "ArrowRight", size: 23, sw: 2.2 })),
        h("div", { className: "header-heading" },
          h("h1", { className: "header-title", key: page }, TITLES[page]),
          h("div", { className: "header-meta" }, h("span", { className: "header-sub" }, "SOA"),
            h("span", { className: "sync-state " + (!online ? "is-offline" : "is-" + saveState), role: "status" },
              h("i", { "aria-hidden": true }), sync))),
        h("soa-theme"),
        h("button",{type:"button",className:"icon-btn global-search","aria-label":"البحث الشامل","aria-haspopup":"dialog",onClick:()=>setSearchOpen(true)},h(Icon,{n:"Search",size:20})),
        h("div", { className: "role-chip", title:R(me.role).label }, h(Icon, { n: R(me.role).icon, size: 16 }), R(me.role).label))),
    h("main", { className: "main gutter col", key: page, "data-page": page, style:{"--origin":direction.current*16+"px"} },
      saveState === "error" ? h("div", { className: "note warn save-error-banner", role: "alert" },
        h(Icon, { n: "AlertTriangle", size: 18 }),
        h("span", { style: { flex: 1 } }, conflict ? "تغيّرت نفس البيانات. لم نستبدل التعديل الأحدث." : "تعذّر حفظ بعض التعديلات. تحقق من الاتصال ثم أعد المحاولة."),
        conflict && h(ConfirmBtn,{label:"تجاهل التعديل المتعارض",onConfirm:()=>{
          failures.current.shift();setConflict(false);
          failedSave.current=failures.current.length>0;
          if(!failedSave.current)setSaveState("saved");
        }}),
        h(Btn, { kind: "gold", className: "btn-sm", icon: "RotateCw", onClick: retrySave }, "إعادة المحاولة")) : null,
      body),
    h("nav", { className: "nav", "aria-label": "التنقل الرئيسي" },
      h("div", { className: "nav-in col", style: { "--selected": NAV.findIndex(n => n.k === tab) } },
        h("div", { className: "nav-slider", "aria-hidden": true }),
        NAV.map(n => h("button", { type: "button", key: n.k, className: "nav-btn" + (tab === n.k ? " on" : ""),
          "aria-current": tab === n.k ? "page" : undefined, onClick: () => goTab(n.k) },
          h(Icon, { n: n.icon, size: 22, sw: tab === n.k ? 2.2 : 1.8 }), h("span", null, n.label))))),
    searchOpen && h(GlobalSearch,{close:()=>setSearchOpen(false),openMember:id=>{setSearchOpen(false);setMemberId(id);}}),
    undoBar,
    memberId ? h(MemberSheet, { id: memberId, onClose: () => setMemberId(null) }) : null,
    toast ? h("div", { className: "toast-wrap", key: toast.k },
      h("div", { className: "toast" + (toast.kind === "warn" ? " warn" : ""), role: "status" },
        h(Icon, { n: toast.kind === "warn" ? "AlertTriangle" : "CheckCircle2", size: 18 }), toast.text)) : null);
}
function Root() {
  useClickFeedback();
  const [splash, setSplash] = useState(true);
  useEffect(() => {
    const replay = () => setSplash(true);
    window.addEventListener("soa-replay",replay);
    return () => window.removeEventListener("soa-replay",replay);
  }, []);
  return React.createElement(React.Fragment, null, React.createElement(App, null), splash ? React.createElement(Splash, { onDone: () => setSplash(false) }) : null);
}
document.addEventListener("pointerdown", (e) => { window.__lastTap = e.target && e.target.closest ? (e.target.closest("button,.list-row,input,label") || e.target) : null; }, true);
document.documentElement.classList.add("booting");
document.documentElement.dir = "rtl";
document.documentElement.lang = "ar";
window.startApp = function() {
  if (window.__started) return;
  window.__started = true;
  ReactDOM.createRoot(document.getElementById("root")).render(/* @__PURE__ */ React.createElement(Root, null));
};
if (window.FB) window.startApp();
setTimeout(() => {
  if (!window.__started) document.getElementById("root").innerHTML = '<div style="min-height:100vh;display:grid;place-items:center;padding:24px;text-align:center;color:#a39b87">تعذّر الاتصال بخدمة Firebase. تحقق من الإنترنت وأعد تحميل الصفحة.</div>';
}, 12e3);
