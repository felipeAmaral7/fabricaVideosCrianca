// cenario.mjs — cenários do estilo "cartoon 2D com contorno". Cenário NÃO tem contorno escuro: só cor chapada,
// degradês suaves, luz e desfoque. Todas as funções devolvem SVG para uma tela de 1080×1920 e aceitam t (segundos).
import { escurecer, clarear, circuloOndulado, n } from './base.mjs';

const W = 1080, H = 1920;

// ---------- efeitos que valem para qualquer cenário ----------
export const brilhoSol = (x, y, r = 260, cor = '#fffbe8') => {
  const id = 'sol' + cor.slice(1);
  return `<radialGradient id="${id}"><stop offset="0" stop-color="#fff" stop-opacity="1"/><stop offset=".3" stop-color="${cor}" stop-opacity=".9"/><stop offset="1" stop-color="${cor}" stop-opacity="0"/></radialGradient><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id})"/>`;
};

// faixas de luz diagonais e translúcidas (luz de janela ou de sol)
export function raiosDeLuz(x, y, ang = 28, qtd = 4, cor = '#fff6d6', forca = 0.22) {
  let s = '';
  for (let i = 0; i < qtd; i++) {
    const w = 60 + (i % 2) * 50, off = i * 150 - qtd * 70;
    s += `<rect x="${off}" y="-200" width="${w}" height="3000" fill="${cor}" opacity="${forca * (0.6 + (i % 3) * 0.2)}"/>`;
  }
  return `<g transform="translate(${x},${y}) rotate(${ang})" filter="url(#desfoque2)">${s}</g>`;
}

// textura granulada por cima de tudo (estilo "planeta-deve")
export const grao = (forca = 0.35) => `<rect width="${W}" height="${H}" fill="#fff" filter="url(#grao)" opacity="${forca}"/>`;

// objeto desfocado bem na frente da câmera (varal com roupas)
export function varalDesfocado(y = 160, cores = ['#7fd6c8', '#9be06a', '#f3efe6']) {
  const roupa = (x, c, larg) => `<path d="M${x},${y} l${larg * 0.3},-10 l${larg * 0.4},0 l${larg * 0.3},10 l40,60 l-30,24 l-10,-20 l0,${larg * 1.1} l-${larg},0 l0,-${larg * 1.1} l-10,20 l-30,-24 Z" fill="${c}"/>`;
  return `<g filter="url(#desfoque3)"><path d="M-50,${y - 20} Q540,${y + 30} 1130,${y - 30}" stroke="#3a3330" stroke-width="5" fill="none"/>` +
    roupa(-40, cores[0], 260) + roupa(380, cores[1], 280) + roupa(860, cores[2], 240) + '</g>';
}

// nuvem de borda ondulada (fundo com sombra embaixo, como na referência)
export const nuvem = (x, y, e = 1, cor = '#fff8f0', sombra = '#c9b4d8') =>
  `<g transform="translate(${x},${y}) scale(${e})"><ellipse cx="0" cy="18" rx="190" ry="34" fill="${sombra}" opacity=".7"/>` +
  `<path d="${circuloOndulado(-70, -10, 70, 8)}" fill="${cor}"/><path d="${circuloOndulado(30, -30, 90, 9)}" fill="${cor}"/><path d="${circuloOndulado(120, 0, 60, 7)}" fill="${cor}"/>` +
  `<rect x="-150" y="-10" width="320" height="30" rx="15" fill="${cor}"/></g>`;

