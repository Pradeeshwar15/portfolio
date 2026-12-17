import { useEffect, useRef, useState } from 'react';
import { usePortfolioData } from '../context/PortfolioDataContext';

function createPedestalGlowTexture(THREE) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(256, 256, 12, 256, 256, 256);
  grad.addColorStop(0, 'rgba(16, 185, 129, 0.38)');
  grad.addColorStop(0.45, 'rgba(0, 243, 255, 0.14)');
  grad.addColorStop(1, 'rgba(16, 185, 129, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Builds a low-glare dark studio PMREM environment so metallic rings catch subtle
 * highlights without washing out the portrait's natural skin tone and suit.
 */
function createStudioEnvRenderTarget(THREE, renderer) {
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x0b1120);

  const topMat = new THREE.MeshBasicMaterial({ color: 0x334155 });
  const topPanel = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), topMat);
  topPanel.position.set(0, 4, 0);
  topPanel.rotation.x = Math.PI / 2;
  envScene.add(topPanel);

  const frontMat = new THREE.MeshBasicMaterial({ color: 0x475569 });
  const frontPanel = new THREE.Mesh(new THREE.PlaneGeometry(5, 5), frontMat);
  frontPanel.position.set(0, 0.4, 4.5);
  frontPanel.lookAt(0, 0, 0);
  envScene.add(frontPanel);

  const envRT = pmremGenerator.fromScene(envScene, 0.04);
  envScene.traverse((obj) => {
    if (obj.geometry) obj.geometry.dispose();
    if (obj.material) obj.material.dispose();
  });
  pmremGenerator.dispose();
  return envRT;
}

