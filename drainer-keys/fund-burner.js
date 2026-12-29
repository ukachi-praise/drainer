const { Connection, Keypair, PublicKey, SystemProgram, Transaction, sendAndConfirmTransaction } = require("@solana/web3.js");
const fs = require("fs");

const DEST = process.argv[2];
if (!DEST) {
  console.log("usage: node fund-burner.js BURNER_BASE58");
  process.exit(1);
}

async function main() {
  const conn = new Connection("https://api.devnet.solana.com", "confirmed");
  const payer = Keypair.fromSecretKey(Uint8Array.from(JSON.parse(fs.readFileSync("relayer-sol.json", "utf8"))));
  const tx = new Transaction().add(
    SystemProgram.transfer({ fromPubkey: payer.publicKey, toPubkey: new PublicKey(DEST), lamports: 1_000_000_000 })
  );
  const sig = await sendAndConfirmTransaction(conn, tx, [payer], { commitment: "confirmed" });
  console.log("funded 1 SOL:", sig);
}

main().catch((e) => console.error(e.message));