// Filme do vídeo "cidade-mentira-cabelo". Duração total: 64.7 s (voz 63.74 s + 1 s de respiro no fim).
// Guia: .claude/skills/cartoon-2d/references/motor.md · tempos das palavras: PALAVRAS.txt
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ELENCO, personagem } from '../../.claude/skills/cartoon-2d/motor/personagem.mjs';
import * as C from '../../.claude/skills/cartoon-2d/motor/cenario.mjs';
import { circuloOndulado, escurecer, clarear } from '../../.claude/skills/cartoon-2d/motor/base.mjs';
import { legendasDoProjeto } from '../../.claude/skills/cartoon-2d/motor/legendas.mjs';

const P = path.dirname(fileURLToPath(import.meta.url));
export const TOTAL = 64.7;
const W = 1080, H = 1920;
const r1 = (v) => +v.toFixed(1);
const lim = (v) => Math.max(0, Math.min(1, v));

// ---------------- elenco ----------------
const nina = { tipo: 'crianca', pele: '#a8683c', cabelo: { tipo: 'careca', corFio: '#2e1a14' }, acessorios: ['brincos'],
  roupa: { cima: 'vestido', baixo: 'nada', estampa: 'flores', mangas: true, cores: { cima: '#5fbf4a', calcado: '#e0508f' } } };
const vizinho = { tipo: 'adulto', pele: '#c98b5a', cabelo: { tipo: 'rabo', cor: '#3a2418', lado: 1 },
  roupa: { cima: 'camiseta', baixo: 'shorts', cores: { cima: '#f4c85e', baixo: '#446ba9', calcado: '#e8743b' }, corLogo: '#e8501a' } };
const prefeito = { tipo: 'adulto', pele: '#b07548', cabelo: { tipo: 'rabo', cor: '#2a1712', lado: -1, comp: 1500 }, acessorios: ['oculos'],
  roupa: { cima: 'camiseta', baixo: 'calca', logo: false, gravata: '#d8452f', cores: { cima: '#34405e', baixo: '#34405e', calcado: '#2a1a14' } }, calcado: 'sapato' };
const chegando = { tipo: 'adulto', pele: '#7a4426', cabelo: { tipo: 'tranças', cor: '#1e120e', corPonta: '#f2c230' },
  roupa: { cima: 'regata', baixo: 'shorts', cores: { cima: '#e8743b', baixo: '#2fae8f', calcado: '#3b7be0' } } };
const barbeiro = { tipo: 'adulto', pele: '#9a5a35', cabelo: { tipo: 'crespo', cor: '#1e120e' },
  roupa: { cima: 'camiseta', baixo: 'calca', estampa: 'listras', cores: { cima: '#d8452f', baixo: '#2a2a3a', calcado: '#2a1a14' } }, calcado: 'sapato' };
const tia = { tipo: 'adulto', pele: '#c98b5a', cabelo: { tipo: 'liso', cor: '#5a2a1a' }, acessorios: ['brincos'],
  roupa: { cima: 'vestido', baixo: 'nada', estampa: 'bolinhas', mangas: true, cores: { cima: '#f06a9a', calcado: '#7b5bd6' } } };
const pai = { tipo: 'adulto', pele: '#9a5a35', cabelo: { tipo: 'rabo', cor: '#2a1712', lado: 1, comp: 330 },
  roupa: { cima: 'camiseta', baixo: 'shorts', cores: { cima: '#4f7fb0', baixo: '#e8b04a', calcado: '#2a4a7a' }, corLogo: '#f6d33c' } };
const prefeitoParado = { ...prefeito, cabelo: { ...prefeito.cabelo, lado: 1 } };
const vo = { tipo: 'idoso', pele: '#b07548', cabelo: { tipo: 'grisalho' }, acessorios: ['oculos'],
  roupa: { cima: 'vestido', baixo: 'nada', mangas: true, cores: { cima: '#a9d6e8', calcado: '#5a9e8a' } } };
const vovo = { tipo: 'idoso', pele: '#9a5a35', cabelo: { tipo: 'careca' }, acessorios: ['oculos'],
  roupa: { cima: 'camiseta', baixo: 'calca', logo: false, cores: { cima: '#e9e2d4', baixo: '#6a5040' } } };
const cliente1 = { tipo: 'adulto', pele: '#ba7a47', cabelo: { tipo: 'rabo', cor: '#4a2a1a', lado: -1, comp: 900 }, roupa: { cima: 'camiseta', baixo: 'calca', cores: { cima: '#b48ad8', baixo: '#3e5f8f' } } };
const cliente2 = { tipo: 'adulto', pele: '#7a4426', cabelo: { tipo: 'tranças', cor: '#1e120e', comp: 420 }, roupa: { cima: 'vestido', baixo: 'nada', cores: { cima: '#f4c85e', calcado: '#e0508f' } } };

// ---------------- peças desenhadas ----------------
const FONTE = `font-family="Montserrat, 'Segoe UI Black', 'Arial Black', sans-serif" font-weight="900"`;

// balão de fala que estoura (pop) entre t0 e t1; ponta para baixo em direção a (px, py)
function balao(t, t0, t1, x, y, texto, px, py, tam = 54) {
  if (t < t0 || t > t1) return '';
  const k = Math.min(1, (t - t0) / 0.12) * Math.min(1, (t1 - t) / 0.1), e = 0.6 + 0.4 * k + (t - t0 < 0.2 ? 0.08 * Math.sin((t - t0) * 30) : 0);
  const w = texto.length * tam * 0.62 + 70, h = tam + 56;
  return `<g transform="translate(${x},${y}) scale(${r1(e * 100) / 100})" opacity="${r1(k * 10) / 10}">
    <path d="M${-w / 2},${-h / 2} h${w} a28,28 0 0 1 28,28 v${h - 56} a28,28 0 0 1 -28,28 H${r1((px - x) * 0.3 + 26)} L${r1(px - x)},${r1(py - y)} L${r1((px - x) * 0.3 - 20)},${h / 2} H${-w / 2} a28,28 0 0 1 -28,-28 v${-(h - 56)} a28,28 0 0 1 28,-28 Z" fill="#fffaf0" stroke="#2a1629" stroke-width="8" stroke-linejoin="round"/>
    <text x="0" y="${r1(tam * 0.36)}" ${FONTE} font-size="${tam}" text-anchor="middle" fill="#2a1629">${texto}</text></g>`;
}

// estrelinha de brilho de 4 pontas
const estrela = (x, y, r, op = 1, cor = '#fff6c8') => r < 1 ? '' :
  `<g transform="translate(${r1(x)},${r1(y)})" opacity="${r1(op * 100) / 100}"><circle r="${r1(r * 0.9)}" fill="${cor}" opacity=".35" filter="url(#brilho)"/>` +
  `<path d="M0,${-r} Q${r * 0.14},${-r * 0.14} ${r},0 Q${r * 0.14},${r * 0.14} 0,${r} Q${-r * 0.14},${r * 0.14} ${-r},0 Q${-r * 0.14},${-r * 0.14} 0,${-r} Z" fill="${cor}"/></g>`;

