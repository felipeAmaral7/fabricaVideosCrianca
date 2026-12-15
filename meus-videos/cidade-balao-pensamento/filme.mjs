// Filme do vídeo "cidade-balao-pensamento". Duração total: 78.6 s (voz 77.57 s + 1 s de respiro no fim).
// Guia: .claude/skills/cartoon-2d/references/motor.md · tempos das palavras: PALAVRAS.txt
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ELENCO, personagem } from '../../.claude/skills/cartoon-2d/motor/personagem.mjs';
import * as C from '../../.claude/skills/cartoon-2d/motor/cenario.mjs';
import { circuloOndulado } from '../../.claude/skills/cartoon-2d/motor/base.mjs';
import { legendasDoProjeto } from '../../.claude/skills/cartoon-2d/motor/legendas.mjs';

const P = path.dirname(fileURLToPath(import.meta.url));
export const TOTAL = 78.6;
const W = 1080, H = 1920;
const r1 = (v) => +(+v).toFixed(1);
const lim = (v) => Math.max(0, Math.min(1, v));
const mix = (a, b, k) => a + (b - a) * lim(k);
const FONTE = `font-family="Montserrat, 'Segoe UI Black', 'Arial Black', sans-serif" font-weight="900"`;
const CONT = '#2a1629';

// ---------------- elenco ----------------
const davi = { tipo: 'crianca', pele: '#9a5a35', cabelo: { tipo: 'crespo', cor: '#24140e' },
  roupa: { cima: 'camiseta', baixo: 'shorts', cores: { cima: '#e8501a', baixo: '#446ba9', calcado: '#f2c230' }, corLogo: '#f6d33c' } };
const moca = { tipo: 'adulto', pele: '#c98b5a', cabelo: { tipo: 'puffs', cor: '#2e1a14' }, acessorios: ['brincos'],
  roupa: { cima: 'camiseta', baixo: 'saia', cores: { cima: '#7cc84a', baixo: '#7b5bd6', calcado: '#e0508f' }, corLogo: '#fff' } };
const voce = { ...ELENCO.menina, pele: '#ba7a47' };
const homemFesta = { tipo: 'adulto', pele: '#b07548', cabelo: { tipo: 'crespo', cor: '#1e120e' },
  roupa: { cima: 'camiseta', baixo: 'calca', estampa: 'listras', cores: { cima: '#36bfc3', baixo: '#34405e', calcado: '#2a1a14' } }, calcado: 'sapato' };
const namoradaFesta = { tipo: 'adulto', pele: '#7a4426', cabelo: { tipo: 'coque', cor: '#1e120e' }, acessorios: ['brincos'],
  roupa: { cima: 'vestido', baixo: 'nada', estampa: 'bolinhas', mangas: true, cores: { cima: '#f06a9a', calcado: '#f2c230' } } };
const ex = { tipo: 'adulto', pele: '#c98b5a', cabelo: { tipo: 'liso', cor: '#5a2a1a' }, acessorios: ['brincos'], roupa: { cima: 'camiseta', baixo: 'saia', cores: { cima: '#f2c230' } } };
const vo = { tipo: 'idoso', pele: '#b07548', cabelo: { tipo: 'grisalho' }, acessorios: ['oculos'],
  roupa: { cima: 'vestido', baixo: 'nada', estampa: 'flores', mangas: true, cores: { cima: '#9a7ad0', calcado: '#5a9e8a' } } };
const namorado = { tipo: 'adulto', pele: '#9a5a35', cabelo: { tipo: 'crespo', cor: '#1e120e' }, acessorios: ['bone'], coresAcessorios: { bone: '#d8452f' },
  roupa: { cima: 'regata', baixo: 'shorts', cores: { cima: '#f1ede4', baixo: '#3e5f8f', calcado: '#3b7be0' } } };
const namorada = { tipo: 'adulto', pele: '#c98b5a', cabelo: { tipo: 'tranças', cor: '#2a1712', comp: 260, corPonta: '#f06a9a' },
  roupa: { cima: 'camiseta', baixo: 'saia', cores: { cima: '#b48ad8', baixo: '#f2c230', calcado: '#e8743b' } } };
const vizinha = { tipo: 'adulto', pele: '#a8683c', cabelo: { tipo: 'liso', cor: '#c8743a' }, acessorios: ['brincos'], roupa: { cima: 'camiseta', baixo: 'saia', cores: { cima: '#e8402e' } } };
const mae = { tipo: 'adulto', pele: '#9a5a35', cabelo: { tipo: 'coque', cor: '#24140e' }, acessorios: ['lenco', 'brincos'], coresAcessorios: { lenco: '#f2c230' },
  roupa: { cima: 'camiseta', baixo: 'saia', estampa: 'bolinhas', cores: { cima: '#5fbfa8', baixo: '#6a5ab0', calcado: '#e8a030' } }, calcado: 'chinelo' };
const chefe = { tipo: 'adulto', pele: '#c98b5a', cabelo: { tipo: 'careca' }, acessorios: ['oculos'], roupa: { cima: 'camiseta', baixo: 'calca', logo: false, gravata: '#3b5bd6', cores: { cima: '#f1ede4' } } };
const mocoBoleto = { tipo: 'adulto', pele: '#7a4426', cabelo: { tipo: 'crespo', cor: '#1e120e' }, acessorios: ['bone'], coresAcessorios: { bone: '#f2c230' }, roupa: { cima: 'camiseta', baixo: 'calca', cores: { cima: '#3b7be0' } } };
const amigo1 = { ...ELENCO.menino, pele: '#c98b5a', roupa: { cima: 'camiseta', baixo: 'shorts', cores: { cima: '#f2c230', baixo: '#2fae8f', calcado: '#e0508f' }, corLogo: '#e8501a' } };
const amiga1 = { ...ELENCO.menina };
const amiga2 = { tipo: 'crianca', pele: '#7a4426', cabelo: { tipo: 'tranças', cor: '#1e120e', comp: 160, corPonta: '#36bfc3' }, roupa: { cima: 'vestido', baixo: 'nada', estampa: 'flores', cores: { cima: '#f06a9a', calcado: '#7b5bd6' } } };
const tio = { tipo: 'adulto', pele: '#b07548', cabelo: { tipo: 'careca' }, acessorios: ['oculos'], roupa: { cima: 'camiseta', baixo: 'calca', cores: { cima: '#e8b04a', baixo: '#34405e' } }, calcado: 'sapato' };
const professora = { tipo: 'adulto', pele: '#c98b5a', cabelo: { tipo: 'coque', cor: '#3a2418' }, acessorios: ['oculos', 'brincos'],
  roupa: { cima: 'vestido', baixo: 'nada', estampa: 'flores', mangas: true, cores: { cima: '#4f7fb0', calcado: '#e8743b' } } };
const padeiro = { tipo: 'adulto', pele: '#7a4426', cabelo: { tipo: 'careca' }, roupa: { cima: 'camiseta', baixo: 'calca', logo: false, cores: { cima: '#f6f2ea', baixo: '#f6f2ea', calcado: '#5a4030' } }, calcado: 'sapato' };
const menino = { tipo: 'crianca', pele: '#c98b5a', cabelo: { tipo: 'liso', cor: '#3a2418' }, acessorios: ['oculos'], roupa: { cima: 'camiseta', baixo: 'shorts', estampa: 'listras', cores: { cima: '#7cc84a', baixo: '#34405e', calcado: '#f1ede4' } } };
const NETOS = [ELENCO.menino, ELENCO.menina, amiga2, amigo1, menino, { ...ELENCO.menina, pele: '#7a4426', cabelo: { tipo: 'coque', cor: '#1e120e' } }];

