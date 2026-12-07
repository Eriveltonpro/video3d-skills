# Estilo Zack D. Films

Guia para um agente de IA (Claude Code, Antigravity) recriar o estilo "3D quase fotorrealista, explicação curta de como algo funciona / por que acontece" gerando uma cena three.js renderizada quadro a quadro (nenhuma IA de vídeo envolvida).

## Referências
- Canal: https://www.youtube.com/@zackdfilms/shorts
- Vídeo 1 estudado: https://www.youtube.com/watch?v=r0g9NiQ9W5o ("How Chainsaw Protective Pants Work", aprox. 8,9 mi de views na data do estudo, 07/12/2026)
- Vídeo 2 estudado: https://www.youtube.com/watch?v=YB79U9rIeqc ("How Deflation Traps The Economy", aprox. 7,9 mi de views)
- Método: baixei os 2 Shorts em 480p, extraí 14 quadros de cada em mosaico, li a legenda automática e medi ritmo de fala.
- Aviso: estude o ESTILO. Não copie personagens, roteiros, falas, nome ou marca do canal (o canal coloca o próprio nome em objetos da cena; você não deve reproduzir o nome dele, use o seu). Invente seus próprios temas.
- Limite do estudo: só baixei vídeo sem faixa de áudio; para som só afirmo o que as legendas automáticas marcam como [music].

## Por que funciona (fatos observados)
- Começa direto na ação, sem saudação: ou uma situação em 2a pessoa ("Você está prestes a comprar...") ou o acidente em curso ("Quando a motosserra escorrega...").
- Duração curta, 24,8 s e 34,6 s: um único conceito explicado em cadeia de causa e efeito. Cada frase é um passo do mecanismo.
- A explicação é visual: o que a frase diz aparece em macro ou em corte-secção (camadas do tecido, engrenagem, fibras puxadas). O espectador "vê o interior" do objeto. Isso é o principal diferencial.
- Ritmo de fala moderado e claro: 2,81 palavras/s (94 palavras em 33,5 s) e 2,91 palavras/s (67 palavras em 23 s).
- Cor chapada muito saturada e um fundo ciano liso no macro deixam o objeto se destacar no feed.
- Fecha na consequência prática ("tudo isso num instante antes de você se machucar", "empresas cortam empregos para sobreviver"), sem CTA.
- Humor visual: rostos exagerados (olhos grandes, sobrancelhas, caretas) em personagens realistas.

## Formato
- Proporção 9:16 (fonte 1080x1920, medi em 480x854), 29,97 fps.
- Duração típica: 25 a 35 s. Alvo da demo do kit: 15 s.
- Legendas: SIM, queimadas, por FRASE CURTA (2 a 4 palavras por vez, palavras novas entram em sequência), centralizadas a cerca de 78% da altura (y medido ~335 de 427 no mosaico). Texto branco, sans semi-bold, com sombra suave escura (sem contorno grosso). Fonte menor que a do estilo "palavra por palavra".
- Elementos gráficos dentro da cena 3D: etiqueta de preço, balão de fala em forma de bolha, setas verdes luminosas, cartaz "SALE" com preço riscado: tudo diegético, como objeto 3D.

## Roteiro
Estrutura medida:
- Vídeo da motosserra (23 s de fala): 0 a 2,8 s gancho de ação (escorrega e bate na perna) → 2,8 a 10 s o primeiro efeito (rasga o tecido externo, atinge as fibras) → 10 a 17 s o mecanismo (fibras puxadas e enroladas na engrenagem) → 17 a 23 s resultado (a corrente trava num instante antes de ferir).
- Vídeo da deflação (33,5 s): 0 a 7,8 s situação cotidiana específica ($50 vira $40) → 7,8 a 14 s comportamento aprendido (esperar economiza) → 14 a 25 s escala (milhões de pessoas, lojas cortam preço, esperar parece ainda mais esperto) → 25 a 33,5 s consequência final (menos gasto, empresas lucram menos, cortam empregos e salários).
- 2,8 a 2,9 palavras/s. Para 15 s, 40 a 45 palavras. Frases de 8 a 14 palavras, 1 frase a cada ~3 s.
- Tom: explicador calmo, objetivo, em 2a pessoa ou voz passiva simples, sem gíria, sem piada falada (o humor é visual).
- Virada final: consequência em cadeia ("e isso causa...") ou o "por que protege/falha". Sem CTA.