// brilho que pisca entre t0 e t0+dur
function faisca(t, t0, x, y, r = 60, dur = 0.7) {
  const p = (t - t0) / dur; if (p < 0 || p > 1) return '';
  const s = Math.sin(p * Math.PI);
  return estrela(x, y, r * s, 1) + estrela(x + r * 1.1, y - r * 0.7, r * 0.45 * s, 0.9) + estrela(x - r * 0.9, y + r * 0.5, r * 0.35 * s, 0.8);
}

// nota de dinheiro caindo
const nota = (x, y, ang) => `<g transform="translate(${r1(x)},${r1(y)}) rotate(${r1(ang)})"><rect x="-46" y="-24" width="92" height="48" rx="6" fill="#7cc37a" stroke="#3d7a3a" stroke-width="4"/><circle r="14" fill="none" stroke="#3d7a3a" stroke-width="4"/><text x="0" y="8" ${FONTE} font-size="22" text-anchor="middle" fill="#3d7a3a">$</text></g>`;
const chuvaDeNotas = (t, n = 9) => Array.from({ length: n }, (_, i) => {
  const x = (i * 131 + 60) % 1080, y = ((t * 260 + i * 220) % 1500) - 120;
  return nota(x + Math.sin(t * 2 + i) * 30, y, Math.sin(t * 3 + i * 1.7) * 35);
}).join('');

const saco = (x, y, e = 1) => `<g transform="translate(${x},${y}) scale(${e})"><path d="M-80,0 Q-100,-110 -30,-150 L-44,-176 L44,-176 L30,-150 Q100,-110 80,0 Z" fill="#d9b072" stroke="#2a1629" stroke-width="7" stroke-linejoin="round"/>` +
  `<path d="M-36,-150 Q0,-138 36,-150" stroke="#2a1629" stroke-width="7" fill="none"/><text x="0" y="-44" ${FONTE} font-size="76" text-anchor="middle" fill="#3d7a3a">$</text></g>`;

const coracao = (x, y, e = 1, op = 1) => `<g transform="translate(${r1(x)},${r1(y)}) scale(${r1(e * 100) / 100})" opacity="${r1(op * 100) / 100}"><path d="M0,30 C-60,-10 -50,-60 -20,-60 C-6,-60 0,-48 0,-40 C0,-48 6,-60 20,-60 C50,-60 60,-10 0,30 Z" fill="#f0507a" stroke="#2a1629" stroke-width="6" stroke-linejoin="round"/><ellipse cx="-22" cy="-38" rx="9" ry="6" fill="#fff" opacity=".7"/></g>`;

// bandeirinhas de festa
function bandeirinhas(y, cores = ['#e8501a', '#f2c230', '#36bfc3', '#f06a9a', '#7cc84a', '#7b5bd6'], amp = 50) {
  let s = `<path d="M-40,${y} Q540,${y + amp} 1120,${y}" fill="none" stroke="#4a4048" stroke-width="3"/>`;
  for (let i = 0; i < 14; i++) {
    const x = -20 + i * 82, yy = y + amp * 0.5 * (1 - Math.pow((x - 540) / 580, 2)) + 2;
    s += `<path d="M${x - 26},${r1(yy)} L${x + 26},${r1(yy)} L${x},${r1(yy + 58)} Z" fill="${cores[i % cores.length]}"/>`;
  }
  return s;
}

const coqueiro = (x, y, e = 1, cor = '#4fae5a') => `<g transform="translate(${x},${y}) scale(${e})"><path d="M-10,0 Q10,-200 -20,-420 L4,-420 Q36,-200 14,0 Z" fill="#9a6a44"/>` +
  [-150, -100, -40, 30, 90, 140].map((a) => `<path d="M-8,-420 q${r1(Math.cos(a * Math.PI / 180) * 120)},${r1(-60 + Math.abs(a) * 0.5)} ${r1(Math.cos(a * Math.PI / 180) * 220)},${r1(40 + Math.abs(a) * 0.4)} q${r1(-Math.cos(a * Math.PI / 180) * 90)},-50 ${r1(-Math.cos(a * Math.PI / 180) * 220)},${r1(-40 - Math.abs(a) * 0.4)} Z" fill="${cor}"/>`).join('') + '</g>';

// ---------------- cenários novos ----------------
// praça da cidade: igreja, coreto, coqueiros, bandeirinhas e calçadão de ondas
function praca(t) {
  const ondas = `<pattern id="calcadao" width="240" height="120" patternUnits="userSpaceOnUse"><rect width="240" height="120" fill="#f3ede0"/><path d="M0,60 Q60,10 120,60 T240,60 L240,90 Q180,40 120,90 T0,90 Z" fill="#3a3340"/></pattern>`;
  return `<defs>${ondas}<linearGradient id="ceuPraca" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fb8ea"/><stop offset=".7" stop-color="#d4f0fb"/><stop offset="1" stop-color="#fff"/></linearGradient></defs>
  <rect width="${W}" height="1500" fill="url(#ceuPraca)"/>
  ${C.nuvem(180 + t * 8, 260, 0.9)}${C.nuvem(820 - t * 6, 180, 0.7)}
  <g filter="url(#desfoque1)">
    <path d="M0,1180 Q300,1050 600,1150 T1080,1100 V1500 H0 Z" fill="#9bd98a"/>
    <rect x="640" y="620" width="300" height="620" fill="#fbf7ee"/><rect x="600" y="560" width="110" height="680" fill="#fbf7ee"/><rect x="870" y="560" width="110" height="680" fill="#fbf7ee"/>
    <path d="M600,560 Q655,470 710,560 Z" fill="#4f8fd0"/><path d="M870,560 Q925,470 980,560 Z" fill="#4f8fd0"/>
    <path d="M640,620 L790,520 L940,620 Z" fill="#fbf7ee"/><circle cx="790" cy="640" r="40" fill="#f2f0ea" stroke="#9a9488" stroke-width="5"/><path d="M790,615 V640 H808" stroke="#5a5048" stroke-width="5" fill="none"/>
    <path d="M750,1240 V1010 Q790,960 830,1010 V1240 Z" fill="#8a5a3a"/>
    <rect x="630" y="660" width="36" height="70" rx="18" fill="#5a7aa0"/><rect x="915" y="660" width="36" height="70" rx="18" fill="#5a7aa0"/>
    <rect x="785" y="440" width="10" height="70" fill="#e8b030"/><rect x="768" y="460" width="44" height="10" fill="#e8b030"/>
    <path d="M70,1260 V960 H430 V1260" fill="none" stroke="#f3ede0" stroke-width="18"/><path d="M40,980 L250,820 L460,980 Z" fill="#e8743b"/><rect x="40" y="980" width="420" height="30" fill="#f3ede0"/>
    <rect x="60" y="1180" width="380" height="80" fill="#e8d8b8"/>
  </g>
  ${coqueiro(520, 1300, 0.9)}${coqueiro(1040, 1320, 1.05, '#3f9e52')}
  ${bandeirinhas(380)}${bandeirinhas(560, undefined, 40)}
  <rect y="1450" width="${W}" height="${H - 1450}" fill="url(#calcadao)"/>
  <rect y="1450" width="${W}" height="${H - 1450}" fill="#fff" opacity=".12"/>`;
}

