// One-off helper: process the brand's real images into web-ready assets.
// The results are already in assets/img, so building the site does not need this script.
// It documents how they were made and needs the original captures, which are not part of this package:
// point CAPTURE_DIR at a folder holding them (logo_header.png, about_img.jpg and a raw/ folder).
// Logo: remove the baked-in charcoal background so the gold lockup can sit on any surface.
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const CAPTURE = process.env.CAPTURE_DIR || path.resolve('research/assets');
const RAW = path.join(CAPTURE, 'raw');
const OUT = path.resolve('assets/img');
fs.mkdirSync(OUT, { recursive: true });

const BG = [29, 34, 37];          // logo background #1D2225
const GOLD = [192, 160, 130];     // logo gold #C0A082

async function logo() {
  const { data, info } = await sharp(path.join(CAPTURE, 'logo_header.png')).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const out = Buffer.alloc(w * h * 4);
  const rows = new Array(h).fill(0);
  for (let i = 0; i < w * h; i++) {
    const r = data[i * 4], g = data[i * 4 + 1], b = data[i * 4 + 2];
    // alpha = how far this pixel has moved from background towards gold
    const a = Math.max(0, Math.min(1, Math.max((r - BG[0]) / (GOLD[0] - BG[0]), (g - BG[1]) / (GOLD[1] - BG[1]), (b - BG[2]) / (GOLD[2] - BG[2]))));
    out[i * 4] = GOLD[0]; out[i * 4 + 1] = GOLD[1]; out[i * 4 + 2] = GOLD[2];
    out[i * 4 + 3] = Math.round(a * 255);
    if (a > 0.25) rows[Math.floor(i / w)]++;
  }
  // find bands of rows containing ink: arcs, wordmark, tagline
  const bands = []; let start = -1;
  for (let y = 0; y < h; y++) {
    if (rows[y] > 0 && start < 0) start = y;
    if (rows[y] === 0 && start >= 0) { bands.push([start, y - 1]); start = -1; }
  }
  console.log('bands', bands);
  const img = sharp(out, { raw: { width: w, height: h, channels: 4 } });
  const colsFor = (y0, y1) => { let x0 = w, x1 = 0; for (let y = y0; y <= y1; y++) for (let x = 0; x < w; x++) { if (out[(y * w + x) * 4 + 3] > 60) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); } } return [x0, x1]; };
  const crop = async (y0, y1, name, pad = 2) => {
    const [x0, x1] = colsFor(y0, y1);
    const region = { left: Math.max(0, x0 - pad), top: Math.max(0, y0 - pad), width: Math.min(w, x1 - x0 + 1 + pad * 2), height: Math.min(h, y1 - y0 + 1 + pad * 2) };
    await sharp(out, { raw: { width: w, height: h, channels: 4 } }).extract(region).png({ compressionLevel: 9 }).toFile(`${OUT}/${name}.png`);
    console.log(name, region);
  };
  // merge arcs bands (several thin bands) into one group by gaps
  const groups = [];
  for (const b of bands) {
    const last = groups[groups.length - 1];
    if (last && b[0] - last[1] < 9) last[1] = b[1]; else groups.push([...b]);
  }
  console.log('groups', groups);
  const [arcs, word, tag] = groups;
  await crop(arcs[0], arcs[1], 'logo-mark');
  await crop(arcs[0], word[1], 'logo-lockup');
  await crop(arcs[0], (tag || word)[1], 'logo-full');
  await crop(word[0], word[1], 'logo-wordmark');
  if (tag) await crop(tag[0], tag[1], 'logo-tagline');
}

async function photos() {
  const jobs = [
    ['otdzq5j3.sci.jpg', 'adelaide-riverbank', 1440, 88],
    ['q0zokjpy.ymp.jpg', 'banner-jenna', 1440, 72],
    ['qdwcwaj1.bil.jpg', 'banner-dustin', 1440, 72],
    ['qoj0ua5z.lw1.jpg', 'banner-peter', 1440, 72],
    ['v10bzrki.0uf.jpg', 'banner-ritesh', 1440, 72],
    ['xnd4t1z2.dyu.jpg', 'banner-denholm', 1440, 72],
    ['ysjk2srq.0au.jpg', 'banner-alberto', 1440, 72],
    ['1rmnmbcw.x4t.jpg', 'charity-foodbank', 320, 82],
  ];
  for (const [src, name, width, q] of jobs) {
    const info = await sharp(`${RAW}/${src}`).resize({ width, withoutEnlargement: true }).webp({ quality: q, effort: 6 }).toFile(`${OUT}/${name}.webp`);
    console.log(name, info.width, info.height, info.size);
  }
  // The capture has wide white margins. Crop to the group (with a small margin) so it can sit in a column.
  const team = await sharp(path.join(CAPTURE, 'about_img.jpg')).extract({ left: 300, top: 25, width: 850, height: 475 }).resize({ width: 1100 }).webp({ quality: 80, effort: 6 }).toFile(`${OUT}/team-group.webp`);
  console.log('team-group', team.width, team.height, team.size);
  const tb = await sharp(`${RAW}/40icurjc.dia.png`).webp({ quality: 85 }).toFile(`${OUT}/charity-treasure-boxes.webp`);
  console.log('treasure', tb.size);
  const heads = {
    jenna: 'Jenna_Dianne_Devenport_head_shot_05-42-29-69293', dustin: 'Dustin_Scott_McMahon_head_shot_02-00-09-48994',
    peter: 'Peter_Francis_Bardadyn_head_shot_05-54-16-87808', ritesh: 'Ritesh_Sharma_head_shot_06-55-39-00970',
    alberto: 'Alberto_Anastasio_Curiel_head_shot_07-02-28-09552', denholm: 'Denholm_Fearghus_Roy_Ashton_head_shot_04-09-28-66048',
    ben: 'Ben_Little_head_shot_04-10-20-86082', dylan: 'Dylan_Krenczeck_head_shot_03-05-34-18719', ana: 'Ana_Morataya_head_shot_05-48-26-47711',
  };
  for (const [k, f] of Object.entries(heads)) {
    const i = await sharp(`${RAW}/${f}`).webp({ quality: 86 }).toFile(`${OUT}/head-${k}.webp`);
    console.log('head', k, i.size);
  }
  for (const [src, name] of [['31yu4rpt.4kl.svg', 'charity-a'], ['5dqfxsdx.xid.svg', 'charity-b'], ['dhfs0ga5.kdo.svg', 'charity-c']]) {
    fs.copyFileSync(`${RAW}/${src}`, `${OUT}/${name}.svg`);
  }
}

await logo();
await photos();
