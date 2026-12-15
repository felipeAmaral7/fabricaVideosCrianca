# Progresso do estilo "cartoon 2D com contorno"

## Feito
- Análise (`ANALISE.md`), guia (`estilo.md`), 22 quadros e 6 tiras de movimento em `referencia/`.
- Motor em SVG (agora em `.claude/skills/cartoon-2d/motor/`), sem instalar nada (usa o Edge/Chrome do computador e o ffmpeg):
  - `base.mjs`: contorno, tubos, sombras chapadas, efeitos (desfoque, brilho, grão, borda de adesivo).
  - `personagem.mjs`: 3 tipos de corpo (criança, adulto, idoso), 7 cabelos (crespo, puffs, coque, grisalho, liso, tranças, careca), roupas (camiseta, regata, vestido, shorts, saia, calça) com estampas (bolinhas, flores, listras), calçados, acessórios (óculos, brincos, lenço, boné), 12 expressões, 12 poses de braço, corrida, inclinação, cabeça, gota de suor. `ELENCO` tem 5 personagens originais prontos.
  - `cenario.mjs`: rua de casinhas, cozinha de azulejo com mesa florida, pôr do sol no mar com píer, nuvens, raios de luz, brilho do sol, varal desfocado na frente, grão.
  - `animacao.mjs`: filme = cenas com atores, câmera e legendas. Gestos em ~5 quadros, piscar automático, corrida, legendas no estilo da referência.
  - `render.mjs`: gera o MP4 (≈15 s de render por segundo de vídeo) ou uma folha de amostras.
- Efeitos sonoros nas ações: pasta `sons/` da pessoa + 10 sons simples criados pelo ffmpeg, misturados por baixo da voz.
- Correções: braços para cima (antes sumiam atrás da cabeça) e sombra que fica no chão durante o pulo.
- Teste: `testes/filme-teste.mjs` → `testes/filme-teste.mp4` (4 planos, 10,6 s).

Comandos (na pasta `teste_engenhariaReversa`):
- Folha de amostras: `node .claude/skills/cartoon-2d/motor/render.mjs <filme.mjs> <folha.png> --amostra 1,2.5,4`
- Vídeo: `node .claude/skills/cartoon-2d/motor/render.mjs <filme.mjs> <saida.mp4> [--audio voz.wav]`
- Elenco e expressões: `node .claude/skills/cartoon-2d/motor/quadro.mjs <saida.png>`

## Ainda falta
- Cenários: mais lugares (praia, igreja, sala, quarto, festa à noite, céu com planetas) e mais detalhe nas paredes (quadros, plantas, panelas).
- Personagem de lado/costas (planos de contraluz), andar de lado, voar, sentar.
- Transições entre planos e efeitos visuais (brilho no peito, linhas de movimento, estrelinhas).
- Bichos (cachorro, gato, pássaro): o motor ainda só desenha pessoas.
- Transcrição da voz (pede o Node 22): sem ela não saem as legendas sincronizadas. A mistura da música já funciona.
- Skill de produção: pronta em `.claude/skills/cartoon-2d/` (testada com áudio de teste; falta um vídeo real com voz e música da pessoa).
