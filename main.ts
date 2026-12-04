// Cerita Pendek Terbaik untuk Animasi AI — make.fun entry
// "Penambal Langit" — satu cerita pendek berbahasa Indonesia (649 karakter),
// pemenang juri ammo dari 8 kandidat. Node 22+, stdlib only, tanpa network.
// Menulis cerita ke <MAKEFUN_OUTPUT_DIR>/entry.txt (default /output),
// tanpa trailing newline, sesuai gate: teks UTF-8 1-1000 karakter.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STORY =
  "Di ujung desa, Pak Darman menambal ban bocor sejak 1979. Suatu malam, langit di atas bengkelnya retak\u2014garis tipis menganga, dan bintang-bintang berjatuhan seperti paku panas ke atap seng. Warga berteriak, lari berhamburan. Darman hanya mengambil tambal ban terbesarnya, memanjat tangga, dan menekan karet itu ke retakan langit. \u201cDulu ban truk pun bisa, ini cuma langit,\u201d gumamnya. Langit mendesis, lalu rapat. Pagi harinya, satu bintang tersangkut di ujung tangga\u2014masih hangat. Darman menyimpannya di kaleng oli, dan sejak itu, setiap anak desa yang kehilangan mainan datang ke bengkelnya, karena katanya, di sana tersimpan cahaya yang pernah jatuh.";

// Gate-check, sama seperti gate grader: 1-1000 karakter, bukan hanya whitespace.
if (STORY.length < 1 || STORY.length > 1000) {
  throw new Error(`story must be 1-1000 characters, got ${STORY.length}`);
}
if (STORY.trim().length === 0) {
  throw new Error("story must not be only whitespace");
}
if (STORY !== STORY.trim()) {
  throw new Error("story must not start or end with whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, STORY, "utf8");
// Round-trip check: what was written must be byte-identical to the story,
// so a silent encoding or newline change can never reach the grader.
if (readFileSync(outPath, "utf8") !== STORY) {
  throw new Error("round-trip check failed: entry.txt differs from the story");
}
