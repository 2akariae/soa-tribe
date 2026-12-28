const assert=require("node:assert/strict");
const rules=require("node:fs").readFileSync(require.resolve("../firestore.rules"),"utf8");
require("@firebase/eslint-plugin-security-rules/parser").parseForESLint(rules,{filePath:"firestore.rules"});
const {handle}=require("../api/accounts");
const email="123-abcd@soa.app";
const docs={"users/owner":{role:"leader"},"users/staff":{role:"admin",email,weid:"123"},"logins/123":{uid:"staff",email}};
const calls=[];
const db={
  collection:c=>({doc:id=>({path:c+"/"+id,async get(){return {data:()=>docs[this.path]}}})}),
  runTransaction:fn=>fn({getAll:(...refs)=>Promise.all(refs.map(r=>r.get())),delete:r=>calls.push(r.path)})
};
const auth={verifyIdToken:async uid=>({uid}),getUser:async()=>({email}),
  updateUser:async id=>calls.push("reset:"+id),deleteUser:async id=>calls.push("delete:"+id)};
async function request(action,caller="owner",uid="staff"){
  const res={setHeader(){},status(code){this.code=code;return this;},json(data){this.data=data;}};
  await handle({method:"POST",headers:{"content-type":"application/json",authorization:"Bearer "+caller},
    body:{action,uid,key:"123",password:"test-value"}},res,()=>({db,auth}));
  return res;
}
(async()=>{
  process.env.SOA_FIREBASE_WEB_KEY="mock";
  global.fetch=async()=>({ok:false,status:400});
  assert.equal((await request("login")).code,401);
  global.fetch=async()=>({ok:true,status:200,json:async()=>({localId:"staff"})});
  assert.deepEqual((await request("login")).data,{email});
  assert.equal((await request("reset","staff","owner")).code,403);
  assert.equal((await request("delete","owner","owner")).code,403);
  assert.equal((await request("reset")).code,200);
  assert.equal((await request("delete")).code,200);
  assert.deepEqual(calls,["reset:staff","delete:staff","users/staff","logins/123"]);
  console.log("PASS login, leader-only access, same UID reset and account cleanup");
})();
