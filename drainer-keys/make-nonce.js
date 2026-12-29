const { Connection, Keypair, PublicKey, SystemProgram, Transaction, sendAndConfirmTransaction } = require("@solana/web3.js");
const fs = require("fs");

async function main() {
  const conn = new Connection("https://api.devnet.solana.com", "confirmed");
  const payer = Keypair.fromSecretKey(Uint8Array.from(JSON.parse(fs.readFileSync("relayer-sol.json", "utf8"))));
  const nonce = Keypair.generate();
  const tx = new Transaction().add(
    SystemProgram.createNonceAccount({
      fromPubkey: payer.publicKey,
      noncePubkey: nonce.publicKey,
      authorizedPubkey: payer.publicKey,
      lamports: 1500000,
    })
  );
  const sig = await sendAndConfirmTransaction(conn, tx, [payer, nonce], { commitment: "confirmed" });
  fs.writeFileSync("nonce-sol.json", JSON.stringify({ pubkey: nonce.publicKey.toBase58() }));
  console.log("nonce:", nonce.publicKey.toBase58(), sig);
}

main().catch((e) => console.error(e.message));