---
name: camera-cinema
description: Linguagem de câmera de cinema traduzida para código three.js - escolhe o movimento pelo sentimento que a cena pede, escreve cada plano com começo, fim, velocidade e o que não muda, e dá o código de cada movimento (dolly, pan, órbita, grua, travelling, zoom, dolly zoom, câmera na mão, whip pan, revelação). Use ao planejar planos, mexer na câmera de um vídeo three.js ou quando pedirem algo "mais cinematográfico".
license: MIT
---

# camera-cinema

Adjetivo faz a IA chutar. Instrução de câmera diz o que fazer. "Cinematográfico" não é instrução; "dolly in lento de plano médio para close em 2 s, easing inOut, cabeça fica no terço superior" é.

## Cada plano tem 6 camadas
1. **Sujeito e ação** – quem faz o quê.
2. **Tamanho** – geral, conjunto, médio, close, detalhe.
3. **Ângulo e altura** – olho, plongée (de cima = pequeno, frágil), contra-plongée (de baixo = poder), zenital, holandês.
4. **Lente** – FOV three.js: 18-25 tele (achata, isola), 35-45 normal, 60-80 grande-angular (exagera profundidade e velocidade).
5. **Movimento** – um principal (dois no máximo, ligados por um gatilho).
6. **Ritmo e limites** – velocidade, easing, o que **não** muda (horizonte, altura, sujeito no terço).

Todo movimento é **selado**: começo, fim, duração, easing. "Pan para a direita" sozinho anda até o vídeo acabar.

## Escolher pelo sentimento
| quer que o público sinta | movimento |
|---|---|
| curiosidade, entrar no assunto | dolly in lento |
| revelação, escala, solidão | dolly out / grua subindo |
| tensão crescendo | dolly in muito lento + lente fechando |
| choque, descoberta | push rápido (0,3-0,5 s) ou dolly zoom |
| apresentar lugar | grua descendo do geral até o sujeito |
| acompanhar ação | travelling lateral na mesma velocidade do sujeito |
| poder, ameaça | contra-plongée parado ou subindo devagar |
| caos, urgência | câmera na mão (tremor) + cortes curtos |
| transição de ideia | whip pan com desfoque + corte no meio do giro |
| olhar o objeto por inteiro | órbita de 30-90° |

Parecidos que não são iguais: **pan** gira a câmera parada; **travelling** move a câmera inteira de lado. **Zoom** muda o FOV (nada de paralaxe); **dolly** move a câmera (paralaxe real). Use dolly por padrão: paralaxe é o que dá cara de 3D.

## Código (dentro de `atualizar(t, ctx)`, com `aj` do video3d-motor)
```js
const k = aj.ease.inOut(aj.prog(t, ini, fim));            // 0→1 no plano

// dolly in: aproxima no eixo do olhar
camera.position.lerpVectors(posIni, posFim, k); camera.lookAt(alvo);

// pan: câmera parada, alvo anda
camera.lookAt(alvoIni.clone().lerp(alvoFim, k));

// órbita
const ang = aj.lerp(a0, a1, k);
camera.position.set(alvo.x + Math.sin(ang) * raio, altura, alvo.z + Math.cos(ang) * raio); camera.lookAt(alvo);

// grua: sobe e inclina
camera.position.y = aj.lerp(0.5, 6, k); camera.lookAt(alvo);

// zoom óptico
camera.fov = aj.lerp(40, 22, k); camera.updateProjectionMatrix();

// dolly zoom (vertigem): distância e FOV em sentidos opostos mantendo o sujeito do mesmo tamanho
const d = aj.lerp(4, 1.5, k);
camera.fov = 2 * Math.atan(larguraSujeito / (2 * d)) * 180 / Math.PI; camera.updateProjectionMatrix();
camera.position.copy(alvo).add(dir.clone().multiplyScalar(d)); camera.lookAt(alvo);

// câmera na mão: some por cima de qualquer movimento
const [x, y] = aj.tremor(t, 6, 3); camera.position.x += x * 0.03; camera.position.y += y * 0.03;

// whip pan: giro de 0,25 s, corte no meio (troque a cena quando k > 0.5) + motion blur no pós
```
Sempre `camera.updateProjectionMatrix()` depois de mudar `fov`.

## Regras que mais importam
- **Quadro 0 é a miniatura**: componha bonito desde o primeiro quadro, nunca preto.
- **Vertical 9:16**: movimentos verticais, grua e profundidade funcionam; pan lateral fica apertado. Deixe a faixa de legenda (terço inferior) e a área de botões (direita) livres.
- **Escala precisa de régua**: em plano geral, ponha algo de tamanho conhecido (pessoa, carro, porta).
- **Geografia antes da ação**: um plano aberto mostrando onde estamos antes dos closes.
- **Eixo de 180°**: quem anda para a direita continua indo para a direita no plano seguinte.
- **Planos encurtam perto do clímax**; segure um pouco mais antes da revelação.
- **Na dúvida, parado.** Se a cena não funciona parada, movimento nenhum salva. Depois acrescente um movimento.
- Corte cai numa palavra forte da narração ou num batida da música (1 batida = 60/BPM s).

Créditos: vocabulário e regras adaptados de [AustinZ21/cinematic-skills](https://github.com/AustinZ21/cinematic-skills) (MIT), reescrito em português com o código three.js.
