// 현장(신호 약한 곳)에서 멈추지 않게 하는 장치들: 요청 시간 제한 · 서비스워커 저장본 · 입장 QR 창
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const file = path => readFile(new URL(path, import.meta.url), 'utf8');
const tick = () => new Promise(resolve => setImmediate(resolve));

// ── core.js : L.api 시간 제한 ──
async function loadCore(fetch) {
  const timers = [];
  const store = new Map();
  const window = {
    addEventListener() {}, removeEventListener() {},
    location: { hash: '', search: '', origin: 'https://example.test', href: 'https://example.test/lounge/' }
  };
  const context = {
    window, fetch, AbortController, URLSearchParams, URL, console, Date, JSON, Object, Set, Promise, Math,
    location: window.location,
    navigator: { language: 'ko', onLine: true },
    document: { documentElement: { dataset: {} }, addEventListener() {}, querySelector: () => null, getElementById: () => null },
    localStorage: { getItem: key => store.get(key) ?? null, setItem: (key, value) => store.set(key, value), removeItem: key => store.delete(key) },
    sessionStorage: { getItem: () => null, setItem() {}, removeItem() {} },
    history: { state: null, replaceState() {} },
    setTimeout: (run, ms) => { timers.push({ run, ms }); return timers.length; },
    clearTimeout: id => { if (timers[id - 1]) timers[id - 1].cleared = true; },
    setInterval() {}, clearInterval() {}
  };
  runInNewContext(await file('../core.js'), context);
  return { L: window.Lounge, timers };
}

test('ordinary API calls give up after 12 seconds and report a network error', async () => {
  const fetch = (url, options) => new Promise((resolve, reject) => {
    options.signal.addEventListener('abort', () => reject(new Error('aborted')));
  });
  const { L, timers } = await loadCore(fetch);
  const pending = L.api('l26_my');
  const timer = timers.find(entry => !entry.cleared);
  assert.equal(timer.ms, 12000);
  timer.run();
  assert.equal(JSON.stringify(await pending), JSON.stringify({ error: 'network' }));
});

test('config keeps its 5 second limit and large bodies get 60 seconds', async () => {
  const waits = [];
  const fetch = () => new Promise(() => {});
  const { L, timers } = await loadCore(fetch);
  L.api('config');
  waits.push(timers.at(-1).ms);
  L.api('post_new', { text: 'x'.repeat(120000) });
  waits.push(timers.at(-1).ms);
  assert.deepEqual(waits, [5000, 60000]);
});

test('a finished API call clears its timer', async () => {
  const fetch = async () => ({ ok: true, json: async () => ({ ok: true }) });
  const { L, timers } = await loadCore(fetch);
  assert.equal((await L.api('l26_my')).ok, true);
  assert.equal(timers.at(-1).cleared, true);
});

// ── sw.js : 3초 안에 새 파일이 안 오면 저장본 ──
async function loadWorker({ fetch, cached }) {
  const listeners = {};
  const timers = [];
  const puts = [];
  const cache = {
    match: async key => cached.get(key),
    put: async (key, response) => { puts.push(key); cached.set(key, response); },
    addAll: async () => {}
  };
  const self = {
    location: { origin: 'https://example.test' },
    addEventListener: (name, run) => { listeners[name] = run; },
    skipWaiting() {}, clients: { claim() {} }
  };
  runInNewContext(await file('../sw.js'), {
    self, fetch, URL, Promise, console,
    Request: class { constructor(url) { this.url = String(url); } },
    Response: { error: () => ({ type: 'error' }) },
    caches: { open: async () => cache, keys: async () => [], delete: async () => true },
    indexedDB: {},
    setTimeout: (run, ms) => { timers.push({ run, ms }); return timers.length; },
    clearTimeout: id => { if (timers[id - 1]) timers[id - 1].cleared = true; }
  });
  return { timers, puts, async get(pathname) {
    let answer;
    const waits = [];
    listeners.fetch({
      request: { method: 'GET', mode: 'no-cors', url: 'https://example.test' + pathname },
      respondWith: promise => { answer = promise; },
      waitUntil: promise => waits.push(promise)
    });
    return { answer, waits };
  } };
}
const response = name => ({ ok: true, name, clone() { return this; } });

