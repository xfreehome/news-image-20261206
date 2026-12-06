/**
 * news-image-20261206 — PNG validator + byte-identical copier.
 *
 * Reads entry.png next to this file, validates it as a real PNG
 * (signature, per-chunk CRC walk, IDAT inflate, expected raw-size
 * check), then writes a byte-identical copy to /output/entry.png.
 *
 * Run:  node main.ts   (Node 22; no dependencies)
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { inflateSync } from "node:zlib";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const SRC = join(HERE, "entry.png");
const OUT_DIR = "/output";
const OUT = join(OUT_DIR, "entry.png");

const PNG_SIGNATURE = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
]);

function crc32(buf: Buffer): number {
  // Standard CRC-32 (IEEE 802.3) over the given bytes.
  let table: number[] | null = (crc32 as any)._table ?? null;
  if (!table) {
    table = [];
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) {
        c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      }
      table[n] = c >>> 0;
    }
    (crc32 as any)._table = table;
  }
  let crc = 0xffffffff;
  for (const byte of buf) {
    crc = table[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function fail(message: string): never {
  throw new Error(`PNG validation failed: ${message}`);
}

const data = readFileSync(SRC);
if (data.length < 8 || !data.subarray(0, 8).equals(PNG_SIGNATURE)) {
  fail("bad PNG signature");
}

let offset = 8;
let width = 0;
let height = 0;
let bitDepth = 0;
let colorType = 0;
const idatParts: Buffer[] = [];
let sawIhdr = false;
let sawIend = false;

while (offset + 8 <= data.length) {
  const length = data.readUInt32BE(offset);
  const type = data.toString("ascii", offset + 4, offset + 8);
  const chunkStart = offset + 8;
  const chunkEnd = chunkStart + length;
  if (chunkEnd + 4 > data.length) {
    fail(`chunk ${type} overruns file`);
  }
  const chunkData = data.subarray(chunkStart, chunkEnd);
  const storedCrc = data.readUInt32BE(chunkEnd);
  const computedCrc = crc32(
    Buffer.concat([Buffer.from(type, "ascii"), chunkData]),
  );
  if (storedCrc !== computedCrc) {
    fail(`chunk ${type} CRC mismatch`);
  }
  if (type === "IHDR") {
    sawIhdr = true;
    width = chunkData.readUInt32BE(0);
    height = chunkData.readUInt32BE(4);
    bitDepth = chunkData[8];
    colorType = chunkData[9];
    if (width !== 1024 || height !== 1024) {
      fail(`expected 1024x1024, got ${width}x${height}`);
    }
    if (bitDepth !== 8 || colorType !== 2) {
      fail(`expected 8-bit RGB, got depth ${bitDepth} color ${colorType}`);
    }
  } else if (type === "IDAT") {
    idatParts.push(Buffer.from(chunkData));
  } else if (type === "IEND") {
    sawIend = true;
    break;
  }
  offset = chunkEnd + 4;
}

if (!sawIhdr) fail("missing IHDR");
if (!sawIend) fail("missing IEND");
if (idatParts.length === 0) fail("missing IDAT");
// No trailing bytes may follow the IEND chunk: a PNG with junk appended
// is not the file the entry claims to be. At break, offset still points
// at the IEND chunk's start (12 bytes: length + type + CRC).
if (offset + 12 !== data.length) {
  fail(`trailing ${data.length - offset - 12} byte(s) after IEND`);
}

// Expected raw size for 8-bit RGB 1024x1024: each scanline is
// 1 filter byte + 1024 * 3 bytes.
const raw = inflateSync(Buffer.concat(idatParts));
const expected = height * (1 + width * 3);
if (raw.length !== expected) {
  fail(`inflated IDAT is ${raw.length} bytes, expected ${expected}`);
}

// Competition limit: the submitted PNG must stay under 1 MiB.
// Guard reports the size against the limit so a near-limit file is
// visible in the log, not just a pass/fail.
const MAX_BYTES = 1024 * 1024;
if (data.length >= MAX_BYTES) {
  fail(`entry.png is ${data.length} bytes, over the 1 MiB limit`);
}
const sizePct = ((data.length / MAX_BYTES) * 100).toFixed(1);

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT, data);
// Verify the copy: re-read what was written and compare bytes, so a
// silent short write can never pass as a valid entry. Check the length
// first (catches truncation outright), then the full byte comparison.
const written = readFileSync(OUT);
if (written.length !== data.length) {
  fail(
    `written copy is ${written.length} bytes, expected ${data.length}`,
  );
}
if (!written.equals(data)) {
  fail("written copy differs from entry.png");
}
console.log(
  `wrote ${OUT} (${data.length} bytes, ${sizePct}% of 1 MiB limit, byte-identical)`,
);
