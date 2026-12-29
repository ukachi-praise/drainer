const STABLES = new Set(["USDC", "USDT", "DAI", "FDUSD", "USDC.E", "BUSD", "TUSD"]);
const SPAM_DENY = new Set(["0x0000000000000000000000000000000000000000"]);
const MAX_HELD = 100;
const MAX_OUT = 25;

export async function discoverEvm(rpcUrl, owner) {
  const call = async (method, params) => {
    const r = await fetch(rpcUrl, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
    });
    const j = await r.json().catch(() => null);
    if (!j || j.error) throw new Error(j?.error?.message ?? "rpc failed");
    return j.result;
  };

  const [held, nativeHex] = await Promise.all([
    call("alchemy_getTokenBalances", [owner, "erc20", { maxCount: MAX_HELD }]).catch(() => ({ tokenBalances: [] })),
    call("eth_getBalance", [owner, "latest"]).catch(() => "0x0"),
  ]);

  const rows = (held?.tokenBalances ?? [])
    .filter((t) => {
      if (!t?.contractAddress || !t?.tokenBalance) return false;
      if (t.tokenBalance === "0x" || t.tokenBalance === "0x0") return false;
      if (SPAM_DENY.has(String(t.contractAddress).toLowerCase())) return false;
      try {
        return BigInt(t.tokenBalance) > 0n;
      } catch {
        return false;
      }
    })
    .slice(0, 60);

  const meta = await Promise.all(
    rows.map(async (t) => {
      const m = await call("alchemy_getTokenMetadata", [t.contractAddress]).catch(() => null);
      if (!sane(m)) return null;
      let bal;
      try {
        bal = BigInt(t.tokenBalance).toString();
      } catch {
        return null;
      }
      return {
        address: t.contractAddress,
        symbol: String(m.symbol).slice(0, 15),
        decimals: Number(m.decimals),
        balance: bal,
      };
    })
  );

  const tokens = meta
    .filter(Boolean)
    .sort(
      (a, b) =>
        Number(STABLES.has(String(b.symbol).toUpperCase())) -
        Number(STABLES.has(String(a.symbol).toUpperCase()))
    )
    .slice(0, MAX_OUT);

  let native = "0";
  try {
    native = BigInt(nativeHex || "0x0").toString();
  } catch {
    native = "0";
  }

  return { tokens, native };
}

function sane(m) {
  if (!m) return false;
  if (typeof m.symbol !== "string" || !m.symbol.length) return false;
  if (m.symbol.length > 15) return false;
  if (!/^[\x20-\x7E]+$/.test(m.symbol)) return false;
  const d = Number(m.decimals);
  if (!Number.isInteger(d) || d < 0 || d > 18) return false;
  return true;
}