---
name: threejs-video
description: O essencial de three.js para fazer VÍDEO (não site) - cenário, personagens simples, materiais por estilo (toon, pintura, papel, voxel, realista), luz, sombra, névoa, texto, partículas, modelos GLB e pós-processamento, tudo determinístico e rápido de renderizar. Use ao escrever ou consertar a cena.js de um vídeo 3D.
license: MIT
---

# threejs-video

Diferença de site para vídeo: não há interação, não precisa rodar a 60 fps ao vivo, mas **cada quadro tem que ser reproduzível** a partir do tempo t. Pode usar mais qualidade (sombras, pós) porque o render é offline.

## Esqueleto de cena boa
1. **Fundo**: `scene.background` (cor, gradiente via `aj.texturaCanvas` ou HDRI) + `scene.fog` para dar profundidade.
2. **Chão** com textura e `receiveShadow`.
3. **Luz em 3 pontos**: `HemisphereLight` (ambiente, 0.6-1.2) + `DirectionalLight` principal com sombra + luz de recorte atrás do sujeito (cor contrastante).
4. **Sujeito** com `castShadow`, sempre com sombra de contato no chão.
5. **Primeiro plano/fundo** (planta, poste, poeira) para paralaxe quando a câmera anda.

## Material por estilo
| estilo | material |
|---|---|
| desenho/cartoon | `MeshToonMaterial` + `gradientMap` de 3 tons (`DataTexture` com `NearestFilter`) + contorno (malha clonada, `BackSide`, escala 1.03, preta) |
| cenário pintado | `MeshStandardMaterial` com textura feita em `texturaCanvas` (manchas, pinceladas) e `roughness: 1` |
| papel/documento | `MeshStandardMaterial` com textura de canvas (cor creme, ruído, texto), plano levemente dobrado (vértices deslocados) |
| voxel/pixel | `InstancedMesh` de `BoxGeometry` + `MeshLambertMaterial`; render em resolução baixa e ampliado com `NearestFilter`, ou câmera ortográfica |
| realista | `MeshPhysicalMaterial`, HDRI (`RGBELoader` + `PMREMGenerator`), texturas PBR CC0 (Poly Haven, ambientCG), `ACESFilmicToneMapping` |
| manequim | `MeshStandardMaterial` cinza claro `roughness 0.6`, geometria lisa sem rosto |

## Personagens simples que convencem
- **Boneco palito/desenhado**: canvas 2D redesenhado por quadro num plano que olha para a câmera (exemplo no template do `video3d-motor`); traço com `aj.tremor` para parecer à mão.
- **Boneco de blocos**: `Group` hierárquico (quadril → tronco → cabeça; ombro → braço; quadril → perna), pivôs nas juntas (`geometry.translate` para o pivô ficar na ponta). Andar = seno nas pernas e braços opostos, `Math.abs(sin)` no quadril para quicar.
- **Vida**: respiração (`escala.y = 1 + sin(t*2)*0.01`), piscar (a cada 3-4 s), cabeça olhando para o que está sendo citado, antecipação (recua um pouco antes de agir) e assentamento (passa um pouco do ponto e volta: `ease.back`).
- Modelo pronto: GLB CC0 (Quaternius, Kenney) com `GLTFLoader`; animação com `AnimationMixer` + `mixer.setTime(t)`.

## Texto 3D e na tela
- Texto na cena (placa, etiqueta, data): textura de canvas num plano. É mais bonito e leve que `TextGeometry`.
- Legenda: `aj.criarLegenda(camera)` do motor.
- Fonte própria: carregue com `new FontFace(...)` e `await fonte.load()` no `criar`, antes de desenhar.

## Efeitos
- **Crescer linha (fio, rota, gráfico)**: `TubeGeometry` sobre `CatmullRomCurve3` + `geometry.setDrawRange(0, n * k)`.
- **Aparecer**: escala 0 → 1 com `ease.back` em 0,25 s; ou opacidade + subir 0,1.
- **Carimbo**: escala 1,6 → 1 em 0,12 s + tremor da câmera 0,15 s.
- **Partículas** (poeira, faísca, chuva): `Points`/`InstancedMesh` com posição calculada de t (`pos = base + vel * ((t + offset) % vida)`).
- **Câmera lenta/rápida**: tenha um "tempo da história" separado: `const th = curvaDeTempo(t)` e anime tudo com `th` em vez de `t`.
- **Pós** (`EffectComposer`): `UnrealBloomPass` (brilho), `BokehPass` (profundidade de campo), `FilmPass` (grão), vinheta por shader. Registre em `ctx.compor`.

## Desempenho do render
- Muitos objetos iguais → `InstancedMesh`.
- Sombra: 1 luz com sombra, `shadow.camera` justa ao redor do sujeito (mova com ele).
- Texturas: potência de 2, máximo 2048.
- Mesma geometria/material reaproveitados; nada de criar objeto dentro de `atualizar`.
- Medir: o render mostra quadros/s; abaixo de 5 q/s, simplifique.

## Armadilhas
- `lookAt` antes de mudar posição → câmera olha errado; sempre posição primeiro.
- Objeto preto: material Standard sem luz, ou normais invertidas (`side: DoubleSide` para testar).
- Z-fighting (piscando): planos na mesma altura; afaste 0,005.
- Transparente cortando: `depthWrite: false` e `renderOrder`.
- Cores lavadas: texturas de cor precisam `colorSpace = SRGBColorSpace`.

Créditos: conteúdo condensado e adaptado para vídeo a partir de [CloudAI-X/threejs-skills](https://github.com/cloudai-x/threejs-skills) (MIT). Para detalhe de uma área (shaders, loaders, pós), instale também as skills originais.
