# Video 3D Skills (grátis)

Faça vídeos 3D virais **por código**, sem pagar IA de vídeo: o agente de IA (Claude Code, Antigravity, Codex, Cursor) escreve a cena em three.js, gera a narração, renderiza o MP4 quadro a quadro e revisa o próprio trabalho.

Estilos prontos: **Ricks Clips** (palito em mundo 3D), **Zack D. Films** (3D quase realista), **Fern** (documentário 3D noir), **Vox** (quadro de investigação), **Engineered Within** (explicação em 3D pixelado) e **histórias estilo Roblox**. E um extrator para criar o guia de **qualquer** canal.

Feito por [Erivelton](https://likepoints.com.br) · versão automática (sem instalar nada, em lote) chegando na [Like Points](https://likepoints.com.br)

---

## Instalar em 1 passo

Abra seu agente (Antigravity, Claude Code, Codex ou Cursor) numa pasta vazia e cole:

```
Instale o kit https://github.com/Eriveltonpro/video3d-skills nesta pasta:
1. Baixe o repositório (git clone ou o .zip) para ./video3d-skills
2. Copie cada pasta de video3d-skills/skills/ para a pasta de skills do agente
   (Claude Code: .claude/skills/ | Antigravity: .agent/skills/ | Codex: .codex/skills/ | outros: deixe em ./skills e leia o SKILL.md antes de agir)
3. Confira e instale o que faltar: Node 18+, Python 3.9+, ffmpeg, "pip install edge-tts yt-dlp"
4. Rode o teste: copie skills/video3d-motor/template para ./teste, entre nela, "npm install", "python voz.py roteiro.txt" e "node render.mjs --teste"
5. Me mostre a imagem teste_folha.jpg e diga se tudo funcionou.
```

## Fazer um vídeo

Depois de instalado, peça:

```
Leia o guia estilos/ricks-clips.md e faça uma demo de 15 segundos sobre um tema com chance de viralizar.
Use as skills video3d-diretor, video3d-motor e critico-render.
```

Gostou da demo? `agora faça a versão completa de 45 segundos`. Não gostou? Diga o que mudar: "mais movimento de câmera", "personagem menos duro", "luz mais quente".

## Criar o estilo de qualquer canal

```
Use a skill estilo-extrator com estes vídeos: <link1> <link2> <link3>
e salve o guia em estilos/meu-estilo.md. Depois faça uma demo de 15 s com ele.
```

## O que tem dentro

| skill | o que faz |
|---|---|
| `video3d-diretor` | leva da ideia ao MP4: tema, pesquisa, roteiro no ritmo medido, narração, plano de câmera, cena, render, revisão |
| `video3d-motor` | motor de render pronto: three.js quadro a quadro, sem perder quadro, GPU NVIDIA se tiver, narração grátis (Edge TTS) com tempo de cada palavra, legenda estilo shorts, áudio normalizado |
| `threejs-video` | o essencial de three.js para vídeo: materiais por estilo, personagens, efeitos, desempenho |
| `camera-cinema` | linguagem de câmera de cinema com o código de cada movimento |
| `critico-render` | agente crítico: acha tela preta, imagem parada, áudio com buraco, objeto atravessando, cena fora da fala |
| `estilo-extrator` | mede ritmo e cortes de vídeos de referência e escreve o guia do estilo |

| guia (`estilos/`) | estilo |
|---|---|
| `ricks-clips.md` | personagens desenhados à mão em cenários 3D |
| `zack-d-films.md` | 3D quase fotorrealista, "e se..." |
| `fern.md` | documentário 3D noir, câmera de segurança, mapa com rota vermelha |
| `vox-quadro-investigacao.md` | mural de evidências, documentos, fio vermelho |
| `engineered-within-pixel.md` | "como funciona" em voxel, câmera lenta por dentro |
| `roblox-historias.md` | histórias absurdas com bonecos de blocos |

## Requisitos
Windows, Mac ou Linux · Node 18+ · Python 3.9+ · ffmpeg · Edge ou Chrome instalado · internet para a narração grátis. Placa NVIDIA deixa o render mais rápido, mas não é obrigatória.

## Use com responsabilidade
Os guias estudam **estilo** (ritmo, câmera, luz). Não copie personagens, roteiros, marcas ou logos dos canais de referência, e confira todo fato antes de publicar. Recursos baixados (modelos, texturas, HDRI): só com licença livre (CC0).

## Créditos
Método de replicar estilos com agentes popularizado por Gorkzga e pelo canal Inteligencia Artificial Top. Skills reescritas e ampliadas a partir de projetos abertos: [CloudAI-X/threejs-skills](https://github.com/cloudai-x/threejs-skills) (MIT), [AustinZ21/cinematic-skills](https://github.com/AustinZ21/cinematic-skills) (MIT), [JuneYaooo/rea-video](https://github.com/JuneYaooo/rea-video) (Apache-2.0), [bradautomates/claude-video](https://github.com/bradautomates/claude-video) (MIT), [anthropics/skills](https://github.com/anthropics/skills) webapp-testing (Apache-2.0). Detalhes em [NOTICE.md](NOTICE.md).

Licença: MIT.
