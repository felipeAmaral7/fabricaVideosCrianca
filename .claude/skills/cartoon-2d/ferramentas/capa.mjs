// Gera a capa (thumbnail) do vídeo, desenhada à parte (não é um quadro do vídeo):
// o personagem principal grande, de frente, com o nome da ideia em letras grandes no alto.
//
// Rode: node .claude/skills/cartoon-2d/ferramentas/capa.mjs <nome> ["TÍTULO"] [--expressao=surpreso] [--bracos=abertos]
//   TÍTULO: se faltar, usa o título do roteiro (primeira linha de meus-roteiros/<nome>.md).
//   No título, *palavra* fica em laranja e | quebra a linha (sem |, quebra sozinho).
//   --expressao: neutro, sorriso, feliz, rindo, desconfiado, surpreso, bravo, triste, grito, assustado, emocionado
//   --bracos: uma pose de BRACOS (abertos, alto, apontar, boca, cabeca, cintura, peito...) ou duas separadas por vírgula (esquerdo,direito)
//
// Quem aparece: o que filme.mjs exportar como `capa` ({ ap, expressao, bracoE, bracoD, fundo, titulo }),
// senão o personagem que fica mais tempo em cena. O fundo é o cenário do primeiro plano, desfocado.
// Sai em meus-videos/<nome>/capa.png (1080×1920).
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { projeto, MOTOR, RAIZ } from './comum.mjs';

const args = process.argv.slice(2);
const opc = Object.fromEntries(args.filter((a) => a.startsWith('--')).map((a) => a.slice(2).split('=')));
const [slug, tituloArg] = args.filter((a) => !a.startsWith('--'));
const P = projeto(slug);
const imp = (f) => import(pathToFileURL(f).href + '?v=' + Date.now());
const mod = await imp(path.join(P, 'filme.mjs'));
const filme = mod.default;
const cfg = mod.capa || {};
const { personagem, BRACOS, EXPRESSOES, TIPOS } = await imp(path.join(MOTOR, 'personagem.mjs'));
const { fotografar } = await imp(path.join(MOTOR, 'quadro.mjs'));

