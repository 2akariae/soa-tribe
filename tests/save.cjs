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
  await env.window.FB.save({activity:{week:{"a.1":22,b:30}}},base);
  await env.window.FB.save({activity:{week:{"a.1":20}}},base);
  assert.deepEqual(writes.map(([p,v,...rest])=>[p.parts,v,...rest]),[
    [["activity","week","a.1"],22],[["activity","week","b"],null]
  ]);
  console.log("PASS Firebase module startup and isolated member edits");
})();
