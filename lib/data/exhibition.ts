/** Exhibition panels ("Every Brick Tells a Story"), shared by /exhibition and /exhibition/[slug]. Verbatim from the design. */

export type Panel = {
  slug: string;
  title: string;
  year: string;
  then: string;
  now: string;
  caption: string;
  paras: string[];
  theme: string;
  site: string;
};

type Row = [string, string, string, string, string, string, string[], string, string];

const ROWS: Row[] = [
  ['pujari-math', 'A window, a wedding, a beginning', '1971', 'fcc28a865d12cd3d74406ed7f18dd34d', 'c352cd3eca7761f086d1b122be1589d7', 'Pujari Math, Dattatreya Square, 1971. The first building.', ['In 1970 the German Government paid to repair this fifteenth-century priests’ house as a wedding gift for Crown Prince Birendra. German architects worked on it through 1971 and 1972.', 'Today it holds the Woodcarving Museum and the Peacock Window, and the building is used daily.'], 'Heritage & monuments', 'Pujari Math'],
  ['nag-pokhari', 'The Pond That Came Back', '1970s', 'f9e8d345ddbd04e9f24f685f6ed33ed3', '8dc85f4b7c54bc34e116a3953734a19b', 'Nag Pokhari, 1970s. A pond with four shrines around it.', ['In the archive photograph the pond is almost dry, its steps broken and scattered. Only the stone serpent stands where it always stood, rising from the silt.', 'The project cleared the pond and rebuilt its ghats, then restored the Saraswati and Shiva temples and the Sweta Bhairab shrine beside it. Today the water holds the reflection of the city again.'], 'Ponds & squares', 'Nag Pokhari'],
  ['old-town-lane', 'Under your feet', '1970s', '0e24c04c8d324110e90975b401feee82', 'e98d7af1472d2de2d280437e986f0216', 'Old town lane, 1970s. The drains went in before the paving.', ['Water and sewer pipes were laid first. Then streets, squares and courtyards were paved again with bricks made in Bhaktapur.', 'Same lane, same drain line, fifty years of maintenance.'], 'Streets & water', 'an old town lane'],
  ['ganesh-mandir', 'Measured before it was mended', '1970s', '44c392e4b8f4d3c099177213aeeb4d5e', '05694bbd9be2901ed7e46a593120e62f', 'Ganesh Mandir, Bholachhen, 1970s. Measured and drawn by hand first.', ['A shikhara-style temple of shaped terracotta brick. The project team measured and drew it before any work began.', 'Masons then rebuilt the damaged brickwork and carving.'], 'Temples & shrines', 'Ganesh Mandir'],
  ['sweta-bhairab', 'The cupola that stayed', '1970s', '940e6b9af516ae0c0e994079270cd2bc', 'af21331f56594d70210ce30f9d7080c0', 'Sweta Bhairab, Nag Pokhari, 1970s. The brick cupola was kept.', ['Damaged bricks were replaced and the decorative work made again, while the brick cupola that gives the shrine its character was kept.'], 'Temples & shrines', 'Sweta Bhairab'],
  ['shiva-temple', 'Rebuilt from its own stones', '1970s', '5b37f620cf54365ef4422c581ddb3a55', 'b479ae2c5c0caad7f6e216f75ea7f20a', 'Shiva Temple, Nag Pokhari, 1970s. Rebuilt from its own stones.', ['The temple was taken apart and put back together piece by piece, reusing its original carved stone and terracotta. The method is called anastylosis.'], 'Temples & shrines', 'the Shiva Temple'],
  ['godavari-math', 'A priests’ house, still in use', '1970s', '0783a5b8a970c71c5b4c8cd6bebb3f8c', 'c2471174e6d89a82f864d2f7d0234218', 'Godavari Math, Dattatreya Square, 1970s.', ['One of the maths, or priests’ houses, around Dattatreya Square. Its structure and carved windows were repaired so that it could stay in use.'], 'Heritage & monuments', 'Godavari Math'],
  ['chikampha-math', 'Scaffolding up', '1970s', 'ef3ffdf42240277e2518c6d813319721', '4bfb079c01d9cf769b2bd2bd4d455116', 'Chikampha Math, Dattatreya Square, 1970s. Scaffolding up, work under way.', ['Chikampha Math kept its traditional design and was fitted out for a new use. Today it houses a museum of brass and bronze work.'], 'Heritage & monuments', 'Chikampha Math'],
  ['dattatreya-mandir', 'Still in daily worship', '1970s', 'cd104d282c12977b70c76bb3daef2449', '16cb2a59134d9f998432c126eac437f8', 'Dattatreya Mandir, Dattatreya Square, 1970s. Still in daily worship.', ['One of Bhaktapur’s best known temples. The work cared for its sacred art and made the building better able to stand the weather, so that worship could carry on.'], 'Temples & shrines', 'Dattatreya Mandir'],
  ['ram-mandir', 'One roof then, two now', '1970s', '8a27bdcd7fcd9a67cb735fb35b504d9c', 'bcc7faa3f0958e37454270b027c0d2fd', 'Ram Mandir, 1970s. One roof then, two now.', ['Before the work the Ram Mandir had a single roof. Digging uncovered carved lion heads, cornice bricks and a timber serpent, which were built back into a two-tiered temple following its original design.'], 'Temples & shrines', 'Ram Mandir'],
  ['bholachhen', 'The same houses, the same water', '1970s', 'c31f4c4fdb4feb101810e2949437dc0c', 'd28e7803b2e701b4f28eabb0726d4424', 'Bholachhen pond, 1970s. The same houses, the same water.', ['Buildings around Bholachhen, among them Mahakali Dyochhen, were repaired with their carved window frames and brickwork intact, and stayed in everyday use by the neighbourhood.'], 'Ponds & squares', 'Bholachhen pond'],
  ['salang-ganesh', 'A shrine and its pond', '1970s', '992479d9b80eba877ff9c3a776eb9ee1', '72efb2fb20ef4ed5973e3d57a858a20a', 'Salang Ganesh and its pond, 1970s.', ['The Salang Ganesh shrine and its sacred pond were repaired for ritual and community life, with better water management around the pond.'], 'Ponds & squares', 'Salang Ganesh'],
];

