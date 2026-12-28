// Vercel Node function. Credentials and password checks stay server-side.
const {initializeApp,getApps,cert}=require("firebase-admin/app");
const {getAuth}=require("firebase-admin/auth");
const {getFirestore}=require("firebase-admin/firestore");

function services(){
  const credentials=JSON.parse(process.env.SOA_FIREBASE_ADMIN);
  if(credentials.project_id!=="anarchy-86ae0") throw new Error("project mismatch");
  const app=getApps().find(a=>a.name==="soa") || initializeApp({credential:cert(credentials)},"soa");
  return {auth:getAuth(app),db:getFirestore(app)};
}

async function handle(req,res,connect=services){
  res.setHeader("Cache-Control","private, no-store");
  const fail=status=>res.status(status).json({error:status===503?"unavailable":"denied"});
  if(req.method!=="POST")return fail(405);
  if(!/^application\/json(?:;|$)/i.test(req.headers["content-type"]||""))return fail(415);
  const {action,key,password,uid}=req.body||{};
  if(!["login","reset","delete"].includes(action))return fail(400);
  if(action==="login" && connect===services && (!process.env.SOA_FIREBASE_ADMIN || !process.env.SOA_FIREBASE_WEB_KEY)){
    res.setHeader("X-SOA-Login","legacy");
    return fail(503);
  }
  if(action!=="delete" && (typeof password!=="string" || !password || password.length>4096))return fail(400);
  try{
    const {auth,db}=connect();
    if(action==="login"){
      if(typeof key!=="string" || !/^[a-z0-9]{1,128}$/.test(key))return fail(401);
      const link=(await db.collection("logins").doc(key).get()).data();
      if(!process.env.SOA_FIREBASE_WEB_KEY)return fail(503);
      // Same response for unknown ID and wrong password. Never return another user's tokens.
      const response=await fetch("https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key="+encodeURIComponent(process.env.SOA_FIREBASE_WEB_KEY),{
        method:"POST",headers:{"Content-Type":"application/json"},signal:AbortSignal.timeout(8000),
        body:JSON.stringify({email:link?.email || "unknown@soa.invalid",password,returnSecureToken:true})
      });
      if(response.status>=500 || response.status===429)return fail(503);
      if(!response.ok || !link || (await response.json()).localId!==link.uid)return fail(401);
      return res.status(200).json({email:link.email});
    }
    const token=/^Bearer (\S+)$/.exec(req.headers.authorization||"")?.[1];
    if(!token || typeof uid!=="string" || !/^[a-zA-Z0-9_-]{1,128}$/.test(uid))return fail(403);
    const caller=await auth.verifyIdToken(token,true).catch(()=>null);
    if(!caller || caller.uid===uid)return fail(403);
    const users=db.collection("users");
    const leader=users.doc(caller.uid), target=users.doc(uid);
    if((await leader.get()).data()?.role!=="leader")return fail(403);
    const profile=(await target.get()).data();
    if(profile?.role!=="admin" || !/^[a-z0-9]+-[a-z0-9]+@soa\.app$/.test(profile.email))return fail(403);
    const login=db.collection("logins").doc(String(profile.weid).toLowerCase().replace(/[^a-z0-9]/g,""));
    const link=(await login.get()).data();
    if(link?.uid!==uid || link.email!==profile.email)return fail(403);
    const account=await auth.getUser(uid).catch(e=>{
      if(e.code!=="auth/user-not-found")throw e;
      return null;
    });
    if(account && account.email!==profile.email)return fail(403);
    if(action==="reset"){
      if(!account || password.length<6)return fail(400);
      await auth.updateUser(uid,{password});
    }else{
      // Keep references until Auth deletion succeeds so a partial failure can be retried.
      if(account)await auth.deleteUser(uid);
      await db.runTransaction(async tx=>{
        const [owner,user,mapping]=await tx.getAll(leader,target,login);
        if(owner.data()?.role!=="leader" || user.data()?.role!=="admin" ||
          user.data().email!==profile.email || mapping.data()?.uid!==uid)throw new Error("changed");
        tx.delete(target);
        tx.delete(login);
      });
    }
    return res.status(200).json({ok:true});
  }catch{return fail(503);}
}
module.exports=(req,res)=>handle(req,res);
module.exports.handle=handle;
