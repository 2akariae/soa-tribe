// cd tests && npm i react@18.3.1 react-dom@18.3.1 playwright && node run.js
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
(async () => {
  const b = await chromium.launch(); const errs = []; let fails = 0;
  const ok = (c, m) => { if (!c) fails++; console.log((c ? 'PASS ' : 'FAIL ') + m); };
  const intro = await b.newPage({viewport:{width:390,height:800}});
  await intro.goto(require('url').pathToFileURL(path.join(__dirname,'index.html')).href);
  if (await intro.evaluate(()=>!!document.createElement('video').canPlayType('video/mp4; codecs="avc1.4D401E"'))) {
    await intro.waitForSelector('.storm-on',{timeout:4500});
    ok(await intro.evaluate(()=>document.querySelector('.storm-scene video').videoWidth===480),'mobile storm uses light clip');
    await intro.waitForSelector('.glass-hit',{timeout:5000});
    await intro.waitForFunction(()=>['.splash','.storm-sign','.storm-sign .gate-brand'].every(selector=>{
      const node=document.querySelector(selector);
      return node && +getComputedStyle(node).opacity>.85;
    }),null,{timeout:3500});
    ok(true,'emblem visible after the impact');
  }
  await intro.waitForSelector('.splash',{state:'detached',timeout:10000});
  ok(await intro.locator('html.booting,video').count()===0,'intro releases player and reveals app');
  await intro.close();
  const mk = async (m, ctxOpt = {}) => { const c = await b.newContext({ viewport: { width: 390, height: 800 }, acceptDownloads: true, ...ctxOpt }); const p = await c.newPage();
    p.on('pageerror', e => errs.push(m + ': ' + e.message));
    await p.goto('file://' + path.resolve(__dirname, 'index.html') + '#' + m);
    await p.waitForSelector('.splash', { timeout: 5000 }).catch(() => {});
    ok(await p.locator('.gate-frame .gate-leaf').count() === 2, 'both gate leaves mounted');
    await p.locator('.splash-skip').click({ timeout: 3000 }).catch(() => {}); await p.waitForSelector('.splash', { state: 'detached', timeout: 15000 }).catch(() => {}); await p.waitForTimeout(500); return p; };
  const more = async (p, t) => { await p.click('.nav-btn:has-text("المزيد")'); await p.waitForTimeout(250); await p.click(`.menu-item:has-text("${t}")`); await p.waitForTimeout(350); };
  const title = p => p.locator('.header-title').innerText();
  let p = await mk('leader'); await p.waitForTimeout(600);
  ok((await p.evaluate(() => window.__calls)).filter(c => c[0] === 'deleteUser').length === 1, 'legacy account auto-removed');
  // alerts
  await p.evaluate(() => { const wk = currentWeekKey(); window.__seedActivity(wk, { a1: 1200, a2: 400 }); }); await p.waitForTimeout(400);
  const al = await p.locator('.alerts').innerText().catch(() => '');
  ok(/تحت 900/.test(al) && /تالف/.test(al), 'home alerts: ' + al.replace(/\n/g, ' | '));
  // report
  await more(p, 'تقرير الأسبوع');
  const rep = await p.locator('#report-text').innerText();
  ok(/Aya — 400/.test(rep) && /المتوسط 800/.test(rep) && /تحت 900 \(1\)/.test(rep), 'weekly report content');
  await p.screenshot({ path: 'shot-report.png' });
  await p.evaluate(() => history.back()); await p.waitForTimeout(300);
  // audit filter
  await more(p, 'سجل العمليات');
  ok(await p.locator('.divide .list-row').count() >= 2, 'audit lists');
  await p.fill('#audit-search', 'Zed'); await p.waitForTimeout(200);
  ok(await p.locator('.divide .list-row').count() === 1, 'audit search filters');
  await p.fill('#audit-search', ''); await p.click('.chip:has-text("مسؤول كامل")'); await p.waitForTimeout(200);
  ok(await p.locator('.divide .list-row').count() === 1, 'audit filter by admin');
  await p.screenshot({ path: 'shot-audit.png' });
  await p.evaluate(() => history.back()); await p.waitForTimeout(300);
  // backup export/import
  await more(p, 'نسخة احتياطية');
  const [dl] = await Promise.all([p.waitForEvent('download'), p.click('button:has-text("تنزيل نسخة احتياطية")')]);
  const fp = path.resolve(__dirname, 'bk.json'); await dl.saveAs(fp);
  const bk = JSON.parse(fs.readFileSync(fp, 'utf8'));
  ok(bk.app === 'soa-tribe' && bk.members.length === 4 && !('users' in bk), 'backup export content');
  bk.members.push({ id: 'zz', name: 'Restored', weid: '99998888', rank: 'عضو', joined: '2026-11-01', fake: false });
  fs.writeFileSync(fp, JSON.stringify(bk));
  await p.setInputFiles('#bk-file', fp); await p.waitForTimeout(400);
  ok(await p.locator('.sheet').count() === 1, 'import confirm sheet');
  await p.screenshot({ path: 'shot-backup.png' });
  await p.click('.sheet button:has-text("استرجاع")'); await p.waitForTimeout(500);
  ok((await p.evaluate(() => window.__data().members.length)) === 5, 'import applied');
  fs.writeFileSync(fp, '{"x":1}'); await p.setInputFiles('#bk-file', fp); await p.waitForTimeout(300);
  ok(/غير صالح/.test(await p.locator('.status-line.bad').innerText()), 'invalid backup rejected');
  fs.unlinkSync(fp);
  // limited admin: no backup/audit/accounts
  p = await mk('steal'); await p.click('.nav-btn:has-text("المزيد")'); await p.waitForTimeout(300);
  const items = await p.locator('.menu-item').allInnerTexts();
  ok(!items.some(t => /نسخة احتياطية|سجل العمليات|إدارة الحسابات/.test(t)) && items.some(t => /تقرير الأسبوع/.test(t)), 'limited admin menu');
  p = await mk('full');
  const iconsVisible = async () => p.evaluate(() => {
    const buttons = [...document.querySelectorAll('button')].filter(el => el.getClientRects().length);
    return buttons.every(el => el.innerText.trim() || el.querySelector('svg.soa-icon')?.getBoundingClientRect().width > 0)
      && !document.querySelector('svg[data-icon="HelpCircle"]');
  });
  ok(await iconsVisible(), 'home icons rendered without Lucide global');
  await p.click('.density');
  ok(await p.locator('.compact .mcard').count() === 4, 'compact view');
  await p.click('.density');
  await p.fill('#member-search', 'Ah med');
  ok(await p.locator('.mcard').count() === 1, 'name search ignores spaces');
  await p.click('.directory-actions .btn');
  await p.waitForSelector('[data-page="recruit"]');
  await p.click('.header .back-action');
  await p.waitForSelector('#member-search');
  ok(await p.inputValue('#member-search') === 'Ah med', 'back restores search');
  await p.click('.search button');
  ok(await p.locator('.mcard').count() === 4, 'clear search restores all members');
  await p.click('.mcard:has-text("Ahmed")');
  ok(await iconsVisible(), 'profile buttons have icons');
  await p.click('.sheet button:has-text("تعديل السرقات")');
  await p.click('.sheet-back');
  ok(await p.locator('.profile-lead').count() === 1, 'editor back returns to member');
  await p.click('.sheet button:has-text("تعديل السرقات")');
  await p.fill('.sheet input', '7');
  await p.click('.sheet button:has-text("حفظ السرقات")');
  ok(await p.evaluate(() => Object.values(window.__data().stealing).some(row => row.a1 === 7)), 'member count saved');
  await p.keyboard.press('Escape');
  await p.waitForSelector('.sheet', { state: 'detached' });
  ok(await p.evaluate(() => document.body.style.overflow !== 'hidden'), 'scroll unlocked after dialog closes');
  await p.click('.nav-btn:has-text("السرقات")');
  await p.click('.list-row:has-text("Ahmed") .step.plus');
  ok(await p.inputValue('#st-a1') === '8', 'step increments once per click');
  await p.click('.header .back-action');
  await p.waitForSelector('#member-search');
  await p.click('.metrics button:has-text("السرقات")');
  ok(await p.inputValue('#st-a1') === '8', 'weekly draft survives navigation');
  await p.click('.daynav button:first-child');
  ok(await p.inputValue('#st-a1') === '', 'weekly draft isolated by week');
  await p.click('.daynav button:last-child');
  ok(await p.inputValue('#st-a1') === '8', 'week navigation restores draft');
  await p.click('.savebar .btn-gold');
  ok(await p.evaluate(() => Object.values(window.__data().stealing).some(row => row.a1 === 8)), 'weekly save');
  await p.locator('.nav-btn').nth(2).click();
  await p.click('.turn-tabs button:last-child');
  await p.fill('#turn-search', 'Ahmed');
  await p.click('.turn-row');
  ok(await p.locator('.turn-start').isDisabled(), 'need two participants');
  await p.fill('#turn-search', 'Aya');
  await p.click('.turn-row');
  ok(await p.locator('#turn-place,.turn-share').count() === 0, 'full admin has no priority or sharing controls');
  p = await mk('leader');
  await p.locator('.nav-btn').nth(2).click();
  await p.click('.turn-tabs button:last-child');
  await p.click('.turn-share');
  await p.waitForSelector('.turn-admin input[readonly]');
  const link = await p.inputValue('.turn-admin input[readonly]');
  ok(/turns\.html#[0-9a-f]{48}$/.test(link), 'private link ready before start');
  await p.fill('#turn-search', 'Ahmed');
  await p.click('.turn-row');
  await p.fill('#turn-search', 'Aya');
  await p.click('.turn-row');
  await p.fill('#turn-member','55512345');
  ok(await p.locator('.pick-item').count()===1, 'unique priority member by ID');
  await p.click('.pick-item');
  await p.selectOption('#turn-place','2');
  await p.click('.turn-apply');
  await p.click('.turn-start');
  await p.waitForSelector('.turn-live');
  ok(await p.locator('.turn-skip,.turn-show button').count() === 0, 'no skip button during reveal');
  await p.waitForSelector('.turn-index', {timeout:15000});
  ok(await p.evaluate(() => window.__data().rotation.order.slice().sort().join() === 'a1,a2'), 'only selected members have turns');
  ok(await p.locator('.turn-start').count() === 0, 'running schedule requires reset before redraw');
  ok(await p.evaluate(() => window.__data().rotation.queue[1] === 'a2'), 'reserved second place');
  ok(await p.evaluate(() => !('pins' in window.__data().rotation) && !!window.__data().rotation.share), 'no priority list on shared document');
  ok(await p.locator('.turn-slot').count() === 1, 'leader sees private priority');
  await p.fill('#turn-member','48213907');
  await p.click('.pick-item');
  await p.click('.turn-apply');
  await p.waitForFunction(() => window.__data().rotation.queue.length === 3);
  ok(await p.evaluate(() => window.__data().rotation.queue.join() === 'a1,a2,a0'), 'new participant appended last');
  await p.click('.turn-reset');
  ok(await p.locator('.turn-index').count() === 3, 'first reset click preserves order');
  await p.click('.turn-reset');
  await p.waitForSelector('.turn-start');
  ok(await p.locator('.turn-start').isDisabled(), 'reset clears selection');
  ok(await p.evaluate(() => !window.__data().rotation.share), 'reset revokes viewer link');
  await p.click('.turn-tabs button:first-child');
  ok(await p.locator('.daynav').count() === 1, 'existing chest records still accessible');
  for (const width of [320, 390, 1280]) {
    await p.setViewportSize({width, height:800});
    for (const tab of [0,1,2,3,4]) {
      await p.locator('.nav-btn').nth(tab).click();
      ok(await iconsVisible(), 'icon buttons visible on tab ' + tab);
      ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'no page overflow ' + width + ' tab ' + tab);
    }
  }
  console.log('ERRORS', errs); await b.close(); process.exit(fails || errs.length ? 1 : 0);
})();