export const PANELS: Panel[] = ROWS.map((r) => ({
  slug: r[0], title: r[1], year: r[2], then: "/images/" + r[3] + ".jpg", now: "/images/" + r[4] + ".jpg",
  caption: r[5], paras: r[6], theme: r[7], site: r[8],
}));

export function panelIndex(slug: string): number {
  return PANELS.findIndex((p) => p.slug === slug);
}

/* ------------------------------------------------------------------------------------------------
 * QR codes: one per panel. Encoder (byte mode, error correction M, versions 1-10), ported verbatim
 * from the design's qrKit().
 * ---------------------------------------------------------------------------------------------- */

const QR = (function () {
  const ECC = [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26];
  const BLK = [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5];
  const mul = (x: number, y: number) => { let z = 0; for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11D); z ^= ((y >>> i) & 1) * x; } return z & 255; };
  const rsDiv = (d: number) => { const r: number[] = new Array(d).fill(0); r[d - 1] = 1; let root = 1; for (let i = 0; i < d; i++) { for (let j = 0; j < r.length; j++) { r[j] = mul(r[j], root); if (j + 1 < r.length) r[j] ^= r[j + 1]; } root = mul(root, 2); } return r; };
  const rsRem = (data: number[], div: number[]) => { const r = div.map(() => 0); for (const b of data) { const f = b ^ (r.shift() as number); r.push(0); div.forEach((c, i) => { r[i] ^= mul(c, f); }); } return r; };
  const rawMods = (v: number) => { let r = (16 * v + 128) * v + 64; if (v >= 2) { const n = Math.floor(v / 7) + 2; r -= (25 * n - 10) * n - 55; if (v >= 7) r -= 36; } return r; };
  const dataCap = (v: number) => Math.floor(rawMods(v) / 8) - ECC[v] * BLK[v];
  const alignPos = (v: number) => { if (v === 1) return []; const n = Math.floor(v / 7) + 2; const size = v * 4 + 17; const step = Math.floor((v * 8 + n * 3 + 5) / (n * 4 - 4)) * 2; const r = [6]; for (let p = size - 7; r.length < n; p -= step) r.splice(1, 0, p); return r; };
  function encode(text: string): boolean[][] {
    const bytes = Array.from(new TextEncoder().encode(text));
    let v = 1;
    for (; v <= 10; v++) { const cb = v < 10 ? 8 : 16; if (4 + cb + bytes.length * 8 <= dataCap(v) * 8) break; }
    if (v > 10) throw new Error('Text too long for QR');
    const cap = dataCap(v) * 8;
    const bits: number[] = [];
    const put = (val: number, n: number) => { for (let i = n - 1; i >= 0; i--) bits.push((val >>> i) & 1); };
    put(4, 4); put(bytes.length, v < 10 ? 8 : 16); bytes.forEach((b) => put(b, 8));
    put(0, Math.min(4, cap - bits.length));
    put(0, (8 - bits.length % 8) % 8);
    for (let pad = 0xEC; bits.length < cap; pad ^= 0xEC ^ 0x11) put(pad, 8);
    const data: number[] = []; for (let i = 0; i < bits.length; i += 8) { let b = 0; for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j]; data.push(b); }
    // Split into blocks, add error correction, interleave
    const nb = BLK[v], el = ECC[v], raw = Math.floor(rawMods(v) / 8), nShort = nb - raw % nb, sLen = Math.floor(raw / nb);
    const div = rsDiv(el); const blocks: number[][] = [];
    for (let i = 0, k = 0; i < nb; i++) { const d = data.slice(k, k + sLen - el + (i < nShort ? 0 : 1)); k += d.length; const e = rsRem(d, div); if (i < nShort) d.push(0); blocks.push(d.concat(e)); }
    const cw: number[] = []; for (let i = 0; i < blocks[0].length; i++) blocks.forEach((b, j) => { if (i !== sLen - el || j >= nShort) cw.push(b[i]); });
    // Function patterns
    const size = v * 4 + 17;
    const m: boolean[][] = Array.from({ length: size }, () => new Array(size).fill(false));
    const fn: boolean[][] = Array.from({ length: size }, () => new Array(size).fill(false));
    const set = (x: number, y: number, d: boolean) => { m[y][x] = d; fn[y][x] = true; };
    for (let i = 0; i < size; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    [[3, 3], [size - 4, 3], [3, size - 4]].forEach(([x, y]) => { for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const xx = x + dx, yy = y + dy; if (xx >= 0 && xx < size && yy >= 0 && yy < size) { const dist = Math.max(Math.abs(dx), Math.abs(dy)); set(xx, yy, dist !== 2 && dist !== 4); } } });
    const ap = alignPos(v), na = ap.length;
    for (let i = 0; i < na; i++) for (let j = 0; j < na; j++) { if ((i === 0 && j === 0) || (i === 0 && j === na - 1) || (i === na - 1 && j === 0)) continue; for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(ap[i] + dx, ap[j] + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1); }
    const drawFormat = (mask: number) => {
      const d = (0 << 3) | mask; let r = d; for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537);
      const b = ((d << 10) | r) ^ 0x5412; const g = (i: number) => ((b >>> i) & 1) === 1;
      for (let i = 0; i <= 5; i++) set(8, i, g(i));
      set(8, 7, g(6)); set(8, 8, g(7)); set(7, 8, g(8));
      for (let i = 9; i < 15; i++) set(14 - i, 8, g(i));
      for (let i = 0; i < 8; i++) set(size - 1 - i, 8, g(i));
      for (let i = 8; i < 15; i++) set(8, size - 15 + i, g(i));
      set(8, size - 8, true);
    };
    drawFormat(0);
    if (v >= 7) { let r = v; for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1F25); const b = (v << 12) | r; for (let i = 0; i < 18; i++) { const bit = ((b >>> i) & 1) === 1; const a = size - 11 + i % 3, c = Math.floor(i / 3); set(a, c, bit); set(c, a, bit); } }
    // Data placement
    let i = 0;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let vert = 0; vert < size; vert++) for (let j = 0; j < 2; j++) {
        const x = right - j, up = ((right + 1) & 2) === 0, y = up ? size - 1 - vert : vert;
        if (!fn[y][x] && i < cw.length * 8) { m[y][x] = ((cw[i >>> 3] >>> (7 - (i & 7))) & 1) === 1; i++; }
      }
    }
    const MASKS: ((x: number, y: number) => boolean)[] = [(x, y) => (x + y) % 2 === 0, (x, y) => y % 2 === 0, (x) => x % 3 === 0, (x, y) => (x + y) % 3 === 0, (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0, (x, y) => x * y % 2 + x * y % 3 === 0, (x, y) => (x * y % 2 + x * y % 3) % 2 === 0, (x, y) => ((x + y) % 2 + x * y % 3) % 2 === 0];
    const applyMask = (k: number) => { for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (!fn[y][x] && MASKS[k](x, y)) m[y][x] = !m[y][x]; };
    const penalty = () => {
      let p = 0, dark = 0;
      for (let a = 0; a < size; a++) {
        let rr = 1, rc = 1;
        for (let b = 1; b < size; b++) {
          if (m[a][b] === m[a][b - 1]) { rr++; if (rr === 5) p += 3; else if (rr > 5) p++; } else rr = 1;
          if (m[b][a] === m[b - 1][a]) { rc++; if (rc === 5) p += 3; else if (rc > 5) p++; } else rc = 1;
        }
      }
      for (let y = 0; y < size - 1; y++) for (let x = 0; x < size - 1; x++) { const c = m[y][x]; if (c === m[y][x + 1] && c === m[y + 1][x] && c === m[y + 1][x + 1]) p += 3; }
      for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (m[y][x]) dark++;
      p += Math.floor(Math.abs(dark * 20 - size * size * 10) / (size * size)) * 10;
      return p;
    };
    let best = 0, bestP = Infinity;
    for (let k = 0; k < 8; k++) { applyMask(k); drawFormat(k); const p = penalty(); if (p < bestP) { bestP = p; best = k; } applyMask(k); }
    applyMask(best); drawFormat(best);
    return m;
  }
  // SVG markup, dark modules on white, with a four-module quiet zone
  function svg(text: string, px?: number) {
    const m = encode(text), n = m.length, q = 4, s = n + q * 2;
    let d = '';
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (m[y][x]) d += 'M' + (x + q) + ' ' + (y + q) + 'h1v1h-1z';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + s + ' ' + s + '" width="' + (px || s * 8) + '" height="' + (px || s * 8) + '" shape-rendering="crispEdges"><rect width="' + s + '" height="' + s + '" fill="#FFFFFF"/><path d="' + d + '" fill="#000000"/></svg>';
  }
  return { encode, svg };
})();