// ---------- rua de casinhas em perspectiva, com mar no fim (dia) ----------
export function ruaCasinhas(t = 0, o = {}) {
  const fuga = { x: o.fugaX ?? 540, y: o.fugaY ?? 700 };
  const cores = ['#b48ad8', '#f2a7c3', '#a6e48f', '#7ec3e8', '#f4c85e', '#ece6f4', '#f19a6e'];
  const telhado = '#e8743b';
  let casas = '', postes = '';
  for (const lado of [-1, 1]) {
    for (let i = 8; i >= 0; i--) {
      const t0 = Math.pow(0.7, i), t1 = Math.pow(0.7, i + 1);
      const xa = fuga.x + lado * (40 + 560 * t0), xb = fuga.x + lado * (40 + 560 * t1);
      const alt = 900 + ((i * 37 + (lado > 0 ? 11 : 0)) % 5) * 60;
      const topoA = fuga.y - alt * t0, topoB = fuga.y - alt * t1;
      const baseA = fuga.y + 520 * t0, baseB = fuga.y + 520 * t1;
      const cor = cores[(i * 2 + (lado > 0 ? 3 : 0)) % cores.length];
      const P = (a, v) => [xa + (xb - xa) * a, topoA + (topoB - topoA) * a + ((baseA + (baseB - baseA) * a) - (topoA + (topoB - topoA) * a)) * v];
      const quad = (a, b, v0, v1, c, extra = '') => { const p = [P(a, v0), P(b, v0), P(b, v1), P(a, v1)]; return `<path d="M${p.map((q) => q.map(n).join(',')).join(' L')} Z" fill="${c}" ${extra}/>`; };
      casas += quad(0, 1, 0, 1, cor);
      casas += quad(0, 1, 0.82, 1, escurecer(cor, 0.06)); // barra mais escura embaixo
      casas += `<path d="M${n(xa)},${n(topoA)} L${n(xb)},${n(topoB)} L${n(xb)},${n(topoB + 34 * t1)} L${n(xa)},${n(topoA + 34 * t0)} Z" fill="${telhado}"/>`;
      casas += quad(0.15, 0.38, 0.28, 0.5, '#3d5f8a') + quad(0.15, 0.38, 0.28, 0.32, '#f6f1e6', 'opacity=".5"');
      casas += quad(0.55, 0.8, 0.28, 0.5, '#3d5f8a');
      casas += quad(0.55, 0.78, 0.62, 1, '#7a4a32') + quad(0.12, 0.4, 0.66, 0.84, '#3d5f8a');
      if (i % 2 === 0) {
        const [px, py] = P(0.02, 1);
        postes += `<rect x="${n(px - 6 * t0)}" y="${n(py - 1100 * t0)}" width="${n(Math.max(2, 14 * t0))}" height="${n(1100 * t0)}" fill="#8a8478"/>`;
      }
    }
  }
  const linhasChao = Array.from({ length: 16 }, (_, k) => { const y = fuga.y + 14 * Math.pow(1.3, k); return `<line x1="0" y1="${n(y)}" x2="${W}" y2="${n(y)}" stroke="#9c8e7a" stroke-width="${n(1 + k * 0.3)}" opacity=".3"/>`; }).join('');
  const passaros = [0, 1, 2].map((i) => { const x = (200 + i * 260 + t * 40 * (i + 1)) % 1200 - 60, y = 160 + i * 70 + Math.sin(t * 3 + i) * 10;
    return `<path d="M${n(x - 14)},${n(y)} q7,-8 14,0 q7,-8 14,0" stroke="#4a4048" stroke-width="3" fill="none"/>`; }).join('');
  return `
  <linearGradient id="ceuDia" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6cc0ec"/><stop offset=".6" stop-color="#d4f0fb"/><stop offset="1" stop-color="#ffffff"/></linearGradient>
  <linearGradient id="chaoRua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cbbda6"/><stop offset="1" stop-color="#a99a84"/></linearGradient>
  <rect width="${W}" height="${fuga.y}" fill="url(#ceuDia)"/>
  ${brilhoSol(fuga.x + 60, fuga.y - 120, 300)}
  <rect y="${fuga.y - 34}" width="${W}" height="44" fill="#36bfc3"/><rect y="${fuga.y - 34}" width="${W}" height="8" fill="#8fe3e0"/>
  <rect y="${fuga.y}" width="${W}" height="${H - fuga.y}" fill="url(#chaoRua)"/>
  ${linhasChao}
  <path d="M${fuga.x - 42},${fuga.y} L-260,${H} L-80,${H} L${fuga.x - 26},${fuga.y} Z" fill="#ebe3ce"/>
  <path d="M${fuga.x + 42},${fuga.y} L${W + 260},${H} L${W + 80},${H} L${fuga.x + 26},${fuga.y} Z" fill="#ebe3ce"/>
  <g filter="url(#desfoque1)">${casas}${postes}</g>
  <path d="M-20,250 Q540,330 1100,210" fill="none" stroke="#4a4048" stroke-width="2.5" opacity=".55"/>
  <path d="M-20,330 Q540,400 1100,300" fill="none" stroke="#4a4048" stroke-width="2.5" opacity=".45"/>
  ${passaros}
  ${raiosDeLuz(fuga.x + 60, fuga.y - 120, -32, 4, '#fffbe0', 0.18)}`;
}

