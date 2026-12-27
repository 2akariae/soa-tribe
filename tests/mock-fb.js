// mock ديال window.FB للاختبار المحلي (بلا Firebase)
(function () {
  const mode = location.hash.replace('#', '') || 'leader';
  const users = [
    { id: 'u1', name: 'الرئيس', weid: '48213907', role: 'leader' },
    { id: 'u2', name: 'نائب نشاط', weid: '11110001', role: 'activity' },
    { id: 'u4', name: 'مسؤول سرقات', weid: '22220001', role: 'admin', perms: ['steal'] },
    { id: 'u5', name: 'مسؤول كامل', weid: '22220002', role: 'admin', perms: ['members', 'activity', 'chests', 'steal', 'events'] },
  ];
  const meId = mode === 'leader' ? 'u1' : mode === 'steal' ? 'u4' : 'u5';
  const wk = window.currentWeekKey ? window.currentWeekKey() : null;
  let data = { demo: false, members: [
    { id: 'a0', name: 'الرئيس', weid: '48213907', rank: 'رئيس', joined: '2026-10-01', fake: false, leader: true },
    { id: 'a1', name: 'Ahmed', weid: '81891885', rank: 'نائب', joined: '2026-10-28', fake: false },
    { id: 'a2', name: 'Aya', weid: '55512345', rank: 'شيخ', joined: '2026-10-28', fake: false },
    { id: 'a3', name: 'Bad', weid: 'x y!!', rank: 'عضو', joined: '2026-10-28', fake: false },
  ], activity: {}, donations: {}, stealing: {}, chests: [], warnings: [], events: [], attendance: {}, kicks: [], audit: [
    { id: 'l1', ts: Date.now() - 5000, by: 'الرئيس', role: 'leader', text: 'إنشاء حساب مسؤول Zed' },
    { id: 'l2', ts: Date.now() - 4000, by: 'مسؤول كامل', role: 'admin', text: 'تعديل نشاط Ahmed' },
  ] };
  let cbData, cbUsers; window.__calls = []; window.__data = () => data;
  window.FB = {
    errMsg: e => (e && e.message) || 'خطأ', onAuth: cb => { setTimeout(() => cb({ uid: meId }), 0); return () => {}; },
    signOut() {}, hasSetup: async () => true, signIn: async () => {},
    watchData: cb => { cbData = cb; setTimeout(() => cb(JSON.parse(JSON.stringify(data))), 0); return () => {}; },
    watchUsers: cb => { cbUsers = cb; setTimeout(() => cb(users.slice()), 0); return () => {}; },
    save: async p => { window.__calls.push(['save', Object.keys(p)]); Object.assign(data, structuredClone(p)); },
    restoreChange:async build=>{
      const patch=build(structuredClone(data));
      if(!patch) return false;
      Object.assign(data,patch);
      cbData(structuredClone(data));
      return true;
    },
    watchPriority: (id, cb) => { cb(window.__private?.[id] || []); return () => {}; },
    changeRotation: async (change,pins) => {
      const patch = change(structuredClone(data));
      if (!patch) return false;
      if (pins?.length) window.__private = {[patch.rotation.id]:pins};
      Object.assign(data, patch);
      cbData(structuredClone(data));
      return true;
    },
    saveUser: async e => { window.__calls.push(['saveUser', e]); if (!e.id) users.push({ id: 'n' + users.length, ...e }); setTimeout(() => cbUsers(users.slice()), 0); },
    deleteUser: async u => { window.__calls.push(['deleteUser', u.id]); const i = users.findIndex(x => x.id === u.id); if (i >= 0) users.splice(i, 1); setTimeout(() => cbUsers(users.slice()), 0); },
    setupFirst: async () => {},
  };
  window.__seedActivity = (wk, vals) => { data.activity[wk] = vals; cbData(JSON.parse(JSON.stringify(data))); };
  window.startApp && window.startApp();
})();
