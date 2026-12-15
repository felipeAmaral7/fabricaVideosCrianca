// personagem.mjs — personagem do estilo "cartoon 2D com contorno" (SVG).
//
//   personagem(aparencia, estado) → string SVG. Os pés ficam no (0,0); o personagem cresce para cima (y negativo).
//
// aparencia (fixa): tipo ('crianca' | 'adulto' | 'idoso'), pele, cabelo {tipo, cor}, roupa {cima, baixo, cores, estampa},
//   calcado, acessorios [], adesivo (borda creme por fora, como em "planeta-deve").
// estado (muda com o tempo): expressao, piscar (0-1), olhar [x,y], bracoE/bracoD (nome de pose ou {ombro, cotovelo, mao, frente}),
//   pernas [levantaE, levantaD], cabecaAng, inclinacao, gota.
import { CONTORNO, L, escurecer, clarear, idDe, n, tubo, forma, linha, pecaComSombra, circuloOndulado } from './base.mjs';

export { DEFS } from './base.mjs';

// proporções por tipo de corpo (cabeça sempre desenhada com raio 138 e depois escalada)
export const TIPOS = {
  crianca: { perna: 170, baixoH: 95, tronco: 186, r: 138, meia: 100, b1: 92, b2: 86, wb: 30, wp: 36 },
  adulto:  { perna: 320, baixoH: 110, tronco: 250, r: 120, meia: 110, b1: 132, b2: 118, wb: 30, wp: 36 },
  idoso:   { perna: 290, baixoH: 105, tronco: 235, r: 120, meia: 112, b1: 126, b2: 112, wb: 30, wp: 34 },
};

// poses de braço: ombro = ângulo a partir de "reto para baixo", positivo para fora; cotovelo = dobra extra
export const BRACOS = {
  baixo:      { ombro: 10, cotovelo: 4, mao: 'aberta' },
  solto:      { ombro: 16, cotovelo: 14, mao: 'aberta' },
  abertos:    { ombro: 62, cotovelo: 64, mao: 'aberta' },      // "sei lá" com as palmas para cima
  cintura:    { ombro: 42, cotovelo: -105, mao: 'punho' },     // mão na cintura
  apontar:    { ombro: 118, cotovelo: -8, mao: 'apontando' },
  acenar:     { ombro: 128, cotovelo: 40, mao: 'aberta' },
  cabeca:     { ombro: 150, cotovelo: 105, mao: 'aberta' },    // mão na cabeça (preocupado)
  peito:      { ombro: 14, cotovelo: -128, mao: 'aberta', frente: true }, // mão no peito
  boca:       { ombro: 18, cotovelo: -150, mao: 'aberta', frente: true }, // mão na boca
  correr:     { ombro: 34, cotovelo: -70, mao: 'punho' },
  segurar:    { ombro: 8, cotovelo: -82, mao: 'punho', frente: true },   // segurando algo na frente da barriga
  alto:       { ombro: 128, cotovelo: 30, mao: 'aberta' },     // braço para cima (comemorar, voar); mais reto que isso some atrás da cabeça
};

// expressões: pálpebra (0 aberto … 1 fechado), sobrancelha (altura e ângulo; ângulo + = brava), olhos, boca
export const EXPRESSOES = {
  neutro:      { palpebra: 0.18, sobY: 0, sobAng: 0, olhos: 'normal', boca: 'linha' },
  sorriso:     { palpebra: 0.12, sobY: -6, sobAng: -4, olhos: 'normal', boca: 'sorriso' },
  feliz:       { palpebra: 0.04, sobY: -12, sobAng: -6, olhos: 'normal', boca: 'aberta' },
  rindo:       { palpebra: 0, sobY: -14, sobAng: -6, olhos: 'fechados', boca: 'aberta' },
  desconfiado: { palpebra: 0.42, sobY: 8, sobAng: 10, olhos: 'normal', boca: 'torta', olhar: [12, 10] },
  surpreso:    { palpebra: 0, sobY: -26, sobAng: -4, olhos: 'normal', boca: 'o', pupila: 0.75 },
  bravo:       { palpebra: 0.3, sobY: 12, sobAng: 24, olhos: 'normal', boca: 'dentes' },
  triste:      { palpebra: 0.34, sobY: -4, sobAng: -20, olhos: 'normal', boca: 'triste', olhar: [0, 16] },
  grito:       { palpebra: 0, sobY: -8, sobAng: 16, olhos: 'apertados', boca: 'grito' },
  assustado:   { palpebra: 0, sobY: -24, sobAng: -14, olhos: 'normal', boca: 'dentes', pupila: 0.7 },
  sonolento:   { palpebra: 0.58, sobY: 4, sobAng: -2, olhos: 'normal', boca: 'linha' },
  emocionado:  { palpebra: 0, sobY: -10, sobAng: -16, olhos: 'fechados', boca: 'dentes' },
};