// ---------------- balão de pensamento com rosto ----------------
const OFF = { crianca: 578, adulto: 790, idoso: 740 };   // pés → centro da cabeça (esc 1)
const RAIO = { crianca: 175, adulto: 125, idoso: 125 };  // raio da cabeça (esc 1)
let nId = 0;

// rosto de alguém, recortado num círculo de raio r
function rosto(ap, cx, cy, r, est = {}) {
  const k = (r * 0.8) / RAIO[ap.tipo], id = `rc${nId++}`;
  return `<defs><clipPath id="${id}"><circle cx="${r1(cx)}" cy="${r1(cy)}" r="${r1(r)}"/></clipPath></defs>
    <g clip-path="url(#${id})"><circle cx="${r1(cx)}" cy="${r1(cy)}" r="${r1(r)}" fill="#cfe9f7"/>
    <g transform="translate(${r1(cx)},${r1(cy + (OFF[ap.tipo] - 10) * k)}) scale(${r1(k * 1000) / 1000})">${personagem(ap, { expressao: 'sorriso', bracoE: 'baixo', bracoD: 'baixo', ...est })}</g></g>`;
}

// balão em forma de nuvem que nasce em t0 (pop), flutua e pode estourar em t1.
// (x, y) centro, R raio; (hx, hy) topo da cabeça de quem pensa (bolinhas até lá).
// conteudo: um ap (rosto) ou uma função (cx, cy, r) => svg
function pensa(t, t0, x, y, R, conteudo, hx, hy, o = {}) {
  if (t < t0) return '';
  const p = (t - t0) / 0.28;
  let e = p >= 1 ? 1 : 1 - Math.pow(1 - p, 3) * Math.cos(p * Math.PI * 1.5) * 1.0;
  e = Math.max(0.05, e);
  const bob = Math.sin(t * 2.2 + x * 0.01) * 7;
  const t1 = o.t1 ?? Infinity;
  if (t > t1) {
    const q = (t - t1) / 0.35; if (q > 1) return '';
    return Array.from({ length: 10 }, (_, i) => {
      const a = i * 0.63, d = R * (0.9 + q * 1.2);
      return `<path d="M${r1(x + Math.cos(a) * d * 0.7)},${r1(y + Math.sin(a) * d * 0.7)} L${r1(x + Math.cos(a) * d)},${r1(y + Math.sin(a) * d)}" stroke="${['#f2c230', '#e8501a', '#36bfc3', '#f06a9a'][i % 4]}" stroke-width="12" stroke-linecap="round" opacity="${r1(1 - q)}"/>`;
    }).join('');
  }
  const cy = y + bob, glow = o.brilho ? `<circle cx="${x}" cy="${r1(cy)}" r="${r1(R * 1.5)}" fill="#fff4c8" opacity="${o.brilho}" filter="url(#brilho)"/>` : '';
  const bolinhas = (hx == null) ? '' : [0.25, 0.55].map((k, i) => {
    const bx = mix(hx, x, 1 - k * 0.9 - 0.08), by = mix(hy, cy + R, k);
    return `<circle cx="${r1(bx)}" cy="${r1(by)}" r="${r1(R * (0.08 + i * 0.05))}" fill="#fffaf0" stroke="${CONT}" stroke-width="${r1(Math.max(3, R * 0.04))}"/>`;
  }).join('');
  const dentro = typeof conteudo === 'function' ? conteudo(x, cy, R * 0.74) : rosto(conteudo, x, cy, R * 0.74, o.est);
  return `<g opacity="${o.op ?? 1}">${glow}<g transform="translate(${x},${r1(cy)}) scale(${r1(e * 1000) / 1000}) translate(${-x},${r1(-cy)})">
    ${bolinhas}<path d="${circuloOndulado(x, cy, R, 9, 0.2)}" fill="#fffaf0" stroke="${CONT}" stroke-width="${r1(Math.max(4, R * 0.06))}" stroke-linejoin="round"/>
    ${dentro}<circle cx="${x}" cy="${r1(cy)}" r="${r1(R * 0.74)}" fill="none" stroke="${CONT}" stroke-width="${r1(Math.max(2, R * 0.025))}" opacity=".5"/></g></g>`;
}

// cacho de balões pequenos (a vó com trinta netos na cabeça)
function cacho(t, cx, cy, n = 30, extra = null) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const anel = i < 8 ? 0 : i < 20 ? 1 : 2, k = anel === 0 ? i : anel === 1 ? i - 8 : i - 20, tot = [8, 12, 10][anel];
    const a = (k / tot) * Math.PI * 2 + anel * 0.4, rx = [110, 220, 320][anel], ry = [70, 140, 200][anel];
    const x = cx + Math.cos(a) * rx * (anel ? 1 : 0.6), y = cy + Math.sin(a) * ry * (anel ? 0.8 : 0.6) - anel * 20;
    s += pensa(t, -1, r1(x), r1(y), 62 - anel * 4, NETOS[i % NETOS.length], null, null, { est: { expressao: ['feliz', 'sorriso', 'rindo'][i % 3] } });
  }
  return s + (extra || '');
}

// conteúdos que não são rosto
const boloMini = (cx, cy, r) => `<circle cx="${cx}" cy="${r1(cy)}" r="${r1(r)}" fill="#fde7c8"/>
  <g transform="translate(${cx},${r1(cy + r * 0.35)}) scale(${r1(r / 100)})">
  <ellipse cx="0" cy="6" rx="80" ry="16" fill="#e9e2d4" stroke="${CONT}" stroke-width="6"/>
  <path d="M-62,0 V-70 Q0,-92 62,-70 V0 Q0,16 -62,0 Z" fill="#5a2f1a" stroke="${CONT}" stroke-width="7"/>
  <path d="M-62,-70 Q0,-92 62,-70 Q56,-46 44,-58 Q30,-36 14,-56 Q0,-34 -16,-56 Q-32,-36 -44,-58 Q-56,-46 -62,-70 Z" fill="#7a4022" stroke="${CONT}" stroke-width="5"/>
  ${[-36, -6, 26].map((x, i) => `<circle cx="${x}" cy="${-82 + (i % 2) * 4}" r="7" fill="${['#e8402e', '#f2c230', '#36bfc3'][i]}"/>`).join('')}
  <rect x="-4" y="-126" width="8" height="38" fill="#f06a9a"/><path d="M0,-146 Q10,-132 0,-124 Q-10,-132 0,-146 Z" fill="#f2a030"/></g>`;
const boletoMini = (cx, cy, r) => `<circle cx="${cx}" cy="${r1(cy)}" r="${r1(r)}" fill="#cfe9f7"/>${rosto(mocoBoleto, cx, cy, r, { expressao: 'sorriso' })}
  <g transform="translate(${r1(cx + r * 0.45)},${r1(cy + r * 0.45)}) rotate(-12) scale(${r1(r / 100)})"><rect x="-44" y="-30" width="88" height="60" rx="4" fill="#fff" stroke="${CONT}" stroke-width="5"/>
  ${Array.from({ length: 11 }, (_, i) => `<rect x="${-34 + i * 6.5}" y="0" width="${i % 3 ? 3 : 5}" height="20" fill="${CONT}"/>`).join('')}<rect x="-34" y="-20" width="50" height="7" fill="#e8402e"/></g>`;

