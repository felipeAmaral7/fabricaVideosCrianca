# Fábrica de estilos (engenharia reversa)

Esta pasta transforma vídeos virais verticais em moldes de produção, e produz vídeos com os moldes prontos.

- **Criar um estilo novo** a partir de vídeos em `videos_base/`: skill `engenharia-reversa` (`.claude/skills/engenharia-reversa/SKILL.md`).
- **Produzir vídeos** num estilo pronto: a skill do estilo. Pronto hoje: `cartoon-2d` (`.claude/skills/cartoon-2d/SKILL.md`), personagens 2D com contorno em cenários brasileiros, histórias de "um mundo com uma regra mágica".

Pastas:
- `videos_base/`: vídeos de referência que a pessoa coloca aqui.
- `ferramentas/`: análise de vídeos (Node + ffmpeg).
- `analises/<video>/`: o que sai da análise. `analises/RESUMO.md` agrupa os vídeos por estilo.
- `estilos/<estilo>/`: oficina de cada estilo (análise, testes, progresso).
- `.claude/skills/<estilo>/`: a skill de produção, com motor, referências e ferramentas.
- `meus-roteiros/` e `meus-videos/`: o que é produzido.
- `sons/`: os efeitos sonoros da pessoa (latido, palmas, voo...), usados em todos os vídeos. A lista do que juntar está em `sons/LEIA-ME.md`. Nunca gere voz nem música; efeitos curtos podem vir também dos sons simples da skill.

Como no kit "E se animado", a produção tem etapas separadas:
- **um tema:** entregue só o roteiro (com final em loop, sem pergunta para os comentários, e o prompt da música) e peça a voz e a música. Pare aí;
- **os arquivos de voz e de música:** crie o vídeo (1 minuto a 80 s) com a música misturada por baixo da voz;
- **um pedido de mudança:** ajuste o vídeo indicado.

Fale com a pessoa em português simples. Ela provavelmente nunca programou.
Copie o estilo, nunca personagens, nomes ou marcas dos vídeos originais.
Nunca gere voz nem música: a pessoa grava ou gera e manda os arquivos.
Peça permissão antes de instalar programas.