// fachada de casa com porta aberta, janela com flores e número
function fachada(t) {
  return `<defs><linearGradient id="paredeRosa" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6b3c8"/><stop offset="1" stop-color="#ec98b2"/></linearGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#paredeRosa)"/>
  <rect x="0" y="1760" width="${W}" height="160" fill="#c9bba4"/><rect x="0" y="1752" width="${W}" height="16" fill="#e9dfcb"/>
  <rect x="250" y="760" width="580" height="1000" fill="#f8f2e6"/>
  <rect x="290" y="800" width="500" height="960" fill="#2c2238"/>
  <rect x="290" y="800" width="500" height="960" fill="#3a2a48" opacity=".7"/>
  <path d="M790,800 L930,760 L930,1800 L790,1760 Z" fill="#3fae8a"/><path d="M820,900 h80 v300 h-80 Z M820,1300 h80 v300 h-80 Z" fill="#359a7a"/><circle cx="815" cy="1300" r="12" fill="#e8b030"/>
  <rect x="420" y="1000" width="120" height="90" fill="#46365a"/>
  <rect x="40" y="200" width="250" height="400" fill="#f8f2e6"/><rect x="62" y="222" width="206" height="356" fill="#4a7ab8"/>
  <path d="M62,222 h206 v356 h-206 Z" fill="none" stroke="#3a62a0" stroke-width="10"/>${Array.from({ length: 8 }, (_, i) => `<rect x="62" y="${236 + i * 44}" width="206" height="10" fill="#3a62a0"/>`).join('')}
  <rect x="790" y="200" width="250" height="400" fill="#f8f2e6"/><rect x="812" y="222" width="206" height="356" fill="#4a7ab8"/>${Array.from({ length: 8 }, (_, i) => `<rect x="812" y="${236 + i * 44}" width="206" height="10" fill="#3a62a0"/>`).join('')}
  <rect x="20" y="600" width="290" height="60" fill="#b8643a"/>${[60, 120, 180, 240].map((x, i) => `<circle cx="${x}" cy="592" r="26" fill="${i % 2 ? '#e8402e' : '#f06a9a'}"/><circle cx="${x}" cy="592" r="9" fill="#f2c230"/>`).join('')}
  <rect x="770" y="600" width="290" height="60" fill="#b8643a"/>${[810, 870, 930, 990].map((x, i) => `<circle cx="${x}" cy="592" r="26" fill="${i % 2 ? '#f2c230' : '#e8402e'}"/><circle cx="${x}" cy="592" r="9" fill="#fff4c0"/>`).join('')}
  <rect x="140" y="900" width="80" height="80" rx="6" fill="#f8f2e6"/><text x="180" y="958" ${FONTE} font-size="52" text-anchor="middle" fill="#3a62a0">12</text>
  <path d="M60,1760 q40,-200 120,-240 q-10,120 -40,240 Z M150,1760 q60,-160 130,-170 q-40,100 -70,170 Z" fill="#4fae5a"/><rect x="40" y="1680" width="190" height="90" rx="10" fill="#c46a3a"/>
  ${C.raiosDeLuz(900, 100, -30, 3, '#fff6d6', 0.18)}`;
}

// barbearia: fachada verde-água, letreiro, vitrine com cadeira e espelho, poste listrado girando
function barbearia(t) {
  const listra = (t * 120) % 80;
  return `<defs><pattern id="poste" width="80" height="80" patternUnits="userSpaceOnUse" patternTransform="rotate(-35) translate(0,${r1(listra)})"><rect width="80" height="80" fill="#fff"/><rect width="80" height="26" fill="#d8452f"/><rect y="40" width="80" height="14" fill="#3a62a0"/></pattern>
    <linearGradient id="ceuBarb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6cc0ec"/><stop offset="1" stop-color="#e6f6fc"/></linearGradient></defs>
  <rect width="${W}" height="400" fill="url(#ceuBarb)"/>
  <rect x="0" y="260" width="${W}" height="1500" fill="#5fbfa8"/><rect x="0" y="260" width="${W}" height="30" fill="#4aa890"/>
  <rect x="150" y="360" width="780" height="170" rx="16" fill="#d8452f"/><rect x="170" y="380" width="740" height="130" rx="10" fill="none" stroke="#f6e8c8" stroke-width="6"/>
  <text x="540" y="478" ${FONTE} font-size="92" text-anchor="middle" fill="#f6e8c8" letter-spacing="6">BARBEARIA</text>
  <rect x="180" y="600" width="720" height="760" fill="#f3ede0"/><rect x="210" y="630" width="660" height="700" fill="#5e7f9a"/>
  <rect x="210" y="630" width="660" height="700" fill="#cfe6f2" opacity=".55"/>
  <ellipse cx="540" cy="820" rx="150" ry="170" fill="#e9f3f8"/><ellipse cx="540" cy="820" rx="150" ry="170" fill="none" stroke="#c9a24a" stroke-width="14"/>
  <path d="M430,1060 h220 v120 h-220 Z" fill="#c83a2a"/><rect x="460" y="980" width="160" height="90" rx="20" fill="#c83a2a"/><rect x="530" y="1180" width="20" height="150" fill="#8a8478"/>
  <path d="M230,650 L420,650 L300,1300 L230,1300 Z" fill="#fff" opacity=".2"/>
  <rect x="60" y="560" width="70" height="560" rx="35" fill="url(#poste)" stroke="#d8d0c0" stroke-width="10"/><circle cx="95" cy="548" r="34" fill="#e9e2d4"/><circle cx="95" cy="1132" r="34" fill="#e9e2d4"/>
  <rect x="0" y="1560" width="${W}" height="360" fill="#cdbfa8"/><rect x="0" y="1552" width="${W}" height="16" fill="#e9dfcb"/>
  ${Array.from({ length: 6 }, (_, i) => `<rect x="${i * 200}" y="1568" width="6" height="360" fill="#b8a990"/>`).join('')}`;
}

