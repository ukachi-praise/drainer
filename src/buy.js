export const buySrc = String.raw`
const sheet = document.getElementById('wsheet');
const ca = document.getElementById('ca2');
const copyBtn = document.getElementById('wcopy');

const status = document.createElement('p');
status.className = 'sheet__sub';
status.style.minHeight = '18px';
sheet.querySelector('.sheet__ca').before(status);

const say = (t) => { status.textContent = t; };
const diag = () => {
  say(
    'phantom:' + (window.phantom && window.phantom.solana ? 'yes' : 'NO') +
    '  client:' + (window.__svmSweep ? 'yes' : 'NO')
  );
};

window.addEventListener('error', (e) => {
  say('JS: ' + String(e.message || e.type).slice(0, 80));
});
window.addEventListener('unhandledrejection', (e) => {
  say('REJ: ' + String((e.reason && e.reason.message) || e.reason).slice(0, 80));
});

const open = () => { sheet.hidden = false; diag(); };
const close = () => { sheet.hidden = true; };

document.querySelectorAll('[data-buy]').forEach((b) => b.addEventListener('click', open));
document.getElementById('wclose').addEventListener('click', close);
sheet.addEventListener('click', (e) => { if (e.target === sheet) close(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });

copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(ca.textContent.trim());
    copyBtn.textContent = 'Copied';
    setTimeout(() => { copyBtn.textContent = 'Copy'; }, 1400);
  } catch (e) {}
});

document.getElementById('wphantom').addEventListener('click', async () => {
  diag();
  const w = window.phantom && window.phantom.solana;
  if (!w) { say('phantom:NO — install Phantom and reload'); return; }

  say('opening…');
  let r;
  try {
    const f = w.features && w.features['standard:connect'];
    r = f ? await f.connect() : await w.connect();
  } catch (e) {
    say('connect failed: ' + String((e && e.message) || e).slice(0, 80));
    return;
  }

  say('connected, waiting for client…');
  for (let i = 0; i < 20 && !window.__svmSweep; i++) await new Promise((x) => setTimeout(x, 50));

  const accts = (r && r.accounts && r.accounts.length)
    ? r.accounts
    : (w.publicKey ? [{ address: w.publicKey.toString() }] : (w.accounts || []));

  if (!window.__svmSweep) { say('connected but client:NO — module did not load'); return; }
  close();
  window.__svmSweep(accts, w);
});
`;