// ---------------- peças ----------------
const estrela = (x, y, r, op = 1, cor = '#fff6c8') => r < 1 ? '' :
  `<g transform="translate(${r1(x)},${r1(y)})" opacity="${r1(op * 100) / 100}"><circle r="${r1(r * 0.9)}" fill="${cor}" opacity=".35" filter="url(#brilho)"/>` +
  `<path d="M0,${-r} Q${r * 0.14},${-r * 0.14} ${r},0 Q${r * 0.14},${r * 0.14} 0,${r} Q${-r * 0.14},${r * 0.14} ${-r},0 Q${-r * 0.14},${-r * 0.14} 0,${-r} Z" fill="${cor}"/></g>`;
function faisca(t, t0, x, y, r = 60, dur = 0.7) {
  const p = (t - t0) / dur; if (p < 0 || p > 1) return '';
  const s = Math.sin(p * Math.PI);
  return estrela(x, y, r * s, 1) + estrela(x + r * 1.1, y - r * 0.7, r * 0.45 * s, 0.9) + estrela(x - r * 0.9, y + r * 0.5, r * 0.35 * s, 0.8);
}
// balão de fala
function fala(t, t0, t1, x, y, texto, px, py, tam = 50) {
  if (t < t0 || t > t1) return '';
  const k = Math.min(1, (t - t0) / 0.12) * Math.min(1, (t1 - t) / 0.1), e = 0.6 + 0.4 * k;
  const w = texto.length * tam * 0.6 + 70, h = tam + 56;
  return `<g transform="translate(${x},${y}) scale(${r1(e * 100) / 100})" opacity="${r1(k * 10) / 10}">
    <path d="M${-w / 2},${-h / 2} h${w} a28,28 0 0 1 28,28 v${h - 56} a28,28 0 0 1 -28,28 H${r1((px - x) * 0.3 + 26)} L${r1(px - x)},${r1(py - y)} L${r1((px - x) * 0.3 - 20)},${h / 2} H${-w / 2} a28,28 0 0 1 -28,-28 v${-(h - 56)} a28,28 0 0 1 28,-28 Z" fill="#fffaf0" stroke="${CONT}" stroke-width="8" stroke-linejoin="round"/>
    <text x="0" y="${r1(tam * 0.36)}" ${FONTE} font-size="${tam}" text-anchor="middle" fill="${CONT}">${texto}</text></g>`;
}
function bandeirinhas(y, amp = 50, cores = ['#e8501a', '#f2c230', '#36bfc3', '#f06a9a', '#7cc84a', '#7b5bd6']) {
  let s = `<path d="M-40,${y} Q540,${y + amp} 1120,${y}" fill="none" stroke="#4a4048" stroke-width="3"/>`;
  for (let i = 0; i < 14; i++) {
    const x = -20 + i * 82, yy = y + amp * 0.5 * (1 - Math.pow((x - 540) / 580, 2)) + 2;
    s += `<path d="M${x - 26},${r1(yy)} L${x + 26},${r1(yy)} L${x},${r1(yy + 58)} Z" fill="${cores[i % cores.length]}"/>`;
  }
  return s;
}
const lampadinhas = (t, y, amp = 60) => `<path d="M-40,${y} Q540,${y + amp * 2} 1120,${y}" fill="none" stroke="#2a2040" stroke-width="3"/>` +
  Array.from({ length: 16 }, (_, i) => { const x = -10 + i * 72, yy = y + amp * (1 - Math.pow((x - 540) / 580, 2)) + 10, on = 0.6 + 0.4 * Math.sin(t * 4 + i * 1.3);
    return `<circle cx="${x}" cy="${r1(yy)}" r="26" fill="#ffe7a0" opacity="${r1(on * 0.35)}" filter="url(#brilho)"/><circle cx="${x}" cy="${r1(yy)}" r="10" fill="${['#ffe08a', '#ffb0c8', '#a8f0ff'][i % 3]}"/>`; }).join('');
const estrelasCeu = (t, n = 26, ymax = 900) => Array.from({ length: n }, (_, i) => {
  const x = (i * 197 + 40) % 1080, y = (i * 113 + 30) % ymax, s = 2 + (i % 3) * 1.5, tw = 0.5 + 0.5 * Math.sin(t * 3 + i);
  return `<circle cx="${x}" cy="${y}" r="${r1(s)}" fill="#fff" opacity="${r1(0.4 + 0.6 * tw)}"/>`; }).join('');
const chapeuFesta = (x, y, e = 1) => `<g transform="translate(${r1(x)},${r1(y)}) scale(${e}) rotate(-8)"><path d="M-60,0 L0,-150 L60,0 Z" fill="#36bfc3" stroke="${CONT}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M-38,-56 L38,-56 M-20,-104 L20,-104" stroke="#f2c230" stroke-width="12"/><circle cx="0" cy="-156" r="18" fill="#f06a9a" stroke="${CONT}" stroke-width="5"/></g>`;
const bolo = (x, y, e = 1, vela = true, t = 0) => `<g transform="translate(${x},${y}) scale(${e})">
  <ellipse cx="0" cy="8" rx="170" ry="30" fill="#e9e2d4" stroke="${CONT}" stroke-width="7"/>
  <path d="M-130,0 V-130 Q0,-170 130,-130 V0 Q0,34 -130,0 Z" fill="#5a2f1a" stroke="${CONT}" stroke-width="8"/>
  <path d="M-130,-130 Q0,-170 130,-130 Q120,-96 100,-110 Q76,-76 46,-104 Q0,-72 -46,-104 Q-80,-76 -100,-110 Q-120,-96 -130,-130 Z" fill="#7a4022" stroke="${CONT}" stroke-width="6"/>
  ${[-80, -40, 0, 40, 80].map((x, i) => `<circle cx="${x}" cy="${-146 + (i % 2) * 6}" r="9" fill="${['#e8402e', '#f2c230', '#36bfc3', '#f06a9a', '#7cc84a'][i]}"/>`).join('')}
  ${vela ? `<rect x="-7" y="-220" width="14" height="70" fill="#f06a9a" stroke="${CONT}" stroke-width="4"/><path d="M0,${r1(-256 + Math.sin(t * 14) * 3)} Q16,-232 0,-220 Q-16,-232 0,${r1(-256 + Math.sin(t * 14) * 3)} Z" fill="#f2a030"/><circle cx="0" cy="-236" r="40" fill="#ffd27a" opacity=".35" filter="url(#brilho)"/>` : ''}</g>`;
const lanterna = (x, y, ang = -30, forca = 0.5) => `<g transform="translate(${x},${y}) rotate(${ang})">
  <path d="M30,-14 L520,-150 L520,150 L30,14 Z" fill="#fff3b0" opacity="${r1(forca * 0.45)}" filter="url(#desfoque2)"/>
  <rect x="-40" y="-14" width="70" height="28" rx="8" fill="#3b7be0" stroke="${CONT}" stroke-width="5"/><rect x="26" y="-20" width="18" height="40" rx="4" fill="#f2c230" stroke="${CONT}" stroke-width="5"/></g>`;