// ---------- mãos ----------
function mao(x, y, ang, tipo, cor, s) {
  const r = (a) => (a * Math.PI) / 180;
  const px = x + Math.cos(r(ang)) * 12, py = y + Math.sin(r(ang)) * 12;
  let dedos = '';
  if (tipo === 'aberta') {
    [-55 * s, -22 * s, 8 * s, 38 * s].forEach((da, i) => {
      const a = r(ang + da), len = i === 0 ? 24 : 34;
      dedos += `M${n(px + Math.cos(a) * 12)},${n(py + Math.sin(a) * 12)} L${n(px + Math.cos(a) * (12 + len))},${n(py + Math.sin(a) * (12 + len))} `;
    });
  } else if (tipo === 'apontando') {
    const a = r(ang);
    dedos = `M${n(px + Math.cos(a) * 10)},${n(py + Math.sin(a) * 10)} L${n(px + Math.cos(a) * 52)},${n(py + Math.sin(a) * 52)}`;
  }
  const rp = tipo === 'aberta' ? 20 : 22;
  return (dedos ? `<path d="${dedos}" fill="none" stroke="${CONTORNO}" stroke-width="18" stroke-linecap="round"/>` : '') +
    `<circle cx="${n(px)}" cy="${n(py)}" r="${rp + 5}" fill="${CONTORNO}"/>` +
    (dedos ? `<path d="${dedos}" fill="none" stroke="${cor}" stroke-width="8" stroke-linecap="round"/>` : '') +
    `<circle cx="${n(px)}" cy="${n(py)}" r="${rp}" fill="${cor}"/>`;
}

// braço: tubo curvo do ombro até a mão; devolve também onde fica a mão
function braco(T, yO, s, pose, pele, manga) {
  const p = typeof pose === 'string' ? BRACOS[pose] : pose;
  const ox = s * (T.meia - 10), oy = yO + 28;
  const a1 = (p.ombro * Math.PI) / 180, a2 = ((p.ombro + p.cotovelo) * Math.PI) / 180;
  const ex = ox + s * Math.sin(a1) * T.b1, ey = oy + Math.cos(a1) * T.b1;
  const hx = ex + s * Math.sin(a2) * T.b2, hy = ey + Math.cos(a2) * T.b2;
  const ang = (Math.atan2(hy - ey, hx - ex) * 180) / Math.PI;
  const d = `M${n(ox)},${n(oy)} Q${n(ex)},${n(ey)} ${n(hx)},${n(hy)}`;
  const corBraco = manga === 'longa' ? null : pele;
  let svg = tubo(d, corBraco || pele, T.wb);
  return { svg, maoSvg: mao(hx, hy, ang, p.mao || 'aberta', pele, s), frente: !!p.frente, ox, oy, ex, ey };
}

// ---------- rosto (coordenadas da cabeça: centro (0,0), raio 138) ----------
function olho(x, y, { palpebra, olhar, lado, pupila = 1, pele }) {
  const rx = 42, ry = 54;
  const topo = y - ry + Math.min(1, palpebra) * ry * 2.05;
  const [ox, oy] = olhar;
  const clip = idDe(`olho${x},${y}`);
  const A = [x - lado * (rx - 8), topo + 16], B = [x + lado * (rx + 14), topo + 6], C = [x - lado * 6, topo - 22];
  const [E, D] = A[0] < B[0] ? [A, B] : [B, A];
  const capa = `M${x - rx - 30},${y - ry - 30} L${x + rx + 30},${y - ry - 30} L${x + rx + 30},${n(D[1])} L${n(D[0])},${n(D[1])} Q${n(C[0])},${n(C[1])} ${n(E[0])},${n(E[1])} L${x - rx - 30},${n(E[1])} Z`;
  const ri = 30, rp = 15 * pupila;
  return `<clipPath id="${clip}"><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/></clipPath>` +
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#f6efe4"/>` +
    `<g clip-path="url(#${clip})">` +
      `<circle cx="${n(x + ox)}" cy="${n(y + oy + 6)}" r="${ri}" fill="url(#iris)" stroke="${CONTORNO}" stroke-width="3"/>` +
      `<circle cx="${n(x + ox)}" cy="${n(y + oy + 8)}" r="${n(rp)}" fill="${CONTORNO}"/>` +
      `<circle cx="${n(x + ox - 9)}" cy="${n(y + oy - 2)}" r="9" fill="#fff"/><circle cx="${n(x + ox + 10)}" cy="${n(y + oy + 18)}" r="4" fill="#fff"/>` +
      `<path d="${capa}" fill="${pele}"/>` +
    `</g>` +
    linha(`M${x - rx + 2},${y + 8} Q${x - rx + 6},${y + ry + 2} ${x},${y + ry} Q${x + rx - 6},${y + ry + 2} ${x + rx - 2},${y + 8}`, 4.5) +
    linha(`M${n(A[0])},${n(A[1])} Q${n(C[0])},${n(C[1])} ${n(B[0])},${n(B[1])}`, 9) +
    linha(`M${n(x + lado * (rx + 10))},${n(topo + 4)} q${lado * 12},-4 ${lado * 16},-16`, 6);
}

