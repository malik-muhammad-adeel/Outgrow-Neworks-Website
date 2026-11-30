import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { deflateSync } from "node:zlib";

const svg = readFileSync(join(process.cwd(), "public/brand/logo-mark.svg"), "utf8");
const paths = [...svg.matchAll(/<path[^>]*\sd="([^"]+)"/g)].map((match) => parsePath(match[1]));
const green = [5, 52, 34];
const cream = [252, 244, 227];

function parsePath(d) {
  const tokens = d.match(/[MHVZL]|-?\d+(?:\.\d+)?/g) ?? [];
  const points = [];
  let command = null;
  let x = 0;
  let y = 0;
  let start = [0, 0];
  let index = 0;

  const number = () => Number(tokens[index++]);

  while (index < tokens.length) {
    if (/^[MHVZL]$/.test(tokens[index])) {
      command = tokens[index++];
    }

    if (!command) {
      break;
    }

    if (command === "Z") {
      points.push(start);
      return points;
    }

    if (command === "M") {
      x = number();
      y = number();
      start = [x, y];
      points.push(start);
      command = "L";
      continue;
    }

    if (command === "H") {
      x = number();
      points.push([x, y]);
      continue;
    }

    if (command === "V") {
      y = number();
      points.push([x, y]);
      continue;
    }

    if (command === "L") {
      x = number();
      y = number();
      points.push([x, y]);
    }
  }

  return points;
}

function insidePolygon(x, y, polygon) {
  let inside = false;

  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i];
    const [xj, yj] = polygon[j];

    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) {
      inside = !inside;
    }
  }

  return inside;
}

function inMark(x, y) {
  return paths.some((polygon) => insidePolygon(x, y, polygon));
}

function inRoundedRect(x, y, size, radius) {
  if (x < 0 || y < 0 || x > size || y > size) {
    return false;
  }

  const nearestX = x < radius ? radius : x > size - radius ? size - radius : x;
  const nearestY = y < radius ? radius : y > size - radius ? size - radius : y;
  const dx = x - nearestX;
  const dy = y - nearestY;

  return dx * dx + dy * dy <= radius * radius;
}

function render(size) {
  const padding = size * 0.16;
  const scale = (size - padding * 2) / 807;
  const offsetX = padding;
  const offsetY = (size - 752 * scale) / 2;
  const samples = 4;
  const rgba = Buffer.alloc(size * size * 4);

  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      let tileSamples = 0;
      let markSamples = 0;

      for (let sy = 0; sy < samples; sy++) {
        for (let sx = 0; sx < samples; sx++) {
          const x = px + (sx + 0.5) / samples;
          const y = py + (sy + 0.5) / samples;

          if (!inRoundedRect(x, y, size, size * 0.22)) {
            continue;
          }

          tileSamples += 1;
          const logoX = (x - offsetX) / scale;
          const logoY = (y - offsetY) / scale;

          if (logoX >= 0 && logoX <= 807 && logoY >= 0 && logoY <= 752 && inMark(logoX, logoY)) {
            markSamples += 1;
          }
        }
      }

      const offset = (py * size + px) * 4;

      if (tileSamples === 0) {
        rgba[offset + 3] = 0;
        continue;
      }

      const ratio = markSamples / tileSamples;
      rgba[offset] = Math.round(green[0] + (cream[0] - green[0]) * ratio);
      rgba[offset + 1] = Math.round(green[1] + (cream[1] - green[1]) * ratio);
      rgba[offset + 2] = Math.round(green[2] + (cream[2] - green[2]) * ratio);
      rgba[offset + 3] = Math.round((255 * tileSamples) / (samples * samples));
    }
  }

  return rgba;
}

const crcTable = new Int32Array(256);

for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  crcTable[n] = c;
}

function crc32(buffer) {
  let c = -1;
  for (const byte of buffer) {
    c = crcTable[(c ^ byte) & 0xff] ^ (c >>> 8);
  }
  return (c ^ -1) >>> 0;
}

function chunk(type, data) {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length, 0);
  const typeBuffer = Buffer.from(type, "ascii");
  const checksum = Buffer.alloc(4);
  checksum.writeUInt32BE(crc32(Buffer.concat([typeBuffer, data])), 0);
  return Buffer.concat([length, typeBuffer, data, checksum]);
}

function writePng(filePath, size, rgba) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const header = Buffer.alloc(13);
  header.writeUInt32BE(size, 0);
  header.writeUInt32BE(size, 4);
  header[8] = 8;
  header[9] = 6;
  const raw = Buffer.alloc((size * 4 + 1) * size);

  for (let y = 0; y < size; y++) {
    const rowStart = y * (size * 4 + 1);
    raw[rowStart] = 0;
    rgba.copy(raw, rowStart + 1, y * size * 4, (y + 1) * size * 4);
  }

  writeFileSync(filePath, Buffer.concat([signature, chunk("IHDR", header), chunk("IDAT", deflateSync(raw)), chunk("IEND", Buffer.alloc(0))]));
}

function writeIco(filePath, images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  const directory = [];
  const blobs = [];
  let offset = 6 + images.length * 16;

  for (const { size, rgba } of images) {
    const dib = Buffer.alloc(40);
    dib.writeUInt32LE(40, 0);
    dib.writeInt32LE(size, 4);
    dib.writeInt32LE(size * 2, 8);
    dib.writeUInt16LE(1, 12);
    dib.writeUInt16LE(32, 14);
    dib.writeUInt32LE(size * size * 4, 20);

    const pixels = Buffer.alloc(size * size * 4);
    for (let y = 0; y < size; y++) {
      const sourceRow = (size - 1 - y) * size * 4;
      rgba.copy(pixels, y * size * 4, sourceRow, sourceRow + size * 4);
    }

    for (let i = 0; i < pixels.length; i += 4) {
      const red = pixels[i];
      pixels[i] = pixels[i + 2];
      pixels[i + 2] = red;
    }

    const maskStride = Math.ceil(size / 32) * 4;
    const mask = Buffer.alloc(maskStride * size);
    for (let y = 0; y < size; y++) {
      const sourceY = size - 1 - y;
      for (let x = 0; x < size; x++) {
        if (rgba[(sourceY * size + x) * 4 + 3] < 128) {
          mask[y * maskStride + (x >> 3)] |= 0x80 >> (x & 7);
        }
      }
    }

    const image = Buffer.concat([dib, pixels, mask]);
    const entry = Buffer.alloc(16);
    entry[0] = size;
    entry[1] = size;
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(image.length, 8);
    entry.writeUInt32LE(offset, 12);
    directory.push(entry);
    blobs.push(image);
    offset += image.length;
  }

  writeFileSync(filePath, Buffer.concat([header, ...directory, ...blobs]));
}

writePng(join(process.cwd(), "src/app/apple-icon.png"), 180, render(180));
writeIco(join(process.cwd(), "src/app/favicon.ico"), [16, 32, 48].map((size) => ({ size, rgba: render(size) })));