// banheiro com azulejo azul, espelho, toalha e a balança no chão (a balança fica sob os pés do pai em x=470)
function banheiro(t, peso = '98', sy = 1610) {
  return `<defs><pattern id="azulBanho" width="110" height="110" patternUnits="userSpaceOnUse"><rect width="110" height="110" fill="#bfe3ef"/><rect width="110" height="110" fill="none" stroke="#e8f6fb" stroke-width="6"/></pattern>
    <pattern id="pisoXadrez" width="160" height="160" patternUnits="userSpaceOnUse"><rect width="160" height="160" fill="#f3ede0"/><rect width="80" height="80" fill="#4a6a8a"/><rect x="80" y="80" width="80" height="80" fill="#4a6a8a"/></pattern></defs>
  <rect width="${W}" height="${H}" fill="url(#azulBanho)"/>
  <rect y="1600" width="${W}" height="320" fill="url(#pisoXadrez)"/><rect y="1590" width="${W}" height="16" fill="#8fb8c8"/>
  <ellipse cx="830" cy="560" rx="170" ry="220" fill="#e9f6fb" stroke="#c9a24a" stroke-width="16"/><path d="M740,420 L800,380 L760,600 Z" fill="#fff" opacity=".6"/>
  <rect x="720" y="860" width="220" height="40" rx="18" fill="#f8f4ee"/><rect x="800" y="900" width="60" height="700" fill="#f8f4ee"/>
  <rect x="40" y="420" width="280" height="14" rx="7" fill="#a8a29a"/><path d="M70,428 h220 v420 q-110,30 -220,0 Z" fill="#f2c230"/><path d="M70,520 h220 v30 h-220 Z" fill="#e8743b"/>
  <rect x="80" y="160" width="60" height="140" rx="20" fill="#7fd6c8"/><rect x="160" y="190" width="50" height="110" rx="18" fill="#f06a9a"/>
  <rect x="300" y="${sy - 10}" width="340" height="60" rx="24" fill="#e9e2d4" stroke="#2a1629" stroke-width="7"/>
  <rect x="408" y="${sy + 6}" width="124" height="34" rx="8" fill="#2a3a2a"/><text x="470" y="${sy + 34}" ${FONTE} font-size="30" text-anchor="middle" fill="#8af07a">${peso}</text>
  ${C.raiosDeLuz(300, 100, -30, 3, '#ffffff', 0.2)}`;
}

// quarto de hospital: parede clara, janela com persiana, monitor com batimento, soro, vaso de flores e a cabeceira da cama
function hospital(t, o = {}) {
  const bx = o.camaX ?? 540, ty = o.travY ?? 820;
  const pulso = Array.from({ length: 12 }, (_, i) => { const x = 100 + i * 20, f = ((t * 1.3 + i / 12) % 1); return `${x},${r1(630 - (f > 0.45 && f < 0.55 ? 60 : f > 0.55 && f < 0.6 ? -30 : 0))}`; }).join(' L');
  return `<defs><linearGradient id="paredeHosp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eaf5f2"/><stop offset="1" stop-color="#d7ebe6"/></linearGradient>
    <linearGradient id="ceuJan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd4f0"/><stop offset="1" stop-color="#f4fbff"/></linearGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#paredeHosp)"/>
  <rect y="1180" width="${W}" height="500" fill="#c6e2dc"/><rect y="1170" width="${W}" height="18" fill="#a9d0c8"/>
  <rect y="1680" width="${W}" height="240" fill="#e2ddd2"/>
  <rect x="690" y="130" width="340" height="520" fill="#f8f6f0"/><rect x="712" y="152" width="296" height="476" fill="url(#ceuJan)"/>
  ${C.nuvem(830, 330, 0.5)}${Array.from({ length: 6 }, (_, i) => `<rect x="712" y="${152 + i * 40}" width="296" height="16" fill="#f1efe8"/>`).join('')}
  <rect x="60" y="520" width="300" height="220" rx="18" fill="#5a6470"/><rect x="80" y="540" width="260" height="170" rx="10" fill="#1e2a2a"/>
  <path d="M${pulso}" fill="none" stroke="#6af07a" stroke-width="5" stroke-linejoin="round"/><text x="320" y="580" ${FONTE} font-size="26" text-anchor="end" fill="#6af07a">72</text>
  <rect x="200" y="740" width="20" height="440" fill="#9aa4aa"/>
  <rect x="960" y="380" width="14" height="1300" fill="#b8c0c4"/><path d="M920,380 h96" stroke="#b8c0c4" stroke-width="10"/>
  <rect x="930" y="400" width="70" height="120" rx="18" fill="#e9f6fb" stroke="#a8c4d0" stroke-width="5"/><rect x="938" y="450" width="54" height="62" rx="12" fill="#bfe3ef"/>
  <path d="M965,520 Q930,800 ${bx + 200},1240" fill="none" stroke="#c8dde4" stroke-width="5"/>
  <rect x="${bx - 360}" y="${ty - 200}" width="720" height="620" rx="40" fill="#9fb4c4"/><rect x="${bx - 330}" y="${ty - 170}" width="660" height="570" rx="30" fill="#b6c8d6"/>
  <ellipse cx="${bx}" cy="${ty + 20}" rx="260" ry="120" fill="#fbfaf6"/><ellipse cx="${bx}" cy="${ty + 50}" rx="235" ry="80" fill="#ece8e0"/>
  ${C.raiosDeLuz(860, 300, -36, 3, '#ffffff', 0.25)}`;
}
// cobertor da cama (na frente da pessoa deitada)
const cobertor = (y, x0 = 140, x1 = 940) => `<defs><pattern id="listraCob" width="80" height="80" patternUnits="userSpaceOnUse"><rect width="80" height="80" fill="#cfe3ef"/><rect x="0" width="22" height="80" fill="#b6d2e4"/></pattern></defs>
  <path d="M${x0 - 40},${y + 20} Q${(x0 + x1) / 2},${y - 30} ${x1 + 40},${y + 20} L${x1 + 60},${H + 20} L${x0 - 60},${H + 20} Z" fill="url(#listraCob)" stroke="#2a1629" stroke-width="7" stroke-linejoin="round"/>
  <path d="M${x0 - 30},${y + 40} Q${(x0 + x1) / 2},${y - 6} ${x1 + 30},${y + 40} L${x1 + 34},${y + 90} Q${(x0 + x1) / 2},${y + 46} ${x0 - 34},${y + 90} Z" fill="#fbfaf6" stroke="#2a1629" stroke-width="6" stroke-linejoin="round"/>`;

// mesinha com o porta-retrato do vô (o vô desenhado dentro da moldura)
function portaRetrato(t) {
  const vov = personagem(vovo, { expressao: 'sorriso', bracoE: 'baixo', bracoD: 'baixo', olhar: [0, 10] });
  return `<defs><clipPath id="foto"><rect x="330" y="470" width="420" height="560" rx="6"/></clipPath>
    <linearGradient id="fotoFundo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7d79a"/><stop offset="1" stop-color="#f0b880"/></linearGradient></defs>
  <rect x="0" y="1260" width="${W}" height="700" fill="#b8865a"/><rect x="0" y="1260" width="${W}" height="24" fill="#d8a878"/>
  <rect x="280" y="420" width="520" height="660" rx="14" fill="#c9a24a" stroke="#2a1629" stroke-width="8"/>
  <rect x="304" y="444" width="472" height="612" rx="8" fill="#e0b85a"/>
  <rect x="330" y="470" width="420" height="560" rx="6" fill="url(#fotoFundo)"/>
  <g clip-path="url(#foto)">${C.brilhoSol(540, 600, 260, '#fff4d8')}<g transform="translate(540,1610) scale(1.3)">${vov}</g></g>
  <rect x="330" y="470" width="420" height="560" rx="6" fill="#fff" opacity=".08"/><path d="M350,490 L470,490 L360,700 Z" fill="#fff" opacity=".18"/>
  <rect x="280" y="1080" width="520" height="190" fill="none"/>
  <path d="M850,1270 Q830,1120 880,1050 L960,1050 Q1010,1120 990,1270 Z" fill="#9fd4e8" opacity=".85" stroke="#2a1629" stroke-width="6"/>
  ${[[880, 820, '#f06a9a'], [960, 780, '#f2c230'], [920, 720, '#e8402e'], [1000, 860, '#f06a9a']].map(([x, y, c]) => `<path d="M920,1050 Q${(x + 920) / 2},${y + 120} ${x},${y}" stroke="#4e9a4a" stroke-width="7" fill="none"/><path d="${circuloOndulado(x, y, 36, 6)}" fill="${c}"/><circle cx="${x}" cy="${y}" r="12" fill="#f8e070"/>`).join('')}
  <rect x="80" y="1130" width="110" height="140" rx="10" fill="#e9f6fb" opacity=".7" stroke="#2a1629" stroke-width="5"/><rect x="88" y="1180" width="94" height="82" rx="6" fill="#bfe3ef"/>`;
}

