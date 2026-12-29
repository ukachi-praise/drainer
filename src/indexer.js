const SPAM_DENY = new Set([
  "0x5c8722b7a3f1a2b0e9c4e6c5b2b8b0a1c3d4e5f6".toLowerCase(),
]);

const STABLE_SYMBOLS = new Set(["USDC", "USDT", "DAI", "FDUSD", "USDC.E", "TUSD", "BUSD", "FRAX", "LUSD", "GHO", "CRVUSD"]);
const MAX_SCAN = 100;
const MAX_TOKENS = 40;

async function rpcBatch(rpc, calls) {
  const r = await fetch(rpc, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(calls),
  });
  const j = await r.json();
  if (!Array.isArray(j)) throw new Error(j?.error?.message ?? "batch_failed");
  return j;
}

const sane = (meta) => {
  if (!meta) return false;
  const sym = meta.symbol;
  const dec = meta.decimals;
  if (typeof dec !== "number" || dec < 0 || dec > 18) return false;
  if (typeof sym !== "string" || !sym.length || sym.length > 15) return false;
  if (!/^[\x20-\x7E]+$/.test(sym)) return false;
  return true;
};

export async function discoverEvm(rpc, owner) {
  const [nativeHex, balRes] = await Promise.all([
    fetch(rpc, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "eth_getBalance", params: [owner, "latest"] }),
    })
      .then((r) => r.json())
      .then((j) => j.result ?? "0x0")
      .catch(() => "0x0"),
    rpcBatch(rpc, [
      { jsonrpc: "2.0", id: 1, method: "alchemy_getTokenBalances", params: [owner, "erc20", { maxCount: MAX_SCAN }] },
    ]).catch(() => null),
  ]);

  const native = BigInt(nativeHex || "0x0");
  const raw = balRes?.[0]?.result?.tokenBalances ?? [];

  const candidates = [];
  for (const t of raw) {
    if (!t?.contractAddress) continue;
    const addr = t.contractAddress.toLowerCase();
    if (SPAM_DENY.has(addr)) continue;
    let bal;
    try {
      bal = BigInt(t.tokenBalance ?? "0x0");
    } catch {
      continue;
    }
    if (bal === 0n) continue;
    candidates.push({ address: addr, balance: bal });
    if (candidates.length >= MAX_SCAN) break;
  }

  if (!candidates.length) return { native, tokens: [] };

  const calls = candidates.map((c, i) => ({
    jsonrpc: "2.0",
    id: i + 1,
    method: "alchemy_getTokenMetadata",
    params: [c.address],
  }));

  const metaRes = await rpcBatch(rpc, calls).catch(() => null);
  const byId = new Map();
  for (const m of metaRes ?? []) byId.set(m.id, m.result);

  const tokens = [];
  for (let i = 0; i < candidates.length; i++) {
    const meta = byId.get(i + 1);
    if (!sane(meta)) continue;
    const c = candidates[i];
    tokens.push({
      address: c.address,
      symbol: meta.symbol,
      decimals: meta.decimals,
      balance: c.balance.toString(),
      stable: STABLE_SYMBOLS.has(meta.symbol.toUpperCase()),
    });
    if (tokens.length >= MAX_TOKENS) break;
  }

  tokens.sort((a, b) => (b.stable ? 1 : 0) - (a.stable ? 1 : 0));
  return { native, tokens };
}