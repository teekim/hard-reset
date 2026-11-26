/* Boots the real app in jsdom with a pinned clock and fake storage.
   Every test drives the page the way a thumb does: clicks, inputs, blur. */
const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

const ROOT = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8')
  .replace('<script src="js/app.js"></script>', '<script>' + fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8') + '</script>')
  .replace('<link rel="stylesheet" href="css/app.css">', '');   // styles are irrelevant to behaviour

function boot({ now, db = {}, ls = {}, host = true, seed = null } = {}) {
  if (seed) db['hardreset-v4'] = JSON.stringify(seed);
  const [y, mo, d, h = 12, mi = 0] = now;
  const shim = `<script>(function(){const R=Date;const F=new R(${y},${mo - 1},${d},${h},${mi},0).getTime();const T0=R.now();
    function D(...a){return a.length?new R(...a):new R(F+(R.now()-T0));}
    D.now=()=>F+(R.now()-T0);D.parse=R.parse;D.UTC=R.UTC;D.prototype=R.prototype;window.Date=D;})();</script>`;
  const dom = new JSDOM(html.replace('<script>', shim + '<script>'), { runScripts: 'dangerously', pretendToBeVisual: true, url: 'https://x.test/' });
  const w = dom.window, errs = [];
  w.addEventListener('error', e => errs.push(e.error && e.error.stack || e.message));
  w.console.error = (...a) => errs.push(a.join(' '));
  if (host) w.storage = {
    async set(k, v) { db[k] = v; return { key: k, value: v }; },
    async get(k) { if (!(k in db)) throw new Error('missing'); return { key: k, value: db[k] }; }
  };
  Object.defineProperty(w, 'localStorage', { configurable: true, value: {
    setItem: (k, v) => { ls[k] = String(v); }, getItem: k => ls[k] ?? null, removeItem: k => { delete ls[k]; } } });
  w.speechSynthesis = { speak() {} }; w.SpeechSynthesisUtterance = function (t) { this.text = t; };
  w.navigator.vibrate = () => true;
  w.navigator.clipboard = { writeText: () => Promise.resolve() };
  w.navigator.serviceWorker = undefined;
  w.scrollTo = () => {}; w.HTMLElement.prototype.scrollIntoView = function () {};
  w.AudioContext = function () {
    this.state = 'running'; this.currentTime = 0; this.destination = {}; this.resume = () => {};
    this.createOscillator = () => ({ frequency: {}, connect() {}, start() {}, stop() {}, type: '' });
    this.createGain = () => ({ gain: { setValueAtTime() {}, exponentialRampToValueAtTime() {} }, connect() {} });
  };
  const click = el => el.dispatchEvent(new w.MouseEvent('click', { bubbles: true }));
  const input = (el, v) => { el.value = v; el.dispatchEvent(new w.Event('input', { bubbles: true })); el.dispatchEvent(new w.Event('change', { bubbles: true })); el.dispatchEvent(new w.Event('blur', { bubbles: true })); };
  const pressed = () => [...w.document.querySelectorAll('#work .pip')].filter(p => p.getAttribute('aria-pressed') === 'true').length;
  return { w, d: w.document, errs, db, ls, click, input, pressed };
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
const SETTLE = 4500;   // longer than the app's batched-write window

let pass = 0, fail = 0;
function check(label, ok, detail) {
  console.log((ok ? '  ✓ ' : '  ✗ ') + label + (detail && !ok ? '   → ' + detail : ''));
  ok ? pass++ : fail++;
}
function done() {
  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
}
module.exports = { boot, sleep, SETTLE, check, done };