// janela no fim da tarde (parede escura em volta, para o contraluz), com o potinho no parapeito
function janelaTarde(t) {
  return `${C.porDoSol(t)}
  <path d="M0,0 H${W} V${H} H0 Z M140,260 V1320 H940 V260 Z" fill="#5a3a5a" fill-rule="evenodd"/>
  <path d="M140,260 V1320 H940 V260 Z" fill="none" stroke="#f3e0c8" stroke-width="26"/><path d="M540,260 V1320" stroke="#f3e0c8" stroke-width="16"/>
  <rect x="80" y="1320" width="920" height="70" fill="#e8c8a0"/><rect x="80" y="1386" width="920" height="20" fill="#b88a6a"/>`;
}
const potinho = (x, y, e = 1, fio = 1, t = 0) => `<g transform="translate(${x},${y}) scale(${e})">
  <ellipse cx="0" cy="6" rx="150" ry="22" fill="#2a1a2a" opacity=".25"/>
  <path d="M-120,0 Q-136,-150 -110,-300 L110,-300 Q136,-150 120,0 Z" fill="#dff3fa" opacity=".55" stroke="#2a1629" stroke-width="8" stroke-linejoin="round"/>
  <path d="M6,-40 C10,-110 -40,-120 -26,-180 C-14,-224 40,-214 32,-176 C26,-150 2,-156 6,-176" fill="none" stroke="#2e1a14" stroke-width="7" stroke-linecap="round" pathLength="1" stroke-dasharray="${r1(fio * 100) / 100} 2"/>
  <path d="M-90,-270 Q-104,-150 -86,-40" stroke="#fff" stroke-width="16" fill="none" opacity=".7" stroke-linecap="round"/>
  <rect x="-122" y="-342" width="244" height="50" rx="12" fill="#e8402e" stroke="#2a1629" stroke-width="8"/>
  <path d="M-140,-330 L-120,-276 L-80,-300 L-40,-270 L0,-300 L40,-270 L80,-300 L120,-276 L140,-330 Z" fill="#fff" opacity=".9" stroke="#2a1629" stroke-width="6" stroke-linejoin="round"/>
  <rect x="-70" y="-150" width="140" height="70" rx="8" fill="#fbf2d8" stroke="#2a1629" stroke-width="5"/><text x="0" y="-102" ${FONTE} font-size="36" text-anchor="middle" fill="#c8402a">1ª</text>
  ${estrela(70, -240, 26 + 8 * Math.sin(t * 5), 0.9)}${estrela(-80, -60, 16 + 6 * Math.sin(t * 4 + 1), 0.8)}</g>`;

// bolo e travessa de farofa (em cima da mesa)
const bolo = (x, y) => `<ellipse cx="${x}" cy="${y + 6}" rx="150" ry="26" fill="#e9e2d4" stroke="#2a1629" stroke-width="6"/>
  <path d="M${x - 120},${y} V${y - 120} Q${x},${y - 160} ${x + 120},${y - 120} V${y} Q${x},${y + 30} ${x - 120},${y} Z" fill="#a8683c" stroke="#2a1629" stroke-width="7"/>
  <path d="M${x - 120},${y - 120} Q${x},${y - 160} ${x + 120},${y - 120} Q${x + 110},${y - 90} ${x + 90},${y - 100} Q${x + 70},${y - 70} ${x + 40},${y - 96} Q${x},${y - 70} ${x - 40},${y - 96} Q${x - 80},${y - 70} ${x - 90},${y - 100} Q${x - 110},${y - 86} ${x - 120},${y - 120} Z" fill="#f6e8d0" stroke="#2a1629" stroke-width="6"/>
  <path d="M${x + 40},${y - 132} L${x + 120},${y - 120} V${y} L${x + 40},${y + 14} Z" fill="#d8b890" stroke="#2a1629" stroke-width="6"/>`;
