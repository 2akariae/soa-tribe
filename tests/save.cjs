const fs=require("node:fs");
const vm=require("node:vm");
const assert=require("node:assert/strict");
const source=fs.readFileSync(require.resolve("../firebase.js"),"utf8");
const writes=[];
const env={
  window:{},firebaseConfig:{}, initializeApp(){},getAuth(){},initializeFirestore(){},
  persistentLocalCache(){},persistentMultipleTabManager(){},doc(){},
  FieldPath:class {constructor(...parts){this.parts=parts}},
  updateDoc:(_, ...fields)=>writes.push(fields),deleteField:()=>null
};
vm.runInNewContext(source.replace(/^import [^;]+;/gm,""),env);
(async()=>{
  const base={activity:{week:{"a.1":20,b:30}}};
  let lookups=0;
  env.getDoc=async()=>{lookups++;return {exists:()=>true,data:()=>({email:"test@soa.app"})};};
  env.signInWithEmailAndPassword=async(_,email)=>assert.equal(email,"test@soa.app");
  env.fetch=async()=>({status:503,headers:{get:()=>"legacy"}});
  await env.window.FB.signIn("123","mock");
  for(const status of [401,403,503]){
    env.fetch=async()=>({status,headers:{get:()=>null}});
    await assert.rejects(env.window.FB.signIn("123","mock"));
  }
  assert.equal(lookups,1);
  await env.window.FB.save({activity:{week:{"a.1":22,b:30}}},base);
  await env.window.FB.save({activity:{week:{"a.1":20}}},base);
  assert.deepEqual(writes.map(([p,v,...rest])=>[p.parts,v,...rest]),[
    [["activity","week","a.1"],22],[["activity","week","b"],null]
  ]);
  await env.window.FB.save({activity:{}},base);
  assert.equal(writes[2].length,4);
  assert.deepEqual(writes[2][0].parts,["activity","week","a.1"]);
  await assert.rejects(env.window.FB.save({activity:{}}),/baseline/);
  const retry=vm.runInNewContext(fs.readFileSync(require.resolve("../app.js"),"utf8")+"\n;retryPatch",{
    window:{addEventListener(){}},React:{createContext(){}},setTimeout(){},
    document:{addEventListener(){},documentElement:{classList:{add(){}}}}
  });
  const job={before:{...base,audit:[]},patch:{activity:{week:{"a.1":22,b:30}},audit:[{id:"mine"}]}};
  const live={activity:{week:{"a.1":20,b:42,c:5}},audit:[{id:"other"}]};
  const result=retry(live,job);
  assert.deepEqual(structuredClone(result),{activity:{week:{"a.1":22,b:42,c:5}},audit:[{id:"mine"},{id:"other"}]});
  assert.deepEqual(structuredClone(retry(result,job)),{});
  live.activity.week["a.1"]=50;
  assert.equal(retry(live,job),null);
  assert.equal(live.activity.week.b,42);
  console.log("PASS startup, isolated member edits, conflict and idempotent retry");
})();
