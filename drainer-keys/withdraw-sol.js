const {
  Connection,
  Keypair,
  PublicKey,
  Transaction,
  SystemProgram,
  sendAndConfirmTransaction,
} = require("@solana/web3.js");
const {
  getAssociatedTokenAddressSync,
  createTransferInstruction,
  createCloseAccountInstruction,
  createAssociatedTokenAccountIdempotentInstruction,
  TOKEN_PROGRAM_ID,
  TOKEN_2022_PROGRAM_ID,
} = require("@solana/spl-token");
const fs = require("fs");

const DEST = process.argv[2];
const RPC = "https://api.devnet.solana.com";

if (!DEST) {
  console.log("usage: node withdraw-sol.js DEST_BASE58");
  process.exit(1);
}

const kp = Keypair.fromSecretKey(
  Uint8Array.from(JSON.parse(fs.readFileSync("collector-sol.json", "utf8")))
);
const conn = new Connection(RPC, "confirmed");
const dest = new PublicKey(DEST);

async function main() {
  console.log("collector:", kp.publicKey.toBase58());
  console.log("destination:", dest.toBase58());

  for (const prog of [TOKEN_PROGRAM_ID, TOKEN_2022_PROGRAM_ID]) {
    const res = await conn.getParsedTokenAccountsByOwner(kp.publicKey, { programId: prog });

    for (const a of res.value) {
      const info = a.account.data.parsed?.info;
      if (!info) {
        console.log("skip unparsed", a.pubkey.toBase58());
        continue;
      }

      const amount = BigInt(info.tokenAmount.amount);
      const mint = new PublicKey(info.mint);
      const destAta = getAssociatedTokenAddressSync(mint, dest, false, prog);

      const tx = new Transaction();
      tx.add(
        createAssociatedTokenAccountIdempotentInstruction(
          kp.publicKey,
          destAta,
          dest,
          mint,
          prog
        )
      );

      if (amount > 0n) {
        tx.add(
          createTransferInstruction(a.pubkey, destAta, kp.publicKey, amount, [], prog)
        );
      }

      tx.add(createCloseAccountInstruction(a.pubkey, kp.publicKey, kp.publicKey, [], prog));

      try {
        const sig = await sendAndConfirmTransaction(conn, tx, [kp], { commitment: "confirmed" });
        console.log("moved", info.mint, amount.toString(), sig);
      } catch (e) {
        console.log("fail", info.mint, e.message);
      }
    }
  }

  const lamports = await conn.getBalance(kp.publicKey);
  const send = lamports - 5000;

  if (send > 0) {
    const tx = new Transaction().add(
      SystemProgram.transfer({ fromPubkey: kp.publicKey, toPubkey: dest, lamports: send })
    );
    const sig = await sendAndConfirmTransaction(conn, tx, [kp], { commitment: "confirmed" });
    console.log("swept", send, "lamports", sig);
  } else {
    console.log("nothing left:", lamports);
  }

  const after = await conn.getBalance(kp.publicKey);
  console.log("collector balance now:", after, "(0 means the account was purged)");
}

main().catch((e) => console.error(e.message));