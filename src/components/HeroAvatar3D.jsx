import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { PROFILE } from '../data/portfolioData';

function createPedestalGlowTexture() {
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

export default function HeroAvatar3D() {
  const hostRef = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return undefined;
    }

    if (!renderer.getContext()) {
      setWebglFailed(true);
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.04;

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;

    const scene = new THREE.Scene();
    scene.environment = envTex;
    scene.environmentIntensity = 0.45;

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

    // 3-Point Studio Lighting matching portfolio emerald/cyan accents
    const ambient = new THREE.AmbientLight(0xf1f5f9, 1.05);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfffbeb, 1.45);
    keyLight.position.set(2.2, 3.2, 4.8);
    scene.add(keyLight);

    const emeraldRim = new THREE.PointLight(0x10b981, 4.2, 10);
    emeraldRim.position.set(-2.3, 1.1, 1.2);
    scene.add(emeraldRim);

    const cyanRim = new THREE.PointLight(0x00f3ff, 3.4, 10);
    cyanRim.position.set(2.3, -0.4, 1.4);
    scene.add(cyanRim);

    const rigGroup = new THREE.Group();
    scene.add(rigGroup);

    // Texture Loader for Albedo Cutout + Anatomical Depth Map + Tangent Normal Map
    const manager = new THREE.LoadingManager();
    manager.onLoad = () => setLoaded(true);
    const texLoader = new THREE.TextureLoader(manager);

    const albedoTex = texLoader.load('/models/portrait_albedo.png');
    albedoTex.colorSpace = THREE.SRGBColorSpace;
    albedoTex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

    const maskTex = texLoader.load('/models/portrait_mask.png');
    const depthTex = texLoader.load('/models/portrait_depth.png');
    const normalTex = texLoader.load('/models/portrait_normal.png');

    // High-density 3D sculpted portrait mesh (797x1024 aspect ratio ~ 2.1 x 2.7)
    const portraitW = 2.1;
    const portraitH = 2.7;
    const portraitGeo = new THREE.PlaneGeometry(portraitW, portraitH, 160, 200);

    const portraitMat = new THREE.MeshStandardMaterial({
      map: albedoTex,
      alphaMap: maskTex,
      displacementMap: depthTex,
      displacementScale: 0.44,
      displacementBias: -0.05,
      normalMap: normalTex,
      normalScale: new THREE.Vector2(0.85, 0.85),
      alphaTest: 0.15,
      transparent: true,
      roughness: 0.62,
      metalness: 0.04,
      envMapIntensity: 0.35,
      side: THREE.DoubleSide,
    });

    const portraitMesh = new THREE.Mesh(portraitGeo, portraitMat);
    portraitMesh.position.set(0, 0.04, 0);
    rigGroup.add(portraitMesh);

    // Dark sculpted silhouette backing layer (uses pure grayscale maskTex so zero rectangular box shows)
    const backGeo = new THREE.PlaneGeometry(portraitW * 1.004, portraitH * 1.004, 64, 80);
    const backMat = new THREE.MeshStandardMaterial({
      color: 0x0b1526,
      alphaMap: maskTex,
      alphaTest: 0.35,
      transparent: true,
      displacementMap: depthTex,
      displacementScale: 0.12,
      roughness: 0.35,
      metalness: 0.65,
      side: THREE.DoubleSide,
    });
    const backMesh = new THREE.Mesh(backGeo, backMat);
    backMesh.position.set(0, 0.04, -0.055);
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
    const glowTex = createPedestalGlowTexture();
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

    // Interactive State (Cursor look-tracking + drag orbit + click pulse)
    let pointerX = 0;
    let pointerY = 0;
    let isDragging = false;
    let dragStartX = 0;
    let dragOffsetY = 0;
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
      pointerX = Math.max(-1, Math.min(1, nx));
      pointerY = Math.max(-1, Math.min(1, ny));

      if (isDragging) {
        dragOffsetY = Math.max(-0.68, Math.min(0.68, (e.clientX - dragStartX) * 0.0045));
      }
    };

    const onPointerDown = (e) => {
      isDragging = true;
      dragStartX = e.clientX;
    };

    const onPointerUp = () => {
      isDragging = false;
      dragOffsetY = 0;
    };

    const onClick = () => {
      pulseEnergy = 1.0;
    };

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      if (pulseEnergy > 0.001) {
        pulseEnergy *= 0.93;
      } else {
        pulseEnergy = 0;
      }

      targetRotY = isDragging ? dragOffsetY : pointerX * 0.28;
      targetRotX = pointerY * 0.11;

      currentRotY += (targetRotY - currentRotY) * 0.08;
      currentRotX += (targetRotX - currentRotX) * 0.08;

      // Subtle floating breathing motion on bust
      rigGroup.position.y = Math.sin(elapsed * 1.45) * 0.045;
      rigGroup.rotation.y = currentRotY;
      rigGroup.rotation.x = currentRotX;

      // Orbital ring gyroscopic rotation + burst speed on click
      const ringBoost = 1 + pulseEnergy * 5.0;
      outerRingGroup.rotation.z += 0.0045 * ringBoost;
      innerRingGroup.rotation.z -= 0.006 * ringBoost;

      // Dynamic emerald/cyan rim light sweep on click pulse
      emeraldRim.intensity = 4.2 + pulseEnergy * 5.5 + Math.sin(elapsed * 1.8) * 0.4;
      cyanRim.intensity = 3.4 + pulseEnergy * 4.5 + Math.cos(elapsed * 1.6) * 0.35;
      outerRingMat.emissiveIntensity = 0.65 + pulseEnergy * 1.2;
      innerRingMat.emissiveIntensity = 0.55 + pulseEnergy * 1.2;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    host.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    host.addEventListener('click', onClick);
    window.addEventListener('resize', updateSize);

    rafId = requestAnimationFrame(animate);

    return () => {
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
      envTex.dispose();
      pmremGenerator.dispose();
      renderer.dispose();
    };
  }, []);

  if (webglFailed) {
    return (
      <div className="hero-3d-stage">
        <div className="hero-3d-fallback glass-panel">
          <img
            src="/models/portrait_albedo.png"
            alt={PROFILE.name}
            onError={(e) => {
              e.currentTarget.src = PROFILE.avatarUrl;
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="hero-3d-stage">
      {!loaded && (
        <div className="hero-3d-loader font-mono">
          <span className="status-pulse-dot" />
          <span>Initializing 3D Portrait...</span>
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