export default function HeroAvatar3D() {
  const { data } = usePortfolioData();
  const profile = data.profile || {};
  const hostRef = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    let disposed = false;
    let cleanup = null;

    (async () => {
      let THREE;
      try {
        THREE = await import('three');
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

      const envRT = createStudioEnvRenderTarget(THREE, renderer);

    const scene = new THREE.Scene();
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.25;

    const camera = new THREE.PerspectiveCamera(34, (host.clientWidth || 460) / (host.clientHeight || 500), 0.1, 100);
    camera.position.set(0, 0.06, 5.45);

    const updateSize = () => {
      const w = host.clientWidth || 460;
      const h = host.clientHeight || 500;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    updateSize();

    host.innerHTML = '';
    host.appendChild(renderer.domElement);

    // Balanced neutral studio lighting that preserves portrait_albedo.png colors
    const ambient = new THREE.AmbientLight(0xf8fafc, 0.72);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 0.82);
    keyLight.position.set(1.8, 2.5, 5.2);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xe2e8f0, 0.30);
    fillLight.position.set(-2.2, 0.8, 4.2);
    scene.add(fillLight);

    // Subtle warm/cool rim accents angled to catch edges & suit without flooding the face
    const warmRim = new THREE.PointLight(0xfef3c7, 0.85, 7);
    warmRim.position.set(-1.9, 1.35, 0.45);
    scene.add(warmRim);

    const emeraldRim = new THREE.PointLight(0x10b981, 1.2, 7);
    emeraldRim.position.set(-2.35, -0.55, 0.45);
    scene.add(emeraldRim);

    const cyanRim = new THREE.PointLight(0x00f3ff, 1.05, 7);
    cyanRim.position.set(2.35, -0.45, 0.45);
    scene.add(cyanRim);

    const rigGroup = new THREE.Group();
    scene.add(rigGroup);

    // Texture Loader for Albedo Cutout + Subtle Depth Map + Tangent Normal Map
    const manager = new THREE.LoadingManager();
    manager.onLoad = () => {
      if (!disposed) setLoaded(true);
    };
    const texLoader = new THREE.TextureLoader(manager);

    const albedoTex = texLoader.load('/models/portrait_albedo.webp');
    albedoTex.colorSpace = THREE.SRGBColorSpace;
    albedoTex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

    const maskTex = texLoader.load('/models/portrait_mask.webp');
    const depthTex = texLoader.load('/models/portrait_depth.webp');
    const normalTex = texLoader.load('/models/portrait_normal.webp');

    // Optimized 3D portrait mesh with gentle relief to prevent facial distortion
    const portraitW = 2.1;
    const portraitH = 2.7;
    const portraitGeo = new THREE.PlaneGeometry(portraitW, portraitH, 96, 120);

    const portraitMat = new THREE.MeshPhysicalMaterial({
      map: albedoTex,
      alphaMap: maskTex,
      displacementMap: depthTex,
      displacementScale: 0.04,
      displacementBias: -0.01,
      normalMap: normalTex,
      normalScale: new THREE.Vector2(0.12, 0.12),
      alphaTest: 0.15,
      transparent: true,
      roughness: 0.78,
      metalness: 0.02,
      reflectivity: 0.18,
      clearcoat: 0,
      envMapIntensity: 0.18,
      side: THREE.DoubleSide,
    });

    const portraitMesh = new THREE.Mesh(portraitGeo, portraitMat);
    portraitMesh.position.set(0, 0.04, 0);
    rigGroup.add(portraitMesh);

    // Dark sculpted silhouette backing layer kept cleanly behind the displaced portrait
    const backGeo = new THREE.PlaneGeometry(portraitW * 1.004, portraitH * 1.004, 64, 80);
    const backMat = new THREE.MeshStandardMaterial({
      color: 0x0b1526,
      alphaMap: maskTex,
      alphaTest: 0.35,
      transparent: true,
      displacementMap: depthTex,
      displacementScale: 0.035,
      displacementBias: -0.01,
      roughness: 0.45,
      metalness: 0.55,
      side: THREE.DoubleSide,
    });
    const backMesh = new THREE.Mesh(backGeo, backMat);
    backMesh.position.set(0, 0.04, -0.035);
    rigGroup.add(backMesh);

    // 3D Gyroscopic Orbital Rings positioned cleanly around torso/shoulders (never crossing eyes/face!)
    const outerRingGroup = new THREE.Group();
    outerRingGroup.position.set(0, -0.55, 0);
    outerRingGroup.rotation.set(1.42, 0.14, 0.08);
    rigGroup.add(outerRingGroup);

    const outerRingGeo = new THREE.TorusGeometry(1.44, 0.013, 16, 100);
    const outerRingMat = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x10b981,
      emissiveIntensity: 0.65,
      metalness: 0.75,
      roughness: 0.2,
    });
    outerRingGroup.add(new THREE.Mesh(outerRingGeo, outerRingMat));

    const innerRingGroup = new THREE.Group();
    innerRingGroup.position.set(0, -0.35, 0);
    innerRingGroup.rotation.set(1.46, -0.18, -0.1);
    rigGroup.add(innerRingGroup);

    const innerRingGeo = new THREE.TorusGeometry(1.26, 0.009, 16, 100);
    const innerRingMat = new THREE.MeshStandardMaterial({
      color: 0x00f3ff,
      emissive: 0x00f3ff,
      emissiveIntensity: 0.55,
      metalness: 0.8,
      roughness: 0.2,
    });
    innerRingGroup.add(new THREE.Mesh(innerRingGeo, innerRingMat));

    // Orbiting Polyhedral Tech Satellites
    const nodeGeo = new THREE.OctahedronGeometry(0.05, 0);
    const nodeMatEmerald = new THREE.MeshStandardMaterial({
      color: 0x34d399,
      emissive: 0x10b981,
      emissiveIntensity: 0.8,
      metalness: 0.6,
      roughness: 0.2,
    });
    const nodeMatCyan = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x00f3ff,
      emissiveIntensity: 0.8,
      metalness: 0.6,
      roughness: 0.2,
    });

    const node1 = new THREE.Mesh(nodeGeo, nodeMatEmerald);
    node1.position.set(1.44, 0, 0);
    const node2 = new THREE.Mesh(nodeGeo, nodeMatEmerald);
    node2.position.set(-1.44, 0, 0);
    outerRingGroup.add(node1, node2);

    const node3 = new THREE.Mesh(nodeGeo, nodeMatCyan);
    node3.position.set(0, 1.26, 0);
    const node4 = new THREE.Mesh(nodeGeo, nodeMatCyan);
    node4.position.set(0, -1.26, 0);
    innerRingGroup.add(node3, node4);

    // Pedestal Floor Glow (sized cleanly inside canvas bounds so edges fade smoothly to zero)
    const glowTex = createPedestalGlowTexture(THREE);
    const glowGeo = new THREE.PlaneGeometry(2.7, 2.7);
    glowGeo.rotateX(-Math.PI / 2);
    const glowMat = new THREE.MeshBasicMaterial({
      map: glowTex,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    });
    const glowDisc = new THREE.Mesh(glowGeo, glowMat);
    glowDisc.position.set(0, -1.26, 0);
    rigGroup.add(glowDisc);

    // Expanding Click Pulse Ring on the pedestal plane
    const pulseRingGeo = new THREE.TorusGeometry(1.15, 0.008, 12, 96);
    pulseRingGeo.rotateX(Math.PI / 2);
    const pulseRingMat = new THREE.MeshBasicMaterial({
      color: 0x00f3ff,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });
    const pulseRing = new THREE.Mesh(pulseRingGeo, pulseRingMat);
    pulseRing.position.set(0, -1.22, 0);
    rigGroup.add(pulseRing);

    // Interactive State (Clamped cursor parallax + drag + click pulse)
    const MAX_YAW = 0.19; // ~11 deg
    const MAX_PITCH = 0.14; // ~8 deg
    const BASE_LERP = 0.06;

    let pointerX = 0;
    let pointerY = 0;
    let isDragging = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragOffsetY = 0;
    let dragOffsetX = 0;
    let targetRotY = 0;
    let targetRotX = 0;
    let currentRotY = 0;
    let currentRotX = 0;
    let pulseEnergy = 0;
    let rafId = null;
    const clock = new THREE.Clock();

    const onPointerMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      pointerX = THREE.MathUtils.clamp(nx, -1, 1);
      pointerY = THREE.MathUtils.clamp(ny, -1, 1);

      if (isDragging) {
        dragOffsetY = THREE.MathUtils.clamp((e.clientX - dragStartX) * 0.0025, -MAX_YAW, MAX_YAW);
        dragOffsetX = THREE.MathUtils.clamp((e.clientY - dragStartY) * 0.002, -MAX_PITCH, MAX_PITCH);
      }
    };

    const onPointerDown = (e) => {
      isDragging = true;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
    };

    const onPointerUp = () => {
      isDragging = false;
      dragOffsetY = 0;
      dragOffsetX = 0;
    };

    const onClick = () => {
      pulseEnergy = 1.0;
    };

    let isVisible = true;
    const visObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              isVisible = entry.isIntersecting;
            },
            { rootMargin: '120px' }
          )
        : null;
    if (visObserver) visObserver.observe(host);

    const animate = () => {
      if (disposed) return;
      rafId = requestAnimationFrame(animate);
      if (!isVisible || document.hidden) return;

      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;
      const frameScale = delta * 60;
      const damp = 1 - Math.pow(1 - BASE_LERP, frameScale);

      if (pulseEnergy > 0.001) {
        pulseEnergy *= Math.pow(0.93, frameScale);
        const expand = 1 + (1 - pulseEnergy) * 0.55;
        pulseRing.scale.set(expand, 1, expand);
        pulseRingMat.opacity = pulseEnergy * 0.75;
      } else {
        pulseEnergy = 0;
        pulseRing.scale.set(1, 1, 1);
        pulseRingMat.opacity = 0;
      }

      targetRotY = isDragging
        ? dragOffsetY
        : THREE.MathUtils.clamp(pointerX * MAX_YAW, -MAX_YAW, MAX_YAW);
      targetRotX = isDragging
        ? dragOffsetX
        : THREE.MathUtils.clamp(pointerY * MAX_PITCH, -MAX_PITCH, MAX_PITCH);

      currentRotY += (targetRotY - currentRotY) * damp;
      currentRotX += (targetRotX - currentRotX) * damp;

      // Gentle idle floating breathing motion on bust
      rigGroup.position.y = Math.sin(elapsed * 1.35) * 0.035;
      rigGroup.rotation.y = currentRotY;
      rigGroup.rotation.x = currentRotX;

      // Orbital ring gyroscopic rotation + burst speed on click
      const ringBoost = 1 + pulseEnergy * 5.0;
      outerRingGroup.rotation.z += 0.0045 * ringBoost * frameScale;
      innerRingGroup.rotation.z -= 0.006 * ringBoost * frameScale;

      // Subtle emerald/cyan edge rim sweep + click pulse
      emeraldRim.intensity = 1.2 + pulseEnergy * 2.2 + Math.sin(elapsed * 1.8) * 0.15;
      cyanRim.intensity = 1.05 + pulseEnergy * 1.9 + Math.cos(elapsed * 1.6) * 0.12;
      outerRingMat.emissiveIntensity = 0.65 + pulseEnergy * 1.2;
      innerRingMat.emissiveIntensity = 0.55 + pulseEnergy * 1.2;

      renderer.render(scene, camera);
    };

    let resizeObserver;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(updateSize);
      resizeObserver.observe(host);
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    host.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    host.addEventListener('click', onClick);
    window.addEventListener('resize', updateSize);

    rafId = requestAnimationFrame(animate);

    cleanup = () => {
      if (visObserver) visObserver.disconnect();
      if (resizeObserver) resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      host.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      host.removeEventListener('click', onClick);
      window.removeEventListener('resize', updateSize);
      if (rafId) cancelAnimationFrame(rafId);

      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      albedoTex.dispose();
      maskTex.dispose();
      depthTex.dispose();
      normalTex.dispose();
      glowTex.dispose();
      envRT.dispose();
      renderer.dispose();
    };
    })();

    return () => {
      disposed = true;
      if (cleanup) cleanup();
    };
  }, []);

  if (webglFailed) {
    return (
      <div className="hero-3d-stage">
        <div className="hero-3d-fallback glass-panel">
          <img
            src="/models/portrait_albedo.webp"
            alt={profile.name}
            decoding="async"
            fetchPriority="high"
            onError={(e) => {
              e.currentTarget.src = profile.avatarUrl;
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="hero-3d-stage">
      {!loaded && (
        <div className="hero-3d-instant-preview" aria-hidden="true">
          <img
            src="/models/portrait_albedo.webp"
            alt=""
            fetchPriority="high"
            decoding="async"
          />
        </div>
      )}
      <div
        ref={hostRef}
        className={`hero-3d-canvas-host ${loaded ? 'ready' : ''}`}
        title="Move cursor or drag to rotate • Click for pulse"
      />
      <div className="hero-3d-hint font-mono">
        <i className="fas fa-cube text-emerald" /> Move cursor or drag &bull; Click for 3D pulse
      </div>
    </div>
  );
}
