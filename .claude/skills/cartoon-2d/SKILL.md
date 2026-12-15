---
name: cartoon-2d
description: Cria vídeos verticais (Reels, Shorts, TikTok) de 1 minuto a 1min20 no estilo "cartoon 2D com contorno" (personagens chapados com contorno escuro e olhos enormes, em cenários brasileiros coloridos), contando a história de um mundo com uma regra mágica ("Nessa cidade, quando alguém sente saudade de você, você sai voando até ela"), narrada por um protagonista comum. São duas etapas separadas. Quando a pessoa manda um tema e pede esse estilo (cartoon 2D, desenho com contorno, estilo da cidade/planeta), entregue o roteiro e pare. Quando ela manda os arquivos de voz e de música, crie o vídeo. Use também para ajustar um vídeo já feito neste estilo.
---

# Cartoon 2D com contorno

Histórias curtas de **um mundo com uma regra mágica**, num Brasil cotidiano e afetivo: a regra fala com "você", e a história é contada por um protagonista com nome (em geral em primeira pessoa). Engraçado no começo, emocionante no fim.

São **duas etapas separadas**, e a pessoa faz uma coisa entre elas:

1. **A pessoa manda o tema → você entrega o roteiro e para.**
2. A pessoa grava a voz (ela mesma ou no ElevenLabs) e gera a música com o prompt que você deu. **Isso é com ela.**
3. **A pessoa manda a voz e a música → você cria o vídeo, já com as duas misturadas e com efeitos sonoros nas ações.**

**Você nunca gera voz nem música.** Efeitos sonoros curtos são outra coisa: vêm da pasta `sons/` da pessoa ou dos sons simples da skill (veja `references/motor.md`). Nunca cria o vídeo sem o arquivo de voz da pessoa e nunca emenda o roteiro com o vídeo.

Fale em português simples. A pessoa provavelmente nunca programou. Todos os comandos rodam na raiz da pasta da fábrica.

## Antes de tudo: o computador

Rode `node .claude/skills/cartoon-2d/ferramentas/preparar.mjs`. Precisa de Node 18+, ffmpeg, Edge ou Chrome e, para transcrever a voz, Node 22 (com nvm no Windows: `nvm install 22`, sem trocar o Node ativo). Se faltar algo, diga o que vai instalar e peça um "pode" antes.

## Etapa 1: tema → roteiro

Leia `references/roteiro.md` e siga à risca: regra do mundo na primeira frase, a estrutura de 8 atos dos vídeos de referência (regra, exemplos, a exceção, vida com a regra, crise, plano, pagamento, fecho), bordão e callbacks, tamanho pela tabela de voz, frase de loop no fim (sem pergunta para os comentários), prompt da música em inglês. Pesquise todo dado real. Salve em `meus-roteiros/<nome>.md`.

**Termine assim:** "Grave a voz lendo esse texto, ou gere no ElevenLabs. Gere a música colando o prompt numa IA de música. Depois me mande os dois arquivos: a voz e a música." E pare.

## Etapa 2: voz e música → vídeo

Só comece com os dois arquivos em mãos. Se vier só a voz, peça a música e espere (a não ser que a pessoa queira sem música).

