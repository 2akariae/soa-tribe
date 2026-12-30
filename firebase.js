// Firebase (ES module via CDN, bla bundler). Kay-exposi window.FB l app.js
import { initializeApp, deleteApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, updatePassword, deleteUser as removeNewUser, initializeAuth, inMemoryPersistence }
  from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore, initializeFirestore, persistentLocalCache, persistentMultipleTabManager, doc, collection, getDoc, FieldPath, deleteField, updateDoc, onSnapshot, writeBatch, runTransaction }
  from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

import {firebaseConfig} from "./firebase-config.js";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
// cache offline (IndexedDB): l-app kat-khdm b data a5ira ila tqt3 net. Ila ma-khdmatch (private mode) kan-rj3o l-3adi.
let fs;
try { fs = initializeFirestore(app, { localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }) }); }
catch (e) { fs = getFirestore(app); }

const DB_DOC = doc(fs, "soa", "db");
const SETUP_DOC = doc(fs, "meta", "setup");
function turnView(members, rotation) {
  const byId = new Map(members.map(m => [m.id, m]));
  const rows = (rotation.queue || []).map(id => byId.get(id)).filter(Boolean);
  const counts=new Map();
  for(const row of rows)counts.set(row.name,(counts.get(row.name)||0)+1);
  const names = rows.map(m => counts.get(m.name)>1
    ? m.name + " · …" + String(m.weid).slice(-3) : m.name);
  return { names, phase: names.length ? "running" : rotation.waiting ? "waiting" : "done",
    week: names.length ? rotation.week : "" };
}
const key = (weid) => String(weid || "").toLowerCase().replace(/[^a-z0-9]/g, "");
const rand = () => crypto.randomUUID().replaceAll("-","");
const mkEmail = (weid) => `${key(weid)}-${rand()}@soa.app`;

// compte jdid bla ma ytbdl session dyal l leader (app tanya)
async function createAuthUser(email, password, register) {
  const sec = initializeApp(firebaseConfig, "sec-" + rand());
  const sa = initializeAuth(sec,{persistence:inMemoryPersistence});
  try {
    const cred = await createUserWithEmailAndPassword(sa, email, password);
    try {
      await register(cred.user.uid);
    } catch(error) {
      // Only compensate a definite rejection, never an ambiguous network timeout.
      if(error.code==="permission-denied" || error.code==="already-exists")
        await removeNewUser(cred.user).catch(()=>{});
      throw error;
    }
  } finally {
    try { await signOut(sa); } catch (e) {}
    await deleteApp(sec);
  }
}

async function accountRequest(action,body){
  const headers={"Content-Type":"application/json"};
  if(action!=="login")headers.Authorization="Bearer "+await auth.currentUser.getIdToken();
  let response;
  try{
    response=await fetch("/api/accounts",{method:"POST",headers,redirect:"error",cache:"no-store",
      body:JSON.stringify({action,...body})});
  }catch{throw {code:"unavailable"};}
  // Temporary rollout: only use the previous lookup when explicitly unconfigured.
  // The new rules deny this lookup. Never retry a rejected password.
  if(action==="login" && response.status===503 && response.headers.get("X-SOA-Login")==="legacy"){
    const snap=await getDoc(doc(fs,"logins",body.key));
    if(!snap.exists())throw {code:"auth/invalid-credential"};
    return {email:snap.data().email};
  }
  if(response.status===401)throw {code:"auth/invalid-credential"};
  if(response.status===403)throw {code:"permission-denied"};
  if(!response.ok || !response.headers.get("content-type")?.includes("application/json"))throw {code:"unavailable"};
  return response.json();
}

