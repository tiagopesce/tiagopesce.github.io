// Gera index.html a partir da lista de posts (mesma ordem do Tumblr).
import fs from 'node:fs';
const dim = {};
for (const f of fs.readdirSync('assets')) {
  const b = fs.readFileSync('assets/' + f); let w, h;
  if (b[0] === 0x89) { w = b.readUInt32BE(16); h = b.readUInt32BE(20); }
  else { let i = 2; while (i < b.length) { if (b[i] !== 0xFF) { i++; continue; } const m = b[i + 1];
    if (m >= 0xC0 && m <= 0xCF && m !== 0xC4 && m !== 0xC8 && m !== 0xCC) { h = b.readUInt16BE(i + 5); w = b.readUInt16BE(i + 7); break; }
    i += 2 + b.readUInt16BE(i + 2); } }
  dim[f] = [w, h];
}
const file = n => { const s = 'img-' + String(n).padStart(2, '0'); return fs.existsSync(`assets/${s}.png`) ? s + '.png' : s + '.jpg'; };
const img = (n, alt) => { const f = file(n), [w, h] = dim[f];
  return `    <a href="assets/${f}"><img src="assets/${f}" width="${w}" height="${h}" loading="lazy" alt="${alt}"></a>`; };
const set = (from, to, alt, cls = '') => `  <div class="set${cls}">\n` +
  Array.from({ length: to - from + 1 }, (_, i) => img(from + i, `${alt} ${i + 1}`)).join('\n') + '\n  </div>';
const one = (n, alt) => `  <div class="set one">\n${img(n, alt)}\n  </div>`;
const tags = t => `  <p class="tags">${t.map(x => `<span>#${x}</span>`).join(' ')}</p>`;
const link = (href, label, host) => `  <a class="card" href="${href}" rel="noopener"><strong>${label}</strong><span>${host}</span></a>`;
const post = (date, body, pinned) => `<article class="post">\n${body}\n  <p class="meta">${pinned ? '<span class="pin">Pinned</span> ' : ''}<time>${date}</time></p>\n</article>`;

const posts = [
  post('Oct 23rd, 2026', [
    set(1, 30, 'Strokmatic Design System, component sheet', ' many'),
    '  <p>Strokmatic DS build-in-as-component ready to code using ClaudeCode and OpenBot. Architeture is set in Figma, color system is OKLCH matrix.</p>',
  ].join('\n'), true),
  post('Feb 10th, 2025', set(31, 35, 'Figma collaboration techniques, slide')),
  post('Oct 10th, 2024', [
    '  <h2>Strokmatic Design System</h2>',
    link('https://www.figma.com/design/0jfs0wcxnPCXN6QdwzGOem/Strokmatic-DS--Portfolio-?node-id=48-1065&amp;t=0lL4lTEaBekjBBZO-1', 'Strokmatic DS (Portfolio)', 'figma.com'),
    tags(['design system', 'figma', 'figmadesign', 'ui ux design']),
  ].join('\n')),
  post('May 20th, 2024', [
    '  <h2>UI Vision King</h2>',
    link('https://www.figma.com/design/DiigdCDAk1nvXpkPzmwaXz/UI---Projects?node-id=2-12418&amp;t=ts5RoD21xIOGk5K1-11', 'UI Projects', 'figma.com'),
    '  <div lang="pt-BR">',
    '  <p>Telas para interface de um sistema de inspeção para aços longos. Inclui:</p>',
    '  <ul>\n    <li>inspeção em tempo real em 2 pontos diferentes da linha de produção;</li>\n    <li>login de usuários, gestão de cargos;</li>\n    <li>telas de manutenção e saúde do hardware;</li>\n    <li>relatórios em CSV e PDF (com layout padronizado).</li>\n  </ul>',
    '  </div>',
  ].join('\n')),
  post('Jul 17th, 2023', [
    '  <h2>Jog Scan</h2>',
    one(36, 'Jog Scan logo'),
    '  <p>Final Corporate Identity for Jog Scan App</p>',
    one(37, 'Jog Scan logotype building grid'),
    '  <p>LogoType building grid. Concept: Explosive conection between the movement and information. The arrange in the symbol is dymamic and it vibes in a flowing state, it is off-centered to propiciate the skeweing gained from running. The symbol replicate the letter “S” from “Scan” and resembles a track between one point and another, the sinous shape also represent the Graphs showing realtime data.</p>',
    one(38, 'Jog Scan App Store iconography'),
    '  <p>AppleStore Iconography for the App</p>',
    one(39, 'Jog Scan screens for Apple Watch'),
    '  <p>Some screens from Figma, created to set the visual guidelines and combined with the wireframe propiciate a demo which the developer can understand the navigation Experience and replicate it in Swift.</p>',
    '  <p>Check the Demonstration!</p>',
    link('https://www.figma.com/proto/bfzACG8YOMVKZx8QZnSvSO/JogScan', 'JogScan prototype', 'figma.com'),
    '  <p>About: Jog Scan is an easy tracker for jogging and hydratation in WatchOS, it links with HealthKit from Apple and provide information realtime thru Applewatch and Iphone user.</p>',
    '  <p>Developed by Erick Yamato and Cecilia Pesce. 2023</p>',
    '  <p>Check the App: <a href="https://apple.co/46IS5h1" rel="noopener">https://apple.co/46IS5h1</a></p>',
    tags(['figma', 'design', 'ui ux', 'ui ux design', 'interface', 'userexperience', 'watchos', 'apple watch', 'interface design', 'portfolio', 'jogscan', 'newapp', 'apple store']),
  ].join('\n')),
];

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="dark">
<title>Tiago Pesce</title>
<meta name="description" content="Tiago Pesce: UX and UI Designer. Figma, AfterEffects, Photoshop, Blender 3D.">
<link rel="icon" href="assets/avatar.jpg">
<link rel="stylesheet" href="style.css">
</head>
<body>
<header class="blog">
  <img class="avatar" src="assets/avatar.jpg" width="128" height="128" alt="">
  <h1>Tiago Pesce</h1>
  <p class="tagline">| UX and UI Designer | Figma | AfterEffects | Photoshop | Blender 3D |</p>
</header>
<main>
${posts.join('\n')}
</main>
<footer>
  <p><a href="https://github.com/tiagpesce" rel="noopener">GitHub</a></p>
  <p>© 2026 Tiago Pesce</p>
</footer>
</body>
</html>
`;
fs.writeFileSync('index.html', html);
console.log('ok', html.length, 'bytes');