const farofa = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="120" ry="34" fill="#f2d27a" stroke="#2a1629" stroke-width="6"/>
  ${Array.from({ length: 14 }, (_, i) => `<circle cx="${r1(x - 90 + (i * 47) % 180)}" cy="${r1(y - 6 + ((i * 23) % 20) - 10)}" r="5" fill="#c89a40"/>`).join('')}
  <path d="M${x - 130},${y} Q${x},${y + 110} ${x + 130},${y} Z" fill="#e8743b" stroke="#2a1629" stroke-width="7" stroke-linejoin="round"/>`;

// ---------------- planos ----------------
// tempos (s) em que cada plano começa: cada um numa palavra de PALAVRAS.txt
const T = [0, 4.40, 7.76, 10.72, 13.44, 15.68, 17.68, 20.00, 22.64, 24.80, 27.44, 30.96, 34.48, 36.32, 38.88, 41.60, 44.72, 47.12, 50.64, 53.12, 56.16, 58.72, 62.35, TOTAL];
const D = (i) => +(T[i + 1] - T[i]).toFixed(2);

const cenas = [
  { // 1. Regra: o vizinho conta uma mentira e o rabo de cavalo cresce um palmo na hora
    dur: D(0),
    fundo: (t) => C.ruaCasinhas(t),
    frente: (t) => balao(t, 0.5, 2.0, 300, 330, 'Não fui eu!', 470, 520) + faisca(t, 2.9, 760, 1080, 70),
    camera: { de: { zoom: 1 }, para: { zoom: 1.08, y: 1000 } },
    atores: [{ ap: vizinho, semente: 2, keys: [
      { t: 0, x: 540, y: 1700, esc: 1.1, comp: 150, expressao: 'neutro' },
      { t: 0.45, expressao: 'sorriso', bracoE: 'cintura', bracoD: 'acenar', olhar: [10, 10] },
      { t: 2.9, comp: 420, trans: 0.3, expressao: 'surpreso', bracoD: 'cabeca', olhar: [16, 8], som: 'magic_sparkle_chime' },
      { t: 3.75, expressao: 'desconfiado', bracoE: 'baixo', cabecaAng: 5 },
    ] }],
    sons: [{ em: 0.5, som: 'pop', vol: -4 }],
  },
  { // 2. O prefeito atravessa a praça acenando, com o rabo de cavalo arrastando no chão
    dur: D(1),
    fundo: (t) => praca(t),
    camera: { de: { zoom: 1.12, x: 380, y: 1100 }, para: { zoom: 1.12, x: 700, y: 1100 }, ease: 'linear' },
    atores: [
      { ap: { ...ELENCO.menino, cabelo: { tipo: 'rabo', cor: '#33201a', comp: 500, lado: -1 } }, semente: 5, keys: [{ t: 0, x: 130, y: 1500, esc: 0.5, expressao: 'feliz', bracoE: 'alto', bracoD: 'alto' }] },
      { ap: { ...ELENCO.mae, cabelo: { tipo: 'tranças', cor: '#2a1712', comp: 380 } }, semente: 6, keys: [{ t: 0, x: 980, y: 1500, esc: 0.45, expressao: 'feliz', bracoE: 'acenar' }] },
      { ap: prefeito, semente: 3, correr: [0, D(1), 1.6], keys: [
        { t: 0, x: 140, y: 1760, esc: 1.05, expressao: 'sorriso', olhar: [10, 10] },
        { t: 0, trans: D(1), ease: 'linear', x: 880 },
        { t: 1.3, expressao: 'feliz' },
      ] },
    ],
    sons: [{ em: 0.2, som: 'crowd_clapping', vol: -8 }, { em: 1.6, som: 'vush', vol: -6 }],
  },
  { // 3. "Tô chegando": sai de casa com as tranças crescendo até a cintura
    dur: D(2),
    fundo: (t) => fachada(t),
    frente: (t) => balao(t, 0.15, 1.3, 420, 330, 'Tô chegando!', 520, 520, 50) + faisca(t, 1.0, 380, 1030, 60),
    camera: { de: { zoom: 1.04, y: 980 }, para: { zoom: 1.1, y: 1000 } },
    atores: [{ ap: chegando, semente: 4, keys: [
      { t: 0, x: 540, y: 1740, esc: 1.1, comp: 90, expressao: 'sorriso', bracoD: 'boca', olhar: [-8, 10] },
      { t: 1.0, comp: 560, trans: 0.35, expressao: 'surpreso', bracoD: 'baixo', olhar: [0, 22] },
      { t: 1.9, expressao: 'desconfiado', bracoE: 'abertos', bracoD: 'abertos' },
    ] }],
    sons: [{ em: 0.05, som: 'phone_notification', vol: -4 }, { em: 1.0, som: 'magic_sparkle_chime', vol: -5 }, { em: 2.0, som: 'pop', vol: -6 }],
  },
  { // 4. O barbeiro, o homem mais rico do bairro: chuva de dinheiro e fila de cabeludos
    dur: D(3),
    fundo: (t) => barbearia(t),
    frente: (t) => saco(870, 1780, 0.9) + saco(980, 1840, 0.7) + chuvaDeNotas(t),
    camera: { de: { zoom: 1 }, para: { zoom: 1.07, y: 1000 } },
    atores: [
      { ap: cliente1, semente: 7, keys: [{ t: 0, x: 120, y: 1590, esc: 0.62, expressao: 'sonolento' }] },
      { ap: cliente2, semente: 8, keys: [{ t: 0, x: 300, y: 1600, esc: 0.6, expressao: 'neutro', olhar: [12, 10] }] },
      { ap: barbeiro, semente: 2, keys: [
        { t: 0, x: 620, y: 1650, esc: 1.1, expressao: 'sorriso', bracoE: 'cintura', bracoD: 'cintura' },
        { t: 0.9, expressao: 'rindo', bracoE: 'alto', bracoD: 'alto', som: 'tcham' },
      ] },
    ],
  },
  { // 5. Menos eu: a Nina vem correndo do fim da rua até a câmera
    dur: D(4),
    fundo: (t) => C.ruaCasinhas(t + 5),
    camera: { de: { zoom: 1 }, para: { zoom: 1.05, y: 1000 } },
    atores: [{ ap: nina, semente: 3, correr: [0, 1.7, 3.2], keys: [
      { t: 0, x: 540, y: 780, esc: 0.1, expressao: 'feliz' },
      { t: 0, trans: 1.7, ease: 'entra', y: 1870, esc: 1 },
      { t: 1.75, expressao: 'sorriso', bracoE: 'abertos', bracoD: 'abertos', som: 'tum', somVol: -6 },
    ] }],
    sons: [{ em: 0.3, som: 'running_foot', vol: -6 }],
  },
  { // 6. Close: careca, brilhando, e orgulhosa de nunca ter mentido
    dur: D(5),
    fundo: (t) => C.ruaCasinhas(t + 8),
    desfocarFundo: 2,
    frente: (t) => faisca(t, 0.05, 440, 470, 70, 0.8),
    camera: { de: { zoom: 1 }, para: { zoom: 1.06, y: 920 } },
    atores: [{ ap: nina, semente: 5, keys: [
      { t: 0, x: 540, y: 2040, esc: 2.5, expressao: 'feliz', olhar: [0, 6] },
      { t: 0.8, expressao: 'sorriso', bracoE: 'cintura', bracoD: 'cintura', cabecaAng: -5 },
    ] }],
    sons: [{ em: 0.05, som: 'plim' }],
  },
  { // 7. A tia mostra o bolo; a Nina diz "tava seco"
    dur: D(6),
    fundo: (t) => C.cozinha(t),
    frente: () => C.mesaComToalha(1430, 60, 1100) + bolo(330, 1440),
    camera: { de: { zoom: 1.04 }, para: { zoom: 1.0 } },
    atores: [
      { ap: tia, semente: 2, keys: [
        { t: 0, x: 320, y: 1650, esc: 1.0, expressao: 'feliz', bracoE: 'abertos', bracoD: 'abertos', olhar: [14, 10] },
        { t: 1.6, expressao: 'surpreso', bracoE: 'baixo', bracoD: 'boca' },
        { t: 2.0, expressao: 'triste' },
      ] },
      { ap: nina, semente: 4, keys: [{ t: 0, x: 800, y: 1820, esc: 0.95, expressao: 'neutro', olhar: [-14, 10] }, { t: 1.4, expressao: 'desconfiado', olhar: [-14, 10] }] },
    ],
    sons: [{ em: 1.65, som: 'desce', vol: -4 }],
  },
  { // 8. O pai na balança comemora; a Nina aparece e desmente
    dur: D(7),
    fundo: (t) => banheiro(t),
    camera: { de: { zoom: 1.0 }, para: { zoom: 1.06, x: 560 } },
    atores: [
      { ap: pai, semente: 3, keys: [
        { t: 0, x: 470, y: 1625, esc: 1.0, expressao: 'sorriso', olhar: [0, 22], som: 'tic' },
        { t: 0.5, expressao: 'feliz', bracoE: 'alto', bracoD: 'alto', pulo: 30, trans: 0.15 },
        { t: 0.7, pulo: 0 },
        { t: 1.6, expressao: 'surpreso', bracoE: 'baixo', bracoD: 'baixo', olhar: [16, 10], gota: true },
      ] },
      { ap: nina, semente: 6, keys: [
        { t: 0, x: 1250, y: 1880, esc: 0.92, expressao: 'desconfiado' },
        { t: 1.4, x: 860, trans: 0.18, bracoE: 'cintura', bracoD: 'apontar', olhar: [-16, 10], som: 'vupt' },
      ] },
    ],
  },
  { // 9. Almoço de domingo: a farofa foge da Nina
    dur: D(8),
    fundo: (t) => C.cozinha(t + 3),
    frente: (t) => C.mesaComToalha(1440, -40, 1200) + farofa(540 + 330 * lim((t - 0.9) / 0.35), 1450),
    camera: { de: { zoom: 1.05 }, para: { zoom: 1.0 } },
    atores: [
      { ap: tia, semente: 3, keys: [{ t: 0, x: 210, y: 1640, esc: 0.98, expressao: 'desconfiado', olhar: [-16, 10], cabecaAng: -6 }] },
      { ap: pai, semente: 4, keys: [{ t: 0, x: 870, y: 1640, esc: 0.98, expressao: 'neutro', olhar: [-10, 14] }, { t: 0.9, expressao: 'desconfiado', bracoE: 'segurar', olhar: [16, 10] }] },
      { ap: nina, semente: 2, keys: [{ t: 0, x: 540, y: 1800, esc: 0.92, expressao: 'sorriso', bracoD: 'apontar', olhar: [10, 14] }, { t: 1.2, expressao: 'triste', bracoD: 'baixo', olhar: [16, 10] }] },
    ],
    sons: [{ em: 0.9, som: 'vush', vol: -5 }],
  },
  { // 10. Close: aqui, verdade não dá cabelo. Dá vergonha.
    dur: D(9),
    fundo: (t) => C.cozinha(t + 6),
    desfocarFundo: 2,
    camera: { de: { zoom: 1 }, para: { zoom: 1.07, y: 920 } },
    atores: [{ ap: nina, semente: 7, keys: [
      { t: 0, x: 540, y: 2040, esc: 2.5, expressao: 'neutro', olhar: [-10, 14] },
      { t: 1.85, expressao: 'triste', gota: true, cabecaAng: 6, bracoE: 'cabeca', som: 'pop', somVol: -6 },
    ] }],
  },
  { // 11. A vó internada: quarto branco, câmera se aproximando devagar
    dur: D(10),
    fundo: (t) => hospital(t, { travY: 790 }),
    frente: () => cobertor(1110),
    camera: { de: { zoom: 1 }, para: { zoom: 1.1, y: 900 } },
    atores: [{ ap: vo, semente: 2, keys: [{ t: 0, x: 540, y: 1510, esc: 1.0, expressao: 'sonolento', bracoE: 'segurar', bracoD: 'segurar', inclinacao: -3 }] }],
  },
  { // 12. Close da vó: "Nina, seu vô mandou lembrança?"
    dur: D(11),
    fundo: (t) => hospital(t + 3),
    desfocarFundo: 2,
    frente: () => cobertor(1560, 0, 1080),
    camera: { de: { zoom: 1 }, para: { zoom: 1.06, y: 900 } },
    atores: [{ ap: vo, semente: 4, keys: [
      { t: 0, x: 540, y: 1880, esc: 1.55, expressao: 'sonolento', olhar: [0, 14] },
      { t: 1.25, expressao: 'sorriso', olhar: [16, 8], cabecaAng: 5 },
    ] }],
  },
  { // 13. O porta-retrato do vô, que morreu faz dois anos
    dur: D(12),
    fundo: (t) => hospital(t + 6),
    desfocarFundo: 3,
    frente: (t) => portaRetrato(t),
    camera: { de: { zoom: 1 }, para: { zoom: 1.08, y: 860 } },
  },
  { // 14. Todo mundo olha para a Nina, esperando a verdade
    dur: D(13),
    fundo: (t) => hospital(t + 8, { camaX: 1300 }),
    camera: { de: { zoom: 1.08 }, para: { zoom: 1.0 } },
    atores: [
      { ap: tia, semente: 2, keys: [{ t: 0, x: 220, y: 1600, esc: 0.98, expressao: 'triste', olhar: [14, 16], bracoE: 'peito' }, { t: 0.5, expressao: 'desconfiado', olhar: [16, 14] }] },
      { ap: pai, semente: 5, keys: [{ t: 0, x: 540, y: 1610, esc: 1.0, expressao: 'neutro', olhar: [14, 16] }, { t: 0.7, expressao: 'triste', olhar: [16, 16], bracoD: 'cintura' }] },
      { ap: prefeitoParado, semente: 7, keys: [{ t: 0, x: 860, y: 1600, esc: 0.98, comp: 1500, expressao: 'surpreso', olhar: [0, 18] }, { t: 0.9, expressao: 'desconfiado', olhar: [-6, 18] }] },
    ],
  },
  { // 15. Close: a Nina abre a boca... e decide
    dur: D(14),
    fundo: (t) => hospital(t + 11),
    desfocarFundo: 2,
    camera: { de: { zoom: 1 }, para: { zoom: 1.09, y: 900 } },
    atores: [{ ap: nina, semente: 3, keys: [
      { t: 0, x: 540, y: 2040, esc: 2.5, expressao: 'triste', olhar: [-12, 12] },
      { t: 0.5, expressao: 'surpreso', olhar: [-6, 10] },
      { t: 1.55, expressao: 'sorriso', olhar: [-14, 10], cabecaAng: -5, bracoE: 'peito' },
    ] }],
  },
  { // 16. "Mandou um beijo": a Nina manda o beijo do vô para a vó
    dur: D(15),
    fundo: (t) => hospital(t + 14, { camaX: 320, travY: 830 }),
    frente: (t) => cobertor(1150, 40, 600) + (t > 0.55 && t < 2.0 ? coracao(760 - 380 * lim((t - 0.55) / 1.2), 900 - 120 * Math.sin(lim((t - 0.55) / 1.2) * Math.PI), 1.2, Math.min(1, (2.0 - t) / 0.3)) : ''),
    camera: { de: { zoom: 1.0 }, para: { zoom: 1.05, x: 520 } },
    atores: [
      { ap: vo, semente: 6, keys: [{ t: 0, x: 320, y: 1550, esc: 1.0, expressao: 'sonolento', olhar: [16, 10], inclinacao: -3 }, { t: 1.0, expressao: 'surpreso', olhar: [16, 10] }] },
      { ap: nina, semente: 8, keys: [
        { t: 0, x: 790, y: 1880, esc: 1.0, expressao: 'sorriso', olhar: [-16, 10] },
        { t: 0.3, bracoD: 'boca', expressao: 'neutro' },
        { t: 0.55, bracoD: 'acenar', expressao: 'feliz', som: 'kiss_smack' },
        { t: 1.4, bracoE: 'abertos', bracoD: 'abertos', expressao: 'feliz', cabecaAng: -4 },
      ] },
    ],
  },
  { // 17. Close: a vó sorri, sorriso inteiro
    dur: D(16),
    fundo: (t) => hospital(t + 17) + C.brilhoSol(540, 500, 520, '#fff2c8'),
    desfocarFundo: 2,
    frente: () => cobertor(1560, 0, 1080),
    camera: { de: { zoom: 1 }, para: { zoom: 1.08, y: 900 } },
    atores: [{ ap: vo, semente: 8, keys: [
      { t: 0, x: 540, y: 1880, esc: 1.55, expressao: 'triste', olhar: [12, 10] },
      { t: 0.4, expressao: 'sorriso', cabecaAng: -3 },
      { t: 1.05, expressao: 'rindo', cabecaAng: 4, som: 'crowd_aww,_tou', somVol: -10 },
    ] }],
  },
  { // 18. A tia chorou, o pai chorou, até o prefeito chorou
    dur: D(17),
    fundo: (t) => hospital(t + 20, { camaX: 1400 }),
    camera: { de: { zoom: 1.28, x: 300, y: 1000 }, para: { zoom: 1.28, x: 790, y: 1000 }, ease: 'suave' },
    atores: [
      { ap: tia, semente: 2, keys: [{ t: 0, x: 240, y: 1610, esc: 1.0, expressao: 'triste', lagrimas: 0 }, { t: 0.45, expressao: 'emocionado', lagrimas: 1, trans: 0.5, bracoE: 'boca' }] },
      { ap: pai, semente: 4, keys: [{ t: 0, x: 540, y: 1620, esc: 1.0, expressao: 'triste', lagrimas: 0 }, { t: 1.4, expressao: 'emocionado', lagrimas: 1, trans: 0.5, bracoD: 'peito' }] },
      { ap: prefeitoParado, semente: 6, keys: [{ t: 0, x: 850, y: 1610, esc: 1.0, comp: 1500, expressao: 'desconfiado', lagrimas: 0 }, { t: 2.9, expressao: 'emocionado', lagrimas: 1, trans: 0.4, bracoE: 'cabeca', inclinacao: 4 }] },
    ],
    sons: [{ em: 2.95, som: 'crowd_aww,_tou', vol: -8 }],
  },
  { // 19. Na cabeça da Nina nasce um fio. Um só.
    dur: D(18),
    fundo: (t) => hospital(t + 23) + C.brilhoSol(540, 400, 500, '#fff2c8'),
    desfocarFundo: 2,
    frente: (t) => faisca(t, 0.8, 560, 330, 80, 0.9),
    camera: { de: { zoom: 1.0, y: 900 }, para: { zoom: 1.2, y: 760 } },
    atores: [{ ap: nina, semente: 4, keys: [
      { t: 0, x: 540, y: 2040, esc: 2.5, expressao: 'neutro', olhar: [0, -4], fio: 0 },
      { t: 0.8, fio: 1, trans: 0.7, ease: 'suave', expressao: 'surpreso', olhar: [0, -18] },
      { t: 1.9, expressao: 'feliz', cabecaAng: -4, olhar: [0, -14] },
    ] }],
    sons: [{ em: 0.8, som: 'magic_sparkle_chime' }],
  },
  { // 20. O barbeiro oferece corte de graça; a Nina protege o fio e diz não
    dur: D(19),
    fundo: (t) => barbearia(t + 4),
    frente: (t) => balao(t, 0.25, 1.9, 420, 200, 'Corte grátis!', 330, 330, 50) + balao(t, 2.2, 3.1, 800, 700, 'Não!', 800, 1150, 64),
    camera: { de: { zoom: 1.02 }, para: { zoom: 1.08, y: 1000 } },
    atores: [
      { ap: barbeiro, semente: 3, keys: [
        { t: 0, x: 330, y: 1650, esc: 1.1, expressao: 'feliz', bracoD: 'apontar', olhar: [16, 12] },
        { t: 2.2, expressao: 'surpreso', bracoD: 'baixo' },
      ] },
      { ap: nina, semente: 5, keys: [
        { t: 0, x: 800, y: 1880, esc: 1.0, expressao: 'neutro', fio: 1, olhar: [-14, 10] },
        { t: 2.15, expressao: 'bravo', bracoE: 'cabeca', bracoD: 'cabeca', cabecaAng: 8, som: 'vupt' },
        { t: 2.45, cabecaAng: -8, trans: 0.12 },
        { t: 2.7, cabecaAng: 0, trans: 0.12 },
      ] },
    ],
    sons: [{ em: 0.3, som: 'tic', vol: -2 }],
  },
  { // 21. O fio guardado num potinho, na janela, no fim da tarde
    dur: D(20),
    fundo: (t) => janelaTarde(t),
    frente: (t) => `<rect x="-40" y="1700" width="1160" height="260" fill="#b8865a"/><rect x="-40" y="1690" width="1160" height="24" fill="#d8a878"/>` + potinho(320, 1720, 1.35, 1, t),
    camera: { de: { zoom: 1.0 }, para: { zoom: 1.08, x: 480, y: 980 } },
    atores: [{ ap: nina, semente: 2, keys: [{ t: 0, x: 760, y: 1800, esc: 1.9, expressao: 'sorriso', fio: 1, olhar: [-16, 14], bracoE: 'peito' }, { t: 1.3, expressao: 'emocionado', cabecaAng: -4 }] }],
    sons: [{ em: 0.3, som: 'plim', vol: -6 }],
  },
  { // 22. Pôr do sol no píer, contraluz: o fio valeu a careca inteira
    dur: D(21),
    fundo: (t) => C.porDoSol(t) + C.pier(1330),
    frente: (t) => estrela(540, 1330 - 560 * 0.95 - 128 * 0.95, 18 + 8 * Math.sin(t * 5), 0.9),
    camera: { de: { zoom: 1 }, para: { zoom: 1.08, y: 1000 } },
    atores: [{ ap: nina, semente: 6, keys: [
      { t: 0, x: 540, y: 1340, esc: 0.95, expressao: 'sorriso', fio: 1, bracoE: 'peito', olhar: [0, 6] },
      { t: 1.65, expressao: 'emocionado', inclinacao: -4, trans: 0.4 },
    ] }],
  },
  { // 23. Loop: de volta à rua do começo; a Nina vai embora e o vizinho para no mesmo lugar do primeiro plano
    dur: D(22),
    fundo: (t) => C.ruaCasinhas(t + 30),
    camera: { de: { zoom: 1.08, y: 1000 }, para: { zoom: 1, y: 960 } },
    atores: [
      { ap: nina, semente: 3, correr: [0, 1.6, 2.6], keys: [
        { t: 0, x: 760, y: 1880, esc: 0.9, fio: 1, expressao: 'feliz' },
        { t: 0, trans: 1.6, ease: 'sai', x: 560, y: 790, esc: 0.08 },
        { t: 1.62, y: 760, esc: 0.01, trans: 0.05 },
      ] },
      { ap: vizinho, semente: 2, correr: [0, 1.4, 2.2], keys: [
        { t: 0, x: -150, y: 1700, esc: 1.1, comp: 150, expressao: 'sorriso' },
        { t: 0, trans: 1.4, ease: 'sai', x: 540 },
        { t: 1.5, expressao: 'neutro' },
      ] },
    ],
    sons: [{ em: 0.2, som: 'running_foot', vol: -10 }],
  },
];

const soma = cenas.reduce((s, c) => s + c.dur, 0);
if (Math.abs(soma - TOTAL) > 0.05) throw new Error(`As durações somam ${soma}, mas o total é ${TOTAL}`);

export default { fps: 30, duracao: TOTAL, cenas, legendas: legendasDoProjeto(P) };