const FB = {
  errMsg(e) {
    const c = (e && e.code) || "";
    if (c.includes("permission-denied")) return "\u0644\u0627 \u062A\u0645\u0644\u0643 \u0627\u0644\u0635\u0644\u0627\u062D\u064A\u0629";
    if (c.includes("weak-password")) return "\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u0636\u0639\u064A\u0641\u0629 (6 \u0623\u062D\u0631\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644)";
    if (c.includes("requires-recent-login")) return "\u0633\u062C\u0651\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0645\u0646 \u062C\u062F\u064A\u062F \u062B\u0645 \u0623\u0639\u062F \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629";
    if (c.includes("unavailable") || c.includes("network")) return "\u0645\u0634\u0643\u0644 \u0641\u064A \u0627\u0644\u0627\u062A\u0635\u0627\u0644";
    return (e && e.message) || "\u062E\u0637\u0623";
  },
  onAuth: (cb) => onAuthStateChanged(auth, cb),
  signOut: () => signOut(auth),
  async hasSetup() { return (await getDoc(SETUP_DOC)).exists(); },

  async signIn(weid, pw) {
    const k = key(weid);
    if (!k) throw new Error("bad-id");
    const {email}=await accountRequest("login",{key:k,password:pw});
    await signInWithEmailAndPassword(auth,email,pw);
  },

  // awl compte (leader) + data lowla, f batch wa7d
  async setupFirst({ name, weid, pw, data }) {
    const email = mkEmail(weid);
    const cred = await createUserWithEmailAndPassword(auth, email, pw);
    const uid = cred.user.uid;
    const b = writeBatch(fs);
    b.set(doc(fs, "users", uid), { name, weid, role: "leader", email });
    b.set(doc(fs, "logins", key(weid)), { email, uid });
    b.set(DB_DOC, data);
    b.set(SETUP_DOC, { done: true, at: Date.now() });
    await b.commit();
  },

  watchData(cb, err) {
    // includeMetadataChanges + skip hasPendingWrites: l-app kat-applique l-tghyir dyalha qbl, o ma-nrj3ouch l-wra b snapshot qdim
    // ila l3ab l-user b tapat sari3a (kan-yt7dr tap tanya w yb9a b data qdima). Snapshot dyal server (mn ba3d l-ack) kay-t-applique 3adi.
    return onSnapshot(DB_DOC, { includeMetadataChanges: true }, (s) => {
      if (s.metadata.hasPendingWrites) return;
      cb(s.exists() ? s.data() : {}, s.exists() && !s.metadata.fromCache);
    }, err);
  },
  watchUsers(cb, err) {
    let stop;
    const own=onSnapshot(doc(fs,"users",auth.currentUser.uid),snap=>{
      if(snap.data()?.role==="leader"){
        stop ??= onSnapshot(collection(fs,"users"),s=>cb(s.docs.map(d=>({...d.data(),id:d.id}))),err);
      }else{
        stop?.();stop=null;
        cb(snap.exists()?[{...snap.data(),id:snap.id}]:[]);
      }
    },err);
    return ()=>{own();stop?.();};
  },
  async save(patch, before) {
    // Independent member edits stay independent, including queued offline writes.
    const fields = [];
    for (const [section, next] of Object.entries(patch)) {
      if (!before) throw new Error("Missing edit baseline");
      if (!["activity","donations","stealing","attendance","gacha"].includes(section)) {
        fields.push(new FieldPath(section), next);
        continue;
      }
      const old = before[section] || {};
      for (const week of new Set([...Object.keys(old), ...Object.keys(next)])) {
        const from = old[week] || {}, to = next[week] || {};
        for (const id of new Set([...Object.keys(from), ...Object.keys(to)])) {
          if (JSON.stringify(from[id]) !== JSON.stringify(to[id]))
            fields.push(new FieldPath(section,week,id), to[id] === undefined ? deleteField() : to[id]);
        }
      }
    }
    if (fields.length) await updateDoc(DB_DOC, ...fields);
  },
  restoreChange(build) {
    return runTransaction(fs,async tx=>{
      const latest=await tx.get(DB_DOC);
      if(!latest.exists()) return false;
      const patch=build(latest.data());
      if(!patch) return false;
      if(Object.keys(patch).length)tx.update(DB_DOC,patch);
      return true;
    });
  },
  // Concurrent starts and week transitions must use the latest shared queue.
  watchPriority(id, cb, err) {
    return onSnapshot(doc(fs, "turnSecrets", id), snap => cb(snap.data()?.pins || []), err);
  },
  changeRotation(change, privatePins) {
    return runTransaction(fs, async tx => {
      const snapshot = await tx.get(DB_DOC);
      const data = snapshot.data();
      const patch = change(data);
      if (!patch) return false;
      const before = data.rotation || {};
      const next = patch.rotation;
      if (privatePins?.length) tx.set(doc(fs, "turnSecrets", next.id), {pins: privatePins});
      if (before.share && before.share !== next.share) tx.delete(doc(fs, "turnViews", before.share));
      if (next.share) tx.set(doc(fs, "turnViews", next.share), turnView(data.members, next));
      tx.update(DB_DOC, { rotation: patch.rotation, audit: patch.audit });
      return true;
    });
  },

  // leader: ncreer / n3dl compte
  async saveUser(e) {
    const k = key(e.weid);
    if (!k || !e.name?.trim()) throw new Error("بيانات غير صالحة");
    const b = writeBatch(fs);
    if (!e.id) {
      if (!e.password) throw new Error("password required");
      if ((await getDoc(doc(fs, "logins", k))).exists()) throw new Error("\u0627\u0644\u0645\u0639\u0631\u0651\u0641 \u0645\u0633\u062C\u0651\u0644 \u0645\u0633\u0628\u0642\u0627\u064B");
      const email = mkEmail(e.weid);
      await createAuthUser(email,e.password,async uid=>{
        b.set(doc(fs, "users", uid), { name: e.name, weid: e.weid, role: e.role, perms: e.perms || [], email });
        b.set(doc(fs, "logins", k), { email, uid });
        await b.commit();
      });
      return;
    }
    const old = (await getDoc(doc(fs, "users", e.id))).data();
    const oldKey = key(old.weid);
    if (oldKey !== k) {
      const ex = await getDoc(doc(fs, "logins", k));
      if (ex.exists() && ex.data().uid !== e.id) throw new Error("\u0627\u0644\u0645\u0639\u0631\u0651\u0641 \u0645\u0633\u062C\u0651\u0644 \u0645\u0633\u0628\u0642\u0627\u064B");
    }
    const isSelf = auth.currentUser && auth.currentUser.uid === e.id;
    const uid = e.id, email = old.email;
    if (e.password && isSelf) {
      await updatePassword(auth.currentUser, e.password);
    } else if (e.password) {
      await accountRequest("reset",{uid,password:e.password});
    }
    b.set(doc(fs, "users", uid), { name: e.name, weid: e.weid, role: e.role, perms: e.perms || [], email });
    if (oldKey !== k) b.delete(doc(fs, "logins", oldKey));
    b.set(doc(fs, "logins", k), { email, uid });
    await b.commit();
  },
  async deleteUser(u) {
    if(u.role==="admin")return accountRequest("delete",{uid:u.id});
    if(u.role==="leader" || u.id===auth.currentUser.uid)throw {code:"permission-denied"};
     const b = writeBatch(fs);
    b.delete(doc(fs, "users", u.id));
    b.delete(doc(fs, "logins", key(u.weid)));
    await b.commit();
  }
};

window.FB = FB;
if (window.startApp) window.startApp();