test('service worker serves the fresh file when the network answers quickly', async () => {
  const worker = await loadWorker({ fetch: async () => response('fresh'), cached: new Map([['/lounge/core.js', response('old')]]) });
  const { answer } = await worker.get('/lounge/core.js');
  assert.equal((await answer).name, 'fresh');
  assert.deepEqual(worker.puts, ['/lounge/core.js']);
});

test('service worker falls back to the saved file after 3 seconds and still stores the late file', async () => {
  let deliver;
  const worker = await loadWorker({
    fetch: () => new Promise(resolve => { deliver = resolve; }),
    cached: new Map([['/lounge/core.js', response('old')]])
  });
  const { answer, waits } = await worker.get('/lounge/core.js');
  await tick();
  const timer = worker.timers.find(entry => !entry.cleared);
  assert.equal(timer.ms, 3000);
  timer.run();
  assert.equal((await answer).name, 'old');
  deliver(response('late'));
  await Promise.all(waits);
  assert.deepEqual(worker.puts, ['/lounge/core.js']);
});

test('service worker uses the saved file when the network fails, and waits for the network when nothing is saved', async () => {
  const offline = await loadWorker({ fetch: async () => { throw new Error('offline'); }, cached: new Map([['/lounge/core.js', response('old')]]) });
  assert.equal((await (await offline.get('/lounge/core.js')).answer).name, 'old');

  let deliver;
  const first = await loadWorker({ fetch: () => new Promise(resolve => { deliver = resolve; }), cached: new Map() });
  const { answer } = await first.get('/lounge/core.js');
  await tick();
  first.timers.find(entry => !entry.cleared).run();
  await tick();
  deliver(response('first'));
  assert.equal((await answer).name, 'first');
});

test('entry QR files are saved ahead of time', async () => {
  const source = await file('../sw.js');
  for (const path of ['/lounge/l26-entry-qr.js', '/lounge/css/l26-entry-qr.css', '/assets/vendor/qrcode-generator-1.4.4.js']) {
    assert.ok(source.includes("'" + path + "'"), path);
  }
});

// ── l26-entry-qr.js : 입장 QR 창 ──
function element() {
  const node = {
    hidden: false, textContent: '', children: {}, attributes: {}, listeners: {},
    classList: { add() {}, toggle() {} }, isConnected: true,
    querySelector(selector) { return (this.children[selector] ||= element()); },
    insertAdjacentHTML() {}, removeAttribute(name) { delete this[name]; }, replaceChildren() {},
    addEventListener(name, run) { this.listeners[name] = run; }, removeEventListener() {}, append() {}
  };
  return node;
}

async function loadEntry({ api, wakeLock }) {
  const timers = [];
  let now = 1000;
  const root = element();
  const sheet = element();
  const panel = element();
  panel.children['[data-entry-sheet]'] = root;
  const toasts = [];
  const calls = [];
  const Lounge = {
    lang: 'ko', me: { id: 'm1' }, open: () => true, t: key => key, membershipTier: () => '',
    api: async (action, body) => { calls.push([action, body]); return api(action, body, now); },
    sheet: () => panel, closeSheet() { panel.isConnected = false; }, toast: text => toasts.push(text), needLogin() {}
  };
  const observers = [];
  const qr = { addData() {}, make() {}, createDataURL: () => 'data:image/gif;base64,QR' };
  const window = { Lounge, qrcode: () => qr, addEventListener() {}, removeEventListener() {} };
  runInNewContext(await file('../l26-entry-qr.js'), {
    window, Promise, Number, Math, Boolean, Error, console,
    document: {
      hidden: false, head: { append() {} }, querySelector: () => ({}), createElement: element,
      getElementById: () => sheet, addEventListener() {}, removeEventListener() {}
    },
    navigator: { onLine: true, wakeLock },
    performance: { now: () => now },
    MutationObserver: class { constructor(run) { observers.push(run); } observe() {} disconnect() {} },
    setTimeout: (run, ms, ...args) => { timers.push({ run: () => run(...args), ms }); return timers.length; },
    clearTimeout: id => { if (timers[id - 1]) timers[id - 1].cleared = true; }
  });
  async function settle() { for (let i = 0; i < 5; i++) await tick(); }
  // 가장 빨리 울릴 타이머 하나를 울린다 (8초 요청 제한 타이머는 건너뜀)
  async function fire(match) {
    const timer = timers.find(entry => !entry.cleared && !entry.done && match(entry.ms));
    assert.ok(timer, 'timer');
    timer.done = true;
    timer.run();
    await settle();
  }
  return { Lounge, root, panel, calls, toasts, observers, settle, fire, advance: ms => { now += ms; } };
}
const status = (now, verified) => ({ ok: true, verified, biz_day: '2026-12-05', server_now: now, day_ends_at: now + 3_600_000 });
const ticket = 'l26.' + 'a'.repeat(43);

