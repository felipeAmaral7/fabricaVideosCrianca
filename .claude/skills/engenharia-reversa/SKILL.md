---
name: engenharia-reversa
description: Faz a engenharia reversa de vídeos virais verticais e transforma o estilo deles num "molde" reutilizável (análise, guia de estilo, motor de desenho e uma skill de produção). Use quando a pessoa colocar vídeos em videos_base/ e pedir para analisar, copiar o estilo, criar um molde novo, ou continuar um molde que já começou.
---

# Engenharia reversa de vídeos virais

O objetivo é uma **fábrica**: cada estilo de vídeo viral vira um molde em `estilos/<estilo>/` e, quando estiver pronto, uma skill de produção em `.claude/skills/<estilo>/`, no mesmo formato do kit "E se animado" (tema → roteiro → voz e música da pessoa → vídeo).

Fale em português simples. A pessoa provavelmente nunca programou. Copiamos **o estilo** (traço, cor, luz, ritmo, estrutura do roteiro), nunca personagens, nomes, logotipos ou marcas d'água do canal original. Os vídeos de referência servem só para estudo e não entram nos vídeos novos.

## Etapa 1: assistir

Para cada vídeo novo em `videos_base/`:

```
node ferramentas/assistir-video.mjs "videos_base/<arquivo>.mp4" <nome-curto>
```

Gera `analises/<nome-curto>/` com quadros-chave de cada plano, folhas de movimento, 1 quadro por segundo, visão geral, cortes, `info.json` e `audio.wav`.

Transcrição (precisa do Node 22, instalado pelo nvm sem trocar o Node ativo), dentro da pasta da análise, no Git Bash:

```
N="$LOCALAPPDATA/nvm/v22.24.0"; PATH="$N:$PATH" "$N/node.exe" "$N/node_modules/npm/bin/npx-cli.js" --yes hyperframes@0.9.16 transcribe audio.wav --model small --language pt --json
```

Gera `transcript.json` (cada palavra com início e fim). Meça palavras por segundo, narrador (1ª, 2ª ou 3ª pessoa), estrutura em atos, bordões e callbacks: isso vira o `roteiro.md` do estilo.

Para estudar um movimento: `node ferramentas/tira-movimento.mjs "<video>" <segundo> <passo> <saida.jpg>`.

## Etapa 2: separar por estilo

Abra as folhas `visao_geral/` de todos os vídeos. Agrupe os vídeos que têm **o mesmo traço** (2D com contorno, 3D, colagem etc.). Cada grupo vira um estilo. Se os vídeos da pessoa forem de estilos diferentes, mostre isso a ela e pergunte por qual começar. Registre em `analises/RESUMO.md`.

## Etapa 3: análise do estilo

Em `estilos/<estilo>/`:

- `ANALISE.md`: números medidos (duração, planos, mediana do plano, cortes por minuto, brilho, saturação, palavras por minuto) e o que foi visto. Separe sempre **o que foi medido** do que foi **estimado a olho**.
- `referencia/frames/`: 15 a 30 quadros-chave em tamanho original, com nomes que dizem o que mostram (`03_close_menina.jpg`).
- `referencia/movimento/`: tiras de 24 quadros dos movimentos típicos (piscar, andar, gesto, transição).
- `estilo.md`: o guia, em regras verificáveis. Para personagens: proporção (cabeça/corpo), contorno (cor, espessura em px a 1080 de largura), olhos, boca, mãos, sombra, cores de pele e roupa em hex, como mexem. Para cenário: perspectiva, texturas, luz, paleta. Para câmera, texto na tela e legendas: fonte parecida, tamanho, cor, posição, quantas palavras por vez.
- `roteiro.md`: estrutura da história (gancho, regra do mundo, virada, final), tamanho, tom, como fala com o espectador.

## Etapa 4: motor e teste

Escolha a técnica que reproduz o traço: SVG ou canvas 2D para desenho vetorial com contorno, three.js para 3D. Faça **um personagem e um cenário** primeiro, renderize um quadro e ponha lado a lado com a referência (`estilos/<estilo>/testes/`). Liste as diferenças e corrija até ficar no mesmo nível. Só então generalize: poses, expressões, vários personagens, cenários.

## Etapa 5: skill de produção

Quando o teste estiver aprovado pela pessoa, crie `.claude/skills/<estilo>/` seguindo o modelo do kit "E se animado": SKILL.md com as duas etapas, `references/`, `referencia/`, `motor/`, `modelo/` e ferramentas. Nunca gere voz nem música: a pessoa grava ou gera e manda os arquivos.
