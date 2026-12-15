// Filme de teste do estilo "cartoon 2D com contorno": 4 planos, ~10 s, sem áudio.
import { ELENCO } from '../../../.claude/skills/cartoon-2d/motor/personagem.mjs';
import { ruaCasinhas, cozinha, mesaComToalha, porDoSol, pier, varalDesfocado } from '../../../.claude/skills/cartoon-2d/motor/cenario.mjs';

const menina = ELENCO.menina, vo = ELENCO.vo, mae = ELENCO.mae;

export default {
  fps: 30,
  cenas: [
    { // 1. a menina vem correndo do fim da rua até a câmera e para desconfiada
      dur: 3.0,
      fundo: (t) => ruaCasinhas(t),
      camera: { de: { zoom: 1 }, para: { zoom: 1.05, y: 1000 } },
      atores: [{ ap: menina, semente: 3, correr: [0, 1.9, 3.2], keys: [
        { t: 0, x: 540, y: 780, esc: 0.1, expressao: 'sorriso' },
        { t: 0, trans: 1.9, ease: 'entra', y: 1870, esc: 1 },
        { t: 2.0, expressao: 'desconfiado', bracoE: 'cintura', bracoD: 'cintura' },
      ] }],
      legendas: [{ t0: 2.0, t1: 3.0, texto: 'a Bia.', destaque: true }],
    },
    { // 2. close: surpresa e depois "sei lá" feliz
      dur: 2.4,
      fundo: (t) => ruaCasinhas(t + 3),
      desfocarFundo: 2,
      frente: () => varalDesfocado(-60),
      camera: { de: { zoom: 1 }, para: { zoom: 1.07, y: 900 } },
      atores: [{ ap: menina, semente: 5, keys: [
        { t: 0, x: 540, y: 2010, esc: 2.05, expressao: 'neutro', olhar: [10, 10] },
        { t: 0.7, expressao: 'surpreso', olhar: [0, 4], cabecaAng: -4 },
        { t: 1.4, expressao: 'feliz', bracoE: 'abertos', bracoD: 'abertos', cabecaAng: 3 },
      ] }],
      legendas: [{ t0: 0, t1: 0.9, texto: 'Saudade?' }, { t0: 1.4, t1: 2.4, texto: 'é real', destaque: true }],
    },
    { // 3. cozinha da vó: as duas riem atrás da mesa
      dur: 2.6,
      fundo: (t) => cozinha(t),
      frente: () => mesaComToalha(1430, 120, 1000),
      camera: { de: { zoom: 1.08, x: 500 }, para: { zoom: 1, x: 560 }, ease: 'linear' },
      atores: [
        { ap: vo, semente: 2, keys: [{ t: 0, x: 380, y: 1720, esc: 0.92, expressao: 'sonolento', bracoE: 'segurar', bracoD: 'segurar' }, { t: 1.3, expressao: 'rindo', bracoD: 'peito' }] },
        { ap: mae, semente: 7, keys: [{ t: 0, x: 760, y: 1700, esc: 0.86, expressao: 'sorriso', bracoD: 'acenar' }, { t: 1.4, expressao: 'rindo', bracoE: 'cintura' }] },
      ],
      legendas: [{ t0: 0.2, t1: 1.3, texto: 'a família' }, { t0: 1.3, t1: 2.6, texto: 'comemora.', destaque: true }],
    },
    { // 4. pôr do sol no píer, contraluz: as duas sentem a saudade
      dur: 2.6,
      fundo: (t) => porDoSol(t) + pier(1330),
      camera: { de: { zoom: 1 }, para: { zoom: 1.06, y: 1000 } },
      atores: [
        { ap: menina, semente: 4, keys: [{ t: 0, x: 320, y: 1350, esc: 0.8, expressao: 'triste', bracoE: 'peito' }, { t: 1.2, expressao: 'emocionado', inclinacao: -10, trans: 0.4 }] },
        { ap: vo, semente: 9, keys: [{ t: 0, x: 750, y: 1350, esc: 0.76, expressao: 'triste', bracoD: 'peito' }, { t: 1.3, expressao: 'emocionado', inclinacao: 10, trans: 0.4 }] },
      ],
      legendas: [{ t0: 0.3, t1: 2.6, texto: 'também.', destaque: false }],
    },
  ],
};