const olhoFechado = (x, y, lado) => linha(`M${x - 40},${y + 14} Q${x},${y - 26} ${x + 40},${y + 14}`, 9) +
  linha(`M${x + lado * 38},${y + 10} q${lado * 12},-2 ${lado * 18},-14`, 6);
const olhoApertado = (x, y, lado) => linha(`M${x - lado * 34},${y - 26} L${x + lado * 22},${y + 2} L${x - lado * 34},${y + 28}`, 9);

// sobrancelha: s = -1 (esquerda da tela) ou 1; ang + = ponta de dentro para baixo (bravo)
const sobrancelha = (x, y, s, ang, cor) =>
  `<path transform="translate(${x},${y}) rotate(${-s * ang})" d="M${-36 * s},8 Q${-8 * s},-20 ${40 * s},2 Q${-4 * s},-4 ${-36 * s},8 Z" fill="${cor}" stroke="${cor}" stroke-width="9" stroke-linejoin="round"/>`;

function boca(tipo) {
  switch (tipo) {
    case 'sorriso': return linha('M-28,98 Q0,128 28,98', 5.5);
    case 'aberta': return `<path d="M-30,101 Q0,107 30,101 Q24,139 0,141 Q-24,139 -30,101 Z" fill="#5a1e2a" stroke="${CONTORNO}" stroke-width="5" stroke-linejoin="round"/>` +
      `<path d="M-26,103 Q0,108 26,103 L22,113 Q0,116 -22,113 Z" fill="#fff"/><ellipse cx="2" cy="133" rx="13" ry="6" fill="#e06a7a"/>`;
    case 'grito': return `<path d="M-44,88 Q0,80 44,88 Q38,156 0,158 Q-38,156 -44,88 Z" fill="#5a1e2a" stroke="${CONTORNO}" stroke-width="6" stroke-linejoin="round"/>` +
      `<path d="M-38,90 Q0,84 38,90 L34,104 Q0,99 -34,104 Z" fill="#fff"/><ellipse cx="0" cy="144" rx="22" ry="10" fill="#e06a7a"/>`;
    case 'o': return `<ellipse cx="0" cy="112" rx="13" ry="17" fill="#5a1e2a" stroke="${CONTORNO}" stroke-width="5"/>`;
    case 'triste': return linha('M-22,118 Q0,100 22,118', 5);
    case 'torta': return linha('M-16,110 L16,104', 5);
    case 'dentes': return `<rect x="-30" y="96" width="60" height="26" rx="10" fill="#fff" stroke="${CONTORNO}" stroke-width="5"/>` + linha('M-26,109 L26,109', 3) + linha('M-10,98 L-10,120 M10,98 L10,120', 2.5);
    default: return linha('M-18,106 Q0,114 18,106', 5);
  }
}

function orelha(x, y, cor, lado) {
  return `<path d="M${x},${y - 26} q${lado * 34},-6 ${lado * 30},28 q${-lado * 4},26 ${-lado * 30},24" fill="${cor}" stroke="${CONTORNO}" stroke-width="${L}" stroke-linejoin="round"/>` +
    linha(`M${x + lado * 6},${y - 10} q${lado * 14},2 ${lado * 10},16`, 4);
}

