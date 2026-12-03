import fs from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { renderCharacterSvgInner } from '../characters/render-svg.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const skillRoot = path.resolve(__dirname, '..');
const registryPath = path.join(skillRoot, 'characters', 'registry.json');
const outRoot = path.join(skillRoot, 'assets', 'character-previews');
const sheetsDir = path.join(outRoot, 'sheets');
const mainDir = path.join(outRoot, 'main');
const bgDir = path.join(outRoot, 'background');
const tmpDir = path.join(outRoot, '.tmp-render');

fs.mkdirSync(sheetsDir, { recursive: true });
fs.mkdirSync(mainDir, { recursive: true });
fs.mkdirSync(bgDir, { recursive: true });
fs.mkdirSync(tmpDir, { recursive: true });

const registry = JSON.parse(fs.readFileSync(registryPath, 'utf8'));

function findChrome() {
  const candidates = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  ];
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  throw new Error('No Chrome/Edge binary found for headless screenshot rendering.');
}

const chromeBin = findChrome();

function cardHtml(ch, isLarge = false) {
  const svgInner = renderCharacterSvgInner(ch, { showShadow: true });
  const badgeColor = ch.status === 'LOCKED' ? '#0D9488' : '#D97706';
  const communityBg =
    ch.community === 'Sinhala'
      ? '#FEF3C7'
      : ch.community === 'Muslim'
        ? '#DCFCE7'
        : ch.community === 'Christian'
          ? '#DBEAFE'
          : '#FCE7F3';
  const communityFg =
    ch.community === 'Sinhala'
      ? '#92400E'
      : ch.community === 'Muslim'
        ? '#166534'
        : ch.community === 'Christian'
          ? '#1E40AF'
          : '#9D174D';

  const svgHeight = isLarge ? 330 : 250;
  const svgWidth = Math.round((svgHeight * 260) / 400);

  return `
    <div class="card ${isLarge ? 'card-lg' : ''}">
      <div class="card-top">
        <span class="char-id">${ch.id}</span>
        <span class="status" style="background:${badgeColor}">${ch.status}</span>
      </div>
      <div class="stage">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 400" width="${svgWidth}" height="${svgHeight}">
          ${svgInner}
        </svg>
      </div>
      <div class="meta">
        <div class="name-si">${ch.nameSi}</div>
        <div class="name-en">${ch.nameEn}</div>
        <div class="role">${ch.role} · Age ${ch.age}</div>
        <div class="tags">
          <span class="tag" style="background:${communityBg};color:${communityFg}">${ch.community}</span>
          <span class="tag">${ch.gender === 'female' ? 'Female' : 'Male'}</span>
          <span class="swatch" style="background:${ch.skin}" title="Skin"></span>
          <span class="swatch" style="background:${ch.outfitPrimary}" title="Outfit"></span>
        </div>
      </div>
    </div>`;
}

function wrapPage(title, subtitle, bodyHtml, gridCols = 4) {
  return `<!DOCTYPE html>
<html lang="si">
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    background: linear-gradient(160deg, #FFFBEB 0%, #FEF3C7 45%, #E0F2FE 100%);
    font-family: 'Nirmala UI', 'Iskoola Pota', 'Segoe UI', sans-serif;
    color: #1E293B;
    padding: 28px;
  }
  .header {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    margin-bottom: 20px;
    padding-bottom: 12px;
    border-bottom: 3px solid rgba(35, 27, 23, 0.14);
  }
  .header h1 { font-size: 28px; font-weight: 800; color: #0F172A; }
  .header p { font-size: 15px; color: #475569; font-weight: 600; }
  .grid {
    display: grid;
    grid-template-columns: repeat(${gridCols}, 1fr);
    gap: 18px;
  }
  .card {
    background: rgba(255, 255, 255, 0.94);
    border: 2.5px solid #231B17;
    border-radius: 18px;
    padding: 12px 14px 14px;
    box-shadow: 0 6px 18px rgba(15, 23, 42, 0.08);
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .card-lg { padding: 16px 18px 18px; }
  .card-top {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 4px;
  }
  .char-id {
    font-family: Consolas, monospace;
    font-size: 12px;
    font-weight: 700;
    color: #475569;
  }
  .status {
    font-size: 10px;
    font-weight: 800;
    color: #FFFFFF;
    padding: 2px 8px;
    border-radius: 999px;
    letter-spacing: 0.4px;
  }
  .stage {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: flex-end;
    background: radial-gradient(circle at 50% 62%, #FFFBEB 0%, #F1F5F9 100%);
    border-radius: 12px;
    padding: 6px 0 4px;
    margin-bottom: 10px;
  }
  .meta { width: 100%; text-align: center; }
  .name-si { font-size: 20px; font-weight: 800; color: #0F172A; line-height: 1.45; }
  .name-en { font-size: 14px; font-weight: 700; color: #334155; margin-top: 1px; }
  .role { font-size: 12px; color: #64748B; margin-top: 3px; font-weight: 600; }
  .tags {
    margin-top: 8px;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
  }
  .tag {
    font-size: 11px;
    font-weight: 700;
    padding: 2px 8px;
    border-radius: 999px;
    background: #F1F5F9;
    color: #334155;
  }
  .swatch {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    border: 1.5px solid #231B17;
    display: inline-block;
  }
  .single-wrap {
    width: 100%;
    height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
  }
  .single-wrap .card { width: 380px; }
  body.single-body { padding: 0; }
</style>
</head>
<body class="${title ? '' : 'single-body'}">
${title ? `<div class="header"><h1>${title}</h1><p>${subtitle}</p></div>` : ''}
${bodyHtml}
</body>
</html>`;
}

