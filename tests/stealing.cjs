const assert = require("node:assert/strict");
const vm = require("node:vm");
const fs = require("node:fs");
const path = require("node:path");
let draft = {};
const context = { db: { stealing: {}, members: [{ id: "a", name: "Test" }, { id: "b", name: "Other" }] }, mutate: fn => fn(context.db), notify() {} };
const sandbox = {
  window: { addEventListener() {} },
  document: { addEventListener() {}, documentElement: { classList: { add() {} } } },
  setTimeout() {},
  React: {
    createContext() {}, useContext: () => context, useEffect() {},
    useState: () => [draft, update => { draft = typeof update === "function" ? update(draft) : update; }],
    createElement: (type, props, ...children) => ({ type, props, children })
  }
};
const code = fs.readFileSync(path.join(__dirname, "../app.js"), "utf8");
const { MemberStealing, can, ALL_PERMS, STEAL_TOTAL, currentWeekKey, stealLife, setStealTotal, stealAllMembers } = vm.runInNewContext(
  code + "\n;({ MemberStealing, can, ALL_PERMS, STEAL_TOTAL, currentWeekKey, stealLife, setStealTotal, stealAllMembers })", sandbox);

const render = () => MemberStealing({ member: { id: "a", name: "Test" }, back() {} });
context.me = { role: "admin", perms: ["members"] };
assert.equal(render(), null);
assert.ok(can.members(context.me));
context.me.perms = ALL_PERMS;
for (const key of ["members", "activity", "chests", "events", "steal"]) assert.ok(can[key](context.me));
assert.equal(can.leader(context.me), false);

// Legacy weekly + dated entries sum seamlessly into cumulative total.
const week = "w:" + currentWeekKey();
context.db.stealing = {
  [week]: { a: 2, b: 8 },
  "w:2024-01-01": { a: 4 },
  "2023-12-01": { a: 3 }
};
assert.equal(stealLife(context.db, "a"), 9);
assert.equal(stealLife(context.db, "b"), 8);
assert.equal(stealAllMembers(context.db), 17);

// Editing member 'a' directly updates cumulative total and consolidates ONLY 'a'.
draft = { [STEAL_TOTAL]: "12" };
const controls = () => render().children.flat(Infinity).filter(Boolean);
const saveBtn = controls().find(el => el.type && el.children?.includes("حفظ السرقات"));
assert.equal(saveBtn.props.disabled, false);
saveBtn.props.onClick();
assert.equal(stealLife(context.db, "a"), 12);
assert.equal(context.db.stealing[STEAL_TOTAL].a, 12);
assert.equal(context.db.stealing[week].b, 8);
assert.equal(context.db.stealing[week].a, undefined);
assert.equal(context.db.stealing["w:2024-01-01"], undefined);
assert.equal(context.db.stealing["2023-12-01"], undefined);

// Empty input disables Save to avoid accidentally erasing lifetime count.
draft = { [STEAL_TOTAL]: "" };
const saveBtnBlank = controls().find(el => el.type && el.children?.includes("حفظ السرقات"));
assert.equal(saveBtnBlank.props.disabled, true);

// Explicit zero clears member total cleanly.
draft = { [STEAL_TOTAL]: "0" };
const saveBtnZero = controls().find(el => el.type && el.children?.includes("حفظ السرقات"));
assert.equal(saveBtnZero.props.disabled, false);
saveBtnZero.props.onClick();
assert.equal(stealLife(context.db, "a"), 0);
assert.equal(context.db.stealing[STEAL_TOTAL], undefined);
assert.equal(stealLife(context.db, "b"), 8);

// Helper handles direct >999 cumulative counts.
setStealTotal(context.db, "b", 1250);
assert.equal(stealLife(context.db, "b"), 1250);
assert.equal(context.db.stealing[week], undefined);
console.log("PASS cumulative stealing access, legacy aggregation, per-member consolidation, blank safety, zero, >999 totals");
