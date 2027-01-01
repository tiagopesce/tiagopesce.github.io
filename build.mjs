// Gera index.html a partir da lista de posts (mesma ordem do Tumblr).
// Versões por enfoque: cada arquivo .json em ../versoes vira uma pasta (ex.: ds/index.html)
// com abertura própria e outra ordem dos mesmos posts. A raiz continua com tudo.
import fs from 'node:fs';
const dim = {};
for (const f of fs.readdirSync('assets')) {
  const b = fs.readFileSync('assets/' + f); let w, h;
  if (b[0] === 0x89) { w = b.readUInt32BE(16); h = b.readUInt32BE(20); }
  else if (b[0] === 0x47) { w = b.readUInt16LE(6); h = b.readUInt16LE(8); }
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
const fig = (name, alt) => { const f = name + '.png', [w, h] = dim[f];
  return `  <a class="fig" href="assets/${f}"><img src="assets/${f}" width="${w}" height="${h}" loading="lazy" alt="${alt}"></a>`; };
// GIF com imagem parada para quem pede menos movimento no sistema.
const anim = (name, alt) => { const f = name + '.gif', [w, h] = dim[f];
  return `  <a class="fig" href="assets/${f}"><picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/${name}.png"><img src="assets/${f}" width="${w}" height="${h}" alt="${alt}"></picture></a>`; };
const tags = t => `  <p class="tags">${t.map(x => `<span>#${x}</span>`).join(' ')}</p>`;
const link = (href, label, host) => `  <a class="card" href="${href}" rel="noopener"><strong>${label}</strong><span>${host}</span></a>`;
const post = (date, body, pinned) => `<article class="post">\n${body}\n  <p class="meta">${pinned ? '<span class="pin">Pinned</span> ' : ''}<time>${date}</time></p>\n</article>`;

// Abre todas as páginas, antes de qualquer ordem por enfoque.
const lead = post('Jan 1st, 2027', [
  '  <h2>Designed for the gloved hand</h2>',
  anim('glove-touch', 'Touch demo. A marked area shows what a thick PPE glove covers: the label of the Save button. On press, a ripple opens around the button, outside the covered area. Then the Delete button is pressed and disappears, leaving a mark that fades in its place.'),
  '  <p>On a factory floor, the hand covers the button it presses. If the screen does not answer, the operator gets the blame. So buttons grow to 66 px, the whole row is the switch, the value stays above the finger, and the press spreads beyond the button, where the operator can still see it.</p>',
].join('\n'));

const posts = [
  post('Dec 22nd, 2026', [
    '  <h2>From atoms to pages</h2>',
    '  <p>A page in the Strokmatic DS is never drawn from zero. It is assembled in five steps, and each step is made only of the step before it. The example below is one real screen: the account registration.</p>',
    '  <p class="flow"><span>Atoms</span> <span>Molecules</span> <span>Organisms</span> <span>Templates</span> <span>Pages</span></p>',
    '  <h3>1. Atoms</h3>',
    fig('atomic-1-icon', 'Icon presets, one for each place of use'),
    fig('atomic-1-text', 'Text variants with room, tight and squeezed'),
    '  <p>The smallest pieces: one icon, one line of text. An atom already knows where it is going. The icon has a ready preset for each place of use (button-lead, input-lead, feedback-alert) and the text has a rule for what to do when the space gets tight.</p>',
    '  <h3>2. Molecules</h3>',
    fig('atomic-2-field', 'Form field anatomy: the control and one line for helper, counter or error'),
    fig('atomic-2-button', 'Button icon slot: label alone, lead, trail, lead and trail'),
    '  <p>Atoms joined for one job. The form field is a control plus one line under it, and that line carries the helper, the counter or the error. The button is a label plus an icon slot, with one rule for every weight and tone.</p>',
    '  <h3>3. Organisms</h3>',
    fig('atomic-3-form', 'Form fields stacked into the create account form'),
    fig('atomic-3-dialog', 'Dialogs made of a title, a line of text and buttons'),
    '  <p>Molecules grouped into a block that does a whole task. Stack the form fields and you get the create account form. Put a title, a line of text and two buttons together and you get a dialog. If a field fails, it shows its ring and its message and the stack does not move, because the line was already there.</p>',
    '  <h3>4. Templates</h3>',
    fig('atomic-4-template', 'Register screen layout: an empty band and one column'),
    '  <p>The template decides where the organisms go, and nothing else. Here it is a split screen: an empty band on one side and a single column that holds the logo, the form and the main button.</p>',
    '  <h3>5. Pages</h3>',
    fig('atomic-5-page', 'Register page in dark mode with the error state'),
    '  <p>A page is the template with real content and real states: a person\'s name, a registration ID, and the error that person will meet when the ID is already taken. Light and dark are the same page with different tokens.</p>',
    '  <p>The rule that holds it together: a component calls another component and nothing is copied. Fix the atom and every page that uses it is fixed. The component sheets on this page show a selection of them.</p>',
    tags(['design system', 'atomic design', 'figma', 'ui ux design']),
  ].join('\n')),
  post('Oct 23rd, 2026', [
    set(1, 30, 'Strokmatic Design System, component sheet', ' many'),
    '  <p>Strokmatic DS build-in-as-component ready to code using ClaudeCode and OpenBot. Architeture is set in Figma, color system is OKLCH matrix.</p>',
  ].join('\n')),
  post('Feb 10th, 2025', set(31, 35, 'Figma collaboration techniques, slide')),
  post('May 20th, 2024', [
    '  <h2>UI Vision King</h2>',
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

// Mesma ordem da lista acima; é por estes nomes que uma versão escolhe a ordem.
const ids = ['atoms', 'sheets', 'collab', 'visionking', 'jogscan'];
const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');

const page = (v = {}) => {
  const up = v.slug ? '../'.repeat(v.slug.split('/').length) : '';
  const first = (v.ordem || []).filter(id => ids.includes(id));
  const rest = ids.filter(id => !first.includes(id));
  const get = id => posts[ids.indexOf(id)];
  const body = lead + '\n' + (v.slug
    ? [...first.map(get), rest.length ? '<h2 class="more">More work</h2>' : '', ...rest.map(get)].filter(Boolean).join('\n')
    : posts.join('\n'));
  const intro = v.intro ? `\n  <p class="intro">${esc(v.intro)}</p>` : '';
  const strip = (v.numeros || []).length
    ? `\n  <ul class="strip">\n${v.numeros.map(([n, t]) => `    <li><strong>${esc(n)}</strong> ${esc(t)}</li>`).join('\n')}\n  </ul>` : '';
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="dark">
<meta name="robots" content="noindex, nofollow, noimageindex">
<title>Tiago Pesce${v.titulo ? ': ' + esc(v.titulo) : ''}</title>
<meta name="description" content="${v.intro ? esc(v.intro).replace(/"/g, '&quot;') : 'Tiago Pesce: UX and UI Designer. Figma, AfterEffects, Photoshop, Blender 3D.'}">
<link rel="icon" href="assets/avatar.jpg">
<link rel="stylesheet" href="style.css">
</head>
<body>
<header class="blog">
  <img class="avatar" src="assets/avatar.jpg" width="128" height="128" alt="">
  <h1>Tiago Pesce</h1>
  <p class="tagline">${v.tagline ? esc(v.tagline) : '| UX and UI Designer | Figma | AfterEffects | Photoshop | Blender 3D |'}</p>${intro}${strip}
</header>
<main>
${body}
</main>
<footer>${v.slug ? `\n  <p><a href="${up}">Full portfolio</a></p>` : ''}
  <p><a href="https://github.com/tiagopesce" rel="noopener">GitHub</a></p>
  <p>© 2026 Tiago Pesce</p>
</footer>
</body>
</html>
`;
  return up ? html.replace(/(href|src|srcset)="(assets\/|style\.css)/g, `$1="${up}$2`) : html;
};

fs.writeFileSync('index.html', page());
console.log('ok raiz');
const dir = '../versoes';
if (fs.existsSync(dir)) for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.json'))) {
  const v = JSON.parse(fs.readFileSync(`${dir}/${f}`, 'utf8'));
  if (!/^[a-z0-9-]+(\/[a-z0-9-]+)?$/.test(v.slug || '')) { console.log('pulei', f, '(slug)'); continue; }
  fs.mkdirSync(v.slug, { recursive: true });
  fs.writeFileSync(`${v.slug}/index.html`, page(v));
  console.log('ok', v.slug);
}