// ---------- título ----------
let titulo = tituloArg || cfg.titulo;
if (!titulo) {
  const rot = path.join(RAIZ, 'meus-roteiros', `${slug}.md`);
  const h = fs.existsSync(rot) && fs.readFileSync(rot, 'utf8').match(/^#\s+(.+)$/m);
  if (!h) { console.error(`Sem título: passe "TÍTULO" ou crie meus-roteiros/${slug}.md com "# Nome da ideia" na primeira linha.`); process.exit(1); }
  titulo = h[1].trim();
}
titulo = titulo.toUpperCase();
const limpo = (l) => l.replace(/\*/g, '');
let linhas = titulo.includes('|') ? titulo.split('|').map((l) => l.trim()) : (() => {
  const ws = titulo.split(/\s+/), out = [];
  const alvo = Math.max(9, Math.ceil(limpo(titulo).length / Math.ceil(limpo(titulo).length / 13)));
  for (const w of ws) {
    const u = out[out.length - 1];
    if (u && limpo(u + ' ' + w).length <= alvo + 2) out[out.length - 1] = u + ' ' + w; else out.push(w);
  }
  return out;
})();
// palavra curta sozinha (A, O, DE) não fica numa linha só
linhas = linhas.reduce((acc, l) => { if (acc.length && limpo(acc[acc.length - 1]).length <= 2) acc[acc.length - 1] += ' ' + l; else acc.push(l); return acc; }, []);
const maior = Math.max(...linhas.map((l) => limpo(l).length));
const tam = Math.round(Math.max(78, Math.min(165, 960 / (0.74 * maior), 640 / (linhas.length * 1.02))));
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const fonte = `font-family="Montserrat, 'Segoe UI Black', 'Arial Black', sans-serif" font-weight="900" text-anchor="middle"`;
const tspans = (l) => l.split(/(\*[^*]+\*)/).filter(Boolean).map((p) => p.startsWith('*') ? `<tspan fill="#ff7a2e">${esc(p.slice(1, -1))}</tspan>` : esc(p)).join('');
const altoTexto = tam * 1.02 * linhas.length;
let y = 120 + tam * 0.86 + Math.max(0, (560 - altoTexto) / 2);
const topoTexto = y - tam * 0.86;
let txt = '';
for (const l of linhas) {
  txt += `<text x="548" y="${y + 12}" ${fonte} font-size="${tam}" fill="#1d1020" opacity=".6" stroke="#1d1020" stroke-width="${Math.round(tam / 4.2)}" stroke-linejoin="round">${esc(limpo(l))}</text>`;
  txt += `<text x="540" y="${y}" ${fonte} font-size="${tam}" fill="#fff" stroke="#1d1020" stroke-width="${Math.round(tam / 4.2)}" stroke-linejoin="round" paint-order="stroke">${tspans(l)}</text>`;
  y += tam * 1.02;
}
const baseTexto = y - tam * 1.02 + tam * 0.25;

// ---------- personagem ----------
let ap = cfg.ap;
if (!ap) {
  const tempo = new Map();
  for (const c of filme.cenas) for (const a of c.atores || []) if (a.ap) tempo.set(a.ap, (tempo.get(a.ap) || 0) + c.dur);
  ap = [...tempo.entries()].sort((a, b) => b[1] - a[1])[0]?.[0];
}
if (!ap) { console.error('Não achei nenhum personagem no filme.mjs.'); process.exit(1); }
const expressao = opc.expressao || cfg.expressao || 'surpreso';
if (!EXPRESSOES[expressao]) { console.error(`Expressão desconhecida: ${expressao}. Use: ${Object.keys(EXPRESSOES).join(', ')}`); process.exit(1); }
const [bE, bD] = (opc.bracos || '').split(',').filter(Boolean);
const bracoE = bE || cfg.bracoE || 'abertos', bracoD = bD || bE || cfg.bracoD || 'abertos';
for (const b of [bracoE, bracoD]) if (typeof b === 'string' && !BRACOS[b]) { console.error(`Pose de braço desconhecida: ${b}. Use: ${Object.keys(BRACOS).join(', ')}`); process.exit(1); }
const corpo = personagem(ap, { expressao, bracoE, bracoD, piscar: 0, olhar: [0, 0], semSombra: true });

// tamanho: a cabeça começa logo abaixo do título e o corpo sai pela parte de baixo da imagem
const T = TIPOS[ap.tipo] || TIPOS.crianca;
const altura = T.perna + T.baixoH + T.tronco + T.r * 2 * (T.r / 138) + 20;
const topoCabeca = Math.min(Math.max(baseTexto + 50, 660), 900);
const esc_ = Math.min(1.95, Math.max(1.3, (1920 - topoCabeca) / (altura * 0.8)));
const pes = topoCabeca + altura * esc_;

// ---------- fundo ----------
const fundo = cfg.fundo || filme.cenas[0].fundo;
const cenario = typeof fundo === 'function' ? fundo(0) : (fundo || '');
const svg =
  `<defs>
    <filter id="capaBorda" x="-15%" y="-15%" width="130%" height="130%">
      <feMorphology in="SourceAlpha" operator="dilate" radius="11" result="d"/><feFlood flood-color="#fff8ec"/><feComposite in2="d" operator="in" result="b"/>
      <feGaussianBlur in="d" stdDeviation="14" result="s"/><feFlood flood-color="#1d1020" flood-opacity=".45"/><feComposite in2="s" operator="in" result="sb"/>
      <feOffset in="sb" dx="0" dy="16" result="so"/>
      <feMerge><feMergeNode in="so"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <radialGradient id="capaLuz" cx="50%" cy="58%" r="55%"><stop offset="0" stop-color="#fff3cf" stop-opacity=".85"/><stop offset=".55" stop-color="#ffd98a" stop-opacity=".25"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>
    <linearGradient id="capaTopo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d1020" stop-opacity=".55"/><stop offset=".42" stop-color="#1d1020" stop-opacity="0"/></linearGradient>
  </defs>` +
  `<g filter="url(#desfoque2)" transform="translate(540 960) scale(1.12) translate(-540 -960)">${cenario}</g>` +
  `<rect width="1080" height="1920" fill="url(#capaLuz)"/>` +
  raios() +
  `<rect width="1080" height="1920" fill="url(#capaTopo)"/>` +
  `<g filter="url(#capaBorda)"><g transform="translate(540 ${Math.round(pes)}) scale(${esc_.toFixed(3)})">${corpo}</g></g>` +
  txt;

function raios() {
  let s = '';
  const cx = 540, cy = topoCabeca + 420;
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2, d = Math.PI / 30;
    const p = (ang, r) => `${(cx + Math.cos(ang) * r).toFixed(0)},${(cy + Math.sin(ang) * r).toFixed(0)}`;
    s += `<polygon points="${cx},${cy} ${p(a - d, 1500)} ${p(a + d, 1500)}" fill="#fff6dc" opacity=".16"/>`;
  }
  return s;
}

const saida = path.join(P, 'capa.png');
if (fs.existsSync(saida)) fs.rmSync(saida);
await fotografar(svg, saida);
console.log(`Pronto: meus-videos/${slug}/capa.png  (título: ${linhas.map(limpo).join(' / ')})`);