1. **Estilo primeiro.** Leia `references/estilo.md` inteiro e abra com Read pelo menos 10 imagens de `referencia/frames/` e 2 de `referencia/movimento/`.
2. **Projeto:** `node .claude/skills/cartoon-2d/ferramentas/novo-video.mjs <nome> <voz> <musica>`. Ele converte a voz, encurta as pausas longas, guarda a música, transcreve e cria `meus-videos/<nome>/` com `filme.mjs`, `legendas.json` e `PALAVRAS.txt`. Se a voz tiver menos de 60 s, **pare e avise**: o vídeo ficaria abaixo de 1 minuto. Se a transcrição não rodar, resolva o Node 22 (com permissão) e rode `transcrever.mjs <nome>`.
3. **Plano de cenas:** leia `references/motor.md` e `PALAVRAS.txt`. Escreva para você mesmo uma lista de 12 a 20 planos (1,5 a 6 s), cada um começando numa palavra: cenário, personagens, ação, expressão, câmera e qual quadro da referência ele imita. Siga os atos de `references/roteiro.md` (exemplos rápidos no começo, close da pessoa, fecho emotivo em contraluz). Anote também **os efeitos sonoros**: como na referência, um a cada 2 ou 3 segundos, sempre numa ação que se vê (voar, pular, cair, aparecer, bater palma, latir), mais nos exemplos engraçados e menos no fecho emotivo. **O último plano termina parecido com o primeiro**, para o loop funcionar também na imagem.
4. **Elenco:** monte os personagens do vídeo a partir de `ELENCO` (pele, cabelo, roupa e acessórios diferentes para cada um). O protagonista do roteiro é o personagem principal e aparece em close nos momentos fortes.
5. **Primeiros planos:** escreva 2 ou 3 planos em `filme.mjs`, rode `folha.mjs <nome> <instantes>` e compare com a referência. Corrija até ficar no mesmo nível. Cenário que não existe: crie seguindo `references/motor.md`.
6. **Todos os planos:** escreva o resto, com os `sons`. A soma das durações deve dar `TOTAL`. Preencha `legendas.json` (destaques e trocas). Rode `efeitos.mjs <nome>`: ele lista cada som e mostra os que faltam. Para um som que a pessoa não tem, use um parecido dos simples ou deixe sem e avise na entrega.
7. **Revisão:** siga `references/revisao.md`. No mínimo 2 instantes por plano.
8. **Render:** `node .claude/skills/cartoon-2d/ferramentas/renderizar.mjs <nome>`, **em segundo plano** (leva uns 15 s por segundo de vídeo). Ele mistura a música por baixo da voz e os efeitos sonoros. Depois `folha.mjs <nome>` e olhe a folha do vídeo pronto.
9. **Capa (thumb):** é uma imagem desenhada à parte, não um quadro do vídeo. Mostra o personagem principal da história grande, de frente, sobre o cenário desfocado, com **o nome da ideia** (o título do roteiro, a linha `# ...` de `meus-roteiros/<nome>.md`) em letras grandes no alto. Rode `capa.mjs <nome> ["TÍTULO"] [--expressao=surpreso] [--bracos=abertos]`. Sem TÍTULO, ele usa o do roteiro. Marque 1 ou 2 palavras-chave com `*palavra*` (ficam laranja); `|` força a quebra de linha. Ele escolhe sozinho o personagem que fica mais tempo em cena. Para escolher outro, ou o fundo, exporte no `filme.mjs`: `export const capa = { ap: nina, expressao: 'surpreso', bracoE: 'abertos', bracoD: 'abertos', fundo: (t) => C.ruaCasinhas(t) }`. Use expressão e pose que combinem com a ideia (surpreso, assustado, rindo). Abra `capa.png` e confira: título inteiro e legível, rosto grande e sem nada cortado.
10. **Entrega:** diga onde estão `meus-videos/<nome>/<nome>.mp4` e `capa.png`, o que conferiu e o que não conferiu e os sons que faltaram na pasta `sons/` (com o nome do arquivo que ela deve criar). Você não ouve o áudio: peça para a pessoa ouvir se a música e os efeitos estão no volume certo.

## Ajustes

Mude só o que foi pedido, olhe o trecho com `folha.mjs` e renderize de novo. Só a capa: rode só `capa.mjs` (outro título, expressão ou pose); não precisa renderizar o vídeo. Só a música ou os efeitos: mude os `sons` no `filme.mjs` se for o caso e rode `mixar.mjs <nome> [nova-musica] [--volume=<dB>] [--efeitos=<dB>]` (mais alto `3`, mais baixo `-3`), sem renderizar a imagem. A pessoa colocou sons novos em `sons/`: rode só `mixar.mjs <nome>`.
