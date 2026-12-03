const { boot, sleep, SETTLE, check, done } = require('./harness');

(async () => {
  console.log('storage');
  {
    let db = {}, ls = {};
    const A = boot({ now: [2026, 8, 25, 18], db, ls }); await sleep(1500);
    for (let i = 0; i < 4; i++) { A.click(A.d.querySelectorAll('#work .pip')[i]); await sleep(30); }
    await sleep(SETTLE); db = {};                                  // host store wiped between sessions
    const B = boot({ now: [2026, 8, 25, 20], db, ls }); await sleep(1600);
    check('ticks survive reload when host store forgets', B.pressed() === 4, 'got ' + B.pressed());
    check('load label reports data', B.d.getElementById('loadInfo').textContent === '1 day loaded', B.d.getElementById('loadInfo').textContent);
    check('no script errors', A.errs.length + B.errs.length === 0, [...A.errs, ...B.errs].join(' | '));
  }
  {
    const ls = {};
    const flag = JSON.stringify({ at: 1, days: 3 });
    const C = boot({ now: [2026, 8, 26, 9], db: { 'hardreset-v4-flag': flag }, ls: { 'hardreset-v4-flag': flag } }); await sleep(2200);
    check('detects a lost log instead of starting blank', C.d.getElementById('loadInfo').textContent === 'LOG WAS LOST', C.d.getElementById('loadInfo').textContent);
  }

  console.log('\nschedule');
  {
    const F = boot({ now: [2026, 8, 25, 18] }); await sleep(1500);
    check('day 1 is Push', F.d.getElementById('dType').textContent === 'Push');
    check('no make-up prompt on a fresh plan', !F.d.querySelector('.row.makeup'));
    for (let n = 0; n < 57; n++) F.click(F.d.getElementById('next'));
    await sleep(300);
    check('week 9 is the deload', F.d.getElementById('dPhase').textContent === 'Deload', F.d.getElementById('dPhase').textContent);
  }
  {
    const lifted = { daily: [], sets: { 0: [true] }, meals: [], warm: {}, load: {}, open: {} };
    const seed = { d: { '2026-08-25': lifted, '2026-08-27': lifted, '2026-08-29': lifted, '2026-09-01': lifted }, w: {}, bf: {}, pb: {}, last: {}, hist: {}, opt: {}, savedAt: 1 };
    const G = boot({ now: [2026, 9, 6, 10], seed }); await sleep(1600);   // Sun: missed Thu + Sat
    const mk = G.d.querySelector('.row.makeup');
    check('two misses → make-up prompt on a rest day', mk && !mk.classList.contains('ret') && /Do (Push|Pull|Legs) today/.test(mk.querySelector('.act').textContent), mk && mk.textContent.slice(0, 60));
    check('missed days marked on the grid', G.d.querySelectorAll('.cell[data-missed="1"]').length === 2, G.d.querySelectorAll('.cell[data-missed="1"]').length);
  }

  console.log('\nreturn session after a long break');
  {
    const seed = { d: { '2026-09-03': { daily: [], sets: { 0: [true, true, true] }, meals: [], warm: {}, load: {}, open: {} } },
      w: {}, bf: {}, pb: { 'Back squat': { w: 60, r: 8, d: '2026-08-29' } }, last: { 'Back squat': { w: 60, r: 8, d: '2026-08-29' } },
      hist: { 'Back squat': [{ w: 60, r: 8, d: '2026-08-29' }] }, opt: {}, savedAt: 1 };
    const db = {};
    const H = boot({ now: [2026, 10, 8, 21], seed, db }); await sleep(1600);
    const mk = H.d.querySelector('.row.makeup.ret');
    check('35 days off → Return prompt', !!mk, H.d.querySelector('.row.makeup')?.textContent.slice(0, 50));
    H.click(mk.querySelector('.act')); await sleep(400);
    const squat = [...H.d.querySelectorAll('#work .row.ex')].find(r => r.querySelector('.t').textContent === 'Back squat');
    check('return loads are 60% of last', squat.querySelector('.plan .mono').textContent.includes('35 kg'), squat.querySelector('.plan .mono').textContent);
    const [wi, ri] = squat.querySelectorAll('.load input');
    H.input(wi, '37.5'); H.input(ri, '8'); await sleep(SETTLE);
    check('return day never touches the PB', JSON.parse(db['hardreset-v4']).pb['Back squat'].w === 60);
  }

  console.log('\nrestart');
  {
    const seed = { d: {}, w: { '2026-08-25': 82.6 }, bf: {}, pb: { 'Back squat': { w: 60, r: 8, d: '2026-09-01' } }, last: {}, hist: {}, opt: {}, savedAt: 1 };
    const db = {};
    const R = boot({ now: [2026, 10, 8, 21], seed, db }); await sleep(1600);
    const rb = [...R.d.querySelectorAll('#footTools .act')].find(b => b.textContent.startsWith('Restart'));
    R.click(rb); await sleep(50); R.click(rb); await sleep(SETTLE);
    const st = JSON.parse(db['hardreset-v4']);
    check('restart moves day 1 to today', st.opt.start === '2026-10-08', st.opt.start);
    check('restart keeps PBs and weigh-ins', st.pb['Back squat'].w === 60 && st.w['2026-08-25'] === 82.6);
    check('header reflects the new window', R.d.getElementById('eyebrow').textContent.startsWith('8 Oct'), R.d.getElementById('eyebrow').textContent);
  }

  console.log('\ncoach');
  {
    const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    const w = {}; for (let i = 0; i <= 14; i += 2) { w[ymd(new Date(2026, 7, 25 + i))] = +(82.6 - 0.6 * i / 7).toFixed(1); }
    const seed = { d: {}, w, bf: { '2026-08-25': 14.8 }, pb: {}, last: {}, hist: {}, opt: {}, savedAt: 1 };
    const K = boot({ now: [2026, 9, 9, 9], seed }); await sleep(1600);
    const call = [...K.d.querySelectorAll('#coach .row')].find(r => r.textContent.includes('Calorie call'));
    check('on-target loss → "change nothing"', call && call.textContent.includes('Change nothing'), call && call.textContent.slice(0, 80));
    check('abs countdown populated', K.d.querySelectorAll('#abs .row').length >= 5);
  }

  console.log('\nredesign');
  {
    const hist = { 'Barbell bench press': [{ w: 40, r: 8, d: '2026-08-25' }, { w: 42.5, r: 8, d: '2026-08-27' }, { w: 45, r: 7, d: '2026-09-01' }] };
    const w = { '2026-08-25': 82.6, '2026-08-27': 82.3, '2026-08-29': 82.0, '2026-09-01': 81.7 };
    const seed = { d: {}, w, bf: { '2026-08-25': 14.8 }, pb: { 'Barbell bench press': { w: 45, r: 7, d: '2026-09-01' } }, last: { 'Barbell bench press': { w: 45, r: 7, d: '2026-09-01' } }, hist, opt: {}, savedAt: 1 };
    const db = {};
    const T = boot({ now: [2026, 9, 8, 18], seed, db }); await sleep(1600);   // Tue → Push, so bench is on screen
    const vis = () => [...T.d.querySelectorAll('.tab')].filter(t => !t.hidden).map(t => t.dataset.tab).join(',');
    check('opens on Today', vis() === 'today', vis());
    check('ring starts empty', T.d.getElementById('ringNum').textContent.startsWith('0/'), T.d.getElementById('ringNum').textContent);
    T.click(T.d.querySelector('#work .pip')); await sleep(200);
    check('ring fills when a set is ticked', T.d.getElementById('ringNum').textContent.startsWith('1/'), T.d.getElementById('ringNum').textContent);
    check('tick pulses', !!T.d.querySelector('#work .pip.pop'));
    T.click([...T.d.querySelectorAll('#tabs button')].find(b => b.dataset.go === 'body')); await sleep(150);
    check('Body tab switches', vis() === 'body', vis());
    check('weight chart drawn with trend', !!T.d.querySelector('#wchart svg .trend') && T.d.querySelector('#wchart .chart-cap').textContent.includes('kg/week'));
    check('lift sparkline for bench', T.d.querySelector('#lifts .lift .t')?.textContent === 'Barbell bench press' && T.d.querySelector('#lifts .lift .s').textContent.includes('+5 kg'));
    T.click([...T.d.querySelectorAll('#tabs button')].find(b => b.dataset.go === 'today')); await sleep(150);
    const row = [...T.d.querySelectorAll('#work .row.ex')].find(r => r.querySelector('.t').textContent === 'Barbell bench press');
    const [minus, plus] = row.querySelectorAll('.stp');
    T.click(plus); await sleep(100);
    const wi = row.querySelector('.load input');
    check('plus stepper seeds from the suggested weight and adds one step', parseFloat(wi.value) > 0 && Number.isInteger(parseFloat(wi.value) * 2), wi.value);
    const v1 = parseFloat(wi.value);
    T.click(minus); await sleep(SETTLE);
    check('minus stepper steps back by the increment (a 2.5 kg plate each side = 5 kg)', parseFloat(row.querySelector('.load input').value) === v1 - 5, row.querySelector('.load input').value);
    check('stepper value persisted', JSON.parse(db['hardreset-v4']).d['2026-09-08'].load[0].w === v1 - 5);
    T.click(T.d.querySelector('.cell[data-today="1"]')); await sleep(150);
    check('grid tap opens Today', vis() === 'today', vis());
    check('no script errors', T.errs.length === 0, T.errs.join(' | '));
  }

  console.log('\nlive workout');
  {
    const hist = { 'Barbell bench press': [{ w: 42.5, r: 8, d: '2026-08-25' }, { w: 45, r: 8, d: '2026-09-01' }] };
    const seed = { d: { '2026-09-01': { daily: [], sets: { 0: [true, true, true], 1: [true, true, true] }, meals: [], warm: {}, load: { 0: { w: 45, r: 8 }, 1: { w: 16, r: 10 } }, open: {} } },
      w: {}, bf: {}, pb: { 'Barbell bench press': { w: 45, r: 8, d: '2026-09-01' } }, last: { 'Barbell bench press': { w: 45, r: 8, d: '2026-09-01' } }, hist, opt: {}, savedAt: 1 };
    const db = {};
    const P = boot({ now: [2026, 9, 8, 18], seed, db }); await sleep(1600);   // Tue → Push
    const cta = P.d.getElementById('startCta');
    check('Start workout button on a training day', cta && !cta.hidden && cta.textContent === 'Start workout', cta && cta.textContent);
    P.click(cta); await sleep(300);
    const pl = P.d.getElementById('player');
    check('player opens full screen', pl && !pl.hidden && P.d.body.classList.contains('player-open'));
    check('player shows first exercise', pl.querySelector('.pl-name').textContent === 'Barbell bench press', pl.querySelector('.pl-name')?.textContent);
    check('previous values ghosted', pl.querySelector('#plW').placeholder === '45' && pl.querySelector('#plR').placeholder === '8');
    // log a heavier set → PR toast
    pl.querySelector('#plW').value = '47.5'; pl.querySelector('#plR').value = '8';
    P.click(pl.querySelector('#plLog')); await sleep(350);
    const toast = P.d.getElementById('toast');
    check('PR celebrated', toast && toast.classList.contains('pr') && toast.textContent.includes('47.5'), toast && toast.textContent);
    check('set ticked in the player', P.d.querySelectorAll('#player .pl-sets .pip.on').length === 1);
    check('rest overlay appears', !!P.d.querySelector('#player .pl-rest') && /\d:\d\d/.test(P.d.querySelector('.pl-rest-t').textContent));
    P.click(P.d.querySelector('#plSkip')); await sleep(200);
    check('skip clears rest', !P.d.querySelector('#player .pl-rest'));
    // week 3 adds a set to the first lift, so three more sets → auto-advance
    check('week 3 gives the first lift a fourth set', P.d.querySelectorAll('#player .pl-sets .pip').length === 4, P.d.querySelectorAll('#player .pl-sets .pip').length);
    P.click(P.d.querySelector('#plLog')); await sleep(100); P.click(P.d.querySelector('#plSkip')); await sleep(100);
    P.click(P.d.querySelector('#plLog')); await sleep(100); P.click(P.d.querySelector('#plSkip')); await sleep(100);
    P.click(P.d.querySelector('#plLog')); await sleep(900);
    check('auto-advances after the last set', P.d.querySelector('#player .pl-name').textContent === 'Incline dumbbell press', P.d.querySelector('#player .pl-name')?.textContent);
    check('session progress in player header', P.d.querySelector('.pl-title b').textContent === '4/32', P.d.querySelector('.pl-title b')?.textContent);
    // finish → summary
    P.click(P.d.getElementById('plClose')); await sleep(150);
    check('player closes', P.d.getElementById('player').hidden);
    check('CTA now says Continue', P.d.getElementById('startCta').textContent === 'Continue workout', P.d.getElementById('startCta').textContent);
    const gymBtn = P.d.querySelector('.row.gymclock .act');
    P.click(gymBtn); await sleep(400);
    const sm = P.d.getElementById('summary');
    check('summary sheet shows', sm && !sm.hidden && sm.querySelector('h2').textContent === 'Session logged');
    check('summary counts volume and PRs', sm.textContent.includes('kg lifted') && sm.querySelector('.sm-prs').textContent.includes('47.5'));
    P.click(sm.querySelector('#smDone')); await sleep(SETTLE);
    const st = JSON.parse(db['hardreset-v4']);
    check('PB persisted at 47.5', st.pb['Barbell bench press'].w === 47.5);
    check('gym clock ended', !!st.d['2026-09-08'].gym.end);
    // plan tab extras
    P.click([...P.d.querySelectorAll('#tabs button')].find(b => b.dataset.go === 'plan')); await sleep(150);
    check('heatmap drawn', P.d.querySelectorAll('#heat .body path[data-g]').length >= 16);
    check('milestones: first session + first best lit', [...P.d.querySelectorAll('#milestones .ms.on')].map(m => m.textContent).join('|').includes('First session'));
    check('no script errors', P.errs.length === 0, P.errs.join(' | '));
  }

  console.log('\nphysique ladder');
  {
    const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    const w = {}; for (let i = 0; i <= 14; i += 2) w[ymd(new Date(2026, 7, 25 + i))] = +(82.6 - 0.6 * i / 7).toFixed(1);
    const seed = { d: {}, w, bf: { '2026-08-25': 14.8, '2026-09-08': 13.4 }, pb: {}, last: {}, hist: {}, opt: {}, savedAt: 1 };
    const Q = boot({ now: [2026, 9, 9, 9], seed }); await sleep(1600);
    Q.click([...Q.d.querySelectorAll('#tabs button')].find(b => b.dataset.go === 'body')); await sleep(150);
    const steps = Q.d.querySelectorAll('#physique .ph-step');
    check('six stages rendered', steps.length === 6, steps.length);
    check('Now stage shows the latest reading', steps[0].querySelector('b').textContent === '13.4%', steps[0].querySelector('b').textContent);
    check('current stage marked', Q.d.querySelector('#physique .ph-here')?.textContent === 'You are here');
    const d0 = Q.d.querySelectorAll('#physique .phys path.sk')[1]?.getAttribute('d');
    Q.click(steps[4]); await sleep(150);
    const d4 = Q.d.querySelectorAll('#physique .phys path.sk')[1]?.getAttribute('d');
    check('silhouette morphs between stages', d0 && d4 && d0 !== d4);
    const meta = Q.d.querySelector('#physique .ph-meta').textContent;
    check('goal stage carries a date and session count', /at your current rate/.test(meta) && /sessions/.test(meta), meta);
    check('no script errors', Q.errs.length === 0, Q.errs.join(' | '));
  }

  console.log('\nfood + schedule + colours');
  {
    const F = boot({ now: [2026, 9, 8, 18] }); await sleep(1500);          // Tue → training day
    F.click([...F.d.querySelectorAll('#tabs button')].find(b => b.dataset.go === 'food')); await sleep(150);
    const meals = F.d.querySelectorAll('#food .row.meal');
    check('six meal slots on a training day', meals.length === 6, meals.length);
    check('slots are timed around the 20:00 gym', meals[3].textContent.includes('18:15') && meals[4].textContent.includes('21:40'));
    check('gym row sits between pre-workout and dinner', meals[4].previousElementSibling?.textContent.includes('Gym') && meals[3].nextElementSibling === meals[4].previousElementSibling, meals[4].previousElementSibling?.textContent.slice(0,40));
    check('score starts at zero', F.d.querySelector('#food .fs-row b').textContent === '0');
    F.click(meals[0].querySelector('.logb')); await sleep(200);
    const b = F.d.querySelector('#food .row.meal .logb');
    check('Log button logs the meal', b.textContent === 'Logged' && b.classList.contains('on'));
    check('score updates', F.d.querySelector('#food .fs-row b').textContent === '600', F.d.querySelector('#food .fs-row b').textContent);
    check('protein score updates', F.d.querySelectorAll('#food .fs-row b')[1].textContent === '42 g');
    const all = [...F.d.querySelectorAll('#food .row.meal')].reduce((a, r) => a + parseInt(r.querySelector('.mac').textContent), 0);
    check('training-day plan lands near 2,450 kcal', Math.abs(all - 2450) <= 110, all);
    F.click(F.d.getElementById('next')); await sleep(200);                                  // Wed → rest day
    const rest = [...F.d.querySelectorAll('#food .row.meal')].reduce((a, r) => a + parseInt(r.querySelector('.mac').textContent), 0);
    check('rest-day plan lands near 2,050 kcal', Math.abs(rest - 2050) <= 130, rest);
    F.click(F.d.getElementById('prev')); F.click([...F.d.querySelectorAll('#tabs button')].find(b => b.dataset.go === 'today')); await sleep(200);
    check('gym planned at 20:00', F.d.querySelector('.row.gymclock .s').textContent.includes('20:00'), F.d.querySelector('.row.gymclock .s')?.textContent);
    check('today strip lists muscle groups in colour', F.d.querySelectorAll('#mstrip .mdot').length >= 4);
    check('exercise rows carry their group colour', F.d.querySelector('#work .row.ex').style.getPropertyValue('--mg') === '#FF6F7D');
    const abs = [...F.d.querySelectorAll('#daily .row')].find(r => r.textContent.includes('Abs'));
    check('abs habit names the session moves on a training day', abs && abs.textContent.includes('session'));
    check('no script errors', F.errs.length === 0, F.errs.join(' | '));
  }

  console.log('\npictograms, library, random');
  {
    const db = {};
    const L = boot({ now: [2026, 9, 9, 18], db }); await sleep(1500);                 // Wed → rest day
    const rows = L.d.querySelectorAll('#work .row.ex');
    check('every exercise row has a pictogram', [...rows].every(r => r.querySelector('.pic.row path')), [...rows].filter(r => !r.querySelector('.pic.row')).map(r => r.querySelector('.t').textContent).join(', '));
    const seg = [...L.d.querySelectorAll('.row.switcher .act')];
    check('Random is in the session switcher', seg.some(b => b.textContent === 'Random'));
    L.click(seg.find(b => b.textContent === 'Random')); await sleep(300);
    const names = () => [...L.d.querySelectorAll('#work .row.ex .t')].map(t => t.textContent);
    const first = names();
    check('random builds a 7-move full body', first.length === 7, first.length);
    const groups = new Set([...L.d.querySelectorAll('#work .row.ex')].map(r => r.dataset.g));
    check('covers push, pull, legs, core', ['chest', 'back', 'core'].every(g => groups.has(g)) && (groups.has('quads') || groups.has('post')), [...groups].join(','));
    check('day type reads Random', L.d.getElementById('dType').textContent.startsWith('Random'), L.d.getElementById('dType').textContent);
    check('all sets are 3 × 10', [...L.d.querySelectorAll('#work .row.ex .exhead .s')].filter(s => !/s$/.test(s.textContent.split('·')[0].trim())).every(s => s.textContent.startsWith('3 × 10')));
    L.click(L.d.getElementById('next')); L.click(L.d.getElementById('prev')); await sleep(200);
    check('random stays the same when you come back', names().join('|') === first.join('|'));
    L.click([...L.d.querySelectorAll('.row.switcher .act')].find(b => b.textContent === 'Random')); await sleep(300);
    check('tapping Random again shuffles', names().join('|') !== first.join('|'));
    await sleep(SETTLE);
    check('random list persisted', Array.isArray(JSON.parse(db['hardreset-v4']).d['2026-09-09'].randomEx));
    L.click([...L.d.querySelectorAll('#tabs button')].find(b => b.dataset.go === 'plan')); await sleep(150);
    const lib = L.d.querySelectorAll('#library .row.lib');
    check('library lists every programme exercise', lib.length >= 30, lib.length);
    check('library grouped by muscle with colours', L.d.querySelectorAll('#library .lib-g').length >= 7);
    L.click(lib[0].querySelector('.exhead')); await sleep(100);
    check('library entry opens with what it builds', !lib[0].classList.contains('shut') && lib[0].querySelector('.lib-build').textContent.length > 30);
    L.click([...L.d.querySelectorAll('#tabs button')].find(b => b.dataset.go === 'today')); await sleep(100);
    L.click(L.d.getElementById('startCta')); await sleep(300);
    check('player shows the big pictogram and the build note', !!L.d.querySelector('#player .pic.big') && !!L.d.querySelector('#player .pl-build'));
    check('no script errors', L.errs.length === 0, L.errs.join(' | '));
  }

  console.log('\nspanish + non-negotiables');
  {
    const db = {};
    const S = boot({ now: [2026, 9, 8, 18], db }); await sleep(1500);
    check('starts in English', S.d.getElementById('dType').textContent === 'Push');
    const nn = S.d.querySelectorAll('#daily .row.nn');
    check('each habit shows when to do it', nn.length === 7 && [...nn].every(r => r.querySelector('.when').textContent.length > 0));
    check('sleep habit shows lights-out time', nn[5].querySelector('.when').textContent === '23:30');
    S.click(S.d.getElementById('nnTog')); await sleep(150);
    check('non-negotiables collapse', S.d.getElementById('daily').hidden && S.d.getElementById('nnTog').getAttribute('aria-expanded') === 'false');
    S.click(S.d.getElementById('nnTog')); await sleep(150);
    check('and reopen', !S.d.getElementById('daily').hidden);
    S.click(S.d.querySelector('.langsw button[data-l="es"]')); await sleep(300);
    check('day type in Spanish', S.d.getElementById('dType').textContent === 'Empuje', S.d.getElementById('dType').textContent);
    check('exercise name in Spanish', S.d.querySelector('#work .row.ex .t').textContent === 'Press de banca con barra', S.d.querySelector('#work .row.ex .t').textContent);
    check('tabs in Spanish', S.d.querySelector('#tabs button[data-go="today"]').textContent.trim() === 'Hoy' && !!S.d.querySelector('#tabs button[data-go="today"] svg'));
    check('section headings in Spanish', S.d.getElementById('s1').textContent === 'Innegociables');
    check('habit in Spanish', S.d.querySelector('#daily .row.nn .t').textContent === 'Proteína cumplida');
    check('start button in Spanish', S.d.getElementById('startCta').textContent === 'Empezar entrenamiento');
    check('date in Spanish', /martes/i.test(S.d.getElementById('dLabel').textContent), S.d.getElementById('dLabel').textContent);
    S.click(S.d.querySelector('#work .pip')); await sleep(SETTLE);
    const st = JSON.parse(db['hardreset-v4']);
    check('language persisted', st.opt.lang === 'es');
    check('state keys stay English', st.d['2026-09-08'].sets[0][0] === true);
    const S2 = boot({ now: [2026, 9, 8, 19], db }); await sleep(1600);
    check('reopens in Spanish', S2.d.getElementById('dType').textContent === 'Empuje' && S2.d.getElementById('tmGo').textContent === 'Pausa' || S2.d.getElementById('tmGo').textContent === 'Iniciar', S2.d.getElementById('tmGo').textContent);
    S2.click(S2.d.querySelector('.langsw button[data-l="en"]')); await sleep(300);
    check('switches back to English', S2.d.getElementById('dType').textContent === 'Push' && S2.d.getElementById('s1').textContent === 'Non-negotiables');
    check('no script errors', S.errs.length + S2.errs.length === 0, [...S.errs, ...S2.errs].join(' | '));
  }
  console.log('\nheight and frame stats');
  {
    const seed = { d: {}, w: { '2026-11-26': 80.4 }, bf: { '2026-11-26': 14.3 }, pb: {}, last: {}, hist: {}, opt: { start: '2026-11-26' }, savedAt: 1 };
    const db = {};
    const H = boot({ now: [2026, 11, 26, 20], seed, db }); await sleep(1500);
    const ht = H.d.getElementById('ht');
    check('height defaults to 186', ht.value === '186');
    const fr = () => H.d.getElementById('frame').textContent;
    check('frame shows BMI, lean mass and FFMI', /23\.2/.test(fr()) && /68\.9 kg/.test(fr()) && /19\.9/.test(fr()), fr());
    ht.value = '180'; ht.onchange({ target: ht }); await sleep(SETTLE);
    check('height saved in opt', JSON.parse(db['hardreset-v4']).opt.height === 180);
    check('frame recalculates', /24\.8/.test(fr()), fr());
    check('no script errors', H.errs.length === 0, H.errs.join(' | '));
  }
  console.log('\nlayout v10');
  {
    const seed = { d: {}, w: {}, bf: {}, pb: {}, last: {}, hist: {}, opt: { start: '2026-11-26' }, savedAt: 1 };
    const L = boot({ now: [2026, 11, 27, 20], seed }); await sleep(1500);
    check('journey shows day 2 of 90', L.d.getElementById('jrDay').textContent === 'Day 2 of 90', L.d.getElementById('jrDay').textContent);
    check('journey marks the current phase', L.d.querySelector('#journey .jr-names .on').textContent === 'Foundation');
    const more = L.d.getElementById('tmMore'), tm = L.d.getElementById('timer');
    check('timer options start folded', !tm.classList.contains('open'));
    L.click(more); check('timer options open on tap', tm.classList.contains('open') && more.getAttribute('aria-expanded') === 'true');
    const g = L.d.querySelector('#library button.lib-g');
    check('library groups start folded', g.nextElementSibling.hidden === true);
    L.click(g); check('library group opens on tap', g.nextElementSibling.hidden === false && g.nextElementSibling.querySelectorAll('.row.lib').length > 0);
    check('no script errors', L.errs.length === 0, L.errs.join(' | '));
  }
  console.log('\nplayer v11');
  {
    const seed = { d: {}, w: {}, bf: {}, pb: {}, last: {}, hist: {}, opt: { start: '2026-11-26' }, savedAt: 1 };
    const Q = boot({ now: [2026, 11, 28, 20], seed }); await sleep(1500);
    Q.click(Q.d.getElementById('startCta')); await sleep(300);
    const segs = Q.d.querySelectorAll('.pl-segs i').length, pips = Q.d.querySelectorAll('#work .pip').length;
    check('one segment per set in the session', segs > 0 && segs === pips, segs + ' vs ' + pips);
    check('clock shows elapsed m:ss', /^\d+:\d\d$/.test(Q.d.querySelector('#plClock .sess-clock').textContent), Q.d.getElementById('plClock').textContent);
    check('up-next names the second exercise', Q.d.querySelector('#plUp .t').textContent.length > 0 && Q.d.querySelector('#plUp .k').textContent === 'Up next');
    Q.click(Q.d.getElementById('plUp')); await sleep(100);
    const rows = Q.d.querySelectorAll('#plQueue .pq-row');
    check('queue lists every exercise, first is current', rows.length === Q.d.querySelectorAll('#work .row.ex').length && rows[0].classList.contains('cur'), String(rows.length));
    Q.click(rows[2]); await sleep(100);
    check('tapping a queue row jumps there and closes the sheet', !Q.d.getElementById('plQueue') && /^3 /.test(Q.d.querySelector('.pl-count').textContent), Q.d.querySelector('.pl-count').textContent);
    check('no script errors', Q.errs.length === 0, Q.errs.join(' | '));
  }
  console.log('\nrest times');
  {
    const R = boot({ now: [2026, 11, 28, 20], seed: { d: {}, w: {}, bf: {}, pb: {}, last: {}, hist: {}, opt: { start: '2026-11-26' }, savedAt: 1 } }); await sleep(1500);
    const f = R.w.restFor || R.w.eval('restFor');
    check('every lift rests 60 s between sets', f('Back squat') === 60 && f('Barbell bench press') === 60, String(f('Back squat')));
    check('accessory rests 60 s', f('Leg extension') === 60 && f('Standing calf raise') === 60);
    check('abs rest 30 s', f('Ab wheel rollout') === 30 && f('Hanging leg raise') === 30 && f('Plank') === 30);
  }
  console.log('\nphotos');
  {
    const seed = { d: {}, w: {}, bf: {}, pb: {}, last: {}, hist: {}, opt: { start: '2026-11-26' }, savedAt: 1 };
    const H = boot({ now: [2026, 11, 28, 20], seed }); await sleep(1500);          // Saturday → Legs, back squat first
    H.click(H.d.getElementById('startCta')); await sleep(300);
    const im = H.d.querySelector('#player img.pl-photo');
    check('player shows the photo for back squat', !!im && /2cf2ad80/.test(im.getAttribute('src')), im && im.getAttribute('src'));
    check('pictogram stays underneath as fallback', !!H.d.querySelector('#player .pl-hero .pic.big'));
    H.click(H.d.getElementById('plNext')); await sleep(100);
    { const im2 = H.d.querySelector('#player img.pl-photo'); check('next exercise shows its own photo', !!im2 && im2.getAttribute('src') !== im.getAttribute('src') && !!H.d.querySelector('#player .pic.big'), im2 && im2.getAttribute('src')); }
    check('no script errors', H.errs.length === 0, H.errs.join(' | '));
  }
  console.log('\nv14: every exercise has a photo, swipes');
  {
    const seed = { d: {}, w: {}, bf: {}, pb: {}, last: {}, hist: {}, opt: { start: '2026-11-26' }, savedAt: 1 };
    const G = boot({ now: [2026, 11, 28, 20], seed }); await sleep(1500);
    const names = G.w.eval("[PUSH,PULL,LEGS,REST,RETURN].flatMap(s=>s.ex.map(x=>x.n))");
    const missing = names.filter(n => !G.w.eval('photoUrl')(n));
    check('every exercise has a photo', missing.length === 0, missing.join(', '));
    G.click(G.d.getElementById('startCta')); await sleep(300);
    const P = G.d.getElementById('player');
    const swipe = (el, x0, y0, x1, y1) => {
      const mk = (type, x, y, key) => { const e = new G.w.Event(type, { bubbles: true }); e[key] = [{ clientX: x, clientY: y }]; el.dispatchEvent(e); };
      mk('touchstart', x0, y0, 'touches'); mk('touchend', x1, y1, 'changedTouches');
    };
    swipe(P.querySelector('.pl-body'), 300, 300, 100, 310);
    check('swipe left goes to the next exercise', /^2 /.test(P.querySelector('.pl-count').textContent), P.querySelector('.pl-count').textContent);
    swipe(P.querySelector('.pl-body'), 100, 300, 300, 310);
    check('swipe right goes back', /^1 /.test(P.querySelector('.pl-count').textContent));
    swipe(P.querySelector('.pl-body'), 100, 300, 300, 310);
    check('swipe right on the first exercise stays put', /^1 /.test(P.querySelector('.pl-count').textContent));
    swipe(G.d.getElementById('plUp'), 200, 600, 205, 420);
    check('swipe up from the bottom opens the queue', !!G.d.getElementById('plQueue'));
    swipe(G.d.querySelector('#plQueue .pq-h'), 200, 300, 205, 480);
    check('swipe down closes the queue', !G.d.getElementById('plQueue'));
    check('no script errors', G.errs.length === 0, G.errs.join(' | '));
  }
  console.log('\n90 menus and 13 weeks');
  {
    const seed = { d: {}, w: {}, bf: {}, pb: {}, last: {}, hist: {}, opt: { start: '2026-11-26' }, savedAt: 1 };
    const M = boot({ now: [2026, 11, 27, 20], seed }); await sleep(1500);
    const days = M.w.eval(`(()=>{ const o=[]; for(let i=0;i<90;i++){ const d=addDays(START,i), m=mealsFor(d); o.push({dow:d.getDay(), train:foodIsTrain(d), k:m.reduce((a,x)=>a+x[3],0), p:m.reduce((a,x)=>a+x[4],0), sig:m.map(x=>x[2]).join('|')}); } return o; })()`);
    check('every one of the 90 days has its own menu', new Set(days.map(d => d.sig)).size === 90, new Set(days.map(d => d.sig)).size);
    const off = days.filter(d => d.dow !== 0 && Math.abs(d.k - (d.train ? 2450 : 2050)) > 175);
    check('every day lands within 175 kcal of its target (Sunday free meal aside)', off.length === 0, JSON.stringify(off.slice(0, 2)));
    check('every day carries at least 170 g protein', days.every(d => d.p >= 170), Math.min(...days.map(d => d.p)));
    check('no natto or slimy foods anywhere', !days.some(d => /natto|okra|yam|mekabu|nameko|mozuku/i.test(d.sig)));
    const wk = M.w.eval(`(()=>{ const o=[]; for(let w=0;w<13;w++){ const d=addDays(START,w*7+5); const s=sessionFor(d); o.push({key:s.key, sets:s.ex.reduce((a,e)=>a+e.s,0), tech:s.ex.map(e=>(e.tech||[]).join('+')).join(','), t:weekPlan(w*7).t, rir:weekPlan(w*7).rir}); } return o; })()`);
    check('thirteen distinct week plans', new Set(wk.map(w => w.t)).size === 13);
    check('week 1 is the plain plan', /^,*$/.test(wk[0].tech), wk[0].tech);
    check('volume rises from week 1 to week 8', wk[7].sets > wk[2].sets && wk[2].sets > wk[0].sets, wk.map(w => w.sets).join(' '));
    check('week 9 deloads', wk[8].sets < wk[0].sets, wk[8].sets + ' vs ' + wk[0].sets);
    check('no two neighbouring weeks are the same session', wk.every((w, x) => x === 0 || w.sets + w.tech + w.rir !== wk[x - 1].sets + wk[x - 1].tech + wk[x - 1].rir), wk.map(w => w.sets + ':' + w.rir + ':' + w.tech).join(' | '));
    check('no script errors', M.errs.length === 0, M.errs.join(' | '));
  }
  console.log('\nJapanese');
  {
    const seed = { d: {}, w: { '2026-11-26': 80.4 }, bf: { '2026-11-26': 14.3 }, pb: {}, last: {}, hist: {}, opt: { start: '2026-11-26' }, savedAt: 1 };
    const db = {};
    const J = boot({ now: [2026, 11, 28, 20], seed, db }); await sleep(1500);
    check('three languages offered', J.d.querySelectorAll('.langsw button').length === 3);
    J.click(J.d.querySelector('.langsw button[data-l="ja"]')); await sleep(SETTLE + 300);
    check('page language is ja', J.d.documentElement.lang === 'ja');
    check('tab bar in Japanese', J.d.querySelector('#tabs button[data-go="today"]').textContent.includes('今日'), J.d.querySelector('#tabs button[data-go="today"]').textContent);
    check('exercise names in Japanese', J.d.querySelector('#work .row.ex .t').textContent === 'バックスクワット', J.d.querySelector('#work .row.ex .t').textContent);
    check('week card in Japanese', /第1週/.test(J.d.querySelector('#work .row.wk .k').textContent) && J.d.querySelector('#work .row.wk .t').textContent === '動きを覚える', J.d.querySelector('#work .row.wk').textContent.slice(0, 40));
    check('journey strip in Japanese', J.d.getElementById('jrDay').textContent === '90日中 3日目', J.d.getElementById('jrDay').textContent);
    J.click(J.d.querySelector('#tabs button[data-go="food"]')); await sleep(150);
    check('meals in Japanese', /[ぁ-んァ-ン一-龥]/.test(J.d.querySelector('#food .row').textContent));
    check('language persisted', JSON.parse(db['hardreset-v4']).opt.lang === 'ja');
    const miss = J.w.eval(`(()=>{ const m=[]; const all=[...[PUSH,PULL,LEGS,REST,RETURN].flatMap(s=>s.ex.flatMap(e=>[e.n,e.c,...e.m])), ...[TB,TL,TD,RB,RL,RD].flat().map(x=>x[0]), ...TS.flat().map(x=>x[0]), ...RS.flat().map(x=>x[0]), ...WEEKS.flatMap(w=>[w.t,w.d]), ...Object.values(EFFORT), ...Object.values(TECH), ...Object.values(BUILDS)]; all.forEach(k=>{ ['es','ja'].forEach(l=>{ if(I18N[l][k]===undefined) m.push(l+':'+k); }); }); return m; })()`);
    check('every exercise, cue, meal, week and note exists in Spanish and Japanese', miss.length === 0, miss.slice(0, 4).join(' | '));
    check('no script errors', J.errs.length === 0, J.errs.join(' | '));
  }
  console.log('\nv17: session clock and plan-first switcher');
  {
    const seed = { d: {}, w: {}, bf: {}, pb: {}, last: {}, hist: {}, opt: { start: '2026-11-30' }, savedAt: 1 };
    const db = {};
    const T = boot({ now: [2026, 11, 30, 20], seed, db }); await sleep(1500);            // Monday: recovery in the plan
    const sw = T.d.querySelector('#work .row.switcher');
    check('switcher states the plan', /Today's plan/.test(sw.textContent) && /Rest/.test(sw.querySelector('.plan-t .t').textContent), sw.textContent.slice(0, 60));
    check('alternatives are hidden until Change', sw.querySelector('.plan-alt').hidden === true);
    check('no session pill before starting', T.d.getElementById('sessPill').hidden === true);
    T.click(T.d.getElementById('swToggle')); await sleep(100);
    check('Change reveals the six options', T.d.querySelector('#work .plan-alt').hidden === false && T.d.querySelectorAll('#work .seg .act').length === 6);
    T.click(T.d.querySelectorAll('#work .seg .act')[0]); await sleep(300);                 // Push tonight
    check('switched day says what the plan was', /Switched to/.test(T.d.querySelector('#work .row.switcher').textContent) && /The plan was Rest/.test(T.d.querySelector('#work .plan-s').textContent), T.d.querySelector('#work .row.switcher').textContent.slice(0, 80));
    T.click(T.d.getElementById('startCta')); await sleep(1300);
    check('session pill runs once started', T.d.getElementById('sessPill').hidden === false && /^\d+:\d\d$/.test(T.d.querySelector('#sessPill b').textContent), T.d.querySelector('#sessPill b').textContent);
    T.click(T.d.getElementById('plLog')); await sleep(SETTLE + 300);
    T.w.eval('closePlayer()'); await sleep(100);
    check('gym row shows the big session clock', /^\d+:\d\d$/.test((T.d.querySelector('#work .sess-big') || {}).textContent || ''), (T.d.querySelector('#work .sess-big') || {}).textContent);
    const T2 = boot({ now: [2026, 12, 1, 12], db, ls: T.ls }); await sleep(1500);         // Tuesday: Push was done yesterday
    check('a session done a day early turns its own day into recovery', /Rest/.test(T2.d.querySelector('#work .plan-t .t').textContent) && /a day early/.test(T2.d.querySelector('#work .plan-s').textContent), T2.d.querySelector('#work .row.switcher').textContent.slice(0, 90));
    check('no script errors', T.errs.length === 0 && T2.errs.length === 0, T.errs.concat(T2.errs).join(' | '));
  }
  console.log('\nv18: session review');
  {
    // a finished Push session on Tue 1 Dec: 4+3+3 sets ticked, one long rest block, one stall before the third lift
    const t0 = new Date(2026, 11, 1, 20, 0, 0).getTime();
    const ev = [[120,0,0],[330,0,1],[560,0,2],[790,0,3],[900,1,0],[1010,1,1],[1120,1,2],[1620,2,0],[1730,2,1],[1840,2,2]];
    const day = { daily: [], sets: { 0: [true,true,true,true], 1: [true,true,true], 2: [true,true,true] }, meals: [], warm: {}, load: { 0: { w: 60, r: 8 } }, open: {}, gym: { start: t0, end: t0 + 2000 * 1000 }, ev };
    const seed = { d: { '2026-12-01': day }, w: {}, bf: {}, pb: {}, last: {}, hist: {}, opt: { start: '2026-11-30' }, savedAt: 1 };
    const db = {};
    const V = boot({ now: [2026, 12, 8, 19], seed, db }); await sleep(1500);            // the following Tuesday
    const rv = V.w.eval("sessionReview(state.d['2026-12-01'], sessionFor(new Date(2026,11,1,12)).ex)");
    check('review reads ten ticks and nine gaps', rv.ev.length === 10 && rv.gaps.length === 9, rv.ev.length + '/' + rv.gaps.length);
    check('average gap is measured from the taps', Math.round(rv.avg) === Math.round((210+230+230+110+110+110+110) / 7), String(rv.avg));
    check('the stall before the third lift is found', rv.stall === 500 && rv.stallG.n === 2, rv.stall + ' @' + (rv.stallG && rv.stallG.n));
    check('score is between 0 and 100 and below perfect', rv.score > 0 && rv.score < 100, String(rv.score));
    const tips = V.w.eval("reviewTips(sessionReview(state.d['2026-12-01'], sessionFor(new Date(2026,11,1,12)).ex)).map(x=>x.k)");
    check('tips name the unfinished sets, the long rests and the stall', tips.join(',') === 'left,long,stall', tips.join(','));
    const lr = V.d.querySelector('#work .row.lastrev');
    check('next same session opens with last time and a focus', !!lr && /Last time/.test(lr.textContent) && lr.querySelectorAll('.rv-tips li').length === 2, lr && lr.textContent.slice(0, 80));
    V.click(V.d.querySelector('#tabs button[data-go="plan"]')); await sleep(150);
    const row = V.d.querySelector('#reviews .rvrow');
    check('Plan lists the reviewed session', !!row && /Push/.test(row.textContent), row && row.textContent.slice(0, 60));
    V.click(row); await sleep(150);
    const sm = V.d.getElementById('summary');
    check('tapping it opens the review with two graphs', sm && !sm.hidden && sm.querySelectorAll('.rv-svg').length === 2 && sm.querySelectorAll('.rv-svg rect').length > 20, sm && sm.querySelectorAll('.rv-svg rect').length);
    V.click(V.d.getElementById('smDone')); await sleep(100);
    // live: ticks during a running session are recorded, unticks removed
    V.click(V.d.querySelector('#tabs button[data-go="today"]')); await sleep(100);
    V.click(V.d.getElementById('startCta')); await sleep(300);
    V.click(V.d.getElementById('plLog')); await sleep(200);
    V.w.eval('closePlayer()'); await sleep(SETTLE + 200);
    let st = JSON.parse(db['hardreset-v4']).d['2026-12-08'];
    check('a set ticked while the clock runs is logged with its time', Array.isArray(st.ev) && st.ev.length === 1 && st.ev[0][1] === 0 && st.ev[0][2] === 0, JSON.stringify(st.ev));
    V.click(V.d.querySelector('#work .row.ex .pip')); await sleep(SETTLE + 200);
    st = JSON.parse(db['hardreset-v4']).d['2026-12-08'];
    check('unticking removes it', st.ev.length === 0, JSON.stringify(st.ev));
    check('no script errors', V.errs.length === 0, V.errs.join(' | '));
  }
  console.log('\nv19: load-outs');
  {
    const seed = { d: {}, w: { '2026-11-30': 80.4 }, bf: {}, pb: {}, last: {}, hist: {}, opt: { start: '2026-11-30' }, savedAt: 1 };
    const G = boot({ now: [2026, 12, 1, 20], seed }); await sleep(1500);                  // Tuesday: Push
    const g = (n, w) => G.w.eval('gearText')(n, w);
    check('barbell: 20 kg bar plus plates per side', g('Barbell bench press', 60) === '20 kg bar + 15 + 5 per side', g('Barbell bench press', 60));
    check('barbell: heavier uses the 25s first', g('Back squat', 100) === '20 kg bar + 25 + 15 per side', g('Back squat', 100));
    check('barbell: 20 kg is the bar alone', /^Bar only/.test(g('Barbell bench press', 20)), g('Barbell bench press', 20));
    check('barbell: an unloadable number shows the nearest real total', g('Barbell bench press', 52.5) === '20 kg bar + 15 + 2.5 per side (= 55 kg)', g('Barbell bench press', 52.5));
    check('dumbbells come in even kilos, two of them', g('Incline dumbbell press', 15) === '2 × 16 kg dumbbells (one per hand)' && g('Dumbbell curl', 12) === '2 × 12 kg dumbbells (one per hand)', g('Incline dumbbell press', 15));
    check('single-dumbbell lifts say one', g('Weighted hanging knee raise', 6) === '1 × 6 kg dumbbell', g('Weighted hanging knee raise', 6));
    check('leg press counts plates per side, no bar', g('Leg press', 110) === '25 + 25 + 5 per side', g('Leg press', 110));
    const plans = G.w.eval("['Barbell bench press','Back squat','Romanian deadlift','Barbell hip thrust','Barbell or chest-supported row'].flatMap(n=>setWeights(n,4,'8–10').list)");
    check('every barbell suggestion is loadable (20 + multiples of 5)', plans.every(w => w >= 20 && (w - 20) % 5 === 0), plans.join(' '));
    const dbs = G.w.eval("['Incline dumbbell press','Seated dumbbell shoulder press','Dumbbell curl','Hammer curl','Walking lunge'].flatMap(n=>setWeights(n,3,'10–12').list)");
    check('every dumbbell suggestion is an even number', dbs.every(w => w % 2 === 0), dbs.join(' '));
    const row = [...G.d.querySelectorAll('#work .row.ex')].find(r => r.querySelector('.t').textContent === 'Barbell bench press');
    check('row shows the load-out for the first set and the rest', row.querySelectorAll('.gear span').length === 2 && /20 kg bar/.test(row.querySelector('.gear').textContent), row.querySelector('.gear').textContent);
    const wi = row.querySelector('.load input'); wi.value = '70'; wi.oninput(); await sleep(50);
    check('typing a weight updates the load-out', /70 kg/.test(row.querySelector('.gear').textContent) && /25 per side/.test(row.querySelector('.gear').textContent), row.querySelector('.gear').textContent);
    G.click(G.d.getElementById('startCta')); await sleep(300);
    check('player shows the load-out for the set in hand', /20 kg bar|Bar only/.test(G.d.getElementById('plGear').textContent), G.d.getElementById('plGear').textContent);
    check('no script errors', G.errs.length === 0, G.errs.join(' | '));
  }
  console.log('\nv20: timer nudge and changeover rest');
  {
    const seed = { d: {}, w: {}, bf: {}, pb: {}, last: {}, hist: {}, opt: { start: '2026-11-30' }, savedAt: 1 };
    const N = boot({ now: [2026, 12, 1, 20], seed }); await sleep(1500);
    N.click(N.d.getElementById('startCta')); await sleep(300); N.w.eval('closePlayer()'); await sleep(100);
    const pips = () => N.d.querySelectorAll('#work .row.ex')[0].querySelectorAll('.pip');
    N.click(pips()[0]); await sleep(150);
    check('a set starts a 60 s rest', N.w.eval('tmTotal') === 60 && N.d.getElementById('timer').classList.contains('running'), String(N.w.eval('tmTotal')));
    const before = N.w.eval('tmLeft');
    N.click(N.d.getElementById('tmPlus')); await sleep(50);
    check('+15 on the bar adds fifteen seconds', N.w.eval('tmLeft') === before + 15, before + ' → ' + N.w.eval('tmLeft'));
    N.click(N.d.getElementById('tmMinus')); N.click(N.d.getElementById('tmMinus')); await sleep(50);
    check('−15 takes them off', N.w.eval('tmLeft') === before - 15, String(N.w.eval('tmLeft')));
    for (let x = 1; x < pips().length; x++) { N.click(pips()[x]); await sleep(120); }
    check('finishing an exercise starts the 90 s changeover', N.w.eval('tmTotal') === 90 && /Incline dumbbell press/.test(N.d.getElementById('tmLabel').textContent), N.w.eval('tmTotal') + ' ' + N.d.getElementById('tmLabel').textContent);
    check('no script errors', N.errs.length === 0, N.errs.join(' | '));
  }
  console.log('\nv22: Spotify playlist link');
  {
    const seed = { d: {}, w: {}, bf: {}, pb: {}, last: {}, hist: {}, opt: { start: '2026-11-30' }, savedAt: 1 };
    const db = {};
    const M = boot({ now: [2026, 12, 1, 20], seed, db }); await sleep(1500);
    check('with no link the Today button asks for one', !!M.d.querySelector('#musicToday button.music.unset'));
    const f = M.d.getElementById('spLink');
    f.value = 'hello'; M.click(M.d.getElementById('spSave')); await sleep(50);
    check('a non-Spotify link is refused', /not a Spotify link/.test(M.d.getElementById('spNote').textContent) && !M.w.eval('state.opt.spotify'));
    f.value = 'https://open.spotify.com/intl-ja/playlist/37i9dQZF1DX76Wlfdnj7AP?si=abc123'; M.click(M.d.getElementById('spSave')); await sleep(SETTLE + 300);
    check('a share link is saved without its tracking part', JSON.parse(db['hardreset-v4']).opt.spotify === 'https://open.spotify.com/playlist/37i9dQZF1DX76Wlfdnj7AP', JSON.parse(db['hardreset-v4']).opt.spotify);
    const a = M.d.querySelector('#musicToday a.music');
    check('Today gets a real link to the playlist', !!a && a.getAttribute('href') === 'https://open.spotify.com/playlist/37i9dQZF1DX76Wlfdnj7AP' && a.target === '_blank');
    M.click(M.d.querySelector('#tabs button[data-go="today"]')); await sleep(100);
    M.click(M.d.getElementById('startCta')); await sleep(300);
    check('the player header carries the same link', !!M.d.querySelector('#player a.music.mini[href*="37i9dQZF1DX76Wlfdnj7AP"]'));
    check('no script errors', M.errs.length === 0, M.errs.join(' | '));
  }
  console.log('\nv23: exercise clips');
  {
    const seed = { d: {}, w: {}, bf: {}, pb: {}, last: {}, hist: {}, opt: { start: '2026-11-30' }, savedAt: 1 };
    const C = boot({ now: [2026, 12, 1, 20], seed }); await sleep(1500);
    const miss = C.w.eval("[PUSH,PULL,LEGS,REST,RETURN].flatMap(s=>s.ex.map(x=>x.n)).filter(n=>!videoUrl(n))");
    check('every exercise has a clip', miss.length === 0, miss.join(', '));
    C.click(C.d.getElementById('startCta')); await sleep(300);
    const v = C.d.querySelector('#player video.pl-video');
    check('player shows the clip, muted, looping, inline, with the photo as poster', !!v && /\.mp4$/.test(v.getAttribute('src')) && v.hasAttribute('muted') && v.hasAttribute('loop') && v.hasAttribute('playsinline') && /\.png$/.test(v.getAttribute('poster')), v && v.outerHTML.slice(0, 120));
    check('photo and pictogram stay underneath as fallbacks', !!C.d.querySelector('#player .pl-hero img.pl-photo') && !!C.d.querySelector('#player .pl-hero .pic.big'));
    v.onerror(); await sleep(50);
    check('a clip that fails to load gives way to the photo', !C.d.querySelector('#player video') && !C.d.querySelector('#player .pl-hero').classList.contains('hasvid'));
    check('no script errors', C.errs.length === 0, C.errs.join(' | '));
  }
  console.log('\nv24: coach countdown and motivation audio');
  {
    const seed = { d: {}, w: {}, bf: {}, pb: {}, last: {}, hist: {}, opt: { start: '2026-11-30' }, savedAt: 1 };
    const C = boot({ now: [2026, 12, 1, 20], seed }); await sleep(1500);
    const said = [];
    C.w.eval("speak=function(x){ __said.push(x); return true; }".replace('__said','window.__said=window.__said||[];window.__said'));
    C.w.eval("spoken.clear(); [5,4,3,2,1].forEach(n=>{ if(n<=3) countdownTick(n); }); ping();");
    const got = C.w.__said.join('|');
    check('coach counts 3, 2, 1 and then says go next', got === '3|2|1|Go. Next!', got);
    const links = [...C.d.querySelectorAll('#musicToday .moti a')].map(a => a.getAttribute('href'));
    check('two motivation audio links under the playlist button', links.length === 2 && /^https:\/\/open\.spotify\.com\/search\//.test(links[0]) && /^https:\/\/music\.youtube\.com\/search/.test(links[1]), links.join(' '));
    check('no script errors', C.errs.length === 0, C.errs.join(' | '));
  }
  console.log('\nv25: women plan and scroll neon');
  {
    const seed = { d: {}, w: {}, bf: {}, pb: {}, last: {}, hist: {}, opt: { start: '2026-11-30' }, savedAt: 1 };
    const C = boot({ now: [2026, 12, 1, 20], seed }); await sleep(1500);
    const first = () => C.d.querySelector('#work .row.ex .exhead .t').textContent.trim();
    const saved = () => JSON.parse(C.db['hardreset-v4']).opt;
    const men = first();
    check('men is the default plan', /bench/i.test(men) && !!C.d.querySelector('#sexSw [data-s="m"].on'), men);
    C.click(C.d.querySelector('#sexSw [data-s="f"]')); await sleep(SETTLE);
    check('switching to Women changes the session', /hip thrust/i.test(first()), first());
    check('the choice is saved in opt.sex and nothing else moves', saved().sex === 'f' && saved().start === '2026-11-30');
    const T = C.w.eval('targets()');
    check('her food targets come from height and weight', T.train >= 1400 && T.train < 2450 && T.rest < T.train && T.p >= 90 && T.p < 175, JSON.stringify(T));
    const kc = C.w.eval('mealsFor(sel)').reduce((a, m) => a + m[3], 0);
    check('a full day of her meals lands on her target', Math.abs(kc - T.train) <= 130, kc + ' vs ' + T.train);
    check('no photo of the owner in the women plan', /8e551a13/.test(C.w.eval("photoUrl('Back squat')")) && !C.d.querySelector('#work img[src*="2cf2ad80"]'));
    const sug = C.w.eval("suggest('Back squat','8–10').base");
    C.click(C.d.querySelector('#sexSw [data-s="m"]')); await sleep(SETTLE);
    check('switching back restores the men plan', /bench/i.test(first()) && saved().sex === undefined && C.w.eval('targets().train') === 2450, first());
    check('her starting loads are lighter', sug < C.w.eval("suggest('Back squat','8–10').base"), String(sug));
    check('neon scroll rail exists', !!C.d.getElementById('neonRail'));
    check('no script errors', C.errs.length === 0, C.errs.join(' | '));
  }
  console.log('\nv26: warm-up folds');
  {
    const seed = { d: {}, w: {}, bf: {}, pb: {}, last: {}, hist: {}, opt: { start: '2026-11-30', warm: true }, savedAt: 1 };
    const C = boot({ now: [2026, 12, 1, 19], seed }); await sleep(1500);
    const tog = C.d.getElementById('warmTog');
    check('warm-up is on, open and has a fold control', !C.d.getElementById('warm').hidden && C.d.querySelectorAll('#warm .row').length > 3 && tog.getAttribute('aria-expanded') === 'true' && !tog.hidden);
    C.click(tog); await sleep(SETTLE);
    check('tapping the title folds the list but keeps warm-up on', C.d.getElementById('warm').hidden && tog.getAttribute('aria-expanded') === 'false' && JSON.parse(C.db['hardreset-v4']).opt.warm === true && C.d.getElementById('warmSw').checked);
    check('folded header shows how many are done', /0 \/ \d/.test(C.d.getElementById('warmMeta').textContent), C.d.getElementById('warmMeta').textContent);
    C.click(C.d.getElementById('warmTog')); await sleep(SETTLE);
    check('tapping again opens it', !C.d.getElementById('warm').hidden);
    check('no script errors', C.errs.length === 0, C.errs.join(' | '));
  }
  console.log('\nv26: her photos');
  {
    const seed = { d: {}, w: {}, bf: {}, pb: {}, last: {}, hist: {}, opt: { start: '2026-11-30', sex: 'f' }, savedAt: 1 };
    const C = boot({ now: [2026, 12, 1, 19], seed }); await sleep(1500);
    const miss = C.w.eval("allExercises().map(e=>e.n).filter(n=>!photoUrl(n))");
    check('every exercise has a photo of her', miss.length === 0, miss.join(', '));
    const own = C.w.eval("allExercises().map(e=>e.n).filter(n=>PHOTO[n] && photoUrl(n)===PHOTO_BASE+PHOTO[n])");
    check('none of them is the owner photo', own.length === 0, own.join(', '));
    check('no clips for her yet, so the player shows the photo', C.w.eval("videoUrl('Back squat')") === '');
    check('no script errors', C.errs.length === 0, C.errs.join(' | '));
  }
  console.log('\nv27: body stages for the women plan');
  {
    const seed = { d: {}, w: { '2026-11-30': 62 }, bf: { '2026-11-30': 27 }, pb: {}, last: {}, hist: {}, opt: { start: '2026-11-30', sex: 'f', height: 165 }, savedAt: 1 };
    const C = boot({ now: [2026, 12, 1, 19], seed }); await sleep(1500);
    C.w.eval("showTab('body')"); await sleep(300);
    const steps = [...C.d.querySelectorAll('.ph-step b')].map(b => b.textContent).join(' ');
    check('her ladder runs 27 → 19%, not down to 9', /^27% 24% 22% 21% 20% 19%$/.test(steps), steps);
    const abs = C.d.getElementById('abs').textContent;
    check('her goal is 20% and no male numbers show', /20%/.test(abs) && !/10%|six-pack/i.test(abs) && !/\b(9|10|11|12|13)% —/.test(abs), abs.slice(0, 160));
    const pj = C.w.eval('projection()');
    check('milestone dates are worked out from her lean mass', pj.out.length === 5 && pj.out[3].bf === 20 && Math.abs(pj.out[3].targetW - 62 * 0.73 / 0.8) < 0.05, JSON.stringify(pj.out[3]));
    check('FFMI note uses the women reference', /17/.test(C.d.getElementById('frame').textContent) && !/22 and up/.test(C.d.getElementById('frame').textContent), C.d.getElementById('frame').textContent.slice(-150));
    const es = boot({ now: [2026, 12, 1, 19], seed: { ...seed, opt: { ...seed.opt, lang: 'es' } } }); await sleep(1500);
    es.w.eval("showTab('body')"); await sleep(300);
    check('her stages are translated', /Contorno/.test(es.d.querySelector('.ph-steps').textContent) && !/Ab outline|Tighter|Lines|This is the goal|Waist tightens/.test(es.d.querySelector('.ph-steps').textContent + es.d.getElementById('abs').textContent), es.d.querySelector('.ph-steps').textContent);
    const M = boot({ now: [2026, 12, 1, 19], seed: { ...seed, opt: { start: '2026-11-30' }, w: { '2026-11-30': 80.4 }, bf: { '2026-11-30': 14.3 } } }); await sleep(1500);
    check('the men ladder is unchanged', M.w.eval("stages().map(s=>s.bf).slice(1).join()") === '13,12,11,10,9' && M.w.eval('goalBf()') === 10);
    check('no script errors', C.errs.length + es.errs.length + M.errs.length === 0, C.errs.concat(es.errs, M.errs).join(' | '));
  }
  console.log('\nv28: dog training tab');
  {
    const seed = { d: { '2026-12-01': { daily: [], sets: { 0: [true] }, meals: [], warm: {}, load: {}, open: {} } }, w: {}, bf: {}, pb: {}, last: {}, hist: {}, opt: { start: '2026-11-30' }, savedAt: 1 };
    const C = boot({ now: [2026, 12, 1, 19], seed }); await sleep(1500);
    const saved = () => JSON.parse(C.db['hardreset-v4']);
    C.click(C.d.querySelector('#tabs button[data-go="dog"]')); await sleep(200);
    check('Dog tab opens with Tequila and day 1', !C.d.querySelector('.tab[data-tab="dog"]').hidden && /Tequila/.test(C.d.querySelector('.dog-name').textContent) && /Day 1 of 90/.test(C.d.querySelector('.dog-sub').textContent), C.d.querySelector('.dog-sub').textContent);
    check('today has three drills and two habits', C.d.querySelectorAll('#dogList .cb').length === 5 && /Reset the basics/.test(C.d.querySelector('.dog-week').textContent));
    check('the dog name is filled into the text', /Tequila/.test(C.d.getElementById('dogList').textContent) && !/\{dog\}/.test(C.d.getElementById('dogRoot').textContent));
    check('nothing is written until a box is ticked', saved().dog === undefined);
    const cb = C.d.querySelector('#dogList .cb'); cb.checked = true; cb.onchange(); await sleep(SETTLE);
    check('a tick is saved in its own log and starts the plan today', saved().dog.start === '2026-12-01' && saved().dog.d['2026-12-01'][0] === true && C.d.getElementById('dogMeta').textContent.trim() === '1 / 5');
    check('the lifting log is untouched', saved().d['2026-12-01'].sets[0][0] === true && Object.keys(saved().d).length === 1 && saved().opt.start === '2026-11-30', JSON.stringify(saved().d['2026-12-01'].sets));
    check('90-day grid and all 13 weeks are drawn', C.d.querySelectorAll('#dogGrid i').length === 90 && C.d.querySelectorAll('#dogGrid i.part').length === 1 && C.d.querySelectorAll('#dogWeeks .row').length === 13);
    C.click(C.d.getElementById('dogGo')); await sleep(100);
    check('session button starts a 5 minute timer', /^[45]:\d\d$/.test(C.d.getElementById('tmTime') ? C.d.getElementById('tmTime').textContent.trim() : C.w.eval('String(Math.floor(tmLeft/60))+":00"')) && C.w.eval('tmTotal') === 300);
    C.w.eval('stopT()');
    C.w.eval("resetAll()"); await sleep(SETTLE);
    check('erasing the lifting log keeps the dog log', saved().dog && saved().dog.d['2026-12-01'][0] === true && !Object.values(saved().d).some(r => Object.values(r.sets || {}).some(a => a.some(Boolean))), JSON.stringify(saved().d).slice(0, 200));
    const W = boot({ now: [2027, 1, 20, 19], seed: { ...seed, dog: { start: '2026-12-01', name: 'Mochi', d: {} } } }); await sleep(1500);
    W.w.eval("showTab('dog')"); await sleep(100);
    check('day and week follow the dog plan start, and the name can be changed', /Day 51 of 90 · week 8/.test(W.d.querySelector('.dog-sub').textContent) && /Mochi/.test(W.d.querySelector('.dog-name').textContent) && /Longer stays/.test(W.d.querySelector('.dog-week').textContent), W.d.querySelector('.dog-sub').textContent);
    for (const lang of ['es', 'ja']) {
      const L = boot({ now: [2026, 12, 1, 19], seed: { ...seed, opt: { start: '2026-11-30', lang } } }); await sleep(1500);
      L.w.eval("showTab('dog')"); await sleep(100);
      const tx = L.d.getElementById('dogRoot').textContent;
      check('dog tab translated: ' + lang, !/Attention|Loose lead|Reset the basics|Rules for a Shiba|Start a 5 min|Say Tequila once|One cue/.test(tx) && L.errs.length === 0, tx.slice(0, 120));
    }
    const missing = C.w.eval("(()=>{const need=[];const all=[].concat(...Object.values(DOG_DRILL), ...DOG_WEEKS.map(w=>[w.t,w.d].concat(w.x.map(x=>x[1]))), ...DOG_HABITS, DOG_RULES);all.forEach(s=>{ if(!I18N.es[s]||!I18N.ja[s]) need.push(s); });return need;})()");
    check('every dog string exists in Spanish and Japanese', missing.length === 0, missing.join(' | '));
    check('no script errors', C.errs.length + W.errs.length === 0, C.errs.concat(W.errs).join(' | '));
  }
  console.log('\nv29: photos of Tequila on the drills');
  {
    const seed = { d: {}, w: {}, bf: {}, pb: {}, last: {}, hist: {}, opt: { start: '2026-11-30' }, savedAt: 1 };
    const C = boot({ now: [2026, 12, 1, 19], seed }); await sleep(1500);
    C.w.eval("showTab('dog')"); await sleep(100);
    const miss = C.w.eval("Object.keys(DOG_DRILL).filter(k=>!DOG_PHOTO[k])");
    check('every drill has a photo', miss.length === 0, miss.join(', '));
    const im = [...C.d.querySelectorAll('#dogList img.dog-ph')];
    check('the three drills of the day show their photo, the habits do not', im.length === 3 && /d90a4032/.test(im[0].getAttribute('src')), String(im.length));
    im[0].onerror(); 
    check('a photo that fails to load is removed', C.d.querySelectorAll('#dogList img.dog-ph').length === 2);
    check('no script errors', C.errs.length === 0, C.errs.join(' | '));
  }
  console.log('\nv30: warm-up photos');
  {
    const seed = { d: {}, w: {}, bf: {}, pb: {}, last: {}, hist: {}, opt: { start: '2026-11-30', warm: true, warmShut: false }, savedAt: 1 };
    const C = boot({ now: [2026, 12, 1, 19], seed }); await sleep(1500);
    const miss = C.w.eval("[...new Set(Object.values(WARM).flat().map(w=>w[0]))].filter(n=>!warmPhoto(n))");
    check('every warm-up has a photo', miss.length === 0, miss.join(', '));
    const rows = [...C.d.querySelectorAll('#warm .row')], im = C.d.querySelectorAll('#warm .row img.warm-img');
    check('each warm-up row shows its photo with the pictogram behind it', rows.length > 3 && im.length === rows.length && !!rows[0].querySelector('.warm-ph .pic'), rows.length + ' rows, ' + im.length + ' photos');
    im[0].onerror();
    check('a photo that fails falls back to the pictogram', !rows[0].querySelector('img.warm-img') && rows[0].querySelector('.warm-ph').classList.contains('nophoto'));
    C.click(C.d.querySelector('#sexSw [data-s="f"]')); await sleep(SETTLE);
    check('the women plan never shows the owner in warm-ups', C.w.eval("warmPhoto('Arm circles')") === '' && !/194806|194807|194808|19481/.test(C.d.getElementById('warm').innerHTML));
    check('no script errors', C.errs.length === 0, C.errs.join(' | '));
  }
  console.log('\nv31: food icons');
  {
    const seed = { d: {}, w: {}, bf: {}, pb: {}, last: {}, hist: {}, opt: { start: '2026-11-30' }, savedAt: 1 };
    const C = boot({ now: [2026, 12, 1, 19], seed }); await sleep(1500);
    const bare = C.w.eval("(()=>{const out=[];for(let i=0;i<90;i++){const d=addDays(new Date(2026,10,30),i);mealsFor(d).forEach(m=>{ if(!foodKeys(m[2]).length) out.push(m[2]); });}return [...new Set(out)];})()");
    check('every meal on all 90 days gets at least one icon', bare.length === 0, bare.join(' | '));
    const bad = C.w.eval("FOOD_KEY.map(k=>k[0]).filter(k=>!FOOD_ICON[k])");
    check('every keyword points at a drawn icon', bad.length === 0, bad.join(','));
    const nocol = C.w.eval("Object.keys(FOOD_ICON).filter(k=>!/^#[0-9A-F]{6}$/i.test(FOOD_COL[k]||''))");
    check('every food icon has its own colour', nocol.length === 0, nocol.join(','));
    check('icons follow the order on the plate', C.w.eval("foodKeys('180 g chicken breast, 150 g rice, peppers, kimchi').join()") === 'chicken,rice,pepper,cabbage', C.w.eval("foodKeys('180 g chicken breast, 150 g rice, peppers, kimchi').join()"));
    check('lookalike words do not mislead', C.w.eval("foodKeys('Apple + 3 rice cakes with honey').join()") === 'apple,ricecake' && C.w.eval("foodKeys('Salad chicken (110 g) + banana').join()") === 'chicken,banana' && C.w.eval("foodKeys('180 g tuna steak or sashimi, 150 g rice, edamame, greens').join()") === 'fish,rice,pod,leaf');
    const K = x => C.w.eval("foodKeys(" + JSON.stringify(x) + ").join()");
    check('each fruit has its own icon', K('2 boiled eggs + mandarin') === 'egg,mandarin' && K('2 slices wholegrain toast, 150 g smoked chicken breast, 2 eggs, orange') === 'bread,chicken,egg,orange' && K('250 g Greek yogurt, 30 g granola, blueberries') === 'cup,oats,berries' && K('250 g Greek yogurt + berries') === 'cup,strawberry' && K('180 g lean beef strips, big salad, ½ avocado, lemon') === 'steak,leaf,avocado,lemon', K('180 g lean beef strips, big salad, ½ avocado, lemon'));
    check('vegetables have their own icons', K('200 g pork tenderloin, roasted broccoli + carrots, 120 g sweet potato') === 'pork,broccoli,carrot,potato' && K('150 g salmon, 120 g rice, edamame, cucumber') === 'fish,rice,pod,cucumber', K('200 g pork tenderloin, roasted broccoli + carrots, 120 g sweet potato'));
    check('beef and pork are different icons', K('180 g lean beef, 150 g rice, onion + peppers') === 'steak,rice,pepper' && K('200 g pork loin (fat trimmed), 150 g rice, shredded cabbage, ginger sauce') === 'pork,rice,cabbage');
    C.w.eval("showTab('food')"); await sleep(150);
    const rows = [...C.d.querySelectorAll('#food .row.meal')];
    check('each meal row on the Food tab shows its icons', rows.length >= 5 && rows.every(r => r.querySelectorAll('.food-ic svg').length >= 1), rows.map(r => r.querySelectorAll('.food-ic svg').length).join(','));
    const J = boot({ now: [2026, 12, 1, 19], seed: { ...seed, opt: { start: '2026-11-30', lang: 'ja' } } }); await sleep(1500);
    J.w.eval("showTab('food')"); await sleep(150);
    check('icons are the same in Japanese', J.d.querySelectorAll('#food .food-ic svg').length === C.d.querySelectorAll('#food .food-ic svg').length && J.errs.length === 0);
    check('no script errors', C.errs.length === 0, C.errs.join(' | '));
  }
  console.log('\nv35: food mode, swaps, shopping list, warm-ups, player');
  {
    const seed = { d: {}, w: {}, bf: {}, pb: {}, last: {}, hist: {}, opt: { start: '2026-11-30', warm: true }, savedAt: 1 };
    /* Tuesday 1 Dec is a Push day */
    const A = boot({ now: [2026, 12, 1, 18], seed }); await sleep(1500);
    const saved = () => JSON.parse(A.db['hardreset-v4']);
    check('before 21:00 a lifting day keeps training food', A.w.eval('foodIsTrain(sel)') === true && /2,450/.test(A.d.getElementById('m3').textContent));
    A.w.eval("showTab('food')"); await sleep(100);
    const fm = A.d.querySelector('#food .row.fmode');
    check('Food offers a switch for a skipped gym day', !!fm && /Skipping the gym/.test(fm.textContent), fm && fm.textContent);
    A.click(fm.querySelector('button')); await sleep(SETTLE);
    check('the switch moves food to rest-day amounts and keeps the session', saved().d['2026-12-01'].food === 'rest' && /2,050/.test(A.d.getElementById('m3').textContent) && A.w.eval("sessionFor(sel).key") === 'push');
    check('a skipped day still counts as missed for the make-up logic', A.w.eval("isLifting(sel)") === true);
    A.click(A.d.querySelector('#food .row.fmode button')); await sleep(SETTLE);
    check('and switches back', saved().d['2026-12-01'].food === undefined && A.w.eval('foodIsTrain(sel)') === true);

    const B = boot({ now: [2026, 12, 1, 21, 30], seed }); await sleep(1500);
    check('at 21:30 with nothing logged food drops to rest-day by itself', B.w.eval('foodIsTrain(sel)') === false && /2,050/.test(B.d.getElementById('m3').textContent));
    B.w.eval("showTab('food')"); await sleep(100);
    B.click(B.d.querySelector('#food .row.fmode button')); await sleep(SETTLE);
    check('Training late keeps training food', B.w.eval('foodIsTrain(sel)') === true && JSON.parse(B.db['hardreset-v4']).d['2026-12-01'].food === 'train');
    const C = boot({ now: [2026, 12, 1, 21, 30], seed: { ...seed, d: { '2026-12-01': { daily: [], sets: { 0: [true] }, meals: [], warm: {}, load: {}, open: {} } } } }); await sleep(1500);
    check('a session with sets logged keeps training food', C.w.eval('foodIsTrain(sel)') === true);

    const before = A.w.eval('mealsFor(sel)');
    A.click(A.d.querySelector('#food .row.meal[data-n="2"] .swapb')); await sleep(SETTLE);
    const after = A.w.eval('mealsFor(sel)');
    check('Swap changes that meal only', after[2][2] !== before[2][2] && after[0][2] === before[0][2] && after[4][2] === before[4][2] && saved().d['2026-12-01'].swap.t2 === (before[2][6] + 1) % before[2][7]);
    check('a swap stays within 60 kcal of the original', Math.abs(after[2][3] - before[2][3]) <= 60, before[2][3] + ' → ' + after[2][3]);
    const cyc = A.w.eval("(()=>{ const pools=[TB,TS[0],TL,TS[1],TD,TS[2],RB,RS[0],RL,RS[1],RD,RS[2]]; return pools.map(P=>Math.max(...P.map(m=>m[1]))-Math.min(...P.map(m=>m[1]))); })()");
    check('every slot pool is within 120 kcal top to bottom', cyc.every(x => x <= 120), cyc.join(','));
    A.click(A.d.querySelector('#food .row.meal[data-n="0"] .logb')); await sleep(SETTLE);
    check('a logged meal cannot be swapped', !A.d.querySelector('#food .row.meal[data-n="0"] .swapb'));

    const P = A.w.eval("JSON.stringify(shopParse('2 packs salad chicken (220 g), 150 g edamame, cucumber + tomato'))");
    const nm = A.w.eval("JSON.stringify(shopParse('2 packs salad chicken (220 g), 150 g edamame, cucumber + tomato').map(x=>[SHOP[x[0]][1],x[1],x[2]]))");
    check('shopping parser reads weights after the name', nm === JSON.stringify([['Salad chicken', 220, 'g'], ['Edamame', 150, 'g'], ['Cucumber', 1, 'use'], ['Tomatoes', 1, 'use']]), nm);
    const n2 = A.w.eval("JSON.stringify(shopParse('3 eggs + 2 whites, 1 slice wholegrain toast, ½ avocado').map(x=>[SHOP[x[0]][1],x[1],x[2]]))");
    check('shopping parser counts eggs, slices and halves', n2 === JSON.stringify([['Eggs', 3, 'pc'], ['Eggs', 2, 'pc'], ['Wholegrain bread (slices)', 1, 'pc'], ['Avocados', 0.5, 'pc']]), n2);
    const n3 = A.w.eval("JSON.stringify(shopParse('180 g grilled mackerel or salmon, spinach, 80 g rice').map(x=>[SHOP[x[0]][1],x[1],x[2]]))");
    check('alternatives take the first option', n3 === JSON.stringify([['Mackerel', 180, 'g'], ['Spinach', 1, 'use'], ['Rice (cooked)', 80, 'g']]), n3);
    const empty = A.w.eval("[...TB,...TL,...TD,...TS.flat(),...RB,...RL,...RD,...RS.flat()].filter(m=>!shopParse(m[0]).length).map(m=>m[0])");
    check('every meal adds something to the list', empty.length === 0, empty.join(' | '));
    const tot = A.w.eval("JSON.stringify(shopList(new Date(2026,11,1,12),7))");
    check('a week of shopping has no broken numbers', !/null|NaN/.test(tot) && Object.keys(JSON.parse(tot)).length > 20, tot.slice(0, 120));
    check('shopping list starts folded', !!A.d.getElementById('shopTog') && A.d.getElementById('shopBody').hidden);
    A.click(A.d.getElementById('shopTog')); await sleep(50);
    const items = A.d.querySelectorAll('#shopBody .shop-it');
    check('it opens grouped by kind of food', !A.d.getElementById('shopBody').hidden && items.length > 20 && A.d.querySelectorAll('#shopBody .shop-cat').length >= 5);
    const it0 = items[0].querySelector('input'); it0.checked = true; it0.onchange(); await sleep(50);
    check('ticking an item keeps it on this phone only', A.d.querySelector('#shopBody .shop-it.done') && /"\d+":1/.test(A.ls['hr-shop-2026-12-01'] || '') && saved().shop === undefined, A.ls['hr-shop-2026-12-01']);

    A.w.eval("showTab('today')"); await sleep(100);
    const wr = [...A.d.querySelectorAll('#warm .row.warm-row')];
    check('only the first warm-up is open', wr.length > 3 && !wr[0].classList.contains('shut') && wr.slice(1).every(x => x.classList.contains('shut')));
    A.click(wr[2].querySelector('.warm-head')); await sleep(30);
    check('tapping a warm-up opens it with the how-to', !wr[2].classList.contains('shut') && wr[2].querySelector('.warm-how').textContent.length > 10 && wr[2].querySelector('.warm-head').getAttribute('aria-expanded') === 'true');
    A.click(wr[2].querySelector('.warm-head')); await sleep(30);
    check('and tapping again closes it', wr[2].classList.contains('shut'));
    const W = boot({ now: [2026, 12, 1, 19], seed: { ...seed, opt: { start: '2026-11-30', sex: 'f', warm: true } } }); await sleep(1500);
    W.w.eval("showTab('food')"); await sleep(50);
    check('women: the list scales to her portions', W.w.eval("shopList(new Date(2026,11,1,12),7)[SHOP.findIndex(x=>x[1]==='Rice (cooked)')].g") < A.w.eval("shopList(new Date(2026,11,1,12),7)[SHOP.findIndex(x=>x[1]==='Rice (cooked)')].g"));
    W.click(W.d.getElementById('startCta')); await sleep(200);
    const cue = W.d.querySelector('#player .pl-cue');
    check('player cue folds to two lines and opens on tap', !!cue && !cue.classList.contains('open') && (W.click(cue), cue.classList.contains('open')) && cue.getAttribute('aria-expanded') === 'true');
    const L = boot({ now: [2026, 12, 1, 19], seed: { ...seed, opt: { start: '2026-11-30', lang: 'ja', warm: true } } }); await sleep(1500);
    L.w.eval("showTab('food')"); await sleep(50); L.click(L.d.getElementById('shopTog')); await sleep(50);
    const tx = L.d.getElementById('shop').textContent + L.d.getElementById('food').textContent;
    check('food extras are translated', !/Shopping list|Chicken breast|Swap\b|Skipping the gym|Greek yogurt/.test(tx) && L.errs.length === 0, tx.slice(0, 160));
    check('no script errors', A.errs.length + B.errs.length + C.errs.length + W.errs.length === 0, A.errs.concat(B.errs, C.errs, W.errs).join(' | '));
  }
  console.log('\nv36: clip sized to its own shape');
  {
    const seed = { d: {}, w: {}, bf: {}, pb: {}, last: {}, hist: {}, opt: { start: '2026-11-30' }, savedAt: 1 };
    const C = boot({ now: [2026, 12, 1, 20], seed }); await sleep(1500);
    C.click(C.d.getElementById('startCta')); await sleep(300);
    const v = C.d.querySelector('#player video.pl-video'), hero = v.parentNode;
    check('the photo shows until the clip has a size', !hero.classList.contains('vidready'));
    Object.defineProperty(v, 'videoWidth', { value: 1248 }); Object.defineProperty(v, 'videoHeight', { value: 1664 });
    let HH = 300; Object.defineProperty(hero, 'clientWidth', { value: 358 }); Object.defineProperty(hero, 'clientHeight', { get: () => HH });
    v.dispatchEvent(new C.w.Event('loadedmetadata'));
    check('a 3:4 clip in a 358×300 space gets 225×300, nothing cropped', v.style.width === '225px' && v.style.height === '300px' && hero.classList.contains('vidready'), v.style.width + ' × ' + v.style.height);
    HH = 900; C.w.fitVideo(v);
    check('a tall space is limited by the width instead', v.style.width === '358px' && v.style.height === '477px', v.style.width + ' × ' + v.style.height);
    check('no script errors', C.errs.length === 0, C.errs.join(' | '));
  }
  done();
})();