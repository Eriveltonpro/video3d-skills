import * as THREE from 'three';

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, k) => a + (b - a) * k;
export const prog = (t, ini, fim) => clamp((t - ini) / (fim - ini));

export const ease = {
  linear: k => k,
  in: k => k * k * k,
  out: k => 1 - Math.pow(1 - k, 3),
  inOut: k => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2),
  back: k => 1 + 2.70158 * Math.pow(k - 1, 3) + 1.70158 * Math.pow(k - 1, 2),
  elastic: k => (k === 0 || k === 1 ? k : Math.pow(2, -10 * k) * Math.sin((k * 10 - 0.75) * (2 * Math.PI / 3)) + 1),
};

// chaves: [[tempo, valor], ...] valor = número, array ou THREE.Vector3; e = nome do easing
export function chave(t, chaves, e = 'inOut') {
  if (t <= chaves[0][0]) return copiar(chaves[0][1]);
  for (let i = 0; i < chaves.length - 1; i++) {
    const [t0, v0] = chaves[i];
    const [t1, v1] = chaves[i + 1];
    if (t <= t1) return misturar(v0, v1, ease[e](prog(t, t0, t1)));
  }
  return copiar(chaves[chaves.length - 1][1]);
}

function copiar(v) { return v?.clone ? v.clone() : Array.isArray(v) ? [...v] : v; }
function misturar(a, b, k) {
  if (typeof a === 'number') return lerp(a, b, k);
  if (a.isVector3) return a.clone().lerp(b, k);
  return a.map((x, i) => lerp(x, b[i], k));
}

// aleatório com semente: mesmo resultado em todo render
export function rng(semente = 1) {
  let s = semente >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let x = s;
    x = Math.imul(x ^ (x >>> 15), x | 1);
    x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

// tremor determinístico (traço desenhado à mão, câmera na mão)
export function tremor(t, freq = 8, semente = 0) {
  const f = Math.floor(t * freq);
  const r = rng(f * 9973 + semente * 31);
  return [r() - 0.5, r() - 0.5, r() - 0.5];
}

// palavras.json -> qual palavra está sendo dita em t, e o tempo em que uma palavra-chave aparece
export function palavraEm(t, palavras) {
  let i = palavras.findIndex(p => t >= p.ini && t < p.fim);
  return i >= 0 ? { ...palavras[i], i } : null;
}
export function quando(palavra, palavras, ocorrencia = 1) {
  const alvo = normalizar(palavra);
  let n = 0;
  for (const p of palavras) if (normalizar(p.palavra) === alvo && ++n === ocorrencia) return p.ini;
  return null;
}
const normalizar = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');

// legenda em blocos de N palavras sincronizada com a voz
export function blocoDeLegenda(t, palavras, porBloco = 3) {
  const atual = palavraEm(t, palavras);
  if (!atual) return null;
  const ini = Math.floor(atual.i / porBloco) * porBloco;
  return { palavras: palavras.slice(ini, ini + porBloco), ativa: atual.i - ini };
}

// textura a partir de canvas 2D (papel, letreiro, legenda, rabisco)
export function texturaCanvas(largura, altura, desenhar) {
  const c = document.createElement('canvas');
  c.width = largura; c.height = altura;
  desenhar(c.getContext('2d'), largura, altura);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

// legenda grande estilo shorts, num plano preso à câmera
export function criarLegenda(camera, { distancia = 2, largura = 1.1, fonte = 'Arial Black', cor = '#ffffff', destaque = '#ffd400' } = {}) {
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 256;
  const g = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const malha = new THREE.Mesh(
    new THREE.PlaneGeometry(largura, largura / 4),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthTest: false })
  );
  malha.renderOrder = 999;
  malha.position.set(0, -0.5, -distancia);
  camera.add(malha);
  let ultimo = '';
  return function atualizar(bloco) {
    const altVis = 2 * distancia * Math.tan((camera.fov * Math.PI) / 360);
    const larVis = altVis * camera.aspect;
    malha.scale.setScalar((larVis * 0.92) / largura);
    malha.position.y = -altVis * 0.22;
    const chaveTxt = bloco ? bloco.palavras.map(p => p.palavra).join(' ') + bloco.ativa : '';
    if (chaveTxt === ultimo) return;
    ultimo = chaveTxt;
    g.clearRect(0, 0, c.width, c.height);
    if (bloco) {
      const textos = bloco.palavras.map(p => p.palavra.toUpperCase());
      let tam = 96, espaco, total;
      do {
        g.font = `900 ${tam}px "${fonte}", sans-serif`;
        espaco = tam * 0.28;
        total = textos.reduce((s, x) => s + g.measureText(x).width, 0) + espaco * (textos.length - 1);
        tam -= 4;
      } while (total > c.width * 0.92 && tam > 40);
      g.textAlign = 'left'; g.textBaseline = 'middle';
      g.lineJoin = 'round'; g.lineWidth = tam * 0.2; g.strokeStyle = '#000';
      let x = (c.width - total) / 2;
      textos.forEach((txt, i) => {
        g.strokeText(txt, x, 128);
        g.fillStyle = i === bloco.ativa ? destaque : cor;
        g.fillText(txt, x, 128);
        x += g.measureText(txt).width + espaco;
      });
    }
    tex.needsUpdate = true;
  };
}