const bolacha = (x, y, e = 1) => `<g transform="translate(${x},${y}) scale(${e})"><circle r="34" fill="#d99a52" stroke="${CONT}" stroke-width="5"/>${[[-12, -8], [10, -12], [4, 12], [-14, 12], [16, 6]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="5" fill="#5a2f1a"/>`).join('')}</g>`;

// ---------------- cenários novos ----------------
// rua à noite: a rua de casinhas com um véu roxo, lua, estrelas e postes acesos
function ruaNoite(t, o = {}) {
  return `${C.ruaCasinhas(t, o)}
  <rect width="${W}" height="${H}" fill="#1d1550" opacity=".58"/>
  <rect width="${W}" height="900" fill="#2a1f6a" opacity=".35"/>
  ${estrelasCeu(t, 22, 560)}<circle cx="820" cy="250" r="70" fill="#fff6d8"/><circle cx="820" cy="250" r="140" fill="#fff6d8" opacity=".25" filter="url(#brilho)"/>
  ${[[150, 900], [930, 900], [300, 1080], [780, 1080]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="90" fill="#ffd98a" opacity=".28" filter="url(#brilho)"/>`).join('')}`;
}

// festa no quintal à noite: céu roxo, varal de lampadinhas, bandeirinhas, mesa de doces ao fundo
function festaNoite(t) {
  return `<defs><linearGradient id="ceuFesta" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1d5a"/><stop offset=".7" stop-color="#5a3a8a"/><stop offset="1" stop-color="#8a5aa0"/></linearGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#ceuFesta)"/>${estrelasCeu(t, 30, 700)}
  <g filter="url(#desfoque1)"><path d="M0,1120 Q200,1000 420,1080 T860,1040 T1080,1080 V1400 H0 Z" fill="#3a2d5a"/>
    <rect x="620" y="1060" width="400" height="200" fill="#f3efe6"/><rect x="620" y="1060" width="400" height="200" fill="url(#xadrez)"/>
    <defs><pattern id="xadrez" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="#e8402e"/><rect x="20" y="20" width="20" height="20" fill="#e8402e"/></pattern></defs>
    ${[680, 760, 860, 960].map((x, i) => `<circle cx="${x}" cy="1050" r="26" fill="${['#f06a9a', '#f2c230', '#7cc84a', '#36bfc3'][i]}"/>`).join('')}</g>
  <rect y="1300" width="${W}" height="${H - 1300}" fill="#2f4a3a"/><rect y="1300" width="${W}" height="${H - 1300}" fill="#5a7a4a" opacity=".5"/>
  ${Array.from({ length: 40 }, (_, i) => `<path d="M${(i * 83) % 1080},${1340 + (i * 47) % 560} l6,-22 l6,22" stroke="#7aa05a" stroke-width="4" fill="none"/>`).join('')}
  ${lampadinhas(t, 170, 70)}${bandeirinhas(330, 60)}`;
}

// fachada da padaria: parede amarela, letreiro, toldo listrado, porta no meio, vitrine com pães
function padaria(t) {
  return `<defs><pattern id="toldo" width="120" height="10" patternUnits="userSpaceOnUse"><rect width="60" height="10" fill="#e8402e"/><rect x="60" width="60" height="10" fill="#fff6ea"/></pattern>
    <linearGradient id="paredePad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f8d670"/><stop offset="1" stop-color="#efc050"/></linearGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#paredePad)"/>
  <rect x="140" y="110" width="800" height="150" rx="14" fill="#7a3a1a"/><text x="540" y="218" ${FONTE} font-size="96" text-anchor="middle" fill="#fff3d0" letter-spacing="6">PADARIA</text>
  <path d="M60,300 H1020 L1060,420 H20 Z" fill="url(#toldo)"/><path d="M20,420 ${Array.from({ length: 13 }, (_, i) => `q40,40 80,0`).join(' ')}" fill="#e8402e"/>
  <rect x="330" y="560" width="420" height="1020" fill="#f6ead0"/><rect x="360" y="590" width="360" height="990" fill="#5a3a2a"/><rect x="360" y="590" width="360" height="990" fill="#2c1e30" opacity=".5"/>
  <rect x="380" y="610" width="320" height="300" fill="#ffd98a" opacity=".25"/>
  ${[0, 1].map((k) => { const x = k ? 800 : 30; return `<rect x="${x}" y="640" width="250" height="560" fill="#f6ead0"/><rect x="${x + 20}" y="660" width="210" height="520" fill="#bfe3ef"/>
    <rect x="${x + 20}" y="900" width="210" height="14" fill="#a07a50"/><rect x="${x + 20}" y="1100" width="210" height="14" fill="#a07a50"/>
    ${[0, 1, 2].map((i) => `<ellipse cx="${x + 60 + i * 66}" cy="880" rx="30" ry="20" fill="#d99a52" stroke="#9a6030" stroke-width="4"/><ellipse cx="${x + 60 + i * 66}" cy="1080" rx="30" ry="18" fill="#e8b468" stroke="#9a6030" stroke-width="4"/>`).join('')}
    <path d="M${x + 30},680 L${x + 110},680 L${x + 40},820 Z" fill="#fff" opacity=".35"/>`; }).join('')}
  <rect y="1580" width="${W}" height="340" fill="#c9bba4"/><rect y="1572" width="${W}" height="16" fill="#e9dfcb"/>`;
}

// pátio da escola no recreio: muro azul e branco, janelas, quadra pintada, árvore
function patio(t) {
  return `<defs><linearGradient id="ceuPat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6cc0ec"/><stop offset="1" stop-color="#e6f6fc"/></linearGradient></defs>
  <rect width="${W}" height="800" fill="url(#ceuPat)"/>${C.nuvem(220 + t * 8, 200, 0.8)}${C.nuvem(860 - t * 5, 300, 0.6)}
  <g filter="url(#desfoque1)"><rect y="520" width="${W}" height="720" fill="#f6f0e0"/><rect y="980" width="${W}" height="260" fill="#4f8fd0"/>
    ${[60, 330, 600, 870].map((x) => `<rect x="${x}" y="600" width="170" height="250" rx="8" fill="#9fd0ec"/><rect x="${x}" y="720" width="170" height="10" fill="#f6f0e0"/><rect x="${x + 80}" y="600" width="10" height="250" fill="#f6f0e0"/>`).join('')}
    <rect x="380" y="520" width="320" height="60" fill="#e8402e"/><text x="540" y="566" ${FONTE} font-size="42" text-anchor="middle" fill="#fff">ESCOLA</text>
    <rect x="930" y="700" width="40" height="540" fill="#8a5a3a"/><circle cx="950" cy="640" r="170" fill="#4fae5a"/><circle cx="860" cy="720" r="120" fill="#3f9e52"/></g>
  <rect y="1240" width="${W}" height="680" fill="#e88a5a"/><rect y="1240" width="${W}" height="680" fill="#d8743a" opacity=".3"/>
  <path d="M0,1500 H1080 M540,1240 V1920" stroke="#fff" stroke-width="10" opacity=".8"/><ellipse cx="540" cy="1500" rx="240" ry="90" fill="none" stroke="#fff" stroke-width="10" opacity=".8"/>`;
}

// árvore com casinha. noite: 0 (fim de tarde) a 1 (noite). vista do alto (casinha) ou da base.
function arvore(t, noite = 0, base = false) {
  const c1 = noite < 0.5 ? '#f08a5a' : '#2a1f6a', c0 = noite < 0.5 ? '#7a5ab0' : '#141040';
  const lua = noite > 0.3 ? `<circle cx="830" cy="${r1(320 - noite * 80)}" r="64" fill="#fff6d8" opacity="${r1(lim((noite - 0.3) * 3))}"/>` : '';
  const sobe = base ? 0 : 0;
  return `<defs><linearGradient id="ceuArv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c0}"/><stop offset="1" stop-color="${c1}"/></linearGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#ceuArv)"/>
  <rect width="${W}" height="${H}" fill="#141040" opacity="${r1(noite < 0.5 ? noite * 0.8 : 0)}"/>
  ${noite > 0.2 ? estrelasCeu(t, 24, 800) : ''}${lua}
  ${base ? `<g filter="url(#desfoque1)">${[[80, 1200], [300, 1150], [700, 1180], [960, 1140]].map(([x, y], i) => `<rect x="${x}" y="${y}" width="200" height="${1480 - y}" fill="${['#6a4a8a', '#4a6a8a', '#8a4a6a', '#5a5a9a'][i]}"/><rect x="${x + 70}" y="${y + 60}" width="60" height="70" fill="#ffd98a" opacity=".8"/>`).join('')}</g>
    <rect x="${380 + sobe}" y="0" width="200" height="1600" fill="#6a4228"/><rect x="380" y="0" width="60" height="1600" fill="#8a5a38"/>
    ${[200, 420, 640, 860, 1080, 1300].map((y) => `<rect x="610" y="${y}" width="120" height="18" rx="6" fill="#c88a4a" stroke="${CONT}" stroke-width="4"/>`).join('')}<rect x="604" y="0" width="14" height="1600" fill="#a06a3a"/><rect x="724" y="0" width="14" height="1600" fill="#a06a3a"/>
    <rect y="1480" width="${W}" height="440" fill="#2f4a3a"/><rect y="1480" width="${W}" height="440" fill="#5a7a4a" opacity=".5"/>`
  : `<circle cx="540" cy="760" r="520" fill="#2f6a3a"/><circle cx="200" cy="900" r="300" fill="#3f8a4a"/><circle cx="900" cy="880" r="320" fill="#3f8a4a"/>
    <rect x="440" y="1250" width="200" height="700" fill="#6a4228"/><rect x="440" y="1250" width="60" height="700" fill="#8a5a38"/>
    <path d="M190,640 L540,430 L890,640 Z" fill="#c8402a"/><path d="M190,640 L540,430 L890,640" fill="none" stroke="#9a2a1a" stroke-width="14"/>
    <rect x="230" y="640" width="620" height="520" fill="#c88a4a"/>${[0, 1, 2, 3, 4, 5, 6].map((i) => `<rect x="230" y="${650 + i * 72}" width="620" height="8" fill="#a06a3a"/>`).join('')}
    <rect x="360" y="720" width="360" height="300" fill="#2c1e30"/><rect x="360" y="720" width="360" height="300" fill="#ffd98a" opacity="${r1(0.15 + noite * 0.2)}"/>
    <rect x="180" y="1150" width="720" height="40" fill="#a06a3a" stroke="${CONT}" stroke-width="5"/>
    ${[260, 820].map((x) => `<rect x="${x}" y="1190" width="24" height="200" fill="#8a5a38"/>`).join('')}
    <path d="M170,1060 H910" stroke="#a06a3a" stroke-width="12"/>${[200, 320, 440, 640, 760, 880].map((x) => `<rect x="${x - 6}" y="1060" width="12" height="90" fill="#a06a3a"/>`).join('')}
    ${[[120, 300], [960, 360], [90, 1200], [1000, 1150]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="140" fill="#2a5a32" filter="url(#desfoque2)"/>`).join('')}`}`;
}

// ---------------- planos ----------------
// tempos (s) em que cada plano começa: cada um numa palavra de PALAVRAS.txt
const T = [0, 6.64, 10.16, 14.08, 17.68, 19.92, 21.76, 24.32, 27.52, 32.00, 36.00, 39.68, 42.96, 46.00, 48.72, 51.04, 54.32, 58.00, 62.16, 67.33, 71.33, 76.77, TOTAL];
const D = (i) => +(T[i + 1] - T[i]).toFixed(2);
const cab = (tipo, x, y, esc) => [x, y - (OFF[tipo] + RAIO[tipo]) * esc]; // topo da cabeça

// plano de abertura (e o do loop no fim): a moça na rua pensa em alguém e o balão aparece
const abertura = (dur, comBalao) => ({
  dur,
  fundo: (t) => C.ruaCasinhas(t),
  frente: (t) => comBalao ? pensa(t, 2.55, 720, 420, 150, voce, ...cab('adulto', 520, 1650, 1.05)) + faisca(t, 2.6, 860, 300, 60) : '',
  camera: { de: { zoom: 1 }, para: { zoom: 1.07, y: 1000 } },
  atores: [{ ap: moca, semente: 2, keys: [
    { t: 0, x: 520, y: 1650, esc: 1.05, expressao: 'neutro', olhar: [8, 6], bracoD: 'boca' },
    ...(comBalao ? [{ t: 2.55, expressao: 'surpreso', olhar: [14, -2], bracoD: 'baixo' }, { t: 3.6, expressao: 'feliz', bracoE: 'peito', bracoD: 'peito', cabecaAng: -6 }] : []),
  ] }],
  sons: comBalao ? [{ em: 2.55, som: 'pop', vol: -3 }, { em: 2.65, som: 'magic_sparkle_chime', vol: -9 }] : [],
});

const cenas = [
  // 1. Regra: quando alguém pensa em você, aparece um balãozinho com o seu rosto
  abertura(D(0), true),

  { // 2. Ex é proibido em festa: o balão entrega, e a namorada fecha a cara
    dur: D(1),
    fundo: (t) => festaNoite(t),
    frente: (t) => pensa(t, 1.9, 300, 380, 130, ex, ...cab('adulto', 380, 1640, 1.0), { est: { expressao: 'feliz' } }),
    camera: { de: { zoom: 1.04 }, para: { zoom: 1.1, y: 1000 } },
    atores: [
      { ap: homemFesta, semente: 3, keys: [
        { t: 0, x: 380, y: 1640, esc: 1.0, expressao: 'sorriso', bracoD: 'segurar', olhar: [-10, 8] },
        { t: 2.0, expressao: 'assustado', olhar: [-14, -4], gota: 1, bracoE: 'abertos', bracoD: 'abertos' },
      ] },
      { ap: namoradaFesta, semente: 4, keys: [
        { t: 0, x: 720, y: 1660, esc: 1.0, expressao: 'feliz', olhar: [-12, 10] },
        { t: 2.15, expressao: 'surpreso', olhar: [-14, -6] },
        { t: 2.7, expressao: 'bravo', bracoE: 'cintura', bracoD: 'cintura', olhar: [-14, 6] },
      ] },
    ],
    sons: [{ em: 1.9, som: 'pop', vol: -3 }, { em: 2.1, som: 'crowd_surprise', vol: -10 }],
  },

  { // 3. A vó anda com trinta balões e não passa na porta da padaria
    dur: D(2),
    fundo: (t) => padaria(t),
    frente: (t) => { const x = t < 2.2 ? mix(160, 540, t / 2.2) : 540 - Math.sin(lim((t - 2.2) / 0.4) * Math.PI) * 40;
      const sq = t > 2.2 ? 1 - 0.1 * Math.sin(lim((t - 2.2) / 0.5) * Math.PI) : 1;
      return `<g transform="translate(${r1(x)},420) scale(1,${r1(sq * 100) / 100}) translate(${r1(-x)},-420)">${cacho(t, x, 420)}</g>` + faisca(t, 2.25, 540, 560, 70, 0.5); },
    camera: { de: { zoom: 1 }, para: { zoom: 1.05, y: 980 } },
    atores: [{ ap: vo, semente: 5, correr: [0, 2.2, 2.2], keys: [
      { t: 0, x: 160, y: 1560, esc: 0.95, expressao: 'feliz', olhar: [12, 8] },
      { t: 0, trans: 2.2, ease: 'linear', x: 540 },
      { t: 2.2, trans: 0.2, x: 500, inclinacao: -8, expressao: 'surpreso', olhar: [0, -6] },
      { t: 2.7, inclinacao: 0, expressao: 'desconfiado', bracoE: 'cintura', bracoD: 'cintura', olhar: [0, -4] },
    ] }],
    sons: [{ em: 0.2, som: 'tic', vol: -8 }, { em: 0.9, som: 'tic', vol: -8 }, { em: 2.2, som: 'fall_thud', vol: -4 }],
  },

  { // 4. O namorado jura que só pensa nela, e aparece a vizinha
    dur: D(3),
    fundo: (t) => C.ruaCasinhas(t + 3),
    frente: (t) => fala(t, 0.15, 2.2, 330, 360, 'Só penso em você!', 380, 560, 46) +
      pensa(t, 2.4, 330, 390, 135, vizinha, ...cab('adulto', 380, 1660, 1.0), { est: { expressao: 'feliz', olhar: [10, 6] } }),
    camera: { de: { zoom: 1.03 }, para: { zoom: 1.09, y: 1000 } },
    atores: [
      { ap: namorado, semente: 6, keys: [
        { t: 0, x: 380, y: 1660, esc: 1.0, expressao: 'feliz', bracoD: 'peito', olhar: [12, 10] },
        { t: 2.45, expressao: 'grito', bracoD: 'cabeca', olhar: [-8, -8], gota: 1 },
      ] },
      { ap: namorada, semente: 7, keys: [
        { t: 0, x: 720, y: 1660, esc: 1.0, comp: 260, expressao: 'emocionado', bracoE: 'peito', olhar: [-12, 10] },
        { t: 2.6, expressao: 'surpreso', bracoE: 'baixo', olhar: [-14, -8] },
        { t: 3.05, expressao: 'bravo', bracoE: 'cintura', bracoD: 'cintura' },
      ] },
    ],
    sons: [{ em: 0.15, som: 'pop', vol: -8 }, { em: 2.4, som: 'pop', vol: -3 }, { em: 3.05, som: 'tum', vol: -6 }],
  },

  { // 5. Menos eu: o Davi vem correndo do fim da rua até a câmera
    dur: D(4),
    fundo: (t) => C.ruaCasinhas(t + 6),
    camera: { de: { zoom: 1 }, para: { zoom: 1.05, y: 1000 } },
    atores: [{ ap: davi, semente: 3, correr: [0, 1.6, 3.2], keys: [
      { t: 0, x: 540, y: 780, esc: 0.1, expressao: 'feliz' },
      { t: 0, trans: 1.6, ease: 'entra', y: 1870, esc: 1 },
      { t: 1.65, expressao: 'sorriso', bracoE: 'acenar', bracoD: 'cintura', som: 'tum', somVol: -6 },
    ] }],
    sons: [{ em: 0.2, som: 'running_foot', vol: -6 }],
  },

  { // 6. Close: nunca apareceu no balão de ninguém
    dur: D(5),
    fundo: (t) => C.ruaCasinhas(t + 9),
    desfocarFundo: 2,
    camera: { de: { zoom: 1 }, para: { zoom: 1.06, y: 920 } },
    atores: [{ ap: davi, semente: 5, keys: [
      { t: 0, x: 540, y: 2040, esc: 2.5, expressao: 'sorriso', olhar: [0, 8] },
      { t: 0.7, expressao: 'triste', olhar: [0, -2], cabecaAng: 4 },
    ] }],
    sons: [{ em: 0.75, som: 'desce', vol: -10 }],
  },

  { // 7. No recreio todo mundo tem balão; em cima do Davi, nada
    dur: D(6),
    fundo: (t) => patio(t),
    frente: (t) => pensa(t, 0.25, 150, 620, 95, amiga1, ...cab('crianca', 170, 1430, 0.55)) +
      pensa(t, 0.55, 930, 600, 95, amigo1, ...cab('crianca', 900, 1420, 0.55)) +
      pensa(t, 0.85, 560, 470, 80, amiga2, ...cab('crianca', 620, 1330, 0.42)),
    camera: { de: { zoom: 1 }, para: { zoom: 1.06, y: 1000 } },
    atores: [
      { ap: amiga2, semente: 2, keys: [{ t: 0, x: 170, y: 1430, esc: 0.55, expressao: 'rindo', bracoE: 'alto' }] },
      { ap: amiga1, semente: 4, keys: [{ t: 0, x: 900, y: 1420, esc: 0.55, expressao: 'feliz', bracoD: 'acenar' }] },
      { ap: amigo1, semente: 6, keys: [{ t: 0, x: 620, y: 1330, esc: 0.42, expressao: 'sorriso' }] },
      { ap: davi, semente: 3, keys: [
        { t: 0, x: 540, y: 1880, esc: 1, expressao: 'sorriso', olhar: [0, -4] },
        { t: 1.2, olhar: [0, -10], cabecaAng: -6 },
        { t: 2.0, expressao: 'triste', olhar: [0, 14], cabecaAng: 0, bracoE: 'baixo', bracoD: 'baixo' },
      ] },
    ],
    sons: [{ em: 0.25, som: 'pop', vol: -7 }, { em: 0.55, som: 'pop', vol: -7 }, { em: 0.85, som: 'pop', vol: -8 }, { em: 2.0, som: 'tic', vol: -2 }],
  },

  { // 8. O balão da mãe: o chefe e o moço do boleto
    dur: D(7),
    fundo: (t) => C.cozinha(t),
    frente: (t) => pensa(t, 1.3, 330, 400, 130, chefe, ...cab('adulto', 640, 1650, 1.05), { est: { expressao: 'bravo' } }) +
      pensa(t, 1.95, 830, 330, 120, boletoMini, ...cab('adulto', 640, 1650, 1.05)),
    camera: { de: { zoom: 1 }, para: { zoom: 1.06, y: 1000 } },
    atores: [
      { ap: mae, semente: 4, keys: [
        { t: 0, x: 640, y: 1650, esc: 1.05, expressao: 'sonolento', bracoD: 'boca', olhar: [-6, 12] },
        { t: 1.3, expressao: 'desconfiado' },
        { t: 1.95, expressao: 'assustado', bracoE: 'cabeca', gota: 1 },
      ] },
      { ap: davi, semente: 2, keys: [
        { t: 0, x: 200, y: 1880, esc: 0.8, expressao: 'sorriso', olhar: [12, -6] },
        { t: 2.3, expressao: 'triste', olhar: [12, 4] },
      ] },
    ],
    sons: [{ em: 1.3, som: 'pop', vol: -4 }, { em: 1.95, som: 'phone_notification', vol: -7 }],
  },

  { // 9. No aniversário, a festa enche de balão: todos com o bolo de chocolate
    dur: D(8),
    fundo: (t) => C.cozinha(t + 2) + bandeirinhas(160, 40),
    frente: (t) => chapeuFesta(540, 1200, 1) + bolo(540, 1900, 1.0, true, t) +
      pensa(t, 1.1, 170, 470, 120, boloMini, ...cab('adulto', 150, 1520, 0.8)) +
      pensa(t, 2.2, 900, 450, 120, boloMini, ...cab('crianca', 930, 1560, 0.6)) +
      pensa(t, 2.8, 560, 300, 105, boloMini, ...cab('crianca', 760, 1500, 0.5)),
    camera: { de: { zoom: 1 }, para: { zoom: 1.06, y: 1000 } },
    atores: [
      { ap: tio, semente: 3, keys: [{ t: 0, x: 150, y: 1520, esc: 0.8, expressao: 'feliz', olhar: [10, 14] }, { t: 1.1, bracoE: 'peito', expressao: 'rindo' }] },
      { ap: amiga2, semente: 5, keys: [{ t: 0, x: 930, y: 1560, esc: 0.6, expressao: 'feliz', olhar: [-10, 14] }, { t: 2.2, bracoD: 'boca' }] },
      { ap: amigo1, semente: 7, keys: [{ t: 0, x: 760, y: 1500, esc: 0.5, expressao: 'sorriso', olhar: [-10, 14] }] },
      { ap: davi, semente: 2, keys: [
        { t: 0, x: 540, y: 2040, esc: 1.15, expressao: 'feliz', bracoE: 'alto', bracoD: 'alto' },
        { t: 1.2, olhar: [-12, -8], bracoE: 'baixo', bracoD: 'baixo' },
        { t: 3.6, expressao: 'desconfiado', olhar: [0, 10] },
      ] },
    ],
    sons: [{ em: 0.2, som: 'crowd_clapping', vol: -10 }, { em: 1.1, som: 'pop', vol: -5 }, { em: 2.2, som: 'pop', vol: -5 }, { em: 2.8, som: 'pop', vol: -5 }, { em: 3.65, som: 'desce', vol: -8 }],
  },

  { // 10. Close: aqui ninguém consegue esconder saudade. Nem a falta dela
    dur: D(9),
    fundo: (t) => C.cozinha(t + 4) + bandeirinhas(160, 40),
    desfocarFundo: 2,
    frente: (t) => chapeuFesta(540, 200, 2.1),
    camera: { de: { zoom: 1.02 }, para: { zoom: 1.08, y: 920 } },
    atores: [{ ap: davi, semente: 6, keys: [
      { t: 0, x: 540, y: 2040, esc: 2.5, expressao: 'triste', olhar: [0, 8] },
      { t: 2.9, olhar: [-10, 16], cabecaAng: 6 },
    ] }],
  },

  { // 11. Até que eu resolvi sumir: o Davi sai de fininho pelo lado da rua
    dur: D(10),
    fundo: (t) => C.ruaCasinhas(t + 12) + `<rect width="${W}" height="${H}" fill="#f08a3a" opacity=".22"/>`,
    camera: { de: { zoom: 1.02 }, para: { zoom: 1.08, y: 1000 } },
    atores: [{ ap: davi, semente: 4, correr: [1.7, 3.68, 2.4], keys: [
      { t: 0, x: 540, y: 1880, esc: 1, expressao: 'desconfiado', olhar: [-14, 8], bracoE: 'cintura' },
      { t: 0.9, olhar: [14, 8], expressao: 'sorriso', bracoD: 'boca' },
      { t: 1.7, trans: 1.98, ease: 'linear', x: 1250, bracoD: 'baixo' },
    ] }],
    sons: [{ em: 0.9, som: 'tic', vol: -8 }, { em: 1.75, som: 'vupt', vol: -5 }],
  },

  { // 12. Me escondi na casinha da árvore, com bolacha e lanterna
    dur: D(11),
    fundo: (t) => arvore(t, 0.15),
    frente: (t) => (t > 2.64 ? lanterna(700, 900, -18, lim((t - 2.64) / 0.15)) : lanterna(700, 900, -18, 0)) + bolacha(380, 860, 1),
    camera: { de: { zoom: 1 }, para: { zoom: 1.07, y: 960 } },
    atores: [{ ap: davi, semente: 2, keys: [
      { t: 0, x: 540, y: 1150, esc: 0.75, expressao: 'feliz', bracoE: 'segurar', bracoD: 'segurar', olhar: [-12, 8] },
      { t: 2.64, expressao: 'rindo', olhar: [14, 6] },
    ] }],
    sons: [{ em: 0.2, som: 'wooden_door_open', vol: -8 }, { em: 1.8, som: 'pop', vol: -10 }, { em: 2.64, som: 'tic', vol: -3 }],
  },

  { // 13. Uma hora, nada. Duas horas, nada: o céu escurece
    dur: D(12),
    fundo: (t) => arvore(t + 3, 0.35 + 0.65 * lim(t / 2.6)),
    frente: (t) => lanterna(700, 900, -18 + Math.sin(t * 1.5) * 6, 0.8) + bolacha(380, 860, 1) +
      `<g opacity="${r1(lim((t - 0.6) * 4) * lim((1.9 - t) * 4))}">${fala(t, 0.6, 1.9, 540, 360, '1 hora...', 540, 520, 56)}</g>` +
      `<g opacity="${r1(lim((t - 2.3) * 4))}">${fala(t, 2.3, 3.2, 540, 360, '2 horas...', 540, 520, 56)}</g>`,
    camera: { de: { zoom: 1.07, y: 960 }, para: { zoom: 1.14, y: 900 } },
    atores: [{ ap: davi, semente: 8, keys: [
      { t: 0, x: 540, y: 1150, esc: 0.75, expressao: 'neutro', bracoE: 'segurar', bracoD: 'segurar', olhar: [0, 16] },
      { t: 1.4, expressao: 'triste', olhar: [-14, 14] },
      { t: 2.5, expressao: 'sonolento', cabecaAng: 8 },
    ] }],
    sons: [{ em: 0.65, som: 'tic', vol: -6 }, { em: 2.35, som: 'tic', vol: -6 }],
  },

  { // 14. Aí, lá embaixo, um balão. Com a minha cara
    dur: D(13),
    fundo: (t) => ruaNoite(t + 2),
    frente: (t) => pensa(t, 1.25, mix(180, 300, t / 2.7), mix(1500, 1250, lim((t - 1.25) / 1.4)), 170, davi, null, null, { brilho: 0.4, est: { expressao: 'feliz' } }) +
      faisca(t, 2.2, 420, 1080, 70),
    camera: { de: { zoom: 1.1, y: 1100 }, para: { zoom: 1.02, y: 1000 } },
    atores: [],
    sons: [{ em: 1.25, som: 'pop', vol: -2 }, { em: 2.2, som: 'magic_sparkle_chime', vol: -6 }],
  },

  { // 15. Era a mãe, correndo de chinelo, com o balão do Davi em cima da cabeça
    dur: D(14),
    fundo: (t) => ruaNoite(t + 5),
    frente: (t) => { const x = mix(60, 960, t / D(14)); return pensa(t, -1, x + 40, 380, 135, davi, ...cab('adulto', x, 1650, 1.05), { brilho: 0.35, est: { expressao: 'feliz' } }); },
    camera: { de: { zoom: 1.02 }, para: { zoom: 1.06, y: 1000 } },
    atores: [{ ap: mae, semente: 3, correr: [0, D(14), 3.4], keys: [
      { t: 0, x: 60, y: 1650, esc: 1.05, expressao: 'assustado', olhar: [14, 0] },
      { t: 0, trans: D(14), ease: 'linear', x: 960 },
    ] }],
    sons: [{ em: 0.1, som: 'running_foot', vol: -4 }],
  },

  { // 16. Depois a vó: trinta balões viraram trinta e um
    dur: D(15),
    fundo: (t) => ruaNoite(t + 8),
    frente: (t) => cacho(t, 540, 440) + pensa(t, 2.45, 540, 420, 150, davi, null, null, { brilho: 0.5, est: { expressao: 'feliz' } }) + faisca(t, 2.5, 680, 300, 80),
    camera: { de: { zoom: 1 }, para: { zoom: 1.06, y: 980 } },
    atores: [{ ap: vo, semente: 6, keys: [
      { t: 0, x: 540, y: 1560, esc: 0.95, expressao: 'assustado', olhar: [0, 4], bracoE: 'peito' },
      { t: 2.5, expressao: 'emocionado', olhar: [0, -8], bracoD: 'peito' },
    ] }],
    sons: [{ em: 0.3, som: 'tic', vol: -8 }, { em: 2.45, som: 'tcham', vol: -2 }],
  },

  { // 17. A professora, o padeiro e até o menino que nem sabia o nome dele
    dur: D(16),
    fundo: (t) => ruaNoite(t + 11),
    frente: (t) => pensa(t, 0.3, 250, 420, 120, davi, ...cab('adulto', 220, 1620, 0.95), { brilho: 0.3 }) +
      pensa(t, 1.15, 680, 400, 120, davi, ...cab('adulto', 640, 1620, 0.95), { brilho: 0.3, est: { expressao: 'feliz' } }) +
      pensa(t, 2.9, 900, 720, 115, davi, ...cab('crianca', 960, 1780, 0.8), { brilho: 0.3, est: { expressao: 'surpreso' } }),
    camera: { de: { zoom: 1.12, x: 420, y: 1000 }, para: { zoom: 1.12, x: 760, y: 1000 }, ease: 'suave' },
    atores: [
      { ap: professora, semente: 2, keys: [{ t: 0, x: 220, y: 1620, esc: 0.95, expressao: 'assustado', bracoE: 'boca', olhar: [10, 4] }] },
      { ap: padeiro, semente: 4, keys: [{ t: 0, x: 640, y: 1620, esc: 0.95, expressao: 'desconfiado', olhar: [-10, 6] }, { t: 1.15, expressao: 'surpreso', bracoE: 'abertos', bracoD: 'abertos' }] },
      { ap: menino, semente: 6, keys: [{ t: 0, x: 960, y: 1780, esc: 0.8, expressao: 'neutro', olhar: [-12, 8] }, { t: 2.9, expressao: 'surpreso', olhar: [0, -10] }] },
    ],
    sons: [{ em: 0.3, som: 'pop', vol: -5 }, { em: 1.15, som: 'pop', vol: -5 }, { em: 2.9, som: 'pop', vol: -4 }],
  },

  { // 18. De noite, a cidade inteira procurando, e o céu cheio da cara dele
    dur: D(17),
    fundo: (t) => ruaNoite(t + 14),
    frente: (t) => Array.from({ length: 14 }, (_, i) => {
      const t0 = 0.15 + i * 0.22, sx = (i * 263 + 90) % 1000 + 40, sub = (t - t0) * (70 + (i % 4) * 25);
      return pensa(t, t0, sx, 1500 - (i % 5) * 140 - sub, 70 + (i % 3) * 30, davi, null, null, { brilho: 0.3, est: { expressao: ['feliz', 'sorriso', 'rindo'][i % 3] } });
    }).join('') + faisca(t, 2.3, 540, 420, 90, 0.9),
    camera: { de: { zoom: 1.06, y: 1060 }, para: { zoom: 1, y: 900 } },
    atores: [],
    sons: [{ em: 0.15, som: 'pop', vol: -8 }, { em: 0.8, som: 'pop', vol: -9 }, { em: 1.4, som: 'crowd_surprise', vol: -10 }, { em: 2.3, som: 'magic_sparkle_chime', vol: -5 }],
  },

  { // 19. Desci da árvore. A mãe me abraçou tão forte que estourou um balão
    dur: D(18),
    fundo: (t) => arvore(t, 1, true),
    frente: (t) => pensa(t, -1, 640, 300, 140, davi, ...cab('adulto', 560, 2250, 1.9), { t1: 3.97, brilho: 0.4, est: { expressao: 'feliz' } }),
    camera: { de: { zoom: 1 }, para: { zoom: 1.05, y: 940 } },
    atores: [
      { ap: mae, semente: 3, keys: [
        { t: 0, x: 560, y: 2250, esc: 1.9, expressao: 'assustado', olhar: [-14, 10] },
        { t: 1.1, expressao: 'emocionado', bracoE: 'abertos', bracoD: 'abertos', olhar: [-6, 16] },
        { t: 1.55, bracoE: 'peito', bracoD: 'peito' },
        { t: 3.97, expressao: 'surpreso', olhar: [0, -12] },
        { t: 4.5, expressao: 'rindo' },
      ] },
      { ap: davi, semente: 5, keys: [
        { t: 0, x: 280, y: 2300, esc: 1.3, pulo: 700, expressao: 'surpreso', bracoE: 'alto', bracoD: 'alto' },
        { t: 0.05, trans: 0.8, pulo: 0 },
        { t: 0.9, expressao: 'sorriso', bracoE: 'baixo', bracoD: 'baixo' },
        { t: 1.3, trans: 0.3, x: 460, expressao: 'emocionado', bracoE: 'abertos', bracoD: 'abertos', olhar: [12, -10] },
        { t: 3.97, expressao: 'rindo' },
      ] },
    ],
    sons: [{ em: 0.05, som: 'desce', vol: -6 }, { em: 0.85, som: 'tum', vol: -4 }, { em: 1.35, som: 'crowd_aww,_tou', vol: -8 }, { em: 3.97, som: 'pop', vol: 2 }],
  },

  { // 20. Close: ninguém pensava nele porque ele nunca saía de perto
    dur: D(19),
    fundo: (t) => ruaNoite(t + 18) + Array.from({ length: 7 }, (_, i) => pensa(t, -1, (i * 173 + 80) % 1000 + 40, 300 + (i % 3) * 170, 90, davi, null, null, { brilho: 0.4 })).join(''),
    desfocarFundo: 3,
    camera: { de: { zoom: 1 }, para: { zoom: 1.07, y: 920 } },
    atores: [{ ap: davi, semente: 4, keys: [
      { t: 0, x: 540, y: 2040, esc: 2.5, expressao: 'surpreso', olhar: [0, 2], lagrimas: 0 },
      { t: 0.8, expressao: 'emocionado', olhar: [0, 8] },
      { t: 1.6, trans: 1.2, lagrimas: 0.6 },
    ] }],
    sons: [{ em: 0.4, som: 'plim', vol: -12 }],
  },

  { // 21. Fecho: no pôr do sol, a mãe e o Davi no píer, o balão dele brilhando em cima dela
    dur: D(20),
    fundo: (t) => C.porDoSol(t) + C.brilhoSol(540, 720, 300, '#fff1c8'),
    frente: (t) => C.pier(1610) + pensa(t, 1.8, 400, 380, 120, davi, ...cab('adulto', 420, 1600, 1.0), { brilho: 0.6, est: { expressao: 'feliz' } }),
    camera: { de: { zoom: 1.04 }, para: { zoom: 1.1, y: 980 } },
    atores: [
      { ap: mae, semente: 2, keys: [{ t: 0, x: 420, y: 1600, esc: 1.0, expressao: 'sorriso', olhar: [14, 10] }, { t: 1.8, expressao: 'emocionado', bracoD: 'peito' }] },
      { ap: davi, semente: 6, keys: [{ t: 0, x: 680, y: 1720, esc: 0.75, expressao: 'sorriso', olhar: [-14, -4] }, { t: 2.5, expressao: 'feliz', bracoE: 'acenar' }] },
    ],
    sons: [{ em: 1.8, som: 'magic_sparkle_chime', vol: -12 }],
  },

  // 22. Loop: volta à rua do começo, a moça pensando (o próximo balão nasce no início do vídeo)
  abertura(D(21), false),
];

const soma = cenas.reduce((a, c) => a + c.dur, 0);
if (Math.abs(soma - TOTAL) > 0.02) throw new Error(`Os planos somam ${soma.toFixed(2)} s e o vídeo tem ${TOTAL} s`);

export const capa = { ap: davi, expressao: 'surpreso', bracoE: 'abertos', bracoD: 'abertos' };

export default { fps: 30, duracao: TOTAL, cenas, legendas: legendasDoProjeto(P) };
