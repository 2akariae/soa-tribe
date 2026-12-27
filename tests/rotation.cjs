const assert = require("node:assert/strict");
const vm = require("node:vm");
const fs = require("node:fs");
const code = fs.readFileSync(require.resolve("../app.js"), "utf8");
const env = {
  window: {addEventListener() {}}, document: {addEventListener() {}, documentElement: {classList: {add() {}}}},
  React: {createContext() {}}, setTimeout() {}, crypto: require("node:crypto").webcrypto
};
const { shuffleTurns, startRotation, advanceRotation, rotationChange, weekDeadline, currentWeekKey } =
  vm.runInNewContext(code + "\n;({shuffleTurns,startRotation,advanceRotation,rotationChange,weekDeadline,currentWeekKey})", env);
const wk = "2026-12-19", next = "2026-12-26", later = "2027-01-02";
const localHour = new Intl.DateTimeFormat("en-GB", { timeZone:"Africa/Casablanca", hour:"2-digit", hourCycle:"h23" });
const cutoff = [19,20,21,22].map(hour => Date.UTC(2026,11,26,hour)).find(t => localHour.format(t)==="21");
assert.ok(cutoff);
assert.equal(weekDeadline(currentWeekKey(cutoff - 1000)), cutoff);
assert.equal(weekDeadline(currentWeekKey(cutoff)), cutoff + 7 * 86400000);
for (const date of ["2026-02-14", "2026-03-21"]) {
  const end = weekDeadline(date);
  assert.equal(currentWeekKey(end - 1), date);
  assert.notEqual(currentWeekKey(end), date);
  assert.equal(localHour.format(end), "21");
}
assert.equal(currentWeekKey(cutoff-1000), wk);
assert.equal(currentWeekKey(cutoff), next);
const ids = ["a","b","c","d","e"];
const { arrangeTurns, resetRotation, appendTurn } = vm.runInNewContext(
  code + "\n;({arrangeTurns,resetRotation,appendTurn})", {...env});
const pool = [...ids,"f","g"];
const fb = fs.readFileSync(require.resolve("../firebase.js"),"utf8");
const project = vm.runInNewContext(fb.slice(fb.indexOf("function turnView("),fb.indexOf("const key =")) + "\nturnView");
const view = project([{id:"a",name:"A",weid:"987654"},{id:"b",name:"B",weid:"45678"},
  {id:"c",name:"A",weid:"987321"}],{queue:["b","a","c"],week:wk,pins:[{id:"a",place:2}],history:[{points:1}]});
assert.deepEqual(JSON.parse(JSON.stringify(view)),{names:["B","A · …654","A · …321"],phase:"running",week:wk});
assert.equal(project([],{waiting:true}).phase,"waiting");
assert.equal(project([],{queue:[]}).phase,"done");
for (let i=0;i<30;i++) {
  const order = arrangeTurns(pool,[{id:"a",place:3},{id:"b",place:6}]);
  assert.equal(order[2],"a");
  assert.equal(order[5],"b");
  assert.deepEqual([...order].sort(),pool);
}
for (const pins of [[{id:"a",place:6}], [{id:"z",place:1}],
  [{id:"a",place:1},{id:"a",place:2}], [{id:"a",place:2},{id:"b",place:2}]])
  assert.equal(arrangeTurns(ids,pins),null);
const test = { members:pool.map(id=>({id,name:id,weid:id})), activity:{[wk]:{a:1500,b:1550}} };
const original = test.rotation = startRotation(test,["a","b"],wk,"one");
test.rotation = appendTurn(test,"one","c",next);
assert.deepEqual([...test.rotation.queue],["a","b","c"]);
assert.equal(resetRotation(test,original,"two"),null);
assert.equal(appendTurn(test,"one","c",next),null);
assert.equal(appendTurn(test,"old","d",next),null);
test.rotation = advanceRotation(test,next);
assert.deepEqual([...test.rotation.queue],["b","c"]);
assert.equal(appendTurn(test,"one","a",next),null);
test.rotation = resetRotation(test,test.rotation,"two");
assert.equal(test.rotation.history[0].member.id,"a");
assert.equal(test.rotation.queue.length,0);
assert.ok(startRotation(test,["a","c"],next,"three"));
for (let i=0;i<20;i++) assert.deepEqual(shuffleTurns(ids).sort(), ids);
const db = { members: ids.map(id => ({id, name:id, weid:id})), activity:{} };
assert.equal(startRotation(db, ["a","a"], wk, "id"), null);
assert.equal(startRotation(db, ["a","x"], wk, "id"), null);
db.rotation = startRotation(db, ids, wk, "id");
assert.equal(startRotation(db, ids, wk, "second"), null);
assert.equal(rotationChange(db, {role:"admin",perms:["members"]},db.rotation,"test"), null);
db.activity[wk]={a:1499,b:0,c:1500,d:1250};
assert.equal(advanceRotation(db,next),null);
db.activity[wk].e=1600;
assert.equal(advanceRotation(db,wk),null);
const first=advanceRotation(db,next);
assert.deepEqual([...first.queue], ["a","b","e","d"]);
assert.equal(first.history[0].member.id,"c");
assert.deepEqual([...first.history[0].moved].sort(),["a","b","d"]);
assert.equal(advanceRotation({...db,rotation:first},next),null);
db.activity[next]={a:1600,b:1500,e:0,d:1500};
const second=advanceRotation(db,later);
assert.deepEqual([...second.queue],["b","d","e"]);
assert.equal(second.history[0].member.id,"a");
assert.deepEqual([...db.rotation.order],ids);
db.activity[wk]={a:0,b:0,c:0,d:0,e:0};
const none=advanceRotation(db,next);
assert.equal(none.history[0].member,null);
assert.deepEqual([...none.queue],ids);
db.members=db.members.slice(1);
assert.deepEqual([...advanceRotation(db,wk).queue],ids.slice(1));
console.log("PASS weekly scheduling, cutoff, one-place delays, missing data, permissions and repeated updates");
