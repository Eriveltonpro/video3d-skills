# Estilo Histórias Roblox-like — blocos frenéticos, narrador rápido, virada no final

Guia para um agente de IA (Claude Code / Antigravity) gerar, em three.js renderizado quadro a quadro, histórias curtas absurdas com personagens de blocos articulados (original, sem marca), balões de fala, cortes rápidos e virada final. Este é um guia do ESTILO de "histórias de bloquinhos" que viralizam em Shorts, não de nenhum jogo ou marca.

## Referências
Pesquisa no YouTube Shorts/hashtags (#robloxstory, #robloxstories, #robloxtwist). Quatro Shorts estudados (baixados em baixa resolução 240x426, mosaico de 16 quadros, medição de cortes por detecção de cena 0,3; legenda automática só onde existia; vídeos apagados depois):
- https://www.youtube.com/shorts/mpbw0EzcWFg — história "trancada na geladeira como castigo" (34 s, ~372 mil views). Visto em quadros, legenda medida.
- https://www.youtube.com/shorts/6x4zqSChXhE — "giant babies were about to wreck ..., but then..." (14 s, ~2,4 mi views). Visto em quadros.
- https://www.youtube.com/shorts/WJ0__UWGyaU — história de escolha vermelho/azul com final triste (56 s, ~5,3 mi views, sem legenda). Visto em quadros.
- https://www.youtube.com/shorts/DEQp_qZS7FY — formato "robloxtopic" (51 s, ~983 mil views). Só contagem de cortes (legenda bloqueada por limite do YouTube, quadros não analisados).
Também listados na busca (não usados): "Roblox Stories With the Wildest Plot Twists" (Playit), "In This Town Roblox Stories Compilation".
Aviso: estudar o estilo, NÃO copiar. Não copie roteiros, falas, avatares, mapas ou marcas. Não use o nome, o logo, o estilo de rosto/corpo exato, o som "oof" nem ativos do jogo Roblox. Os personagens abaixo são blocos genéricos criados por código.

## Por que funciona
- Choque nos primeiros 1 a 2 s (acusação, ameaça, ordem absurda): o espectador fica para ver como termina.
- Tudo é dito por fala curta; quase não há momento sem informação nova (cortes de 1,5 a 2,2 s medidos).
- Premissa simples e universal (injustiça, ciúme, escola, família), logística visual pobre mas legível: personagem grande no quadro, cor forte de roupa.
- Virada no final reinterpreta o que o espectador viu ("quem era o vilão"); estimula comentário e replay.
- CTA curto ("curte e comenta") no fim: sobreposição de botão de gostei/inscrever visto em quadro (mpbw0EzcWFg).

## Formato
- Proporção: 9:16 (1080x1920), fonte dos Shorts medida em 240x426 de download mínimo, original em HD vertical.
- Duração medida: 14 s, 34 s, 51 s, 56 s. Para o kit: demo de 15 s; história completa recomendada 25 a 45 s.
- fps: 30 (r_frame_rate 30/1 nos arquivos).
- Legendas: balão branco arredondado com texto preto pequeno sobre a cabeça de quem fala (formato visto), mais legenda grande opcional no rodapé. Emoji flutuando sobre personagens (riso, coração partido, choro) como marcador emocional.

## Roteiro
Medido:
- mpbw0EzcWFg: 124 palavras em 34 s = 3,65 palavras/s (diálogo com falas de vários personagens), 21 cortes detectados = ~1,5 s por plano.
- DEQp_qZS7FY: 22 cortes em 51 s = ~2,2 s por plano.
- Regra da demo: narrador único (briefing do kit) a 3,5 a 4,0 palavras/s; um corte a cada 1,5 a 2,2 s; nenhum silêncio maior que 0,3 s.
Estrutura (extraída dos Shorts):
1. 0 a 2 s: gancho — fala do vilão/ordem absurda ou pergunta, personagem grande no centro.
2. 2 a 10 s: escalada — o protagonista reage, aliados/inimigos entram, cada fala = um plano.
3. ~60 a 70% do tempo: virada — fala que muda o sentido ("na verdade...", "mamãe, ela me trancou!" revelando outro lado), plano de reação do protagonista.
4. Final: consequência curta (justiça, ironia ou tristeza) + CTA de 1 frase.
Tom: dramático e exagerado, voz rápida, emoção explícita. Evite violência gráfica e conteúdo impróprio para menores.
Exemplo ORIGINAL (~20 s, tema inventado: "O zelador que trancou a escola"), ~72 palavras:
> "O zelador trancou a escola às oito da noite, comigo dentro! Eu bati na porta, gritei, e ele só disse: depois você agradece. Pensei em ligar pra polícia, mas o celular tinha acabado a bateria. Então ouvi um barulho enorme no corredor... e vi o teto desabando onde eu estava sentada. Ele tinha ouvido o prédio rachar horas antes. Ninguém acreditou nele, só eu. No dia seguinte, o nome dele estava no jornal. Curte se você também teria ficado com raiva!"
Marcação: (1) zelador grande no quadro + balão / (2) personagem batendo na porta (shake) / (3) corte para celular sem bateria / (4) estouro, teto cai, câmera treme / (5) revelação com zoom no zelador / (6) manchete no jornal / (7) CTA.

## Direção de arte
Paleta (hex, vista em quadros e adaptada: cores de roupa saturadas sobre cenário claro neutro):
- Cenário claro: piso #e6e6e6, parede #f2f2f2 com grade #cfcfcf (ambiente "branco liso" visto), céu pastel #f9a8c4 → #8ec9f2 (pôr do sol visto).
- Destaques de gameplay: vermelho #d92b2b, azul #1f3fd6, magenta #c21fd6, verde-avental #2f9e4f, madeira #8b5a2b.
- Pele/roupas: variar 8 a 12 cores saturadas por personagem; cabelo com 6 cores (castanho #5a3a28, loiro #e8c98a, rosa #e83f8f, azul-gelo #bfe3ff, preto #1a1a1a, verde-menta #7ee0c0).
- Texto: balão #ffffff, texto #111111, manchete #d92b2b.
Materiais: `MeshLambertMaterial`/`MeshToonMaterial` em cores chapadas, sem textura realista; brilho leve; sombra suave embaixo (blob).
Personagens (originais, SEM marca): corpo articulado de caixas, mas com proporções próprias — cabeça arredondada (BoxGeometry com `bevel` ou `CapsuleGeometry`), tronco e quadril em caixas, braços/pernas em cilindros ou caixas finas, mãos redondas pequenas. Rosto = textura de canvas com 2 olhos grandes + boca de 3 formas (neutra, aberta, triste) e sobrancelha. Evite o avatar clássico do jogo (cabeça amarela cilíndrica, rosto padrão, "R6/R15"): varie o desenho.
Cenário: ambientes de caixas baixos (loja, escola, rua, corredor, arena de obstáculos) com 1 ou 2 objetos de cena (porta, geladeira, TV de notícia) — props simples.
Texturas: grade leve no chão (CanvasTexture), nada de fotos.

## Luz
- `HemisphereLight` alta (#ffffff/#aab6c4, 0.9) para cenário claro e legível.
- `DirectionalLight` suave de cima, sombras suaves e curtas (ou sombra falsa por disco escuro sob o personagem).
- Momentos dramáticos: baixe luz ambiente para 0.35 e acenda uma `PointLight` colorida (vermelho para ameaça, azul para frio) por 0,3 a 0,6 s.
- Flash branco de 2 a 3 quadros no estouro/virada.

## Câmera
- Câmera de terceira pessoa por trás/lado do personagem (visto no vídeo de escolha vermelho/azul) e planos de reação em close.
- FOV 55 a 70 graus (grande angular para exagero, como visto).
- Duração média: 1,5 s (medido) a 2,2 s; planos de reação de 0,6 a 1,0 s.
- Movimentos: shake (amplitude 0.05 a 0.2, 6 a 10 quadros) no impacto; zoom rápido (FOV 65 para 45 em 0,25 s) na virada; linhas de velocidade (speed lines) em shader 2D no clímax; corte seco, whip-pan ocasional (0,2 s).
- Inserções: TV/notícia ("BREAKING NEWS" genérico, texto próprio) como painel dentro da cena; mostra consequência sem mais um plano.

## Animação e tempo
- Personagem articulado: pivôs em ombro, quadril, joelho; ciclo de caminhada senoidal (perna `sin(2πft)`, f=2 Hz), corrida f=3 Hz, braços levantados para pânico.
- Fala: boca abre e fecha pela envolvente do áudio (calcule por script a amplitude por quadro, ou alternância 6 a 8 Hz durante a fala).
- Squash & stretch (escala Y 0.85 a 1.15) em pulos/impactos; "pop" do balão de fala (escala 0 para 1.1 para 1.0 em 0,15 s).
- Emoji sobre a cabeça: sprite flutuando com seno.
- Física simples opcional: objetos caem (cannon-es/Rapier determinístico com passo fixo 1/30), ou simulados à mão.
- Ritmo: nada fica parado; micro-movimento de respiração (±1% escala) em personagens que só escutam.
- Todo tempo = `frame/30`; sem `Date.now`, `Math.random` sem semente.

## Som
- Narração: um narrador rápido e expressivo (TTS livre ou voz própria), 3,5 a 4,0 palavras/s; pode alterar o tom por personagem com pitch (±3 semitons).
- Música: loop eletrônico/tensão baixa por baixo (-18 dB), pico na virada (hit grave + silêncio de 0,2 s).
- Efeitos: pop de balão, whoosh nos cortes, impacto, sino de notificação, risada curta. Use CC0 (Kenney audio, Freesound CC0). NÃO use o efeito "oof" do jogo nem qualquer áudio de terceiros.

## Receita three.js
Projeto: `index.html` + `scene.js` com `renderFrame(i)` determinístico; headless via Playwright; captura do canvas; `ffmpeg -f image2pipe -framerate 30 -i - -c:v h264_nvenc -pix_fmt yuv420p` e mux com narração.
1. Personagem articulado original:
```js
function makeBlocky(o){ // o = {skin, shirt, pants, hair}
  const g=new THREE.Group(), M=c=>new THREE.MeshToonMaterial({color:c});
  const head=new THREE.Mesh(new THREE.CapsuleGeometry(.55,.25,4,12),M(o.skin)); head.position.y=2.7;
  const torso=new THREE.Mesh(new THREE.BoxGeometry(1.2,1.3,.7),M(o.shirt)); torso.position.y=1.65;
  const limb=(w,h,c)=>{const p=new THREE.Group(); const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,w),M(c)); m.position.y=-h/2; p.add(m); return p;};
  const armL=limb(.35,1.1,o.shirt),armR=limb(.35,1.1,o.shirt),legL=limb(.45,1.1,o.pants),legR=limb(.45,1.1,o.pants);
  armL.position.set(-.85,2.2,0); armR.position.set(.85,2.2,0); legL.position.set(-.3,1,0); legR.position.set(.3,1,0);
  g.add(head,torso,armL,armR,legL,legR); g.userData={armL,armR,legL,legR,head}; return g;}
```
   Cabelo: caixas ou esferas achatadas por cima da cabeça (`o.hair`).
2. Rosto: `CanvasTexture` 128x128 (2 olhos, boca, sobrancelhas, rubor), aplicado em um `PlaneGeometry` ligeiramente à frente da cabeça (z=+0.56); trocar o desenho de boca/expressão por `texture.needsUpdate` conforme a fala.
3. Marcha: `walk(char,t,f)`: `legL.rotation.x = Math.sin(t*2*Math.PI*f)*0.8; legR.rotation.x = -legL.rotation.x; armL.rotation.x = -legL.rotation.x*.7; ...`.
4. Cenário de caixas: salas = `BoxGeometry` com faces internas (`side:BackSide`) ou planos; grade no piso com `CanvasTexture` e `RepeatWrapping`; props simples (porta, geladeira, TV) em 3 a 6 caixas.
5. Balão de fala: `Sprite` ou plano que olha para a câmera; canvas 2D com retângulo arredondado branco (`roundRect`), texto preto 28 px com quebra automática; âncora sobre a cabeça; animação de pop por escala. Use `renderOrder` alto e `depthTest:false`.
6. Emoji flutuante: sprite com texto em canvas (use emoji de fonte do sistema ou ícones CC0 próprios).
7. Câmeras: lista de planos `{t0,t1,pos,lookAt,fov,shake}`; troca seca por `t`. Shake: `pos += noise(t*60)*amp` (use ruído por semente).
8. Linhas de velocidade: plano full-screen com `ShaderMaterial` desenhando raios radiais animados (hash por ângulo) com `intensity(t)`.
9. Flash/virada: `renderer.setClearColor`/overlay branco com alfa 1→0 em 3 quadros.
10. Legenda: overlay 2D (canvas) com palavras por tempo, destaque em cor da palavra atual (karaoke), fonte rounded bold livre (Baloo 2, Fredoka — OFL).
11. Lipsync: gere `amp[i]` por quadro do áudio (ffmpeg `astats`/numpy) e use `mouthOpen = amp[i] > limiar`.
12. Recursos livres CC0: Kenney (UI, props, áudio), Quaternius (props low poly), Poly Haven (apenas se quiser HDRI), OpenGameArt (loops). Não use assets do Roblox (Marketplace do jogo, ícones, fontes ou logos).
Dica de performance: cenário com poucos materiais, sombras desligadas ou só para um objeto; `renderer.setPixelRatio(1)` em 1080x1920.

## Checklist do crítico
- O gancho acontece nos primeiros 2 s, com personagem grande no quadro?
- Um corte a cada 1,5 a 2,2 s (nenhum plano parado > 3 s)? Narração a 3,5 a 4,0 palavras/s?
- Existe virada real (muda quem é culpado/qual é a verdade) entre 60% e 85% do tempo?
- Balões legíveis em celular (texto >= 3% da altura do quadro)?
- Personagens variados (8+ cores), proporções próprias, sem cópia do avatar de nenhum jogo, sem logo, sem texto "Roblox", sem áudio de terceiros?
- Final com consequência curta + CTA de 1 frase? Tom sem violência gráfica?
- 9:16, 30 fps constantes, render determinístico, áudio sincronizado?

## Prompt pronto
```
Leia o guia estilos/roblox-historias.md inteiro e faça uma demo de 15 s em 1080x1920 (9:16), 30 fps, com uma história absurda ORIGINAL sobre <TEMA> e virada no final.
Use three.js, renderização quadro a quadro determinística, headless, sem abrir janela, encode ffmpeg h264_nvenc. Personagens articulados de blocos criados por código (proporções próprias, nada de marca/logo/ativos de terceiros), cenário de caixas, balões de fala, shake, speed lines, flash na virada.
Roteiro de ~55 palavras (3,7 palavras/s) com marcação de planos de 1,5 a 2,2 s; narrador TTS livre rápido + música e efeitos CC0; legenda karaokê.
Ao final rode o "Checklist do crítico", corrija o que reprovar e mostre o mp4.
```