function renderHtmlToPng(htmlPath, pngPath, width, height, workerId) {
  return new Promise((resolve, reject) => {
    const ud = path.join(tmpDir, `ud-${workerId}`);
    fs.mkdirSync(ud, { recursive: true });
    const fileUrl = 'file:///' + htmlPath.replace(/\\/g, '/');
    const args = [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      `--user-data-dir=${ud}`,
      `--window-size=${width},${height}`,
      `--screenshot=${pngPath}`,
      fileUrl,
    ];
    execFile(chromeBin, args, { timeout: 30000 }, (err) => {
      if (err) return reject(err);
      if (!fs.existsSync(pngPath)) return reject(new Error(`Missing screenshot: ${pngPath}`));
      resolve();
    });
  });
}

async function runPool(jobs, concurrency = 4) {
  let idx = 0;
  async function worker(workerId) {
    while (idx < jobs.length) {
      const current = jobs[idx++];
      await renderHtmlToPng(current.htmlPath, current.pngPath, current.w, current.h, workerId);
    }
  }
  await Promise.all(Array.from({ length: concurrency }, (_, i) => worker(i)));
}

const jobs = [];

// 1. Build 6 Contact Sheets
const sheetDefs = [
  {
    file: '00-main-cast.png',
    title: 'Main Characters — Locked Remotion Cast (4)',
    subtitle: '100% Consistent SVG Rigs · sinhala-motivation skill',
    chars: registry.characters.filter((c) => c.group === 'main'),
    cols: 4,
    w: 1520,
    h: 640,
    large: true,
  },
  {
    file: '01-bg-children.png',
    title: 'Background Cast — Children (Ages 5–12) · 11 Draft Characters',
    subtitle: 'Sinhala · Muslim · Christian · Tamil | DRAFT Pool',
    chars: registry.characters.filter((c) => c.group === 'background' && c.ageGroup === 'child'),
    cols: 4,
    w: 1480,
    h: 1480,
    large: false,
  },
  {
    file: '02-bg-teens.png',
    title: 'Background Cast — Teens & Students (Ages 13–19) · 11 Draft Characters',
    subtitle: 'Sinhala · Muslim · Christian · Tamil | DRAFT Pool',
    chars: registry.characters.filter((c) => c.group === 'background' && c.ageGroup === 'teen'),
    cols: 4,
    w: 1480,
    h: 1480,
    large: false,
  },
  {
    file: '03-bg-young-adults.png',
    title: 'Background Cast — Young Adults (Ages 20–34) · 11 Draft Characters',
    subtitle: 'Sinhala · Muslim · Christian · Tamil | DRAFT Pool',
    chars: registry.characters.filter((c) => c.group === 'background' && c.ageGroup === 'young'),
    cols: 4,
    w: 1480,
    h: 1480,
    large: false,
  },
  {
    file: '04-bg-middle-aged.png',
    title: 'Background Cast — Middle-Aged Adults (Ages 35–54) · 11 Draft Characters',
    subtitle: 'Sinhala · Muslim · Christian · Tamil | DRAFT Pool',
    chars: registry.characters.filter((c) => c.group === 'background' && c.ageGroup === 'mid'),
    cols: 4,
    w: 1480,
    h: 1480,
    large: false,
  },
  {
    file: '05-bg-elders.png',
    title: 'Background Cast — Elders & Seniors (Ages 55–75+) · 11 Draft Characters',
    subtitle: 'Sinhala · Muslim · Christian · Tamil | DRAFT Pool',
    chars: registry.characters.filter((c) => c.group === 'background' && c.ageGroup === 'elder'),
    cols: 4,
    w: 1480,
    h: 1480,
    large: false,
  },
];

for (const s of sheetDefs) {
  const html = wrapPage(
    s.title,
    s.subtitle,
    `<div class="grid">${s.chars.map((c) => cardHtml(c, s.large)).join('\n')}</div>`,
    s.cols
  );
  const htmlPath = path.join(tmpDir, `${s.file}.html`);
  fs.writeFileSync(htmlPath, html, 'utf8');
  jobs.push({
    htmlPath,
    pngPath: path.join(sheetsDir, s.file),
    w: s.w,
    h: s.h,
  });
}

// 2. Build all 59 individual character PNGs
for (const ch of registry.characters) {
  const targetDir = ch.group === 'main' ? mainDir : bgDir;
  const html = wrapPage('', '', `<div class="single-wrap">${cardHtml(ch, true)}</div>`, 1);
  const htmlPath = path.join(tmpDir, `${ch.id}.html`);
  fs.writeFileSync(htmlPath, html, 'utf8');
  jobs.push({
    htmlPath,
    pngPath: path.join(targetDir, `${ch.id}.png`),
    w: 440,
    h: 600,
  });
}

console.log(`Rendering ${jobs.length} PNGs (6 contact sheets + 59 individual character images)...`);
await runPool(jobs, 4);
fs.rmSync(tmpDir, { recursive: true, force: true });
console.log(`Done! Generated ${jobs.length} PNGs inside ${outRoot}`);
