const assert = require("node:assert/strict");
const vm = require("node:vm");
const fs = require("node:fs");
const path = require("node:path");
let draft = {};
const context = { db: { stealing: {} }, mutate: fn => fn(context.db), notify() {} };
const sandbox = {
  window: { addEventListener() {} },
  document: { addEventListener() {}, documentElement: { classList: { add() {} } } },
  setTimeout() {},
  React: {
    createContext() {}, useContext: () => context, useEffect() {},
    useState: () => [draft, update => { draft = update(draft); }],
    createElement: (type, props, ...children) => ({ type, props, children })
  }
};
const code = fs.readFileSync(path.join(__dirname, "../app.js"), "utf8");
const { MemberStealing, can, ALL_PERMS, currentWeekKey, stealLife } = vm.runInNewContext(
  code + "\n;({ MemberStealing, can, ALL_PERMS, currentWeekKey, stealLife })", sandbox);
const render = () => MemberStealing({ member: { id: "a", name: "Test" }, back() {} });
context.me = {role:"admin", perms:["members"]};
assert.equal(render(), null);
context.me.perms = ALL_PERMS;
for (const key of ["members","activity","chests","events","steal"]) assert.ok(can[key](context.me));
assert.equal(can.leader(context.me), false);
const week = "w:" + currentWeekKey();
const rows = context.db.stealing;
rows[week] = {a:2, b:8};
rows["w:2024-01-01"] = {a:4};
const controls = () => render().children[0].children;
const input = controls()[1][0].children[0];
input.props.onChange({target:{value:"7"}});
assert.equal(controls()[2].props.disabled, false);
controls()[2].props.onClick();
assert.equal(stealLife(context.db,"a"),11);
assert.equal(rows[week].b,8);
draft = {[week]:""};
assert.equal(controls()[2].props.disabled,true);
draft = {"w:2024-01-01":"0"};
controls()[2].props.onClick();
assert.equal(stealLife(context.db,"a"),7);
assert.equal(rows["w:2024-01-01"],undefined);
console.log("PASS full and limited access, weekly edits, totals, empty input, zero");
