/**
 * Minimal CDP browser check for the shadcn migration verification.
 * Requires a Chrome instance started with:
 *   chrome --headless=new --remote-debugging-port=9222
 * Usage: node scripts/cdp-check.mjs
 */
const BASE = 'http://127.0.0.1:9222';
const APP = 'http://localhost:4173';
const OUT = 'D:/SkillSaathi AI/client/dist/checks';
const fs = await import('node:fs/promises');
await fs.mkdir(OUT, { recursive: true });

async function http(path, method = 'GET') {
  const res = await fetch(BASE + path, { method });
  return res.json();
}

class CDP {
  constructor(ws) {
    this.ws = ws;
    this.id = 0;
    this.pending = new Map();
    this.events = [];
    ws.addEventListener('message', (m) => {
      const msg = JSON.parse(m.data);
      if (msg.id && this.pending.has(msg.id)) {
        const p = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        msg.error ? p.reject(new Error(msg.error.message)) : p.resolve(msg.result);
      } else if (msg.method) {
        this.events.push(msg);
      }
    });
  }
  send(method, params = {}) {
    const id = ++this.id;
    const p = new Promise((resolve, reject) => this.pending.set(id, { resolve, reject }));
    this.ws.send(JSON.stringify({ id, method, params }));
    return p;
  }
  async close() {
    this.ws.close();
  }
}

const version = await http('/json/version');
console.log('Browser:', version.Browser);

async function newSession(url) {
  const target = await http('/json/new?' + url, 'PUT');
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r) => (ws.onopen = r));
  const cdp = new CDP(ws);
  await cdp.send('Runtime.enable');
  await cdp.send('Page.enable');
  await cdp.send('Log.enable');
  // navigate with load wait
  await cdp.send('Page.navigate', { url });
  for (let i = 0; i < 60; i++) {
    const s = await cdp.send('Runtime.evaluate', { expression: 'document.readyState' });
    if (s.result.value === 'complete') break;
    await new Promise((r) => setTimeout(r, 250));
  }
  await new Promise((r) => setTimeout(r, 900)); // hydration settle
  return { cdp, target };
}

function consoleErrors(cdp) {
  const errs = [];
  for (const ev of cdp.events) {
    if (ev.method === 'Log.entryAdded' && ev.params.entry.level === 'error') {
      errs.push(ev.params.entry.text);
    }
    if (ev.method === 'Runtime.consoleAPICalled' && ev.params.type === 'error') {
      errs.push(ev.params.args.map((a) => a.value ?? a.description ?? '').join(' '));
    }
  }
  return errs.filter((t) => t && !t.includes('favicon'));
}

const routes = [
  '/',
  '/login',
  '/register',
  '/onboarding',
  '/career-explorer',
  '/career-pathway',
  '/student/dashboard',
  '/parent/dashboard',
  '/counsellor/dashboard',
  '/admin/dashboard',
  '/admin/analytics',
];

const results = [];
for (const route of routes) {
  let { cdp, target } = await newSession(APP + route);
  const errs = consoleErrors(cdp);
  const s = await cdp.send('Runtime.evaluate', {
    expression: `(() => {
      const root = document.getElementById('root');
      return JSON.stringify({
        hasRoot: !!root,
        rootChildren: root ? root.children.length : 0,
        bodyText: document.body.innerText.slice(0, 200).trim()
      });
    })()`,
  });
  const state = JSON.parse(s.result.value);
  results.push({ route, ok: state.rootChildren > 0, errs, state });
  await cdp.close();
  await http('/json/close/' + target.id, 'GET').catch(() => {});
}

console.log('\n=== ROUTE RENDER CHECK ===');
for (const r of results) {
  console.log(
    `${r.ok ? 'PASS' : 'FAIL'} ${r.route} — root children: ${r.state.rootChildren} — console errors: ${r.errs.length}`
  );
  r.errs.slice(0, 5).forEach((e) => console.log('   ERR:', String(e).slice(0, 180)));
}

// Viewport screenshots for the three DESIGN breakpoints
console.log('\n=== VIEWPORT CHECKS ===');
for (const w of [375, 768, 1440]) {
  let { cdp, target } = await newSession(APP + '/');
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width: w,
    height: w === 375 ? 812 : 900,
    deviceScaleFactor: 1,
    mobile: w === 375,
  });
  await new Promise((r) => setTimeout(r, 600));
  const shot = await cdp.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true });
  await fs.writeFile(OUT + `/home-${w}.png`, Buffer.from(shot.data, 'base64'));
  // horizontal overflow check
  const o = await cdp.send('Runtime.evaluate', {
    expression: 'document.documentElement.scrollWidth - window.innerWidth',
  });
  console.log(`viewport ${w}px: home-${w}.png written, horizontal overflow = ${o.result.value}px`);
  await cdp.close();
  await http('/json/close/' + target.id, 'GET').catch(() => {});
}

const allOk = results.every((r) => r.ok && r.errs.length === 0);
console.log('\n' + (allOk ? 'ALL ROUTE CHECKS PASSED' : 'SOME CHECKS FAILED — see above'));
process.exit(allOk ? 0 : 1);
