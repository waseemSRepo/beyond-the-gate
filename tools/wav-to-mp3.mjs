// Makes the small .mp3 the app plays from each original recording.
//
//   audio/originals/<language>/<stop>.wav   ->   audio/<language>/<stop>.mp3
//
// Run with:  npm run audio      (only converts recordings that have no up-to-date .mp3 yet)
// Expects plain 16-bit PCM .wav files, mono or stereo.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const lamejs = createRequire(import.meta.url)("lamejs");
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROOT, "audio", "originals");
const KBPS = 48;   // speech stays clear at this rate; about 6 KB per second

function readWav(file) {
  const b = fs.readFileSync(file);
  if (b.toString("ascii", 0, 4) !== "RIFF" || b.toString("ascii", 8, 12) !== "WAVE") throw new Error("not a .wav file");
  let fmt, data;
  for (let p = 12; p + 8 <= b.length; ) {
    const id = b.toString("ascii", p, p + 4), size = b.readUInt32LE(p + 4);
    if (id === "fmt ") fmt = { format: b.readUInt16LE(p + 8), channels: b.readUInt16LE(p + 10), rate: b.readUInt32LE(p + 12), bits: b.readUInt16LE(p + 22) };
    if (id === "data") data = b.subarray(p + 8, Math.min(b.length, p + 8 + size));
    p += 8 + size + (size % 2);
  }
  if (!fmt || !data) throw new Error("missing audio data");
  if (fmt.format !== 1 || fmt.bits !== 16) throw new Error(`needs 16-bit PCM, got format ${fmt.format}, ${fmt.bits}-bit`);
  const all = new Int16Array(data.buffer, data.byteOffset, Math.floor(data.length / 2));
  if (fmt.channels === 1) return { ...fmt, left: all };
  const n = Math.floor(all.length / fmt.channels), left = new Int16Array(n), right = new Int16Array(n);
  for (let i = 0; i < n; i++) { left[i] = all[i * fmt.channels]; right[i] = all[i * fmt.channels + 1]; }
  return { ...fmt, channels: 2, left, right };
}

function encode(wav) {
  const enc = new lamejs.Mp3Encoder(wav.channels, wav.rate, KBPS), out = [];
  for (let i = 0; i < wav.left.length; i += 1152) {
    const l = wav.left.subarray(i, i + 1152);
    const chunk = wav.channels === 1 ? enc.encodeBuffer(l) : enc.encodeBuffer(l, wav.right.subarray(i, i + 1152));
    if (chunk.length) out.push(Buffer.from(chunk));
  }
  const end = enc.flush(); if (end.length) out.push(Buffer.from(end));
  return Buffer.concat(out);
}

let made = 0;
for (const lang of fs.existsSync(SRC) ? fs.readdirSync(SRC) : []) {
  const dir = path.join(SRC, lang);
  if (!fs.statSync(dir).isDirectory()) continue;
  for (const f of fs.readdirSync(dir).filter((x) => x.toLowerCase().endsWith(".wav"))) {
    const from = path.join(dir, f), to = path.join(ROOT, "audio", lang, f.replace(/\.wav$/i, ".mp3"));
    if (fs.existsSync(to) && fs.statSync(to).mtimeMs >= fs.statSync(from).mtimeMs) continue;
    try {
      const wav = readWav(from), mp3 = encode(wav);
      fs.mkdirSync(path.dirname(to), { recursive: true });
      fs.writeFileSync(to, mp3);
      console.log(`${path.relative(ROOT, from)} -> ${path.relative(ROOT, to)}  (${(wav.left.length / wav.rate).toFixed(1)} s, ${Math.round(mp3.length / 1024)} KB)`);
      made++;
    } catch (e) { console.error(`${path.relative(ROOT, from)}: ${e.message}`); process.exitCode = 1; }
  }
}
if (!made) console.log("Nothing to convert.");