// ---------- cabelos: devolvem { atras, frente } em coordenadas da cabeça ----------
function cabelo(c, est = {}) {
  const cor = c.cor || '#33201a', brilhoCor = clarear(cor, 0.35);
  const brilho = `<path d="M-118,-70 Q-40,-150 60,-138" fill="none" stroke="${brilhoCor}" stroke-width="5" stroke-linecap="round" opacity=".6"/>`;
  const cachinhos = (y = -88) => Array.from({ length: 5 }, (_, i) => {
    const x = -80 + i * 40, yy = y - Math.sin((i / 4) * Math.PI) * 14;
    return `<path d="M${x - 7},${n(yy)} a7,7 0 1 1 7,7" fill="none" stroke="${brilhoCor}" stroke-width="4" stroke-linecap="round" opacity=".7"/>`;
  }).join('');
  // touca: cobre o topo da cabeça até a testa
  const touca = (testa = -70) => forma(`M-144,14 Q-150,-120 -40,-146 Q60,-162 132,-96 Q154,-50 144,14 Q128,-30 100,${testa + 8} Q20,${testa - 22} -60,${testa} Q-118,${testa + 20} -144,14 Z`, cor);
  switch (c.tipo) {
    case 'crespo': { // curto e alto, borda de cachos
      const pts = [];
      for (let i = 0; i <= 11; i++) { const a = Math.PI * (1.08 + (0.84 * i) / 11), rr = 168 + (i % 2) * 6; pts.push([Math.cos(a) * rr, -30 + Math.sin(a) * rr * 0.95]); }
      let d = `M-138,-15 L${n(pts[0][0])},${n(pts[0][1])} `;
      for (let i = 1; i < pts.length; i++) d += `A30,30 0 0 1 ${n(pts[i][0])},${n(pts[i][1])} `;
      d += 'L138,-15 Q124,-101 0,-111 Q-124,-101 -138,-15 Z';
      return { atras: '', frente: forma(d, cor) + brilho + cachinhos(-112) };
    }
    case 'puffs': // dois coques fofos no alto + touca com cachinhos na franja
      return { atras: forma(circuloOndulado(-128, -150, 84, 11), cor) + forma(circuloOndulado(128, -150, 84, 11), cor), frente: touca() + brilho + cachinhos() };
    case 'coque':
      return { atras: forma(circuloOndulado(0, -196, 70, 10), cor) + linha('M-40,-150 Q0,-130 40,-150', 4, brilhoCor), frente: touca() + brilho };
    case 'grisalho': { // senhora: coque branco-lilás com ondas
      const g = c.cor || '#ece6f2';
      const t = forma(`M-146,20 Q-156,-120 -40,-150 Q60,-166 136,-100 Q160,-50 146,20 Q140,-40 90,-72 Q20,-92 -50,-74 Q-120,-50 -146,20 Z`, g);
      const ondas = linha('M-110,-60 q20,-30 50,-30 M-30,-110 q30,-20 60,-10 M60,-80 q30,0 50,30', 4, '#b9a8cc');
      return { atras: forma(circuloOndulado(0, -186, 64, 10), g) + linha('M-30,-200 q30,-20 60,0', 4, '#b9a8cc'), frente: t + ondas };
    }
    case 'liso': // comprido, cai atrás dos ombros
      return { atras: forma('M-150,-40 Q-176,120 -150,250 L150,250 Q176,120 150,-40 Z', cor), frente: touca(-60) + brilho };
    case 'tranças': { // comprimento animável: est.comp (padrão 220, em unidades da cabeça)
      const Lt = Math.max(40, est.comp ?? c.comp ?? 220);
      const tr = (s) => {
        const x0 = s * 120, y0 = 40, x1 = s * 130, y1 = 40 + Lt, cx = s * 152, cy = 40 + Lt * 0.4;
        let gomos = '';
        for (let k = 1; k * 30 < Lt - 10; k++) {
          const p = (k * 30) / Lt, q = 1 - p;
          const bx = q * q * x0 + 2 * q * p * cx + p * p * x1, by = q * q * y0 + 2 * q * p * cy + p * p * y1;
          gomos += `M${n(bx - 14)},${n(by - 8)} Q${n(bx)},${n(by + 6)} ${n(bx + 14)},${n(by - 8)} `;
        }
        const ponta = c.corPonta || '#e8501a';
        return tubo(`M${x0},${y0} Q${cx},${n(cy)} ${x1},${n(y1)}`, cor, 34) + (gomos ? linha(gomos, 3.5, escurecer(cor, 0.35)) : '') +
          `<circle cx="${x1}" cy="${n(y1 + 4)}" r="12" fill="${ponta}" stroke="${CONTORNO}" stroke-width="5"/>`;
      };
      return { atras: tr(-1) + tr(1), frente: touca() + linha('M-140,-10 Q-60,-150 0,-150 M0,-150 L0,-80', 4, brilhoCor) };
    }
    case 'rabo': // rabo de cavalo: o comprimento (est.comp, px do corpo) é desenhado atrás do corpo por personagem()
      return { atras: forma(circuloOndulado((c.lado || 1) * 112, -104, 44, 8), cor), frente: touca() + brilho };
    case 'careca': { // est.fio (0 a 1): um único fio de cabelo nascendo no topo
      const f = Math.max(0, Math.min(1, est.fio || 0));
      const fio = f > 0.001 ? `<path d="M4,-134 C8,-170 -24,-178 -16,-204 C-8,-228 28,-222 22,-198 C18,-184 2,-188 6,-200" fill="none" stroke="${c.corFio || '#2e1a14'}" stroke-width="7" stroke-linecap="round" pathLength="1" stroke-dasharray="${n(f)} 2"/>` : '';
      return { atras: '', frente: linha('M-90,-110 q30,-20 60,-16', 5, 'rgba(255,255,255,.35)') + fio };
    }
    default: return { atras: '', frente: touca() + brilho };
  }
}