// ---------- cozinha de vó: azulejo português, toalha florida, luz da janela ----------
export function cozinha(t = 0) {
  const azulejo = `<pattern id="azulejo" width="120" height="120" patternUnits="userSpaceOnUse">
    <rect width="120" height="120" fill="#f7f4ee"/><rect width="120" height="120" fill="none" stroke="#d8d4cc" stroke-width="3"/>
    <g fill="#3f6fc4"><ellipse cx="60" cy="38" rx="9" ry="18"/><ellipse cx="60" cy="82" rx="9" ry="18"/><ellipse cx="38" cy="60" rx="18" ry="9"/><ellipse cx="82" cy="60" rx="18" ry="9"/></g>
    <circle cx="60" cy="60" r="7" fill="#f2c230"/><g fill="#3f6fc4"><circle cx="0" cy="0" r="12"/><circle cx="120" cy="0" r="12"/><circle cx="0" cy="120" r="12"/><circle cx="120" cy="120" r="12"/></g></pattern>`;
  const toalha = `<pattern id="toalha" width="130" height="110" patternUnits="userSpaceOnUse">
    <rect width="130" height="110" fill="#fbf6ee"/>
    <g transform="translate(34,30)"><path d="M0,0 q-22,8 -24,26" stroke="#4e9a4a" stroke-width="5" fill="none"/><ellipse cx="-16" cy="14" rx="9" ry="5" fill="#4e9a4a"/>
      <g fill="#e2542e"><circle cx="0" cy="-10" r="9"/><circle cx="10" cy="0" r="9"/><circle cx="0" cy="10" r="9"/><circle cx="-10" cy="0" r="9"/></g><circle r="6" fill="#f2c230"/></g>
    <g transform="translate(98,82)"><g fill="#e2542e"><circle cx="0" cy="-8" r="7"/><circle cx="8" cy="0" r="7"/><circle cx="0" cy="8" r="7"/><circle cx="-8" cy="0" r="7"/></g><circle r="5" fill="#f2c230"/></g></pattern>`;
  const piso = `<pattern id="pisoVermelho" width="140" height="70" patternUnits="userSpaceOnUse"><rect width="140" height="70" fill="#b8402c"/><path d="M0,0 H140 M0,0 V70 M70,35 H140" stroke="#8e2c1e" stroke-width="4"/></pattern>`;
  return `<defs>${azulejo}${toalha}${piso}
    <linearGradient id="paredeQuente" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff2b8"/><stop offset="1" stop-color="#f3d98a"/></linearGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#paredeQuente)"/>
  <rect x="660" y="0" width="330" height="560" fill="#f8f4ea"/><rect x="690" y="30" width="270" height="500" fill="#bfe6f5"/>
  <rect x="690" y="30" width="270" height="500" fill="#fff" opacity=".35"/><path d="M825,30 V530 M690,280 H960" stroke="#f8f4ea" stroke-width="16"/>
  <rect x="0" y="120" width="420" height="22" fill="#8a5a3a"/>
  ${['#e2542e', '#f2c230', '#7fd6c8', '#e8e2d8'].map((c, i) => `<rect x="${40 + i * 90}" y="${20 - (i % 2) * 20}" width="60" height="${100 + (i % 2) * 20}" rx="22" fill="${c}"/>`).join('')}
  <rect x="0" y="640" width="${W}" height="1000" fill="url(#azulejo)"/><rect x="0" y="626" width="${W}" height="18" fill="#3f6fc4"/>
  <rect x="0" y="1640" width="${W}" height="280" fill="url(#pisoVermelho)"/>
  ${raiosDeLuz(830, 260, -38, 3, '#fff8dc', 0.3)}
  `;
}

