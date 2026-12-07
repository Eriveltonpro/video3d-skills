// Cena de exemplo: boneco palito desenhado à mão andando num mundo 3D pintado.
// Regra de ouro: tudo é função do tempo t. Nada de Date.now(), Math.random() ou requestAnimationFrame aqui.

export default {
  async criar(ctx) {
    const { THREE, scene, camera, aj } = ctx;
    const r = aj.rng(7);

    scene.background = aj.texturaCanvas(512, 1024, (g, w, h) => {
      const gr = g.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0, '#8fc6ff'); gr.addColorStop(0.55, '#ffd9a8'); gr.addColorStop(1, '#ffb380');
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
    });
    scene.fog = new THREE.Fog('#ffd2a6', 18, 60);

    const chao = aj.texturaCanvas(1024, 1024, (g, w, h) => {
      g.fillStyle = '#7db35a'; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 2500; i++) {
        g.fillStyle = `hsla(${90 + r() * 30}, 45%, ${30 + r() * 30}%, 0.35)`;
        g.fillRect(r() * w, r() * h, 6 + r() * 30, 3 + r() * 8);
      }
    });
    chao.wrapS = chao.wrapT = THREE.RepeatWrapping;
    chao.repeat.set(8, 8);
    const solo = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.MeshStandardMaterial({ map: chao, roughness: 1 }));
    solo.rotation.x = -Math.PI / 2;
    solo.receiveShadow = true;
    scene.add(solo);

    const estrada = new THREE.Mesh(new THREE.PlaneGeometry(3, 200), new THREE.MeshStandardMaterial({ color: '#c9a36b', roughness: 1 }));
    estrada.rotation.x = -Math.PI / 2; estrada.position.y = 0.01; estrada.receiveShadow = true;
    scene.add(estrada);

    const copa = new THREE.MeshToonMaterial({ color: '#3f8f3a' });
    const tronco = new THREE.MeshToonMaterial({ color: '#7a4b2a' });
    for (let i = 0; i < 40; i++) {
      const lado = i % 2 ? 1 : -1;
      const x = lado * (3 + r() * 10), z = -i * 2.5 + r() * 2;
      const arv = new THREE.Group();
      const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.18, 1.4, 6), tronco);
      tr.position.y = 0.7;
      const cp = new THREE.Mesh(new THREE.IcosahedronGeometry(0.9 + r() * 0.5, 0), copa);
      cp.position.y = 1.9;
      tr.castShadow = cp.castShadow = true;
      arv.add(tr, cp); arv.position.set(x, 0, z);
      scene.add(arv);
    }

    scene.add(new THREE.HemisphereLight('#ffe9cf', '#4a6b3a', 1.1));
    const sol = new THREE.DirectionalLight('#fff1d6', 2.2);
    sol.position.set(6, 10, 4); sol.castShadow = true;
    sol.shadow.mapSize.set(2048, 2048);
    Object.assign(sol.shadow.camera, { left: -15, right: 15, top: 15, bottom: -15 });
    scene.add(sol, sol.target);
    this.sol = sol;

    // boneco palito: canvas redesenhado a cada quadro num plano que sempre olha para a câmera
    const c = document.createElement('canvas'); c.width = 256; c.height = 512;
    this.g = c.getContext('2d');
    this.texPalito = new THREE.CanvasTexture(c);
    this.palito = new THREE.Mesh(
      new THREE.PlaneGeometry(0.9, 1.8),
      new THREE.MeshBasicMaterial({ map: this.texPalito, transparent: true, alphaTest: 0.05 })
    );
    this.palito.position.y = 0.9;
    scene.add(this.palito);
    const sombra = new THREE.Mesh(new THREE.CircleGeometry(0.3, 24), new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: 0.25 }));
    sombra.rotation.x = -Math.PI / 2; sombra.position.y = 0.02;
    scene.add(sombra);
    this.sombra = sombra;

    scene.add(camera);
    this.legenda = aj.criarLegenda(camera);
  },

  desenharPalito(t) {
    const { g } = this;
    const fase = t * 7;
    const aj = this.aj;
    g.clearRect(0, 0, 256, 512);
    g.strokeStyle = '#111'; g.lineWidth = 9; g.lineCap = 'round'; g.lineJoin = 'round';
    const j = (n) => { const v = aj.tremor(t, 12, n); return [v[0] * 4, v[1] * 4]; };
    const linha = (pts, n) => {
      g.beginPath();
      pts.forEach(([x, y], i) => { const [dx, dy] = j(n + i); i ? g.lineTo(x + dx, y + dy) : g.moveTo(x + dx, y + dy); });
      g.stroke();
    };
    const quadril = [128, 300], ombro = [128, 170];
    const perna = (s, n) => linha([quadril, [128 + Math.sin(fase + s) * 50, 400], [128 + Math.sin(fase + s) * 70, 500]], n);
    const braco = (s, n) => linha([ombro, [128 + Math.sin(fase + s) * 45, 240], [128 + Math.sin(fase + s) * 60, 300]], n);
    perna(0, 1); perna(Math.PI, 5); linha([quadril, ombro], 9); braco(Math.PI, 12); braco(0, 16);
    const [hx, hy] = j(20);
    g.beginPath(); g.arc(128 + hx, 110 + hy, 52, 0, Math.PI * 2); g.fillStyle = '#fff'; g.fill(); g.stroke();
    g.fillStyle = '#111';
    g.beginPath(); g.arc(112, 104, 6, 0, 7); g.arc(146, 104, 6, 0, 7); g.fill();
    this.texPalito.needsUpdate = true;
  },

  atualizar(t, ctx) {
    const { camera, palavras, aj, THREE } = ctx;
    this.aj = aj;
    const z = -t * 1.6;
    this.palito.position.set(0, 0.9 + Math.abs(Math.sin(t * 7)) * 0.05, z);
    this.sombra.position.set(0, 0.02, z);
    this.desenharPalito(t);

    // plano 1 (0-3 s): frontal baixo, recuando junto. plano 2 (3 s+): lateral, travelling.
    if (t < 3) {
      const dist = aj.chave(t, [[0, 2.2], [3, 3.4]]);
      camera.position.set(0.3, 0.7, z - dist);
      camera.fov = 45;
    } else {
      const k = aj.ease.inOut(aj.prog(t, 3, ctx.config.duracao));
      camera.position.set(aj.lerp(4.5, 3.2, k), aj.lerp(1.6, 2.4, k), z + aj.lerp(1.5, 3, k));
      camera.fov = 35;
    }
    camera.updateProjectionMatrix();
    camera.lookAt(0, 1, z);
    this.palito.quaternion.copy(camera.quaternion);
    this.sol.position.set(6, 10, z + 4);
    this.sol.target.position.set(0, 0, z);

    this.legenda(aj.blocoDeLegenda(t, palavras, 3));
  },
};