function acessorio(a, cores) {
  switch (a) {
    case 'oculos': return `<g fill="none" stroke="#3a2a2a" stroke-width="5"><circle cx="-58" cy="29" r="54"/><circle cx="58" cy="29" r="54"/><path d="M-6,22 Q0,14 6,22"/></g>`;
    case 'brincos': return `<circle cx="-146" cy="58" r="14" fill="none" stroke="#e8b020" stroke-width="7"/><circle cx="146" cy="58" r="14" fill="none" stroke="#e8b020" stroke-width="7"/>`;
    case 'lenco': { // lenço de bolinhas na cabeça com nó em cima
      const c = cores.lenco || '#d8452f', id = idDe('bol' + c);
      return `<pattern id="${id}" width="34" height="34" patternUnits="userSpaceOnUse"><rect width="34" height="34" fill="${c}"/><circle cx="9" cy="9" r="5" fill="#fff"/><circle cx="26" cy="26" r="5" fill="#fff"/></pattern>` +
        forma('M-150,-6 Q-160,-140 -40,-158 Q70,-170 140,-96 Q166,-50 150,-6 Q120,-74 0,-82 Q-120,-74 -150,-6 Z', `url(#${id})`) +
        forma(circuloOndulado(-30, -168, 34, 6), `url(#${id})`) + forma(circuloOndulado(30, -172, 30, 6), `url(#${id})`);
    }
    case 'bone': { const c = cores.bone || '#6b8fb8';
      return forma('M-142,-30 Q-140,-160 0,-168 Q140,-160 142,-30 Q0,-60 -142,-30 Z', c) + forma('M-60,-50 Q60,-70 180,-30 Q100,-8 -40,-24 Z', escurecer(c, 0.15)); }
    default: return '';
  }
}

// ---------- roupa ----------
const ESTAMPAS = {
  bolinhas: (c) => `<rect width="40" height="40" fill="${c}"/><circle cx="10" cy="10" r="5" fill="#fff" opacity=".85"/><circle cx="30" cy="30" r="5" fill="#fff" opacity=".85"/>`,
  flores: (c) => `<rect width="60" height="60" fill="${c}"/><g fill="#fff" opacity=".9"><circle cx="15" cy="15" r="5"/><circle cx="23" cy="15" r="5"/><circle cx="19" cy="9" r="5"/><circle cx="19" cy="21" r="5"/></g><circle cx="19" cy="15" r="3.5" fill="#f2c230"/><g fill="#fff" opacity=".9"><circle cx="45" cy="45" r="4"/><circle cx="51" cy="45" r="4"/><circle cx="48" cy="40" r="4"/><circle cx="48" cy="50" r="4"/></g>`,
  listras: (c) => `<rect width="40" height="40" fill="${c}"/><rect y="24" width="40" height="12" fill="#fff" opacity=".8"/>`,
};
function corOuEstampa(cor, estampa) {
  if (!estampa || !ESTAMPAS[estampa]) return { fill: cor, def: '' };
  const id = idDe(estampa + cor);
  const t = estampa === 'flores' ? 60 : 40;
  return { fill: `url(#${id})`, def: `<pattern id="${id}" width="${t}" height="${t}" patternUnits="userSpaceOnUse">${ESTAMPAS[estampa](cor)}</pattern>` };
}

function calcado(x, tipo, cor, s, lev) {
  const y = -lev;
  if (tipo === 'tenis') return forma(`M${x - 34},${y} Q${x - 36},${y - 30} ${x},${y - 30} Q${x + 36},${y - 30} ${x + 38},${y} Z`, cor || '#f4f1ec', 6) + linha(`M${x - 30},${y - 8} L${x + 34},${y - 8}`, 3, '#c9c3ba');
  if (tipo === 'sapato') return forma(`M${x - 30},${y} Q${x - 30},${y - 26} ${x},${y - 26} Q${x + 34},${y - 26} ${x + 40},${y} Z`, cor || '#4a2e22', 6);
  // chinelo de dedo
  return `<ellipse cx="${x + s * 6}" cy="${y - 4}" rx="40" ry="13" fill="${cor}" stroke="${CONTORNO}" stroke-width="6"/>` +
    `<ellipse cx="${x + s * 6}" cy="${y - 8}" rx="30" ry="7" fill="${clarear(cor, 0.35)}"/>` +
    tubo(`M${x - 18},${y - 8} L${x + s * 4},${y - 22} L${x + 22},${y - 8}`, cor, 6, 3.5);
}

const ROSTO = 'M-136,0 A136,140 0 0 1 136,0 Q138,105 0,139 Q-138,105 -136,0 Z';

