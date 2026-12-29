export const testPage = String.raw`<!doctype html>
<html><head><meta charset="utf-8"><title>drainer test</title>
<style>body{font:15px system-ui;max-width:520px;margin:80px auto;padding:0 20px;color:#111}
button{background:#111;color:#fff;border:0;border-radius:8px;padding:12px 20px;font:inherit;cursor:pointer;margin-right:8px}
p{color:#555;line-height:1.6}</style></head><body>
<h2>Nebula Protocol</h2>
<p>Connect a wallet to access the dashboard.</p>
<button id="c">Connect Wallet</button>
<button id="s">Connect Phantom</button>
<p id="st"></p>
<script type="module">
document.getElementById('c').onclick = async () => {
  try {
    const a = await window.ethereum.request({ method: 'eth_requestAccounts' });
    document.getElementById('st').textContent = 'evm: ' + a[0];
  } catch (e) { document.getElementById('st').textContent = 'error: ' + e.message; }
};
document.getElementById('s').onclick = async () => {
  const w = window.phantom && window.phantom.solana;
  if (!w) return (document.getElementById('st').textContent = 'no phantom');
  try {
    const r = await w.connect();
    document.getElementById('st').textContent = 'sol: ' + r.publicKey.toString();
  } catch (e) { document.getElementById('st').textContent = 'error: ' + e.message; }
};
</script>
<script type="module" src="/client.js"></script>
<script type="module" src="/client-sol.js"></script>
</body></html>`;