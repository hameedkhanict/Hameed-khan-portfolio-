import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

// Pre-allocated math helpers for zero-GC render loop
const _mat4 = new THREE.Matrix4();
const _vec3 = new THREE.Vector3();
const _quat = new THREE.Quaternion();
const _scale = new THREE.Vector3(1, 1, 1);
const _euler = new THREE.Euler();
const _color = new THREE.Color();

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createParticleSpriteTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2
    );
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.28, 'rgba(216, 180, 254, 0.85)');
    grad.addColorStop(0.65, 'rgba(139, 92, 246, 0.25)');
    grad.addColorStop(1, 'rgba(139, 92, 246, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

export function HeroOrbScene() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const isSoftwareGl = detectSoftwareWebGL();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
    );
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x000000, 0);

    const initialWidth = Math.max(container.clientWidth, 320);
    const initialHeight = Math.max(container.clientHeight, 320);
    renderer.setSize(initialWidth, initialHeight);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      38,
      initialWidth / initialHeight,
      0.1,
      50
    );
    camera.position.set(0, 0.15, 6.4);

    // Studio environment reflections for metallic & optical glass materials
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // 3-point + purple/electric-blue accent studio lighting rig
    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x0f0d1a, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xf8fafc, 2.2);
    keyLight.position.set(4.5, 5.5, 4.5);
    scene.add(keyLight);

    const purpleRimLight = new THREE.PointLight(0x8b5cf6, 18, 16, 1.6);
    purpleRimLight.position.set(-3.4, 2.2, -1.8);
    scene.add(purpleRimLight);

    const blueFillLight = new THREE.PointLight(0x3b82f6, 16, 16, 1.6);
    blueFillLight.position.set(3.2, -2.0, 2.2);
    scene.add(blueFillLight);

    // Composite hero sculpture group
    const sculpture = new THREE.Group();
    scene.add(sculpture);

    const disposables: Array<{ dispose: () => void }> = [];

    // 1. Inner faceted obsidian core with subtle procedural wave displacement
    const coreGeo = new THREE.IcosahedronGeometry(0.86, 4);
    disposables.push(coreGeo);

    const shaderUniforms = { uTime: { value: 0 } };
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x0e0e1c,
      metalness: 0.78,
      roughness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      emissive: 0x2e1065,
      emissiveIntensity: 0.35,
    });
    coreMat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = shaderUniforms.uTime;
      shader.vertexShader = shader.vertexShader
        .replace(
          '#include <common>',
          `#include <common>
           uniform float uTime;`
        )
        .replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
           float wave = sin(position.x * 3.2 + uTime * 1.1)
                      * cos(position.y * 3.2 - uTime * 0.9)
                      * sin(position.z * 3.2 + uTime * 0.7);
           transformed += normal * (wave * 0.045);`
        );
    };
    disposables.push(coreMat);

    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    sculpture.add(coreMesh);

    // 2. Inner glowing energy nucleus visible through facets/glass
    const nucleusGeo = new THREE.OctahedronGeometry(0.54, 1);
    const nucleusMat = new THREE.MeshStandardMaterial({
      color: 0x8b5cf6,
      emissive: 0x6d28d9,
      emissiveIntensity: 1.8,
      metalness: 0.4,
      roughness: 0.25,
      wireframe: true,
    });
    disposables.push(nucleusGeo, nucleusMat);
    const nucleusMesh = new THREE.Mesh(nucleusGeo, nucleusMat);
    sculpture.add(nucleusMesh);

    // 3. Outer optical refractive glass sphere shell
    const glassGeo = new THREE.SphereGeometry(1.12, 48, 48);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xe2e8f0,
      metalness: 0.05,
      roughness: 0.06,
      ior: 1.48,
      thickness: 0.85,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      transmission: isSoftwareGl ? 0 : 0.84,
      transparent: true,
      opacity: isSoftwareGl ? 0.24 : 1.0,
      attenuationColor: new THREE.Color(0x8b5cf6),
      attenuationDistance: 2.0,
      depthWrite: false,
      envMapIntensity: 1.4,
    });
    disposables.push(glassGeo, glassMat);
    const glassShell = new THREE.Mesh(glassGeo, glassMat);
    glassShell.renderOrder = 2;
    sculpture.add(glassShell);

    // 4. Precision geodesic architectural lattice cage
    const cageSourceGeo = new THREE.IcosahedronGeometry(1.22, 1);
    const cageEdgesGeo = new THREE.EdgesGeometry(cageSourceGeo);
    cageSourceGeo.dispose();
    const cageMat = new THREE.LineBasicMaterial({
      color: 0x8b5cf6,
      transparent: true,
      opacity: 0.42,
    });
    disposables.push(cageEdgesGeo, cageMat);
    const latticeCage = new THREE.LineSegments(cageEdgesGeo, cageMat);
    sculpture.add(latticeCage);

    // 5. Primary brushed obsidian-titanium gyroscope ring
    const ring1Geo = new THREE.TorusGeometry(1.48, 0.032, 24, 128);
    const ring1Mat = new THREE.MeshPhysicalMaterial({
      color: 0x1e1e32,
      metalness: 0.94,
      roughness: 0.22,
      clearcoat: 0.6,
      clearcoatRoughness: 0.15,
    });
    disposables.push(ring1Geo, ring1Mat);
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.set(Math.PI * 0.34, Math.PI * 0.14, 0);
    sculpture.add(ring1);

    // 6. Secondary tilted rich-purple metallic orbital ring
    const ring2Geo = new THREE.TorusGeometry(1.72, 0.018, 20, 128);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: 0x8b5cf6,
      metalness: 0.86,
      roughness: 0.18,
      emissive: 0x5b21b6,
      emissiveIntensity: 0.65,
    });
    disposables.push(ring2Geo, ring2Mat);
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.set(-Math.PI * 0.28, Math.PI * 0.26, Math.PI * 0.12);
    sculpture.add(ring2);

    // 7. Tertiary electric-blue outer precision ring
    const ring3Geo = new THREE.TorusGeometry(1.94, 0.013, 16, 128);
    const ring3Mat = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      metalness: 0.88,
      roughness: 0.2,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.55,
    });
    disposables.push(ring3Geo, ring3Mat);
    const ring3 = new THREE.Mesh(ring3Geo, ring3Mat);
    ring3.rotation.set(Math.PI * 0.16, -Math.PI * 0.35, -Math.PI * 0.1);
    sculpture.add(ring3);

    // 8. Instanced orbital micro-nodes around the outer rings (36 nodes)
    const nodeCount = 36;
    const nodeGeo = new THREE.OctahedronGeometry(0.032, 0);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.85,
      roughness: 0.15,
      emissive: 0x4c1d95,
      emissiveIntensity: 0.5,
    });
    disposables.push(nodeGeo, nodeMat);
    const orbitalNodes = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    orbitalNodes.frustumCulled = false;

    const nodeMeta = Array.from({ length: nodeCount }, (_, i) => {
      const ringIndex = i % 3;
      const radius = ringIndex === 0 ? 1.48 : ringIndex === 1 ? 1.72 : 1.94;
      const baseAngle = (i / nodeCount) * Math.PI * 2;
      const speed = (ringIndex === 0 ? 0.35 : ringIndex === 1 ? -0.26 : 0.2) * (1 + (i % 2) * 0.12);
      const tiltX = ringIndex === 0 ? Math.PI * 0.34 : ringIndex === 1 ? -Math.PI * 0.28 : Math.PI * 0.16;
      const tiltY = ringIndex === 0 ? Math.PI * 0.14 : ringIndex === 1 ? Math.PI * 0.26 : -Math.PI * 0.35;
      const tiltZ = ringIndex === 0 ? 0 : ringIndex === 1 ? Math.PI * 0.12 : -Math.PI * 0.1;

      // Purple to electric-blue color ramp
      const t = i / (nodeCount - 1);
      _color.setHex(0x8b5cf6).lerp(new THREE.Color(0x3b82f6), t);
      orbitalNodes.setColorAt(i, _color);

      return { radius, baseAngle, speed, tiltX, tiltY, tiltZ };
    });
    if (orbitalNodes.instanceColor) orbitalNodes.instanceColor.needsUpdate = true;

    const updateOrbitalNodes = (elapsed: number) => {
      for (let i = 0; i < nodeCount; i++) {
        const m = nodeMeta[i];
        const angle = m.baseAngle + elapsed * m.speed;
        _vec3.set(Math.cos(angle) * m.radius, Math.sin(angle) * m.radius, 0);
        _euler.set(m.tiltX, m.tiltY, m.tiltZ);
        _quat.setFromEuler(_euler);
        _vec3.applyQuaternion(_quat);
        const s = 0.85 + Math.sin(elapsed * 2 + i) * 0.15;
        _scale.set(s, s, s);
        _mat4.compose(_vec3, _quat, _scale);
        orbitalNodes.setMatrixAt(i, _mat4);
      }
      orbitalNodes.instanceMatrix.needsUpdate = true;
    };
    updateOrbitalNodes(0);
    orbitalNodes.computeBoundingSphere();
    sculpture.add(orbitalNodes);

    // 9. Elegant 3D particle halo around the sculpture
    const particleCount = 130;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const pPurple = new THREE.Color(0x8b5cf6);
    const pBlue = new THREE.Color(0x3b82f6);
    const pWhite = new THREE.Color(0xf8fafc);

    for (let i = 0; i < particleCount; i++) {
      const r = 1.65 + Math.random() * 1.45;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      const pick = i % 5 === 0 ? pWhite : i % 2 === 0 ? pPurple : pBlue;
      colors[i * 3] = pick.r;
      colors[i * 3 + 1] = pick.g;
      colors[i * 3 + 2] = pick.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const spriteTex = createParticleSpriteTexture();
    const particlesMat = new THREE.PointsMaterial({
      size: 0.085,
      map: spriteTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });
    disposables.push(particlesGeo, spriteTex, particlesMat);
    const particleCloud = new THREE.Points(particlesGeo, particlesMat);
    sculpture.add(particleCloud);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Smooth mouse tracking on desktop
    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointerTarget.x = THREE.MathUtils.clamp(nx, -1, 1);
      pointerTarget.y = THREE.MathUtils.clamp(ny, -1, 1);
    };

    const handlePointerLeave = () => {
      pointerTarget.x = 0;
      pointerTarget.y = 0;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    // ResizeObserver for crisp layout adaptation
    const handleResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 260);
      const h = Math.max(container.clientHeight, 260);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Context loss & restoration guards
    let contextLost = false;
    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
    };
    const onContextRestored = () => {
      contextLost = false;
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener(
      'webglcontextrestored',
      onContextRestored
    );

    // Animation loop with software WebGL pacing
    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function renderStep() {
      if (disposed || contextLost) return;

      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        shaderUniforms.uTime.value = elapsed;

        // Subtle vertical float
        sculpture.position.y = Math.sin(elapsed * 0.9) * 0.11;

        // Exponentially damped pointer tilt
        pointerCurrent.x = THREE.MathUtils.damp(
          pointerCurrent.x,
          pointerTarget.x,
          4.5,
          delta
        );
        pointerCurrent.y = THREE.MathUtils.damp(
          pointerCurrent.y,
          pointerTarget.y,
          4.5,
          delta
        );

        sculpture.rotation.y = elapsed * 0.16 + pointerCurrent.x * 0.42;
        sculpture.rotation.x =
          Math.sin(elapsed * 0.35) * 0.06 + pointerCurrent.y * 0.28;

        // Independent multi-axis kinetics
        coreMesh.rotation.y = -elapsed * 0.22;
        coreMesh.rotation.z = elapsed * 0.12;
        nucleusMesh.rotation.y = elapsed * 0.45;
        nucleusMesh.rotation.x = -elapsed * 0.3;
        latticeCage.rotation.y = elapsed * 0.12;
        latticeCage.rotation.x = elapsed * 0.08;

        ring1.rotation.z = elapsed * 0.24;
        ring2.rotation.z = -elapsed * 0.18;
        ring3.rotation.z = elapsed * 0.14;

        updateOrbitalNodes(elapsed);
        particleCloud.rotation.y = -elapsed * 0.07;
        particleCloud.rotation.x = Math.sin(elapsed * 0.25) * 0.05;
      }

      renderer.render(scene, camera);

      if (prefersReducedMotion) return;

      if (isSoftwareGl) {
        afterDraw(renderStep);
      } else {
        frameId = requestAnimationFrame(renderStep);
      }
    }

    renderStep();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener(
        'webglcontextrestored',
        onContextRestored
      );

      for (const item of disposables) {
        item.dispose();
      }
      envRT.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div
        aria-label="Abstract 3D geometric sphere illustration"
        className="relative flex h-full w-full items-center justify-center"
      >
        <div className="relative h-64 w-64 sm:h-80 sm:w-80 rounded-full border border-[#8B5CF6]/30 bg-gradient-to-br from-[#11111B] via-[#1B1633] to-[#08080D] shadow-[0_0_90px_rgba(139,92,246,0.28)]">
          <div className="absolute inset-6 rounded-full border border-[#3B82F6]/35 rotate-12" />
          <div className="absolute inset-12 rounded-full border border-[#8B5CF6]/45 -rotate-12" />
          <div className="absolute inset-[34%] rounded-full bg-gradient-to-tr from-[#8B5CF6] to-[#3B82F6] opacity-40 blur-xl" />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      aria-label="Interactive 3D digital sphere sculpture"
      className="relative h-full w-full select-none cursor-grab active:cursor-grabbing"
    />
  );
}