Exemplo ORIGINAL (tema inventado, aprox. 20 s, 55 palavras):
"Quando você aperta o fecho de velcro, milhares de ganchinhos minúsculos agarram milhares de laços. Cada gancho segura quase nada. Mas juntos, eles seguram o peso de uma pessoa. Ao puxar devagar, os ganchos soltam um a um. Mas se puxa rápido, todos resistem ao mesmo tempo. É por isso que o velcro faz esse barulho de rasgo."

## Direção de arte
- Estética: 3D tipo motor de jogo, quase fotorreal, materiais com microdetalhe (trama do tecido, fibras individuais, poros, rebites). Parece render de Unreal Engine.
- Fundo do macro: cor sólida ciano brilhante (estimada `#14B8E8`), sem cenário; a "câmera do laboratório" isola o objeto. Em cenas sociais: loja real (azul `#2E7FC4`, prateleiras, iluminação fluorescente de teto), rua, parquinho.
- Paleta estimada dos quadros (verificar na imagem):
  - Ciano de fundo `#14B8E8`; laranja do tecido/uniforme `#F26A21`; vermelho da motosserra `#E63323`
  - Cinza metálico `#A8ABB0` e grafite `#3A3C40`; fibras cinza-claras `#D8D8DC`; verde luminoso de seta `#4AF08A`
  - Camiseta verde `#33B04A`, magenta `#B0268C`, branca `#F2F2F2`, azul `#2A8ADD`
  - Etiqueta de preço branca com vermelho `#D6242B`
- Personagens: humanos realistas estilizados (cabeça grande, olhos e sobrancelhas muito expressivos, pele lisa, cabelo texturizado), roupas lisas de cor chapada. Não há deformação cartunesca de corpo, só de rosto.
- Props de marca diegética: texto (nome do canal/loja) impresso em objetos da cena. Faça o mesmo com SEU nome ou um nome fictício.
- Corte-secção: camadas do material empilhadas (tecido externo laranja, fibras cinza em camadas, camada azul interna, pele) com cores distintas e bordas finas.

## Luz
- Estúdio: luz suave grande (softbox) de cima e de lado, sombra macia e curta, brilho especular claro em metal e plástico, rim light fraca azulada.
- Macro: profundidade de campo rasa (fundo e primeiro plano desfocados), reflexos nítidos na barra metálica.
- Cena de loja: luz fluorescente retangular de teto, sombras difusas, ambiente neutro-frio.
- Sem névoa volumétrica; contraste moderado, cores altamente saturadas; exposição clara (high-key).

## Câmera
- Movimento contínuo, câmera "viva": deslize lateral ao longo da corrente da serra, push-in nas fibras, órbita parcial ao redor da engrenagem, plano de baixo para cima no personagem.
- Dentro da mesma tomada ocorre quase sempre troca de assunto por "salto" de câmera: não medi cortes por detecção segura (cortes não aparecem com limiar convencional); pelos mosaicos de 14 quadros por vídeo vi ~10 a 12 composições distintas em 25 s, o que dá aprox. 2 a 3 s por composição. Detecção sensível (limiar 0,08) marcou 12 mudanças no vídeo de 25 s (aprox. 1,9 s) e 64 no de 35 s (valor inflado por ruído/movimento, não confiar).
- Lentes: macro com FOV estreito (25 a 35 graus) e DOF forte; planos de pessoa com FOV 45 a 55 e leve grande-angular em close (cria distorção cômica no rosto).
- Quadros de ação reais (escorrega, impacto) usam câmera quase no ponto de impacto, aproximadamente 20 cm do objeto.

## Animação e tempo
- Animação "física" primeiro: tecido rasga, fibras se enrolam, corrente gira, preços mudam. Qualidade vem da simulação visível do mecanismo explicado.
- Personagens: poses expressivas rápidas, faces com micro-expressões (sorriso torto, olhar de lado) mantidas por 1 a 2 s. Movimentos corporais simples e curtos.
- Easing: `easeInOutCubic` para câmera, `easeOutBack` leve em etiquetas e setas que aparecem (pop), seta verde pulsa em loop.
- Sincronia: o evento visual cai exatamente na palavra-chave da frase (rasga na palavra "rasga"). Legenda curta acompanha cada ideia.

## Som
- Música instrumental discreta sob a narração (legendas automáticas marcam [music] 1 a 2 vezes por vídeo, mais forte nas viradas); narração limpa, voz neutra.
- Efeitos sugeridos (não medidos): rasgar, motor, clique, "pop" de etiqueta. Use CC0.

## Receita three.js
Tudo determinístico: `t = frame / fps`; renderizar PNG por quadro (1080x1920, 30 fps) e montar com ffmpeg `h264_nvenc`.