// Placeholder domain until the site's own domain is registered: change it here and every code follows
const SITE = 'bhaktapurdevelopmentproject.org';
const cache: Record<string, string> = {};

export const qrKit = {
  url: (slug: string) => 'https://' + SITE + '/exhibition/' + slug,
  short: (slug: string) => SITE + '/exhibition/' + slug,
  src: (text: string) => cache[text] || (cache[text] = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(QR.svg(text))),
  save: (blob: Blob, name: string) => { try { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500); } catch {} },
  svgFile: (text: string, name: string) => qrKit.save(new Blob([QR.svg(text, 1024)], { type: 'image/svg+xml' }), name + '.svg'),
  pngFile: (text: string, name: string, lines: [string, string, string]) => {
    try {
      const m = QR.encode(text), n = m.length, q = 4, mod = Math.floor(960 / (n + q * 2)), qs = mod * (n + q * 2);
      const W = qs + 120, H = qs + 120 + 220;
      const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
      const g = cv.getContext('2d');
      if (!g) return;
      g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, W, H);
      g.fillStyle = '#000000';
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (m[y][x]) g.fillRect(60 + (x + q) * mod, 60 + (y + q) * mod, mod, mod);
      g.textAlign = 'center';
      g.fillStyle = '#171717'; g.font = '600 46px "Cormorant Garamond", Georgia, serif'; g.fillText(lines[0], W / 2, 60 + qs + 40);
      g.fillStyle = '#5C5C5C'; g.font = '500 28px "DM Sans", Arial, sans-serif'; g.fillText(lines[1], W / 2, 60 + qs + 95);
      g.fillStyle = '#B45115'; g.font = '500 26px "DM Mono", monospace'; g.fillText(lines[2], W / 2, 60 + qs + 145);
      cv.toBlob((b) => { if (b) qrKit.save(b, name + '.png'); }, 'image/png');
    } catch {}
  },
  print: () => setTimeout(() => { try { window.print(); } catch {} }, 150),
};