// mesa com toalha florida, na frente dos personagens (desenhar DEPOIS deles)
export const mesaComToalha = (y = 1320, x0 = 220, x1 = 1140) =>
  `<path d="M${x0},${y} L${x1},${y} L${x1 + 20},${y + 520} L${x0 - 20},${y + 520} Z" fill="url(#toalha)"/>` +
  `<path d="M${x0},${y} L${x1},${y} L${x1},${y + 26} L${x0},${y + 26} Z" fill="#000" opacity=".06"/>` +
  `<ellipse cx="${(x0 + x1) / 2 - 80}" cy="${y + 4}" rx="170" ry="30" fill="#d9a05a"/><ellipse cx="${(x0 + x1) / 2 - 80}" cy="${y - 4}" rx="150" ry="22" fill="#eec07a"/>`;

// ---------- pôr do sol no mar com píer (momento emotivo, contraluz) ----------
export function porDoSol(t = 0) {
  const reflexos = Array.from({ length: 14 }, (_, i) => { const y = 1000 + i * 60, w = 30 + (i % 3) * 30, x = 540 + Math.sin(i * 2.3 + t * 2) * (30 + i * 8);
    return `<rect x="${n(x - w / 2)}" y="${y}" width="${w}" height="5" rx="2.5" fill="#fff4d0" opacity="${n(0.75 - i * 0.04)}"/>`; }).join('');
  return `<linearGradient id="ceuTarde" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e5739a"/><stop offset=".55" stop-color="#f7a776"/><stop offset="1" stop-color="#ffe0a3"/></linearGradient>
  <linearGradient id="marTarde" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1a3a0"/><stop offset="1" stop-color="#8e5d9e"/></linearGradient>
  <rect width="${W}" height="960" fill="url(#ceuTarde)"/>
  ${nuvem(220 + t * 6, 260, 1.1, '#ffd7b0', '#c77aa0')}${nuvem(860 - t * 5, 420, 0.8, '#ffd7b0', '#c77aa0')}
  ${brilhoSol(540, 930, 380, '#fff1c0')}<circle cx="540" cy="930" r="90" fill="#fff6dc"/>
  <rect y="960" width="${W}" height="${H - 960}" fill="url(#marTarde)"/>
  ${reflexos}
  ${raiosDeLuz(540, 930, 0, 5, '#fff3c8', 0.12)}`;
}

// píer de madeira na frente (desenhar antes dos personagens que ficam em cima dele)
export const pier = (y = 1330) =>
  `<rect x="-20" y="${y}" width="1120" height="46" fill="#c48a55"/><rect x="-20" y="${y + 40}" width="1120" height="12" fill="#8e5d3a"/>` +
  Array.from({ length: 8 }, (_, i) => `<rect x="${30 + i * 140}" y="${y + 50}" width="28" height="600" fill="#7a4e30"/>`).join('') +
  `<rect x="-20" y="${y - 150}" width="1120" height="12" fill="#8e5d3a"/>` +
  Array.from({ length: 10 }, (_, i) => `<rect x="${20 + i * 115}" y="${y - 150}" width="12" height="150" fill="#8e5d3a"/>`).join('');
