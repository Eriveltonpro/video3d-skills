# Estilo Engineered Within — "Como funciona X" em 3D pixelado/voxel

Guia para um agente de IA (Claude Code / Antigravity) gerar, em three.js renderizado quadro a quadro, explicações curtas de "como funciona X" em mundo voxel/pixel isométrico, com música animada, ritmo que muda com a explicação e câmera lenta para mostrar o interior.

## Referências e limites do estudo (leia antes)
- Instagram @engineeredwithin: NÃO foi possível estudar. O yt-dlp falhou na extração do perfil; a página pública consultada (https://www.instagram.com/engineeredwithin/) devolveu um perfil privado de uma pessoa sem relação com o estilo (não confirmado como o mesmo criador). TikTok também falhou na extração. Nada foi inventado: o estilo pixel/voxel deste guia vem do briefing do dono do kit e de técnicas públicas.
- Canal homônimo no YouTube, "Engineered Within" (https://www.youtube.com/channel/UCvr1IrW2YqwT4JTxkR4sqrg, 2 inscritos, 2 vídeos longos). Analisado em quadros: https://www.youtube.com/watch?v=HqFLzw_JU2A ("How Formula 1 Cars Survive Extreme Speed", 520 s, 209 views). Também listado: https://www.youtube.com/watch?v=8Li-p94v4dM ("The Fake Army That Fooled Germany", 1446 s; baixado, não analisado em quadros). Atenção: o visual desse canal é CGI realista (provavelmente gerado por IA de vídeo), NÃO pixelado. Não confirmamos que seja o mesmo criador do Instagram.
- O que foi extraído e é transferível desse canal (medido): 1,6 palavras/s (841 palavras em 520 s, legenda automática); 90 cortes = ~5,7 s por plano; sequência recorrente: carro inteiro em movimento, close de peça, corte/raio-X com cor de destaque (ciano e laranja), rótulos com linha-guia ("MORE DOWNFORCE ↑GRIP ↑DRAG", "ACTIVE AERO", "POWER UNIT", "BRAKES"), painel HUD de dados (temperatura, status do pneu), linhas de fluxo de ar, túnel de vento com fumaça.
- Técnicas de pixel/voxel que embasam a receita (artigos públicos): Codrops "Pixel-to-Voxel Video Drop Effect with Three.js and Rapier" (2026) e "Turning 3D Models to Voxel Art with Three.js" (2023); vídeo/tutorial "Recreating t3ssel8r style 3D pixel art in Godot" (YouTube dMX0SI5Av-8/g1vH3HeePco foram só listados, não analisados).
Aviso: estudar o estilo, NÃO copiar. Nada de copiar roteiros, marcas (F1, logos, equipes), personagens ou cenas de terceiros. Tudo na demo é original.

## Por que funciona
- O mundo voxel simplifica formas: um motor vira 40 cubos legíveis; o espectador entende a função, não precisa do detalhe industrial.
- O ritmo acompanha a ideia: rápido para contexto, câmera lenta + corte transversal quando chega o "como" (o momento que ensina).
- Rótulos com linha-guia e cores de energia (fluxo = ciano, calor = laranja) dão leitura imediata, mesmo sem som.
- Pixel art é nostálgica, barata de renderizar e compartilhável (loop curto, bom em Reels/Shorts).
- Loop narrativo: pergunta, mostra por fora, abre, mostra o ciclo interno, devolve o conjunto funcionando.

## Formato
- Proporção: 9:16 (1080x1920) para Reels/Shorts/TikTok (formato típico da plataforma Instagram); versão 16:9 opcional.
- Duração: 15 a 45 s (demo do kit: 15 s). Render interno pixelado em 270x480 (ou 360x640), ampliado 4x (ou 3x) com `NearestFilter`, para os pixels ficarem nítidos.
- fps: 30 (mas a lógica de câmera lenta usa tempo "de cena" separado do tempo real; ver Animação).
- Legendas: sim, grandes, 2 linhas, palavra-chave em cor de destaque, fonte pixel (ex.: "Press Start 2P", "Silkscreen", OFL), contorno preto de 2 px de pixel.

## Roteiro
Medido na referência de YouTube: 1,6 palavras/s (explicação técnica longa). Para Reels de 15 s o ritmo sobe: use 2,5 a 3,0 palavras/s (estimativa de prática para vertical curto; não medido no @engineeredwithin).
Estrutura por segundos (demo de 15 s):
- 0 a 2 s: pergunta-gancho sobre o objeto ("Como X faz Y?") com o objeto inteiro em cena, música animada já tocando.
- 2 a 5 s: contexto rápido, cortes a cada 1 a 1,5 s, câmera em movimento constante.
- 5 a 6 s: desaceleração (rampa de 0,5 s) e corte transversal abrindo o objeto.
- 6 a 11 s: tempo lento (0,25x a 0,35x): mostra o ciclo interno uma vez, com setas/fluxo e rótulos.
- 11 a 12 s: aceleração de volta (rampa de 0,5 s), repete o ciclo rápido (2x a 3x) para mostrar a cadência.
- 12 a 15 s: fecha o objeto, resultado final (número ou efeito) + frase de impacto/loop para o começo.
Tom: curioso, direto, sem enrolação, frases de 5 a 9 palavras. Virada = o detalhe contraintuitivo ("o segredo é o contrário do que parece").
Exemplo ORIGINAL (tema inventado: "como uma eclusa levanta um barco"), ~40 palavras:
> "Como um barco sobe uma ladeira de água? Primeiro, o portão de baixo fecha. Agora devagar: a água entra pelo fundo, sem bomba nenhuma, só gravidade. O barco vai subindo junto. Quando os dois níveis se igualam, o portão de cima abre. Simples assim."
Marcação: gancho (barco chegando) / portão fecha (rápido) / câmera lenta no corte transversal com água subindo e setas ciano / aceleração, portão de cima abre / barco sai.

## Direção de arte
Paleta (hex, adaptada de referência: neutros escuros + ciano/laranja de destaque):
- Céu/fundo: #0d1b2a (noite) ou #6ec6ff (dia); chão neutro #2b2f36 / #4a4f57.
- Metal claro #c9ced6, metal escuro #4b525c, ferrugem #8a4b2a, madeira #8b5a2b, água #2f8fd8 com topo #7fd0ff.
- Destaque energia/fluxo: ciano #29e0d0; calor/peça móvel: laranja #ff8a1f; vermelho segurança #e23b3b; verde ok #4be37a.
- Texto: branco #ffffff com contorno #0a0a0a.
Estilo visual: cubos de lado uniforme (voxel 1 unidade), paleta limitada de 16 a 24 cores no total, sem gradiente suave (banding proposital), sombras duras. Sem anti-aliasing (renderer `antialias:false`).
Personagens: bonecos voxel simples (cabeça 3x3x3, corpo 3x4x2) servem só como escala; podem ser omitidos. Nada de marcas/logos.
Cenário: diorama isométrico flutuando (ilha cúbica) com fundo liso e grade sutil; peças móveis separadas e animadas.
Texturas: sem textura de imagem; cor por vértice/instância; opcional dither 2x2 no shader para cantos.

## Luz
- DirectionalLight forte (#fff4e0) a 45 graus, sombra dura (mapSize 1024, `shadow.radius=1`, `PCFShadowMap`), `shadow.bias=-0.0005`.
- AmbientLight/Hemisphere fraca (#27364a) para sombra azulada.
- Realce ciano via `PointLight` pequeno ou emissive (cor `#29e0d0`, `emissiveIntensity=1.5`) nas peças em funcionamento.
- Toon/cel opcional: `MeshToonMaterial` com `gradientMap` de 3 passos (NearestFilter) para faces com 3 tons.
- Sem bloom pesado; bloom leve (0.3) só nos elementos de energia.

## Câmera
- Padrão: `OrthographicCamera` isométrica (azimute 45 graus, elevação ~35,264 graus), zoom por `camera.zoom`. Alternativa: perspectiva com FOV 20 a 25 (quase ortográfica) para movimentos de dolly.
- Planos (medido na referência de YouTube: 5,7 s por plano; no vertical curto use 1 a 2,5 s por plano e 3 a 5 s no trecho de câmera lenta).
- Movimentos: órbita lenta de 20 a 40 graus; push-in no corte; slide lateral seguindo fluxo; corte seco a cada ideia; "pixel snap" (arredondar posição da câmera ao pixel do render interno para evitar tremor de borda).
- Cortes: seco; troca de escala (macro) a cada 2 a 3 planos; nunca mais de 2 movimentos simultâneos.

## Animação e tempo
- Dois relógios: `real_t = frame/30` (para música/legenda) e `scene_t` (tempo da simulação). `scene_t += dt * speed(real_t)`, onde `speed` é uma curva por keyframes: 1.0, rampa 0,5 s para 0.3 (câmera lenta), mantém, rampa de volta para 1.0 e depois 2.5. Isso produz "desacelera para mostrar por dentro e acelera de novo" sem quebrar o áudio.
- Câmera lenta com 30 fps de saída: se `speed` < 1, a lógica avança menos por quadro; para suavidade, anime por funções contínuas de `scene_t` (sem estados discretos).
- Peças mecânicas: rotação em passos discretos de 15 graus a 30 graus em "ticks" de 1/12 s para parecer pixel art (snap de animação, 12 quadros/s de animação dentro de 30 fps).
- Partículas: cubos pequenos InstancedMesh (fumaça, água, faísca) com vida curta.
- Entrada de peças: "pop" com escala 0 para 1 com overshoot 1.15 em 0,2 s, na batida da música.
- Corte transversal: plano de recorte (`renderer.localClippingEnabled=true`, `material.clippingPlanes`) animando a posição do plano; ou remover fileiras de voxels por camada.

## Som
- Música animada (chiptune ou eletrônica leve de 110 a 130 BPM), CC0 (Kenney, OpenGameArt) ou gerada por código (WebAudio, onda quadrada); sidechain/ducking quando fala.
- Cortes e pops no tempo da batida (cada 0,5 s a 120 BPM); o trecho de câmera lenta usa filtro passa-baixa (cutoff 800 Hz) e pitch -3 a -5 semitons na música, volta ao normal na aceleração (efeito "tape stop/start").
- Efeitos: blip de pixel nos rótulos, whoosh curto nos cortes, clique mecânico no ciclo.
- Narração: voz clara, rápida, TTS livre; nível -16 LUFS (estimativa de prática).

## Receita three.js
Projeto: `index.html`, `scene.js`, função `renderFrame(i)` determinística; headless (Playwright), captura do canvas, `ffmpeg -f image2pipe -framerate 30 -i - -vf scale=1080:1920:flags=neighbor -c:v h264_nvenc -pix_fmt yuv420p`; depois muxar áudio.
1. Render pixelado: renderer em 270x480 (`renderer.setSize(270,480,false)`) dentro de canvas CSS 1080x1920 com `image-rendering: pixelated`; ou `WebGLRenderTarget` pequeno + quad com `NearestFilter`. `setPixelRatio(1)`, `antialias:false`.
2. Mundo: `InstancedMesh(new BoxGeometry(1,1,1), new MeshLambertMaterial(), N)`; cor por instância com `setColorAt`; matriz com `setMatrixAt`; `instanceMatrix.needsUpdate=true` quando animar. Um InstancedMesh por "peça móvel" (para transformar o grupo inteiro).
3. Voxelizar do zero: função `box(x,y,z,w,h,d,color)` que preenche cubos em um array; `fromHeight/fromShape` para formas (casco, tubo, engrenagem de 12 dentes por laço polar).
4. Voxelizar um modelo existente (opcional): `Raycaster`/teste de ponto dentro de malha em grade (artigo Codrops) com modelos CC0 do Quaternius/Kenney; converter para cubos de 1 unidade.
5. Água/fluido: camada de InstancedMesh com altura animada por `scene_t`; topo com cor mais clara; ondulação por seno em Y quantizada ao voxel.
6. Setas/fluxo: sequência de cubos pequenos animados em fila (`offset = (scene_t*v) % spacing`), cor ciano; setas voxel em formato de seta 3D.
7. Rótulos: sprites pixel (canvas 2D desenhado com fonte pixel, `NearestFilter`, `SpriteMaterial`), com linha-guia (LineSegments de 1 pixel de espessura) apontando para a peça; surgem com "pop".
8. Câmera ortográfica isométrica: `new OrthographicCamera(-w/2,w/2,h/2,-h/2,.1,200)`, `position.set(d,d*.8165,d)` e `lookAt(0,0,0)`; zoom por `camera.zoom = ...; camera.updateProjectionMatrix()`.
9. Câmera lenta: curva `speed(t)` por keyframes + `scene_t` acumulado; todas as animações usam `scene_t`.
10. Corte transversal: `material.clippingPlanes=[new THREE.Plane(new THREE.Vector3(0,0,-1), c)]`, animar `c`; adicionar tampa (cap) por plano colorido atrás do corte, ou revelar "interior" já modelado dentro do casco.
11. Pós-processo (opcional, leve): paleta fixa por shader (quantizar cor RGB para 4 níveis por canal: `floor(c*4.)/4.`), dither 2x2.
12. Efeito Codrops "pixel para voxel" (abertura): vídeo/imagem como grade de InstancedMesh que cai (Rapier) ou sobe; use para transições entre cenas.
13. Recursos livres CC0: Kenney (voxel/low poly, áudio, UI), Quaternius (modelos), Poly Haven (HDRI se quiser reflexo), OpenGameArt (chiptune). Fontes OFL pixel.
Truques de determinismo: `mulberry32(seed)` no lugar de `Math.random`; nada de `Date.now()`; pré-calcular posições dos cubos antes do frame 0.

## Checklist do crítico
- Cubos de tamanho uniforme, bordas nítidas (sem suavização) e no máximo ~24 cores?
- O ritmo muda: rápido no contexto, lento no "como funciona", rápido de novo? A curva `speed` realmente produz câmera lenta (nao só zoom)?
- Rótulos com linha-guia aparecem no momento da palavra falada?
- Cor de energia (ciano/laranja) usada só em quem está funcionando?
- Os cortes batem na batida da música (tolerância 2 quadros)?
- Legenda legível em celular? Palavra-chave em destaque?
- Nenhuma marca real (F1, empresas), nenhum personagem de terceiros? Explicação tecnicamente correta (confira o fato antes)?
- 9:16, 30 fps constantes, render determinístico?

## Prompt pronto
```
Leia o guia estilos/engineered-within-pixel.md inteiro e faça uma demo de 15 s em 1080x1920 (9:16), 30 fps, sobre <COMO FUNCIONA X, tema original>.
Use three.js com renderização quadro a quadro determinística, headless, sem abrir janela. Render interno 270x480 ampliado 4x com NearestFilter, câmera ortográfica isométrica, mundo de cubos com InstancedMesh, paleta do guia.
Estrutura: pergunta-gancho (0 a 2 s), contexto rápido, câmera lenta com corte transversal (curva de velocidade com rampas de 0,5 s), aceleração de volta, fecho com resultado. Roteiro de ~40 palavras, rótulos pixel com linha-guia, legenda queimada, música animada CC0 com efeito de pitch na câmera lenta, efeitos sonoros CC0.
Não use marcas, logos nem personagens de terceiros. Ao final rode o "Checklist do crítico", corrija o que reprovar e mostre o mp4.
```
