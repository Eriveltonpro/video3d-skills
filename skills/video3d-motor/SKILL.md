---
name: video3d-motor
description: Motor pronto para fazer vídeo 3D por código (three.js) e renderizar em MP4 quadro a quadro, com narração grátis sincronizada palavra a palavra e legenda estilo shorts. Use sempre que for criar, renderizar ou consertar um vídeo 3D feito com three.js, ou quando um guia de estilo da pasta estilos/ for usado.
license: MIT
---

# video3d-motor

Vídeo 3D feito por código não pode ser gravado da tela: o navegador pula quadros e cada PC sai diferente. Este motor avança o tempo **exato** de cada quadro, tira a imagem do canvas e manda direto pro ffmpeg. Mesmo resultado em qualquer máquina, sem quadro perdido, com GPU NVIDIA se houver.

## Começar um vídeo

1. Copie a pasta `template/` desta skill para uma pasta nova do projeto (ex.: `videos/2026-12-07-motor-aviao/`).
2. Na pasta nova: `npm install` (só na primeira vez; usa o Edge/Chrome já instalado, não baixa navegador).
3. Escreva o texto falado em `roteiro.txt` e rode `python voz.py roteiro.txt` → `narracao.mp3` + `palavras.json` (tempo de cada palavra) e a duração já vai pro `config.json`.
4. Escreva a cena em `cena.js` (contrato abaixo).
5. `node render.mjs --teste` → 3 s em meia resolução + `teste_folha.jpg`. Olhe a folha antes de seguir.
6. Ficou bom: `node render.mjs` → `video.mp4` completo. Trecho: `--ini 4 --fim 9`.
7. Música opcional: ponha `musica.mp3` na pasta (entra a 12% de volume; mude `volumeMusica` no config).

Requisitos: Node 18+, Python 3.9+, `pip install edge-tts`, ffmpeg no PATH, Edge ou Chrome.

## Contrato da cena (`cena.js`)

```js
export default {
  async criar(ctx) { /* monta tudo uma vez: luzes, cenário, personagens, texturas */ },
  atualizar(t, ctx) { /* posiciona TUDO em função de t (segundos) */ },
};
```

`ctx` traz: `THREE`, `scene`, `camera` (pode trocar `ctx.camera` por outra), `renderer`, `config`, `palavras`, `aj` (ajudantes) e `compor` (ponha aqui um EffectComposer se usar pós-processamento: `ctx.compor = { render(t) { composer.render(); } }`).

### Regras que não se quebram
- **Tudo é função de t.** Proibido `Date.now()`, `performance.now()`, `Math.random()`, `requestAnimationFrame`, `clock.getDelta()` e animação que acumula entre quadros. O render pode pedir t=7.3 sem ter passado por t=7.2.
- Aleatório só com `aj.rng(semente)` criado no `criar` ou recriado com a mesma semente.
- Física/partículas: calcule em forma fechada (`pos = v0*t + g*t²/2`) ou pré-simule no `criar` guardando por quadro.
- `AnimationMixer` (modelos GLB): use `mixer.setTime(t)`, nunca `update(delta)`.
- Texturas de canvas que mudam: só marque `needsUpdate` quando o conteúdo mudar.
- Asset externo (GLB, HDRI, textura) vai numa subpasta `assets/` do projeto e é carregado com caminho relativo. Só recurso com licença livre (CC0: Poly Haven, Kenney, Quaternius, ambientCG). Anote fonte e licença em `assets/CREDITOS.txt`.

## Ajudantes (`aj`)

| função | para quê |
|---|---|
| `chave(t, [[0, v0], [2, v1], ...], 'inOut')` | trilha de keyframes (número, array ou Vector3) |
| `ease.in/out/inOut/back/elastic`, `prog(t, ini, fim)`, `lerp`, `clamp` | tempo e suavização |
| `rng(semente)` | aleatório repetível |
| `tremor(t, freq, semente)` | tremido determinístico (traço à mão, câmera na mão) |
| `quando('motor', palavras)` | segundo em que a palavra é dita: sincroniza o evento com a fala |
| `palavraEm(t, palavras)`, `blocoDeLegenda(t, palavras, 3)` | palavra atual / bloco de legenda |
| `criarLegenda(camera, {cor, destaque, fonte})` | legenda grande presa à câmera, palavra falada em destaque, cabe sozinha na tela |
| `texturaCanvas(w, h, (g, w, h) => {...})` | textura desenhada (papel, carimbo, rabisco, letreiro, céu) |

**Sincronia com a fala é o que faz parecer profissional:** todo objeto que a narração cita entra em `aj.quando('palavra', palavras) - 0.15` (um pouco antes da palavra).

## Formatos
- Shorts/Reels/TikTok: 1080x1920, 30 fps (padrão).
- YouTube horizontal: mude `config.json` para 1920x1080.
- Render rápido de rascunho: `--escala 0.5`.

## Problemas comuns
- `ERRO NA CENA`: erro de JavaScript na cena; a mensagem diz a linha. Corrija e rode `--teste` de novo.
- Tela preta: câmera olhando pro lado errado, objeto sem luz (MeshStandard precisa de luz) ou `near/far` cortando.
- Lento: sombras 2048 em muitas luzes, muitos objetos sem `InstancedMesh`, pós-processamento pesado. Ver skill `threejs-video`.
- Sem NVIDIA: o motor cai sozinho pro `libx264` (CPU, mais lento).