// ---------- personagem completo ----------
export function personagem(ap, est = {}) {
  const T = TIPOS[ap.tipo || 'crianca'];
  const pele = ap.pele || '#ba7a47', sombraPele = escurecer(pele, 0.16);
  const r = ap.roupa || {};
  const cores = { cima: '#2fae8f', baixo: '#e8b04a', calcado: '#3b7be0', ...(r.cores || {}) };
  const E = { ...EXPRESSOES.neutro, ...(EXPRESSOES[est.expressao] || {}) };
  const palpebra = Math.max(E.palpebra, est.piscar || 0);
  const olhar = est.olhar || E.olhar || [0, 10];
  const [levE, levD] = est.pernas || [0, 0];

  const yQ = -T.perna, yC = yQ - T.baixoH, yO = yC - T.tronco;
  const cab = { y: yO - 0.92 * T.r, k: T.r / 138 };
  const curva = ap.tipo === 'idoso' ? 14 : 0;

  // pernas e calçados (calça: pernas na cor da calça)
  const corPerna = r.baixo === 'calca' ? cores.baixo : pele;
  const pernas = [-1, 1].map((s) => {
    const lev = s < 0 ? levE : levD, hx = s * 44, fx = s * 46;
    const joelho = `${n(hx + s * 10 + (lev > 0 ? s * lev * 0.4 : 0))},${n((yQ - lev) / 2 - lev * 0.3)}`;
    return tubo(`M${hx},${yQ + 10} Q${joelho} ${fx},${-14 - lev}`, corPerna, r.baixo === 'calca' ? 44 : T.wp) + calcado(fx, ap.calcado || 'chinelo', cores.calcado, s, lev);
  }).join('');

  // parte de baixo
  let baixo = '';
  const largQ = T.meia + 8;
  if (r.baixo === 'saia') baixo = pecaComSombra(`M${-T.meia + 6},${yC - 6} L${-largQ - 26},${yQ + 40} Q0,${yQ + 56} ${largQ + 26},${yQ + 40} L${T.meia - 6},${yC - 6} Z`, cores.baixo, `M40,${yC - 20} L160,${yC - 20} L160,${yQ + 80} L60,${yQ + 80} Z`);
  else if (r.baixo === 'calca') baixo = pecaComSombra(`M${-T.meia + 2},${yC - 6} L${-largQ},${yQ + 20} L${-4},${yQ + 20} L0,${yQ - 20} L4,${yQ + 20} L${largQ},${yQ + 20} L${T.meia - 2},${yC - 6} Z`, cores.baixo, `M60,${yC - 10} L160,${yC - 10} L160,${yQ + 40} L66,${yQ + 40} Z`);
  else if (r.baixo !== 'nada') baixo = pecaComSombra(`M${-T.meia + 2},${yC - 6} L${-largQ},${yQ} L-8,${yQ} L0,${yQ - 36} L8,${yQ} L${largQ},${yQ} L${T.meia - 2},${yC - 6} Z`, cores.baixo, `M120,${yC - 10} L60,${yC - 10} L70,${yQ + 10} L120,${yQ + 10} Z`);

  // parte de cima
  const est1 = corOuEstampa(cores.cima, r.estampa);
  const tronco = r.cima === 'vestido'
    ? `M${-T.meia + 2},${yO} Q${-T.meia - 14},${yC - 60} ${-largQ - 36},${yQ + 70} Q0,${yQ + 88} ${largQ + 36},${yQ + 70} Q${T.meia + 14},${yC - 60} ${T.meia - 2},${yO} Q0,${yO - 26} ${-T.meia + 2},${yO} Z`
    : `M${-T.meia + 2},${yO} Q${-T.meia - 12},${yO + T.tronco * 0.5} ${-T.meia - 8},${yC} L${T.meia + 8},${yC} Q${T.meia + 12},${yO + T.tronco * 0.5} ${T.meia - 2},${yO} Q0,${yO - 26} ${-T.meia + 2},${yO} Z`;
  const sombraTronco = `M${T.meia + 40},${yO - 30} Q${T.meia * 0.62},${yO + T.tronco * 0.6} ${T.meia * 0.68},${yQ + 120} L${T.meia + 60},${yQ + 120} Z`;
  let cima = est1.def + pecaComSombra(tronco, est1.fill, sombraTronco, 0.18, est1.fill === cores.cima ? cores.cima : '#000000');
  if (r.cima === 'regata') cima += linha(`M${-T.meia * 0.5},${yO - 8} Q0,${yO + 50} ${T.meia * 0.5},${yO - 8}`, 5);
  if (r.logo !== false && r.cima !== 'vestido' && !r.estampa) cima += `<circle cx="${n(T.meia * 0.3)}" cy="${n(yO + T.tronco * 0.36)}" r="20" fill="${r.corLogo || '#f6f1e8'}"/><circle cx="${n(T.meia * 0.3)}" cy="${n(yO + T.tronco * 0.36)}" r="9" fill="${cores.cima}"/>`;
  if (r.gravata) cima += forma(`M-14,${yO + 4} L14,${yO + 4} L8,${yO + 22} L22,${n(yO + T.tronco * 0.62)} L0,${n(yO + T.tronco * 0.74)} L-22,${n(yO + T.tronco * 0.62)} L-8,${yO + 22} Z`, r.gravata, 5);
  if (r.cima === 'vestido' && r.cinto) cima += `<rect x="${-T.meia - 6}" y="${yC - 20}" width="${2 * T.meia + 12}" height="22" fill="${r.cinto}" stroke="${CONTORNO}" stroke-width="5"/>`;

  // braços (atrás ou na frente da roupa)
  const bE = braco(T, yO, -1, est.bracoE || 'baixo', pele), bD = braco(T, yO, 1, est.bracoD || 'baixo', pele);
  const manga = (b, s) => (r.cima === 'regata' || r.cima === 'vestido' && !r.mangas) ? '' :
    tubo(`M${n(b.ox - s * 4)},${n(b.oy - 12)} L${n(b.ox + (b.ex - b.ox) * 0.32)},${n(b.oy + (b.ey - b.oy) * 0.32)}`, est1.fill === cores.cima ? cores.cima : cores.cima, 42);
  const atrasB = [bE, bD].filter((b) => !b.frente).map((b) => b.svg + b.maoSvg).join('');
  const frenteB = [bE, bD].filter((b) => b.frente).map((b) => b.svg + b.maoSvg).join('');
  const mangas = manga(bE, -1) + manga(bD, 1);

  // cabeça
  const cb = cabelo(ap.cabelo || { tipo: 'crespo' }, est);
  const ac = (ap.acessorios || []);
  const olhos = E.olhos === 'fechados' ? olhoFechado(-58, 29, -1) + olhoFechado(58, 29, 1)
    : E.olhos === 'apertados' ? olhoApertado(-58, 29, -1) + olhoApertado(58, 29, 1)
    : olho(-58, 29, { palpebra, olhar, lado: -1, pupila: E.pupila, pele }) + olho(58, 29, { palpebra, olhar, lado: 1, pupila: E.pupila, pele });
  const corSob = ap.cabelo?.tipo === 'grisalho' ? '#9d8fae' : (ap.cabelo?.cor || '#33201a');
  const lg = Math.max(0, Math.min(1, est.lagrimas || 0));
  const lagrimas = lg > 0.01 ? [-1, 1].map((s) => tubo(`M${s * 66},78 Q${s * 84},${n(78 + 70 * lg)} ${s * 78},${n(82 + 130 * lg)}`, '#9fdcf6', 16, 3.5) +
    `<ellipse cx="${s * 62}" cy="72" rx="28" ry="9" fill="#bfe9fb" stroke="${CONTORNO}" stroke-width="3.5"/>`).join('') : '';
  const gota = est.gota ? `<path d="M150,-40 q-16,26 -16,40 a16,16 0 0 0 32,0 q0,-14 -16,-40 Z" fill="#8fd3f4" stroke="${CONTORNO}" stroke-width="4"/>` : '';
  const cabeca = `<g transform="translate(0,${n(cab.y)}) rotate(${est.cabecaAng || 0} 0 120) scale(${n(cab.k * 100) / 100})">
    ${cb.atras}
    ${orelha(-136, 15, pele, -1)}${orelha(136, 15, pele, 1)}
    <clipPath id="rostoClip"><path d="${ROSTO}"/></clipPath>${forma(ROSTO, pele)}
    <g clip-path="url(#rostoClip)"><ellipse cx="-84" cy="91" rx="38" ry="24" fill="#e07a58" opacity=".6" filter="url(#blush)"/><ellipse cx="84" cy="91" rx="38" ry="24" fill="#e07a58" opacity=".6" filter="url(#blush)"/></g>
    ${olhos}
    <ellipse cx="-56" cy="-31" rx="46" ry="18" fill="${sombraPele}" opacity=".45" filter="url(#blush)"/><ellipse cx="56" cy="-31" rx="46" ry="18" fill="${sombraPele}" opacity=".45" filter="url(#blush)"/>
    ${sobrancelha(-62, -61 + E.sobY, -1, E.sobAng, corSob)}${sobrancelha(62, -61 + E.sobY, 1, E.sobAng, corSob)}
    ${linha('M4,69 q-12,4 -6,16 q6,6 12,0', 4.5)}
    ${boca(E.boca)}
    ${ac.includes('oculos') ? acessorio('oculos', {}) : ''}
    ${cb.frente}
    ${ac.filter((a) => a !== 'oculos').map((a) => acessorio(a, ap.coresAcessorios || {})).join('')}
    ${lagrimas}${gota}
  </g>`;

  const pescoco = `<path d="M-40,${yO - 22} Q0,${yO + 18} 40,${yO - 22} L36,${yO + 8} Q0,${yO + 28} -36,${yO + 8} Z" fill="${sombraPele}"/>`;
  // rabo de cavalo comprido: sai de trás da cabeça, desce pelas costas e arrasta no chão (cabelo.lado: 1 direita, -1 esquerda)
  let rabo = '';
  if (ap.cabelo?.tipo === 'rabo') {
    const comp = Math.max(0, est.comp ?? ap.cabelo.comp ?? 0), lado = ap.cabelo.lado || 1, corR = ap.cabelo.cor || '#33201a';
    const k = cab.k, hx = 112 * k, hy = cab.y - 104 * k, sx = T.meia + 50;
    const rota = [[hx, hy], [sx + 16, hy + 90 * k], [sx + 6, yO + 60], [sx - 4, yC], [sx + 6, -70], [sx + 60, -16], [sx + 200, -12], [sx + 4000, -12]];
    const pts = [[rota[0][0], rota[0][1]]];
    let resta = comp;
    for (let i = 1; i < rota.length && resta > 0; i++) {
      const [ax, ay] = rota[i - 1], [bx, by] = rota[i], d = Math.hypot(bx - ax, by - ay), p = Math.min(1, resta / d);
      pts.push([ax + (bx - ax) * p, ay + (by - ay) * p]); resta -= d;
    }
    if (comp > 4) {
      const d = 'M' + pts.map(([x, y]) => `${n(x * lado)},${n(y)}`).join(' L');
      rabo = tubo(d, corR, 42) + `<path d="${d}" fill="none" stroke="${clarear(corR, 0.3)}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity=".5" transform="translate(${-8 * lado},-4)"/>`;
    }
  }
  const corpo = `${rabo}${pernas}${baixo}${atrasB}${cima}${mangas}${pescoco}<g transform="translate(${curva},0)">${cabeca}</g>${frenteB}`;
  // no pulo, a sombra fica no chão (desenhada pela animação), menor quanto mais alto
  const sombra = est.semSombra ? '' : sombraNoChao(T.meia, 0);
  return `<g${ap.adesivo ? ' filter="url(#adesivo)"' : ''}>${sombra}<g transform="rotate(${est.inclinacao || 0} 0 ${yQ})">${corpo}</g></g>`;
}