test('entry QR sheet shows a QR to a guest who is already verified and keeps it while polling', async () => {
  let locks = 0, released = 0;
  const wakeLock = { request: async () => { locks++; return { release: async () => { released++; }, addEventListener() {} }; } };
  const entry = await loadEntry({
    wakeLock,
    api: (action, body, now) => action === 'l26_entry_issue'
      ? { ...status(now, true), qr: ticket, expires_at: now + 60_000 } : status(now, true)
  });
  entry.Lounge.showEntryQr();
  await entry.settle();
  const image = entry.root.querySelector('img');
  assert.equal(JSON.stringify(entry.calls[0]), JSON.stringify(['l26_entry_issue', {}]));
  assert.equal(image.hidden, false);
  assert.equal(image.src, 'data:image/gif;base64,QR');
  assert.equal(locks, 1);

  await entry.fire(ms => ms === 5000);   // 상태 확인
  assert.equal(entry.calls.at(-1)[0], 'l26_entry_status');
  assert.equal(image.hidden, false);

  entry.panel.isConnected = false;       // 창 닫힘 → 정리
  entry.observers[0]();
  assert.equal(released, 1);
});

test('entry QR sheet switches to the verified message once staff scan the code', async () => {
  let scanned = false;
  const entry = await loadEntry({
    api: (action, body, now) => action === 'l26_entry_issue'
      ? { ...status(now, false), qr: ticket, expires_at: now + 60_000 } : status(now, scanned)
  });
  entry.Lounge.showEntryQr();
  await entry.settle();
  const image = entry.root.querySelector('img');
  assert.equal(image.hidden, false);
  scanned = true;
  await entry.fire(ms => ms === 5000);
  assert.equal(image.hidden, true);
  assert.equal(entry.root.querySelector('[role=status]').textContent, '오늘 입장 인증 완료');
});

test('entry QR sheet fetches a new code by itself when the old one expires', async () => {
  const entry = await loadEntry({
    api: (action, body, now) => action === 'l26_entry_issue'
      ? { ...status(now, false), qr: ticket, expires_at: now + 60_000 } : status(now, false)
  });
  entry.Lounge.showEntryQr();
  await entry.settle();
  const issues = () => entry.calls.filter(call => call[0] === 'l26_entry_issue').length;
  assert.equal(issues(), 1);
  entry.advance(61_000);
  await entry.fire(ms => ms <= 1000);    // 남은 시간 타이머 → 만료 → 새로 받기
  assert.equal(issues(), 2);
  assert.equal(entry.root.querySelector('img').hidden, false);
});

test('entry QR sheet offers a retry button when the request fails', async () => {
  const entry = await loadEntry({ api: () => ({ error: 'network' }) });
  entry.Lounge.showEntryQr();
  await entry.settle();
  const button = entry.root.querySelector('button');
  assert.equal(button.hidden, false);
  assert.equal(button.textContent, '다시 시도');
});

test('cards on HOME and LIVE still skip the QR for verified guests', async () => {
  const entry = await loadEntry({ api: (action, body, now) => status(now, true) });
  entry.Lounge.mountEntryQr(entry.root, { automatic: true });
  await entry.settle();
  assert.equal(JSON.stringify(entry.calls[0]), JSON.stringify(['l26_entry_issue', { skip_if_verified: true }]));
  assert.equal(entry.root.querySelector('img').hidden, true);
});
