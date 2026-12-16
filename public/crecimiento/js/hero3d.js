/* ═══════════════════════════════════════════════════════════
   CRECER LAB · hero3d.js
   Escultura webgl: espiral de crecimiento en azulejos marfil,
   hilo naranja, esfera luminosa y enjambre de cubos.
   Three.js r128 (UMD local) · sin dependencias externas.
   ═══════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const hero = document.getElementById('inicio');
  const wrap = document.getElementById('heroCanvasWrap');
  const canvas = document.getElementById('heroCanvas');
  if (!hero || !wrap || !canvas) return;

  const reducedMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const smoothstep = (t) => t * t * (3 - 2 * t);
  const ORANGE = 0xFF4A17;
  const ORANGE_HOT = 0xFF6A3D;
  const STATE = {
    ready: false, revealed: false, progress: 0, introStart: 0, introActive: false,
    visible: true, failed: false, pulseT: 1, excite: 0, px: 0, py: 0, pxS: 0, pyS: 0
  };

  function fallback() {
    if (STATE.failed) return;
    STATE.failed = true;
    hero.classList.add('no-gl');
    canvas.style.display = 'none';
  }

  function hasWebGL() {
    try {
      const c = document.createElement('canvas');
      return !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl')));
    } catch (e) { return false; }
  }

  /* ─────────── reveal hook ─────────── */
  function init() {
    if (!window.THREE || !hasWebGL()) { fallback(); return; }
    let THREE;
    try { THREE = window.THREE; } catch (e) { fallback(); return; }

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas, antialias: true, alpha: true, powerPreference: 'high-performance', premultipliedAlpha: true
      });
      if (!renderer.getContext()) throw new Error('no-webgl');
    } catch (e) { fallback(); return; }

    renderer.setClearColor(0x000000, 0);
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.02;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.autoClear = true;

    const scene = new THREE.Scene();

    /* ─────────── deterministic random ─────────── */
    function mulberry32(a) {
      return function () {
        a |= 0; a = (a + 0x6D2B79F5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }
    const rand = mulberry32(20260316);

    /* ─────────── lights ─────────── */
    const hemi = new THREE.HemisphereLight(0xFFFBF3, 0xBFB6A5, 0.62);
    scene.add(hemi);

    const key = new THREE.DirectionalLight(0xFFF3E0, 0.72);
    key.position.set(8, 14, 9);
    key.castShadow = true;
    key.shadow.mapSize.width = 2048;
    key.shadow.mapSize.height = 2048;
    key.shadow.camera.left = -8.5;
    key.shadow.camera.right = 8.5;
    key.shadow.camera.top = 9.5;
    key.shadow.camera.bottom = -4;
    key.shadow.camera.near = 1;
    key.shadow.camera.far = 38;
    key.shadow.bias = -0.0006;
    key.shadow.normalBias = 0.025;
    key.shadow.radius = 3;
    key.target.position.set(0, 1.6, 0);
    scene.add(key.target);
    scene.add(key);

    const rim = new THREE.DirectionalLight(0xFF7C4A, 0.34);
    rim.position.set(-9, 4, 7);
    scene.add(rim);

    const fill = new THREE.DirectionalLight(0xFFF6EA, 0.12);
    fill.position.set(2, 3, -10);
    scene.add(fill);

    /* ─────────── world groups ─────────── */
    const tilesGroup = new THREE.Group();
    const threadGroup = new THREE.Group();
    const ringsGroup = new THREE.Group();
    const swarmGroup = new THREE.Group();
    const summitGroup = new THREE.Group();
    scene.add(tilesGroup, threadGroup, ringsGroup, swarmGroup, summitGroup);

    /* ─────────── spiral layout ─────────── */
    const COLS = 24;
    const TILE_W = 0.46;
    const TILE_H = 0.31;
    const PITCH = 0.365;
    const BEV = 0.035;
    const cols = [];
    for (let i = 0; i < COLS; i++) {
      const t = i / (COLS - 1);
      const theta = 0.35 + t * Math.PI * 2 * 1.62;
      const radius = 3.52 - 2.28 * Math.pow(t, 0.86);
      const h = Math.max(1, Math.round(1 + Math.pow(t, 1.12) * 10));
      const x = Math.cos(theta) * radius;
      const z = Math.sin(theta) * radius;
      const topY = (h - 1) * PITCH + TILE_H;
      cols.push({
        i, t, theta, radius, h, x, z, topY,
        rotY: -theta + 0.28 + Math.sin(i * 0.7) * 0.12
      });
    }
    const lastCol = cols[COLS - 1];
    const SUMMIT = new THREE.Vector3(0, lastCol.topY + 0.95, 0);

    // footprint centre (used to anchor camera & rings)
    let minX = 1e9, maxX = -1e9, minZ = 1e9, maxZ = -1e9;
    cols.forEach(c => {
      minX = Math.min(minX, c.x); maxX = Math.max(maxX, c.x);
      minZ = Math.min(minZ, c.z); maxZ = Math.max(maxZ, c.z);
    });
    const CX = (minX + maxX) / 2;
    const CZ = (minZ + maxZ) / 2;

    /* ─────────── tiles (InstancedMesh) ─────────── */
    function tileGeometry() {
      const shape = new THREE.Shape();
      const w = TILE_W / 2, d = TILE_W / 2, r = 0.06;
      shape.moveTo(-w + r, -d);
      shape.lineTo(w - r, -d);
      shape.quadraticCurveTo(w, -d, w, -d + r);
      shape.lineTo(w, d - r);
      shape.quadraticCurveTo(w, d, w - r, d);
      shape.lineTo(-w + r, d);
      shape.quadraticCurveTo(-w, d, -w, d - r);
      shape.lineTo(-w, -d + r);
      shape.quadraticCurveTo(-w, -d, -w + r, -d);
      const geo = new THREE.ExtrudeGeometry(shape, {
        depth: TILE_H - BEV * 2,
        bevelEnabled: true,
        bevelSegments: 2,
        bevelSize: BEV,
        bevelThickness: BEV,
        curveSegments: 2,
        steps: 1
      });
      geo.rotateX(-Math.PI / 2);
      geo.translate(0, BEV, 0);
      const flat = geo.index ? geo.toNonIndexed() : geo;
      flat.computeVertexNormals();
      return flat;
    }

    const tileGeo = tileGeometry();
    const tileMat = new THREE.MeshStandardMaterial({
      color: 0xFFFFFF, roughness: 0.66, metalness: 0.03
    });

    const tileData = [];
    cols.forEach((c, ci) => {
      for (let k = 0; k < c.h; k++) {
        const jx = (Math.sin(ci * 12.17 + k * 4.7) * 0.5) * 0.028;
        const jz = (Math.cos(ci * 7.31 + k * 5.3) * 0.5) * 0.028;
        const jr = Math.sin(ci * 3.7 + k * 2.1) * 0.045;
        const js = 0.985 + Math.sin(ci * 9.1 + k * 1.3) * 0.03;
        tileData.push({ col: ci, level: k, jx, jz, jr, js });
      }
    });

    const tileMesh = new THREE.InstancedMesh(tileGeo, tileMat, tileData.length);
    tileMesh.castShadow = true;
    tileMesh.receiveShadow = true;
    tileMesh.frustumCulled = false;
    tileMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    tilesGroup.add(tileMesh);

    const cDark = new THREE.Color('#A99D87');
    const cMid = new THREE.Color('#D2C7B2');
    const cLight = new THREE.Color('#F0E9DA');
    const cWarm = new THREE.Color('#E3D8C4');
    const cOrange = new THREE.Color('#FF4A17');
    const cOrange2 = new THREE.Color('#FF7C52');
    const accentCols = new Set([6, 13, 19]);
    const tmpColor = new THREE.Color();

    tileData.forEach((td, idx) => {
      const c = cols[td.col];
      const hMix = c.h > 1 ? td.level / (c.h - 1) : 0.5;
      const colT = c.t;
      if (accentCols.has(td.col) && td.level === c.h - 1) {
        tmpColor.copy(cOrange).lerp(cOrange2, 0.18);
      } else {
        // warm gradient from darker base to bright top
        const a = 0.2 + 0.55 * colT;
        const b = 0.1 + 0.72 * hMix;
        tmpColor.copy(cDark).lerp(cMid, clamp(a, 0, 1)).lerp(cLight, clamp(b, 0, 1));
        tmpColor.lerp(cWarm, 0.18 + 0.1 * Math.sin(td.col * 2.3));
        tmpColor.multiplyScalar(0.955 + 0.07 * (0.5 + 0.5 * Math.sin(td.col * 6.1 + td.level * 1.7)));
      }
      tileMesh.setColorAt(idx, tmpColor);
    });
    if (tileMesh.instanceColor) tileMesh.instanceColor.needsUpdate = true;

    const dummy = new THREE.Object3D();
    function setTileMatrix(td, idx, g) {
      const c = cols[td.col];
      if (g <= 0.0005) {
        dummy.position.set(c.x + td.jx, 0, c.z + td.jz);
        dummy.rotation.set(0, c.rotY + td.jr, 0);
        dummy.scale.set(0.0001, 0.0001, 0.0001);
      } else {
        dummy.position.set(c.x + td.jx * Math.min(1, g * 1.4), td.level * PITCH * g, c.z + td.jz * Math.min(1, g * 1.4));
        dummy.rotation.set(0, c.rotY + td.jr, 0);
        dummy.scale.set(td.js, g, td.js);
      }
      dummy.updateMatrix();
      tileMesh.setMatrixAt(idx, dummy.matrix);
    }
    function updateColumns(env) {
      const growth = new Array(COLS);
      for (let i = 0; i < COLS; i++) {
        const start = (i / (COLS - 1)) * 0.6;
        const local = clamp((env - start) / 0.42, 0, 1);
        growth[i] = 1 - Math.pow(1 - local, 3);
      }
      for (let idx = 0; idx < tileData.length; idx++) {
        const td = tileData[idx];
        setTileMatrix(td, idx, growth[td.col]);
      }
      tileMesh.instanceMatrix.needsUpdate = true;
      return growth;
    }
    // initialise (hidden until reveal)
    tileData.forEach((td, idx) => setTileMatrix(td, idx, 0));
    tileMesh.instanceMatrix.needsUpdate = true;

    /* ─────────── orange thread along the tops ─────────── */
    const pts = [];
    cols.forEach((c) => {
      pts.push(new THREE.Vector3(c.x, c.topY + 0.085, c.z));
      // mid point lifted slightly for a thread-like arch between columns
    });
    // curl into the summit
    const la = lastCol.theta;
    pts.push(new THREE.Vector3(Math.cos(la + 0.55) * 0.78, lastCol.topY + 0.34, Math.sin(la + 0.55) * 0.78));
    pts.push(new THREE.Vector3(Math.cos(la + 1.05) * 0.36, lastCol.topY + 0.68, Math.sin(la + 1.05) * 0.36));
    pts.push(SUMMIT.clone());
    const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal', 0.5);
    const tubeGeo = new THREE.TubeGeometry(curve, 300, 0.034, 8, false);
    const tubeMat = new THREE.MeshStandardMaterial({
      color: 0xFF4A17, emissive: 0xFF3000, emissiveIntensity: 0.62, roughness: 0.32, metalness: 0.08
    });
    const tube = new THREE.Mesh(tubeGeo, tubeMat);
    tube.castShadow = false;
    tube.frustumCulled = false;
    const tubeIndexCount = tubeGeo.index ? tubeGeo.index.count : 0;
    tubeGeo.setDrawRange(0, 0);
    threadGroup.add(tube);

    const beadMat = new THREE.MeshStandardMaterial({
      color: 0xFF6A3D, emissive: 0xFF3A08, emissiveIntensity: 0.9, roughness: 0.3
    });
    const beadGeo = new THREE.SphereGeometry(0.062, 14, 14);
    const beads = [];
    const beadTs = [0.14, 0.32, 0.5, 0.67, 0.83, 0.965];
    beadTs.forEach((t, i) => {
      const mesh = new THREE.Mesh(beadGeo, beadMat);
      const pos = curve.getPointAt(t);
      mesh.position.copy(pos);
      mesh.scale.setScalar(0.0001);
      mesh.castShadow = false;
      threadGroup.add(mesh);
      beads.push({ mesh, t, base: pos.clone(), phase: i * 1.3 });
    });

    /* ─────────── summit orb ─────────── */
    summitGroup.position.copy(SUMMIT);
    const orbCoreMat = new THREE.MeshStandardMaterial({
      color: 0xFF4A17, emissive: 0xFF2E00, emissiveIntensity: 1.35, roughness: 0.24, metalness: 0.05
    });
    const orbCore = new THREE.Mesh(new THREE.SphereGeometry(0.235, 32, 32), orbCoreMat);
    const orbInner = new THREE.Mesh(
      new THREE.SphereGeometry(0.105, 20, 20),
      new THREE.MeshBasicMaterial({ color: 0xFFE3D2 })
    );
    orbInner.position.set(-0.04, 0.07, 0.08);
    const halo1 = new THREE.Mesh(
      new THREE.SphereGeometry(0.5, 28, 28),
      new THREE.MeshBasicMaterial({ color: ORANGE, transparent: true, opacity: 0.14, depthWrite: false })
    );
    const halo2 = new THREE.Mesh(
      new THREE.SphereGeometry(0.82, 28, 28),
      new THREE.MeshBasicMaterial({ color: ORANGE_HOT, transparent: true, opacity: 0.055, depthWrite: false })
    );
    summitGroup.add(halo2, halo1, orbCore, orbInner);
    summitGroup.scale.setScalar(0.0001);
    const summitLight = new THREE.PointLight(0xFF5420, 1.0, 7.5, 2);
    summitLight.position.copy(SUMMIT);
    scene.add(summitLight);

    /* ─────────── orbit rings + soft shadow floor ─────────── */
    const ringCenter = new THREE.Vector3(CX, 0.012, CZ);
    const ringDefs = [
      { r: 3.72, w: 0.017, o: 0.49, color: 0x1D1C19, dx: 0.02 },
      { r: 4.36, w: 0.014, o: 0.36, color: 0x1D1C19, dx: 0.012 },
      { r: 5.02, w: 0.012, o: 0.26, color: 0x1D1C19, dx: 0.008 }
    ];
    const rings = [];
    ringDefs.forEach((rd) => {
      const geo = new THREE.RingGeometry(rd.r - rd.w, rd.r + rd.w, 160);
      const mat = new THREE.MeshBasicMaterial({
        color: rd.color, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.copy(ringCenter);
      mesh.renderOrder = 1;
      ringsGroup.add(mesh);
      rings.push({ mesh, mat, baseOpacity: rd.o });
    });

    // small orange satellites that orbit along the rings
    const orbitDotMat = new THREE.MeshBasicMaterial({ color: ORANGE, transparent: true, opacity: 0, depthWrite: false });
    const orbitDotGeo = new THREE.SphereGeometry(0.075, 16, 16);
    const orbiter1 = new THREE.Mesh(orbitDotGeo, orbitDotMat);
    const orbiter2 = new THREE.Mesh(new THREE.SphereGeometry(0.055, 14, 14), orbitDotMat.clone());
    orbiter1.renderOrder = 2; orbiter2.renderOrder = 2;
    ringsGroup.add(orbiter1, orbiter2);

    const ringArt = new THREE.Group(); // thin arc ring accent (partial orange ring)
    const arcGeo = new THREE.RingGeometry(3.55, 3.58, 96, 1, 0.4, 1.25);
    const arcMat = new THREE.MeshBasicMaterial({
      color: ORANGE, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false
    });
    const arcMesh = new THREE.Mesh(arcGeo, arcMat);
    arcMesh.rotation.x = -Math.PI / 2;
    arcMesh.position.copy(ringCenter).setY(0.018);
    arcMesh.renderOrder = 2;
    ringArt.add(arcMesh);
    ringsGroup.add(ringArt);

    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(34, 34),
      new THREE.ShadowMaterial({ opacity: 0.17 })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -0.006;
    shadowPlane.receiveShadow = true;
    shadowPlane.renderOrder = 0;
    scene.add(shadowPlane);

    /* ─────────── floating swarm + constellation lines ─────────── */
    const SWARM_COUNT = 64;
    const CLUSTERS = 12;
    const swarm = [];
    const links = [];
    const ivoryPalette = ['#EFE8DA', '#D9CFBD', '#C9BEA9', '#E6DECD'];
    const swarmColors = [
      new THREE.Color(ivoryPalette[0]), new THREE.Color(ivoryPalette[1]),
      new THREE.Color(ivoryPalette[2]), new THREE.Color(ivoryPalette[3]),
      new THREE.Color('#FF5A24'), new THREE.Color('#FF7C52')
    ];
    for (let c = 0; c < CLUSTERS; c++) {
      const baseA = c * 2.39996 + 0.75 + (rand() - 0.5) * 0.26;
      const baseR = 4.55 + (c % 4) * 0.48 + (rand() - 0.5) * 0.22;
      const baseY = 0.95 + rand() * 3.85;
      const baseSize = 0.34 + rand() * 0.38;
      const firstIndex = swarm.length;
      for (let j = 0; j < 4; j++) {
        const a = baseA + (j - 1.5) * 0.062 + (rand() - 0.5) * 0.035;
        const r = baseR + (rand() - 0.5) * 0.25;
        const y = baseY + (rand() - 0.5) * 0.52;
        const isOrange = rand() < 0.18;
        swarm.push({
          a, r, baseY: y, baseSize: baseSize * (0.72 + rand() * 0.46),
          phase: rand() * Math.PI * 2, drift: 0.05 + rand() * 0.08,
          ampA: 0.025 + rand() * 0.04, ampY: 0.1 + rand() * 0.22,
          spinX: (rand() - 0.5) * 1.2, spinY: (rand() - 0.5) * 1.2,
          color: isOrange ? (rand() < 0.5 ? 4 : 5) : Math.floor(rand() * 4),
          cluster: c
        });
        if (j > 0) links.push([firstIndex + j - 1, firstIndex + j]);
      }
      links.push([firstIndex, firstIndex + 2]);
    }
    // free particles fill the rest
    for (let i = swarm.length; i < SWARM_COUNT; i++) {
      const a = i * 2.39996 + rand() * 0.8;
      const r = 4.15 + rand() * 2.15;
      const y = 0.7 + rand() * 4.6;
      swarm.push({
        a, r, baseY: y, baseSize: 0.24 + rand() * 0.38,
        phase: rand() * Math.PI * 2, drift: 0.035 + rand() * 0.075,
        ampA: 0.03 + rand() * 0.05, ampY: 0.1 + rand() * 0.24,
        spinX: (rand() - 0.5) * 1.5, spinY: (rand() - 0.5) * 1.5,
        color: rand() < 0.2 ? 4 : Math.floor(rand() * 4),
        cluster: -1
      });
    }

    const swarmGeo = new THREE.BoxGeometry(1, 1, 1);
    // slightly beveled-looking cube via non-uniform scale; plain box is crisp and light
    const swarmMat = new THREE.MeshStandardMaterial({
      color: 0xFFFFFF, roughness: 0.62, metalness: 0.02, transparent: true, opacity: 0
    });
    const swarmMesh = new THREE.InstancedMesh(swarmGeo, swarmMat, swarm.length);
    swarmMesh.frustumCulled = false;
    swarmMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    swarmMesh.castShadow = false;
    swarm.forEach((p, i) => swarmMesh.setColorAt(i, swarmColors[p.color]));
    if (swarmMesh.instanceColor) swarmMesh.instanceColor.needsUpdate = true;
    swarmGroup.add(swarmMesh);

    const linkGeo = new THREE.BufferGeometry();
    const linkPositions = new Float32Array(links.length * 6);
    linkGeo.setAttribute('position', new THREE.BufferAttribute(linkPositions, 3));
    const linkMat = new THREE.LineBasicMaterial({
      color: ORANGE, transparent: true, opacity: 0, depthWrite: false
    });
    const linkLines = new THREE.LineSegments(linkGeo, linkMat);
    linkLines.frustumCulled = false;
    linkLines.renderOrder = 3;
    swarmGroup.add(linkLines);

    const swarmPositions = new Float32Array(swarm.length * 3);
    function updateSwarm(time, fade, excite) {
      if (fade <= 0.001) { swarmMesh.visible = false; linkLines.visible = false; return; }
      swarmMesh.visible = true; linkLines.visible = true;
      swarmMat.opacity = fade * 0.94;
      linkMat.opacity = fade * (0.25 + 0.12 * excite);
      for (let i = 0; i < swarm.length; i++) {
        const p = swarm[i];
        const ang = p.a + time * p.drift + Math.sin(time * 0.35 + p.phase) * p.ampA;
        const rad = p.r * (1 + 0.1 * excite) + Math.sin(time * 0.5 + p.phase * 1.7) * 0.07;
        const x = CX + Math.cos(ang) * rad;
        const z = CZ + Math.sin(ang) * rad;
        const y = p.baseY + Math.sin(time * 0.72 + p.phase) * p.ampY + excite * 0.18 * Math.sin(p.phase + time);
        swarmPositions[i * 3] = x;
        swarmPositions[i * 3 + 1] = Math.max(0.35, y);
        swarmPositions[i * 3 + 2] = z;
        const size = p.baseSize * fade * (1 + 0.06 * Math.sin(time * 1.1 + p.phase));
        dummy.position.set(x, Math.max(0.35, y), z);
        dummy.rotation.set(time * p.spinX * 0.35 + p.phase, time * p.spinY * 0.4 + p.phase, p.phase * 0.5);
        dummy.scale.set(size, size, size);
        dummy.updateMatrix();
        swarmMesh.setMatrixAt(i, dummy.matrix);
      }
      swarmMesh.instanceMatrix.needsUpdate = true;
      for (let l = 0; l < links.length; l++) {
        const a = links[l][0], b = links[l][1];
        linkPositions[l * 6] = swarmPositions[a * 3];
        linkPositions[l * 6 + 1] = swarmPositions[a * 3 + 1];
        linkPositions[l * 6 + 2] = swarmPositions[a * 3 + 2];
        linkPositions[l * 6 + 3] = swarmPositions[b * 3];
        linkPositions[l * 6 + 4] = swarmPositions[b * 3 + 1];
        linkPositions[l * 6 + 5] = swarmPositions[b * 3 + 2];
      }
      linkGeo.attributes.position.needsUpdate = true;
    }

    /* ─────────── camera & anchoring ─────────── */
    const camera = new THREE.OrthographicCamera(-8, 8, 5, -5, 0.1, 90);
    const camDir = new THREE.Vector3(8.2, 11.2, 14.6).normalize();
    const camRight = new THREE.Vector3();
    const camUp = new THREE.Vector3();
    const targetPoint = new THREE.Vector3(CX, 2.18, CZ);
    const basePos = new THREE.Vector3();
    const baseLook = new THREE.Vector3();
    const lookTmp = new THREE.Vector3();
    const posTmp = new THREE.Vector3();
    let viewW = 1, viewH = 1;
    let currentAspect = 1;

    function layoutCamera() {
      const aspect = Math.max(0.35, viewW / Math.max(1, viewH));
      currentAspect = aspect;
      let viewHeight, fx, fy;
      if (aspect < 1.08) {
        viewHeight = 10.6;
        fx = 0.5; fy = 0.5;
      } else if (aspect < 1.38) {
        viewHeight = 11.8;
        fx = 0.34; fy = 0.52;
      } else {
        viewHeight = 12.5;
        fx = 0.272; fy = 0.535;
      }
      const halfH = viewHeight / 2;
      const halfW = halfH * aspect;
      camera.left = -halfW; camera.right = halfW;
      camera.top = halfH; camera.bottom = -halfH;
      camera.zoom = 1;
      camera.updateProjectionMatrix();

      // base orientation
      camera.position.copy(targetPoint).addScaledVector(camDir, 30);
      camera.up.set(0, 1, 0);
      camera.lookAt(targetPoint);
      camera.updateMatrixWorld();
      camRight.setFromMatrixColumn(camera.matrixWorld, 0).normalize();
      camUp.setFromMatrixColumn(camera.matrixWorld, 1).normalize();

      // shift the camera so the target projects to (fx, fy)
      const ndcX = fx * 2 - 1;
      const ndcY = 1 - fy * 2;
      baseLook.copy(targetPoint)
        .addScaledVector(camRight, -ndcX * halfW)
        .addScaledVector(camUp, -ndcY * halfH);
      basePos.copy(baseLook).addScaledVector(camDir, 30);
      camera.position.copy(basePos);
      camera.lookAt(baseLook);
      camera.updateMatrixWorld();
    }

    function updateCameraParallax(excite) {
      const px = STATE.pxS, py = STATE.pyS;
      posTmp.copy(basePos)
        .addScaledVector(camRight, px * 0.42 + Math.sin(STATE.pulseT * 6) * 0.0)
        .addScaledVector(camUp, py * 0.3);
      lookTmp.copy(baseLook)
        .addScaledVector(camRight, px * 0.25)
        .addScaledVector(camUp, py * 0.18);
      camera.position.copy(posTmp);
      camera.lookAt(lookTmp);
      const z = 1 + 0.024 * excite;
      if (Math.abs(camera.zoom - z) > 0.0005) {
        camera.zoom = z;
        camera.updateProjectionMatrix();
      }
      camera.updateMatrixWorld();
    }

    function resize() {
      const w = wrap.clientWidth || hero.clientWidth || window.innerWidth;
      const h = wrap.clientHeight || hero.clientHeight || window.innerHeight;
      viewW = w; viewH = h;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
      layoutCamera();
      if (reducedMQ.matches) renderOnce();
    }

    /* ─────────── intro & animation state ─────────── */
    function applyIntroFrame(env) {
      STATE.progress = env;
      updateColumns(env);

      // thread reveal
      const threadT = env >= 1 ? 1 : (1 - Math.pow(1 - clamp((env - 0.42) / 0.5, 0, 1), 3));
      if (tubeIndexCount) tubeGeo.setDrawRange(0, Math.floor(tubeIndexCount * threadT));
      beads.forEach((b) => {
        let s = clamp((threadT - b.t + 0.08) / 0.12, 0, 1);
        s = s <= 0 ? 0.0001 : 1 - Math.pow(1 - s, 3);
        b.mesh.scale.setScalar(Math.max(0.0001, s));
      });

      // rings fade in
      const ringFade = smoothstep(clamp(env / 0.55, 0, 1));
      rings.forEach((r) => { r.mat.opacity = r.baseOpacity * ringFade; });
      arcMat.opacity = 0.62 * smoothstep(clamp((env - 0.35) / 0.45, 0, 1));
      orbitDotMat.opacity = 0.9 * ringFade;
      orbiter2.material.opacity = 0.85 * ringFade;

      // summit pop with a little overshoot
      let st = clamp((env - 0.76) / 0.24, 0, 1);
      const stEase = st <= 0 ? 0 : 1 + 2.2 * Math.pow(st - 1, 3) + 1.2 * Math.pow(st - 1, 2); // overshoot
      summitGroup.scale.setScalar(Math.max(0.0001, stEase));
      summitLight.intensity = 1.0 * Math.min(1, stEase);

      // swarm fade
      const swarmFade = smoothstep(clamp((env - 0.22) / 0.5, 0, 1));
      updateSwarm(performance.now() * 0.001, swarmFade, 0);
    }

    function applyFinalStatic() {
      // columns fully grown
      for (let idx = 0; idx < tileData.length; idx++) setTileMatrix(tileData[idx], idx, 1);
      tileMesh.instanceMatrix.needsUpdate = true;
      if (tubeIndexCount) tubeGeo.setDrawRange(0, tubeIndexCount);
      beads.forEach(b => b.mesh.scale.setScalar(1));
      rings.forEach(r => { r.mat.opacity = r.baseOpacity; });
      arcMat.opacity = 0.62;
      orbitDotMat.opacity = 0.9;
      orbiter2.material.opacity = 0.85;
      summitGroup.scale.setScalar(1);
      summitLight.intensity = 1.0;
      STATE.progress = 1;
      updateSwarm(1.2, 1, 0);
      // place orbiters and beads statically
      orbiter1.position.set(CX + Math.cos(0.7) * 4.36, 0.07, CZ + Math.sin(0.7) * 4.36);
      orbiter2.position.set(CX + Math.cos(2.4) * 5.02, 0.07, CZ + Math.sin(2.4) * 5.02);
      STATE.pxS = 0; STATE.pyS = 0;
      camera.zoom = 1;
      camera.updateProjectionMatrix();
      camera.position.copy(basePos);
      camera.lookAt(baseLook);
      camera.updateMatrixWorld();
    }

    function renderOnce() {
      if (STATE.failed) return;
      renderer.render(scene, camera);
    }

    let loopRaf = 0;
    let lastTime = 0;
    function loop(now) {
      loopRaf = requestAnimationFrame(loop);
      if (STATE.failed || reducedMQ.matches) return;
      if (!STATE.revealed || !STATE.visible || document.hidden) { lastTime = now; return; }
      const dt = Math.min(0.05, lastTime ? (now - lastTime) / 1000 : 0.016);
      lastTime = now;
      const time = now * 0.001;

      // intro progress
      if (STATE.introActive) {
        const t = clamp((now - STATE.introStart) / 2500, 0, 1);
        const env = 1 - Math.pow(1 - t, 2.4);
        if (t >= 1) {
          STATE.introActive = false;
          applyFinalStatic();
        } else {
          applyIntroFrame(env);
        }
      }

      // click pulse
      let excite = 0;
      if (STATE.pulseT < 1) {
        STATE.pulseT = Math.min(1, STATE.pulseT + dt / 1.15);
        excite = Math.sin(Math.PI * STATE.pulseT);
      }
      STATE.excite = excite;

      // smoothed pointer parallax
      const ease = 1 - Math.pow(0.001, dt);
      STATE.pxS += (STATE.px - STATE.pxS) * ease;
      STATE.pyS += (STATE.py - STATE.pyS) * ease;
      updateCameraParallax(excite);

      // idle motion
      // orbit satellites
      const a1 = time * 0.2 + 0.7;
      orbiter1.position.set(CX + Math.cos(a1) * 4.36, 0.075 + Math.sin(time * 0.8) * 0.02, CZ + Math.sin(a1) * 4.36);
      const a2 = -time * 0.14 + 2.4;
      orbiter2.position.set(CX + Math.cos(a2) * 5.02, 0.075 + Math.cos(time * 0.6) * 0.02, CZ + Math.sin(a2) * 5.02);
      orbiter1.scale.setScalar(1 + 0.25 * Math.sin(time * 2.1));
      orbiter2.scale.setScalar(1 + 0.25 * Math.sin(time * 1.7 + 1.2));

      // summit breathing
      const breath = 1 + 0.055 * Math.sin(time * 2.15) + 0.3 * excite * Math.sin(Math.PI * clamp(STATE.pulseT, 0, 1));
      summitGroup.scale.setScalar(STATE.progress >= 1 ? breath : summitGroup.scale.x);
      halo1.material.opacity = 0.13 + 0.045 * Math.sin(time * 1.9) + 0.1 * excite;
      halo2.material.opacity = 0.05 + 0.022 * Math.sin(time * 1.3 + 1) + 0.06 * excite;
      orbCoreMat.emissiveIntensity = 1.45 + 0.35 * Math.sin(time * 2.3) + 1.1 * excite;
      summitLight.intensity = 1.0 + 0.25 * Math.sin(time * 2.1) + 0.9 * excite;
      tubeMat.emissiveIntensity = 0.5 + 0.14 * Math.sin(time * 1.6) + 0.55 * excite;

      // beads bob & pulse
      beads.forEach((b, i) => {
        const s = 1 + 0.22 * Math.sin(time * 2.2 + b.phase) + 0.35 * excite;
        if (STATE.progress >= 1 || !STATE.introActive) b.mesh.scale.setScalar(Math.max(0.0001, s));
        b.mesh.position.set(
          b.base.x,
          b.base.y + 0.028 * Math.sin(time * 1.8 + b.phase) + 0.06 * excite,
          b.base.z
        );
      });

      const swarmFade = STATE.progress >= 1 ? 1 : smoothstep(clamp((STATE.progress - 0.22) / 0.5, 0, 1));
      updateSwarm(time, swarmFade, excite);

      // arc ring accent rotates slowly
      arcMesh.rotation.z = time * 0.06;

      renderer.render(scene, camera);
    }

    /* ─────────── reveal / lifecycle ─────────── */
    function reveal() {
      if (STATE.revealed) return;
      STATE.revealed = true;
      if (reducedMQ.matches) {
        applyFinalStatic();
        renderOnce();
        return;
      }
      STATE.introActive = true;
      STATE.introStart = performance.now();
      STATE.progress = 0;
      applyIntroFrame(0);
    }

    document.addEventListener('crecer:hero', reveal);
    if (!document.body.classList.contains('is-loading')) {
      setTimeout(reveal, 40);
    }

    // pause offscreen
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          STATE.visible = entry.isIntersecting;
          if (STATE.visible && reducedMQ.matches) renderOnce();
        });
      }, { threshold: 0.01 });
      io.observe(hero);
    }

    // pointer parallax & click pulse
    hero.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch' || reducedMQ.matches) return;
      const r = hero.getBoundingClientRect();
      STATE.px = clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1);
      STATE.py = clamp(-(((e.clientY - r.top) / r.height) * 2 - 1), -1, 1);
    }, { passive: true });
    hero.addEventListener('pointerleave', () => { STATE.px = 0; STATE.py = 0; });
    hero.addEventListener('pointerdown', (e) => {
      if (reducedMQ.matches) return;
      if (e.target && e.target.closest && e.target.closest('a, button, input, textarea, select, label')) return;
      STATE.pulseT = 0.0001;
    });

    // reduced-motion live changes
    if (reducedMQ.addEventListener) {
      reducedMQ.addEventListener('change', () => {
        if (reducedMQ.matches) {
          STATE.introActive = false;
          applyFinalStatic();
          renderOnce();
        } else if (STATE.revealed) {
          STATE.introActive = true;
          STATE.introStart = performance.now();
        }
      });
    }

    // resize observer
    if ('ResizeObserver' in window) {
      let rt = 0;
      const ro = new ResizeObserver(() => {
        cancelAnimationFrame(rt);
        rt = requestAnimationFrame(resize);
      });
      ro.observe(wrap);
    }
    window.addEventListener('resize', resize, { passive: true });

    // context loss → css fallback
    canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      STATE.failed = true;
      hero.classList.add('no-gl');
    }, false);

    resize();
    STATE.ready = true;
    requestAnimationFrame(loop);
    if (reducedMQ.matches) {
      applyFinalStatic();
      renderOnce();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