1. Renderer: `antialias:true`, `ACESFilmicToneMapping`, `SRGBColorSpace`, `PCFSoftShadowMap`, `physicallyCorrectLights` padrão do r160+. Fundo: `scene.background = new THREE.Color(0x14b8e8)` para macro.
2. Materiais "fotorreais": `MeshPhysicalMaterial` com `roughness`, `metalness`, `clearcoat` (plástico da motosserra), `sheen` (tecido), `normalMap` e `roughnessMap` de texturas Poly Haven CC0 (fabric, metal, wood, concrete), `normalScale` ~1.
3. Fibras/tecido: `InstancedMesh` de cilindros finos ou `TubeGeometry` por fibra (centenas), com deslocamento por `t` em um `ShaderMaterial` ou atualizado na CPU; trama do tecido por textura repetida em `PlaneGeometry` subdividida. Para rasgo: duas metades de plano com vértices deslocados por ruído e `alphaTest` na borda irregular.
4. Corte-secção: `THREE.Plane` + `renderer.localClippingEnabled = true` com `material.clippingPlanes`. Camadas empilhadas como `BoxGeometry` finas de cores distintas.
5. Luz: `RectAreaLight` (precisa de `RectAreaLightUniformsLib.init()`) como softbox principal (intensidade 5 a 8), `DirectionalLight` fraca para sombra, `scene.environment` com HDRI de estúdio Poly Haven (CC0) com intensidade 0,6.
6. DOF: `BokehPass` (de `three/examples/jsm/postprocessing`) com `focus` animado, `aperture` 0,0002 a 0,0005. Ou DOF falso por camadas.
7. Pós: `UnrealBloomPass` fraco (0,15) e leve `SSAO/GTAOPass`. Correção de cor para saturação alta.
8. Personagens humanos: modelos CC0 Quaternius/Kenney (estilizados, low-poly), ou personagens simples feitos de esferas/cápsulas com cabeça maior; morph targets para expressão (sorriso, sobrancelha). Mixamo (rig e animações) só se a licença do momento permitir o uso do vídeo final e sem redistribuir os arquivos no kit.
9. Elementos diegéticos: etiqueta de preço = `PlaneGeometry` com `CanvasTexture` (texto) e fio com `TubeGeometry`; balão de fala 3D com `ExtrudeGeometry` de forma de bolha; setas = `ShapeGeometry` com `MeshBasicMaterial` emissivo verde e `UnrealBloomPass`.
10. Legendas: canvas 2D sobreposto, frases de 2 a 4 palavras a 78% da altura, branca com sombra suave (`shadowBlur` 12, rgba(0,0,0,0.6)), fonte Inter/Montserrat SemiBold (OFL), ~54 px em 1080 de largura.
11. Câmera: `PerspectiveCamera(30, 9/16, 0.01, 100)` no macro, `45` em pessoas; mover com keyframes e `lerp` com easing. Pontos de mira (target) animados.

## Checklist do crítico
- O primeiro quadro já está dentro da ação (sem logo/título)?
- O fundo do macro é um ciano chapado e o objeto está nítido com DOF coerente?
- Existe pelo menos 1 corte-secção ou macro que mostra o mecanismo (não apenas o objeto de fora)?
- A cor é saturada e limpa (laranja, vermelho, ciano, verde), sem cinza lavado?
- Materiais têm trama/poros/rebites visíveis em close (sem superfície lisa de plástico genérico)?
- Rosto de personagem tem expressão exagerada e pelo menos 1 plano de reação?
- Cada frase do roteiro tem uma imagem de apoio no mesmo segundo?
- Legenda por frase curta (2 a 4 palavras), 78% da altura, sombra suave, sem sair da área segura?
- Palavras por segundo entre 2,7 e 3,0? Final em consequência, sem CTA?
- Marca/nome copiado do canal original? (não pode)

## Prompt pronto
Cole no agente junto com este guia:

"Leia este guia (estilo Zack D. Films) e faça uma demo de 15 s sobre <TEMA: como algo funciona ou por que algo acontece>. Use three.js, renderize quadro a quadro em 1080x1920 a 30 fps (tempo = frame/fps), monte com ffmpeg h264_nvenc. Escreva o roteiro original (40 a 45 palavras, 1a frase já dentro da ação, cadeia de causa e efeito, fecho na consequência). Fundo ciano chapado no macro, MeshPhysicalMaterial com texturas Poly Haven CC0, pelo menos 1 corte-secção e 1 macro com DOF, 1 personagem com expressão exagerada, legenda por frase curta a 78% da altura. Ao final rode o checklist do crítico sobre 8 quadros e corrija. Use só recursos CC0 (Poly Haven, Quaternius, Kenney) e coloque o SEU nome, não o do canal estudado."
