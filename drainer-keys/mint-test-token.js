const { Connection, Keypair, PublicKey } = require("@solana/web3.js");
const { createMint, getOrCreateAssociatedTokenAccount, mintTo } = require("@solana/spl-token");
const fs = require("fs");

const OWNER = process.argv[2];
const RPC = "https://api.devnet.solana.com";
if (!OWNER) {
  console.log("usage: node mint-test-token.js BURNER_BASE58");
  process.exit(1);
}

async function main() {
  const conn = new Connection(RPC, "confirmed");
  const payer = Keypair.fromSecretKey(Uint8Array.from(JSON.parse(fs.readFileSync("relayer-sol.json", "utf8"))));
  const owner = new PublicKey(OWNER);

  const mint = await createMint(conn, payer, payer.publicKey, null, 6);
  console.log("mint:", mint.toBase58());

  const ata = await getOrCreateAssociatedTokenAccount(conn, payer, mint, owner);
  await mintTo(conn, payer, mint, ata.address, payer, 1000_000_000n);
  console.log("minted 1000 to", ata.address.toBase58());
}

main().catch((e) => console.error(e.message));