// aparências prontas (personagens originais para testes e exemplos)
export const ELENCO = {
  menino: { tipo: 'crianca', pele: '#ba7a47', cabelo: { tipo: 'crespo', cor: '#33201a' }, roupa: { cima: 'camiseta', baixo: 'shorts', cores: { cima: '#2fae8f', baixo: '#e8b04a', calcado: '#3b7be0' }, corLogo: '#f6d33c' } },
  menina: { tipo: 'crianca', pele: '#a8683c', cabelo: { tipo: 'puffs', cor: '#2e1a14' }, acessorios: ['brincos'], roupa: { cima: 'camiseta', baixo: 'saia', cores: { cima: '#f2c230', baixo: '#7b5bd6', calcado: '#e0508f' } } },
  vo: { tipo: 'idoso', pele: '#b07548', cabelo: { tipo: 'grisalho' }, acessorios: ['oculos'], roupa: { cima: 'vestido', baixo: 'nada', estampa: 'flores', mangas: true, cores: { cima: '#9a7ad0', calcado: '#5a9e8a' } } },
  mae: { tipo: 'adulto', pele: '#9a5a35', cabelo: { tipo: 'coque', cor: '#2a1712' }, acessorios: ['lenco', 'brincos'], coresAcessorios: { lenco: '#d8452f' }, roupa: { cima: 'camiseta', baixo: 'saia', estampa: 'bolinhas', cores: { cima: '#5fbfa8', baixo: '#6a5ab0', calcado: '#e8a030' } } },
  pai: { tipo: 'adulto', pele: '#7a4426', cabelo: { tipo: 'careca' }, acessorios: ['bone'], coresAcessorios: { bone: '#4f7fb0' }, roupa: { cima: 'regata', baixo: 'calca', cores: { cima: '#f1ede4', baixo: '#3e5f8f', calcado: '#2a4a7a' } }, calcado: 'chinelo' },
};

/** Sombra oval no chão; `altura` (px) a encolhe e clareia. Coordenadas do personagem (pés em 0,0). */
export function sombraNoChao(meia, altura = 0) {
  const k = Math.max(0.35, 1 - altura / 900);
  return `<ellipse cx="0" cy="4" rx="${n((meia + 24) * k)}" ry="${n(20 * k)}" fill="#3a2a4a" opacity="${n(0.22 * k * 100) / 100}"/>`;
}
