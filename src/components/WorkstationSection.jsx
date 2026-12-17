import { useEffect, useRef, useState } from 'react';
import { usePortfolioData } from '../context/PortfolioDataContext';

function createRoundedRectShape(THREE, width, height, radius) {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

function createAppleLogoTexture(THREE) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, 512, 512);

  // Subtle brushed radial sheen on lid center
  const glow = ctx.createRadialGradient(256, 256, 12, 256, 256, 180);
  glow.addColorStop(0, 'rgba(226, 232, 240, 0.14)');
  glow.addColorStop(1, 'rgba(226, 232, 240, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 512, 512);

  // Crisp metallic Apple silhouette centered
  const applePath = new Path2D(
    'M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.7-3.04-7.69-7.85-11.97-14.42-6.19-9.5-10.97-20.2-14.34-32.11-3.37-11.9-5.06-23.23-5.06-33.99 0-14.43 3.66-26.4 10.99-35.91 7.33-9.52 16.58-14.39 27.75-14.62 4.9 0 10.37 1.34 16.4 4.02 6.03 2.68 9.94 4.09 11.73 4.23 1.95-.27 6.13-1.74 12.54-4.42 6.4-2.68 12.04-3.88 16.91-3.6 12.55.98 22.84 5.92 30.87 14.82-10.98 6.64-16.32 15.69-16.02 27.16.3 9.4 3.99 17.27 11.09 23.6 7.1 6.33 15.7 9.93 25.8 10.8-2.3 7.08-5.18 14.68-8.64 22.8zM119.22 31.84c0-7.36 2.67-14.44 8.01-21.25 5.34-6.8 11.95-10.59 19.83-11.37.11 1.09.16 2.06.16 2.92 0 7.37-2.73 14.38-8.19 21.03-5.46 6.66-12.05 10.43-19.78 11.31-.03-.87-.03-1.76-.03-2.64z'
  );

  ctx.save();
  ctx.translate(256, 256);
  // Rotate 180deg so upright Apple logo faces viewer cleanly when lid is closed
  ctx.rotate(Math.PI);
  ctx.scale(1.2, 1.2);
  ctx.translate(-85, -85);
  ctx.fillStyle = '#e2e8f0';
  ctx.shadowColor = 'rgba(255, 255, 255, 0.55)';
  ctx.shadowBlur = 18;
  ctx.fill(applePath);
  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createFloorGlowTexture(THREE) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(256, 256, 10, 256, 256, 256);
  grad.addColorStop(0, 'rgba(16, 185, 129, 0.32)');
  grad.addColorStop(0.45, 'rgba(0, 243, 255, 0.10)');
  grad.addColorStop(1, 'rgba(16, 185, 129, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function drawRetinaScreenCanvas(canvas, img) {
  const w = canvas.width;
  const h = canvas.height;
  const ctx = canvas.getContext('2d');

  // Top browser chrome background
  const barH = 128;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = '#0b1120';
  ctx.fillRect(0, 0, w, barH);
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  ctx.fillRect(0, barH - 2, w, 2);

  // Window control dots
  const dots = ['#ef4444', '#f59e0b', '#10b981'];
  dots.forEach((color, idx) => {
    ctx.beginPath();
    ctx.arc(64 + idx * 34, 68, 10, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  });

  // URL pill
  const pillW = 760;
  const pillH = 54;
  const pillX = (w - pillW) / 2;
  const pillY = 40;
  ctx.fillStyle = '#030712';
  ctx.beginPath();
  ctx.roundRect(pillX, pillY, pillW, pillH, 27);
  ctx.fill();
  ctx.strokeStyle = 'rgba(16, 185, 129, 0.32)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#cbd5e1';
  ctx.font = '600 28px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('linkedin.com/in/pradeeshwars', w / 2, pillY + pillH / 2 + 1);

  // Online badge
  ctx.fillStyle = '#10b981';
  ctx.font = '700 24px "JetBrains Mono", monospace';
  ctx.textAlign = 'right';
  ctx.fillText('• ONLINE', w - 54, 69);

  if (img) {
    const availW = w;
    const availH = h - barH;
    const scale = Math.min(availW / img.width, availH / img.height);
    const drawW = img.width * scale;
    const drawH = img.height * scale;
    const dx = (availW - drawW) / 2;
    const dy = barH + (availH - drawH) / 2;
    ctx.drawImage(img, dx, dy, drawW, drawH);
  }
}

export default function WorkstationSection() {
  const { data } = usePortfolioData();
  const profile = data.profile || {};
  const sectionRef = useRef(null);
  const canvasHostRef = useRef(null);
  const [scrollPct, setScrollPct] = useState(0);
  const [stageState, setStageState] = useState('closed');
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const host = canvasHostRef.current;
    if (!section || !host) return undefined;

    let disposed = false;
    let started = false;
    let cleanup = null;

    const initWorkstation = async () => {
      if (started || disposed) return;
      started = true;

      let THREE;
      let RoomEnvironment;
      try {
        [THREE, { RoomEnvironment }] = await Promise.all([
          import('three'),
          import('three/examples/jsm/environments/RoomEnvironment.js'),
        ]);
      } catch {
        if (!disposed) setWebglFailed(true);
        return;
      }
      if (disposed) return;

      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        });
      } catch {
        if (!disposed) setWebglFailed(true);
        return;
      }

      if (!renderer.getContext()) {
        renderer.dispose();
        if (!disposed) setWebglFailed(true);
        return;
      }

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.02;

      const pmremGenerator = new THREE.PMREMGenerator(renderer);
      const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;

    const updateSize = () => {
      const w = host.clientWidth || 960;
      const h = host.clientHeight || 540;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };

    const scene = new THREE.Scene();
    scene.environment = envTexture;
    scene.environmentIntensity = 0.55;
    const camera = new THREE.PerspectiveCamera(34, (host.clientWidth || 960) / (host.clientHeight || 540), 0.1, 100);
    updateSize();

    host.innerHTML = '';
    host.appendChild(renderer.domElement);

    // Studio Lighting for realistic metallic Space Gray aluminum highlights
    const ambientLight = new THREE.AmbientLight(0xe2e8f0, 0.85);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
    keyLight.position.set(3.5, 6.5, 5.5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x34d399, 0.9);
    rimLight.position.set(-4.5, 3.0, -3.5);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0x38bdf8, 0.75, 14);
    fillLight.position.set(0, 2.4, 3.5);
    scene.add(fillLight);

    // Root MacBook Group
    const macbookGroup = new THREE.Group();
    scene.add(macbookGroup);

    const aluminumMat = new THREE.MeshStandardMaterial({
      color: 0x6b778c,
      metalness: 0.76,
      roughness: 0.28,
    });
    const darkAluminumMat = new THREE.MeshStandardMaterial({
      color: 0x262f40,
      metalness: 0.72,
      roughness: 0.35,
    });
    const keycapMat = new THREE.MeshStandardMaterial({
      color: 0x0b0f19,
      metalness: 0.15,
      roughness: 0.55,
    });
    const trackpadMat = new THREE.MeshStandardMaterial({
      color: 0x262d3b,
      metalness: 0.45,
      roughness: 0.22,
    });
    const bezelMat = new THREE.MeshStandardMaterial({
      color: 0x050811,
      metalness: 0.2,
      roughness: 0.18,
    });

    // 1. Unibody Base Plate (3.24 x 2.24)
    const baseW = 3.24;
    const baseD = 2.24;
    const baseH = 0.075;
    const baseShape = createRoundedRectShape(THREE, baseW, baseD, 0.12);
    const baseGeo = new THREE.ExtrudeGeometry(baseShape, {
      depth: baseH,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.012,
      bevelSegments: 3,
    });
    baseGeo.rotateX(Math.PI / 2);
    const baseMesh = new THREE.Mesh(baseGeo, aluminumMat);
    baseMesh.position.y = 0;
    macbookGroup.add(baseMesh);

    // Front thumb scoop notch (iconic MacBook detail)
    const notchGeo = new THREE.BoxGeometry(0.46, 0.025, 0.04);
    const notchMesh = new THREE.Mesh(notchGeo, darkAluminumMat);
    notchMesh.position.set(0, 0.002, baseD / 2 + 0.004);
    macbookGroup.add(notchMesh);

    // Recessed keyboard well
    const wellGeo = new THREE.BoxGeometry(2.42, 0.012, 0.94);
    const wellMesh = new THREE.Mesh(wellGeo, bezelMat);
    wellMesh.position.set(0, 0.008, -0.22);
    macbookGroup.add(wellMesh);

    // Chiclet Keycaps via InstancedMesh
    const rows = 5;
    const cols = 14;
    const keyGeo = new THREE.BoxGeometry(0.148, 0.016, 0.148);
    const totalKeys = rows * cols;
    const keysInstanced = new THREE.InstancedMesh(keyGeo, keycapMat, totalKeys);
    const dummy = new THREE.Object3D();
    let idx = 0;
    for (let r = 0; r < rows; r += 1) {
      for (let c = 0; c < cols; c += 1) {
        // Leave spacebar center gap covered cleanly by wider bar
        const kx = -1.07 + c * 0.165;
        const kz = -0.58 + r * 0.178;
        dummy.position.set(kx, 0.015, kz);
        dummy.scale.set(1, 1, r === 0 ? 0.68 : 1);
        dummy.updateMatrix();
        keysInstanced.setMatrixAt(idx, dummy.matrix);
        idx += 1;
      }
    }
    keysInstanced.instanceMatrix.needsUpdate = true;
    macbookGroup.add(keysInstanced);

    // Spacebar mesh
    const spaceGeo = new THREE.BoxGeometry(0.84, 0.018, 0.15);
    const spaceMesh = new THREE.Mesh(spaceGeo, keycapMat);
    spaceMesh.position.set(-0.02, 0.016, -0.58 + 4 * 0.178);
    macbookGroup.add(spaceMesh);

    // Force Touch Trackpad
    const trackpadShape = createRoundedRectShape(THREE, 1.24, 0.72, 0.05);
    const trackpadGeo = new THREE.ExtrudeGeometry(trackpadShape, {
      depth: 0.006,
      bevelEnabled: false,
    });
    trackpadGeo.rotateX(Math.PI / 2);
    const trackpadMesh = new THREE.Mesh(trackpadGeo, trackpadMat);
    trackpadMesh.position.set(0, 0.014, 0.64);
    macbookGroup.add(trackpadMesh);

    // Speaker grilles left/right
    const spkGeo = new THREE.BoxGeometry(0.24, 0.008, 0.94);
    const spkMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.85, metalness: 0.2 });
    const spkL = new THREE.Mesh(spkGeo, spkMat);
    spkL.position.set(-1.39, 0.011, -0.22);
    const spkR = new THREE.Mesh(spkGeo, spkMat);
    spkR.position.set(1.39, 0.011, -0.22);
    macbookGroup.add(spkL, spkR);

    // Rear Hinge Barrel
    const hingeGeo = new THREE.CylinderGeometry(0.036, 0.036, 2.28, 24);
    hingeGeo.rotateZ(Math.PI / 2);
    const hingeMesh = new THREE.Mesh(hingeGeo, darkAluminumMat);
    hingeMesh.position.set(0, 0.03, -baseD / 2 + 0.05);
    macbookGroup.add(hingeMesh);

    // 2. Hinged Lid Group (pivots from back edge!)
    const lidPivot = new THREE.Group();
    lidPivot.position.set(0, 0.032, -baseD / 2 + 0.05);
    macbookGroup.add(lidPivot);

    const lidW = 3.24;
    const lidH = 2.18;
    const lidT = 0.038;
    const lidShape = createRoundedRectShape(THREE, lidW, lidH, 0.12);
    const lidGeo = new THREE.ExtrudeGeometry(lidShape, {
      depth: lidT,
      bevelEnabled: true,
      bevelThickness: 0.01,
      bevelSize: 0.01,
      bevelSegments: 3,
    });
    const lidShell = new THREE.Mesh(lidGeo, aluminumMat);
    lidShell.position.set(0, lidH / 2, -lidT / 2);
    lidPivot.add(lidShell);

    // Outer Lid Apple Logo Plate (faces -Z locally -> UP when lid is closed at +PI/2!)
    const appleTex = createAppleLogoTexture(THREE);
    const appleGeo = new THREE.PlaneGeometry(0.72, 0.72);
    const appleMat = new THREE.MeshStandardMaterial({
      map: appleTex,
      transparent: true,
      roughness: 0.25,
      metalness: 0.65,
      emissive: 0xffffff,
      emissiveMap: appleTex,
      emissiveIntensity: 0.25,
    });
    const appleLogoMesh = new THREE.Mesh(appleGeo, appleMat);
    appleLogoMesh.rotation.y = Math.PI;
    appleLogoMesh.position.set(0, lidH / 2, -lidT / 2 - 0.012);
    lidPivot.add(appleLogoMesh);

    // Inner Black Glass Bezel
    const innerBezelShape = createRoundedRectShape(THREE, lidW - 0.06, lidH - 0.06, 0.09);
    const innerBezelGeo = new THREE.ShapeGeometry(innerBezelShape);
    const innerBezelMesh = new THREE.Mesh(innerBezelGeo, bezelMat);
    innerBezelMesh.position.set(0, lidH / 2, lidT / 2 + 0.012);
    lidPivot.add(innerBezelMesh);

    // Liquid Retina Display Mesh with authentic LinkedIn image + Safari chrome
    const screenCanvas = document.createElement('canvas');
    screenCanvas.width = 1440;
    screenCanvas.height = 886;
    drawRetinaScreenCanvas(screenCanvas, null);

    const screenTexture = new THREE.CanvasTexture(screenCanvas);
    screenTexture.colorSpace = THREE.SRGBColorSpace;
    screenTexture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

    const linkedinImg = new Image();
    linkedinImg.crossOrigin = 'anonymous';
    linkedinImg.onload = () => {
      drawRetinaScreenCanvas(screenCanvas, linkedinImg);
      screenTexture.needsUpdate = true;
    };
    linkedinImg.src = profile.linkedinScreenshot;

    const screenW = lidW - 0.22;
    const screenH = lidH - 0.24;
    const screenGeo = new THREE.PlaneGeometry(screenW, screenH);
    const screenMat = new THREE.MeshStandardMaterial({
      color: 0x050811,
      emissiveMap: screenTexture,
      emissive: 0xffffff,
      emissiveIntensity: 0.02,
      roughness: 0.92,
      metalness: 0,
      envMapIntensity: 0,
    });
    const screenMesh = new THREE.Mesh(screenGeo, screenMat);
    screenMesh.position.set(0, lidH / 2 + 0.01, lidT / 2 + 0.016);
    lidPivot.add(screenMesh);

    // Camera Notch on top of inner screen
    const camNotchGeo = new THREE.BoxGeometry(0.36, 0.075, 0.006);
    const camNotchMesh = new THREE.Mesh(camNotchGeo, bezelMat);
    camNotchMesh.position.set(0, lidH - 0.11, lidT / 2 + 0.018);
    lidPivot.add(camNotchMesh);

    // Soft radial desk glow disc underneath MacBook (no hard circle edges)
    const floorGlowTex = createFloorGlowTexture(THREE);
    const glowGeo = new THREE.PlaneGeometry(5.6, 5.6);
    glowGeo.rotateX(-Math.PI / 2);
    const glowMat = new THREE.MeshBasicMaterial({
      map: floorGlowTex,
      transparent: true,
      opacity: 0.75,
      depthWrite: false,
    });
    const glowDisc = new THREE.Mesh(glowGeo, glowMat);
    glowDisc.position.y = -0.11;
    macbookGroup.add(glowDisc);

    // Scroll & Pointer state
    let targetProgress = 0;
    let smoothProgress = 0;
    let pointerX = 0;
    let pointerY = 0;
    let rafId = null;

    const updateScrollTarget = () => {
      const rect = section.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      if (scrollable <= 0) return;
      const scrolled = -rect.top;
      targetProgress = Math.max(0, Math.min(1, scrolled / scrollable));
    };

    const handlePointerMove = (e) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    let isVisible = true;
    const renderLoop = () => {
      if (disposed) return;
      rafId = requestAnimationFrame(renderLoop);
      if (!isVisible || document.hidden) return;

      smoothProgress += (targetProgress - smoothProgress) * 0.068;
      setScrollPct(Math.round(smoothProgress * 100));

      // 3-Stage Slow Opening Curve:
      // 0% -> 12%: Closed flat on desk, 3/4 silhouette
      // 12% -> 74%: Slowly opens lid from 88.5deg closed -> -10deg open while camera zooms onto screen
      // 74% -> 100%: Held cleanly on LinkedIn showcase
      let openT = 0;
      if (smoothProgress > 0.12) {
        openT = Math.min(1, (smoothProgress - 0.12) / 0.62);
      }
      const eased = easeInOutCubic(openT);

      const isMobile = window.innerWidth < 768;

      // Lid angle: +1.545 rad (closed flat over keyboard) -> -0.175 rad (~100deg open)
      lidPivot.rotation.x = 1.545 - eased * 1.72;

      // Model yaw: subtle 3/4 presentation (-0.32 rad) when closed -> 0.0 straight-on when open
      macbookGroup.rotation.y = -0.32 * (1 - eased) + pointerX * 0.045;
      macbookGroup.rotation.x = pointerY * 0.025;

      // Camera smooth dolly zoom (keeps full lid bezel + Retina display framed cleanly)
      const startCamY = isMobile ? 2.6 : 2.35;
      const endCamY = isMobile ? 1.32 : 1.24;
      const startCamZ = isMobile ? 6.8 : 5.15;
      const endCamZ = isMobile ? 5.1 : 3.95;

      camera.position.set(0, startCamY + (endCamY - startCamY) * eased, startCamZ + (endCamZ - startCamZ) * eased);
      camera.lookAt(0, 0.04 + 1.02 * eased, 0);

      // Screen illuminates smoothly after lid lifts past ~20deg
      const screenFade = Math.max(0, Math.min(1, (openT - 0.18) / 0.35));
      screenMat.emissiveIntensity = 0.02 + screenFade * 0.96;
      glowMat.opacity = 0.55 + screenFade * 0.4;

      const nextStage = openT > 0.65 ? 'open' : openT > 0.05 ? 'opening' : 'closed';
      setStageState((prev) => (prev !== nextStage ? nextStage : prev));

      renderer.render(scene, camera);
    };

    const visObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              isVisible = entry.isIntersecting;
            },
            { rootMargin: '250px' }
          )
        : null;
    if (visObserver) visObserver.observe(section);

    window.addEventListener('scroll', updateScrollTarget, { passive: true });
    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    window.addEventListener('resize', updateSize);
    updateScrollTarget();
    rafId = requestAnimationFrame(renderLoop);

    cleanup = () => {
      if (visObserver) visObserver.disconnect();
      window.removeEventListener('scroll', updateScrollTarget);
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('resize', updateSize);
      if (rafId) cancelAnimationFrame(rafId);

      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      appleTex.dispose();
      screenTexture.dispose();
      floorGlowTex.dispose();
      envTexture.dispose();
      pmremGenerator.dispose();
      renderer.dispose();
    };
    };

    let initObserver;
    if (typeof IntersectionObserver !== 'undefined') {
      initObserver = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            initObserver.disconnect();
            initWorkstation();
          }
        },
        { rootMargin: '550px' }
      );
      initObserver.observe(section);
    } else {
      initWorkstation();
    }

    return () => {
      disposed = true;
      if (initObserver) initObserver.disconnect();
      if (cleanup) cleanup();
    };
  }, [profile.linkedinScreenshot]);

  const isOpened = stageState === 'open';
  const stageLabel = stageState === 'open' ? 'Opened' : stageState === 'opening' ? 'Opening...' : 'Closed';

  return (
    <section id="workstation" className="workstation-section" ref={sectionRef}>
      <div className="workstation-sticky-container" id="workstation-sticky">
        <div className="section-center-header">
          <h2 className="workstation-main-title">LinkedIn Profile</h2>
          <p className="workstation-subtitle font-mono">
            {isOpened
              ? 'Open to Work — Verified Software & AI/ML Engineer'
              : 'Scroll slowly to open the MacBook Pro'}
          </p>
          <div className="workstation-progress-pill font-mono">
            <span>{stageLabel}</span>
            <div className="workstation-mini-bar">
              <div className="workstation-mini-fill" style={{ width: `${scrollPct}%` }} />
            </div>
            <span className="text-emerald">{scrollPct}%</span>
          </div>
        </div>

        <div className="webgl-macbook-stage">
          {webglFailed ? (
            <div className="macbook-fallback-card glass-panel">
              <img src={profile.linkedinScreenshot} alt={`${profile.name} LinkedIn Profile`} />
            </div>
          ) : (
            <div ref={canvasHostRef} className="webgl-macbook-canvas-host" />
          )}
        </div>

        <div className={`workstation-cta-wrap ${isOpened ? 'visible' : ''}`}>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <i className="fab fa-linkedin" />
            <span>View Full LinkedIn Profile</span>
            <i className="fas fa-arrow-right" />
          </a>
        </div>
      </div>
    </section>
  );
}
