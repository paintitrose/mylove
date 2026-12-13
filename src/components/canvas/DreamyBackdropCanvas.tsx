import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface DreamyBackdropCanvasProps {
  reducedMotion: boolean;
  liteMode?: boolean;
}

const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  precision mediump float;

  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uScroll;
  uniform vec2 uResolution;

  varying vec2 vUv;

  // Soft 2D value noise for cotton-candy clouds
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.02 + vec2(0.15, -0.1);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    vec2 aspectUv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / min(uResolution.x, uResolution.y);

    // Subtle pointer & scroll drift
    vec2 drift = vec2(uTime * 0.035, -uScroll * 0.45) + (uPointer - 0.5) * 0.14;

    float n1 = fbm(aspectUv * 1.45 + drift);
    float n2 = fbm(aspectUv * 2.2 - drift * 0.7 + vec2(n1 * 0.8));

    // Pastel cotton-candy palette shifting gently with scroll progress
    vec3 blush = vec3(1.0, 0.85, 0.92);       // #ffd9eb
    vec3 lavender = vec3(0.90, 0.84, 1.0);    // #e6d6ff
    vec3 peach = vec3(1.0, 0.90, 0.82);       // #ffe6d1
    vec3 sky = vec3(0.85, 0.94, 1.0);         // #d9f0ff
    vec3 cream = vec3(1.0, 0.98, 0.96);       // #fffaf5

    // Morph secondary tones as user scrolls through acts
    float duskMix = smoothstep(0.45, 0.72, uScroll) * (1.0 - smoothstep(0.78, 0.98, uScroll));
    vec3 twilightLavender = vec3(0.82, 0.76, 0.97);
    vec3 twilightPink = vec3(0.98, 0.78, 0.90);

    vec3 baseA = mix(blush, twilightPink, duskMix * 0.65);
    vec3 baseB = mix(lavender, twilightLavender, duskMix * 0.75);
    vec3 baseC = mix(peach, sky, smoothstep(0.15, 0.65, uScroll));

    vec3 color = mix(cream, baseA, smoothstep(0.18, 0.82, n1));
    color = mix(color, baseB, smoothstep(0.28, 0.88, n2) * 0.72);
    color = mix(color, baseC, smoothstep(0.45, 0.92, sin(uv.x * 2.2 + uTime * 0.15) * 0.5 + 0.5) * 0.35);

    // Soft glowing sunbeam following pointer gently
    float pointerDist = length(uv - uPointer);
    float glow = exp(-pointerDist * 3.1) * 0.18;
    color += vec3(1.0, 0.95, 0.98) * glow;

    // Gentle luminous cloud highlights
    float cloudHighlight = smoothstep(0.62, 0.92, n1 * n2 * 1.9);
    color = mix(color, vec3(1.0, 0.99, 1.0), cloudHighlight * 0.45);

    gl_FragColor = vec4(color, 1.0);
  }
`;

/**
 * Full-viewport Three.js WebGL background combining:
 * 1) Custom GLSL liquid pastel cotton-candy aurora shader reacting to cursor & scroll
 * 2) 3D floating sparkling petals/dust particles with depth parallax
 * Automatically budgets particles on mobile and pauses when tab is hidden.
 */
export function DreamyBackdropCanvas({
  reducedMotion,
  liteMode = false,
}: DreamyBackdropCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (liteMode) return;
    const container = containerRef.current;
    if (!container) return;

    const isMobile = window.innerWidth < 768;
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 1.75);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      // Graceful fallback if WebGL is unavailable
      return;
    }

    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    // Background shader scene
    const bgScene = new THREE.Scene();
    const bgCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0.5, 0.5) },
      uScroll: { value: 0 },
      uResolution: {
        value: new THREE.Vector2(window.innerWidth * dpr, window.innerHeight * dpr),
      },
    };

    const bgGeo = new THREE.PlaneGeometry(2, 2);
    const bgMat = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      depthWrite: false,
      depthTest: false,
    });
    const bgMesh = new THREE.Mesh(bgGeo, bgMat);
    bgScene.add(bgMesh);

    // 3D floating pastel petals & sparkles scene
    const fgScene = new THREE.Scene();
    const fgCamera = new THREE.PerspectiveCamera(
      52,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    fgCamera.position.z = 12;

    const particleCount = isMobile ? 55 : 115;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const speeds = new Float32Array(particleCount);
    const phases = new Float32Array(particleCount);

    const palette = [
      new THREE.Color('#ff9ec7'),
      new THREE.Color('#ffffff'),
      new THREE.Color('#c8b0ff'),
      new THREE.Color('#ffd3a8'),
      new THREE.Color('#a6dcff'),
    ];

    for (let i = 0; i < particleCount; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 26;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 14;

      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;

      speeds[i] = 0.35 + Math.random() * 0.75;
      phases[i] = Math.random() * Math.PI * 2;
    }

    // Create soft glowing sakura/sparkle sprite texture in memory
    const spriteCanvas = document.createElement('canvas');
    spriteCanvas.width = 64;
    spriteCanvas.height = 64;
    const sCtx = spriteCanvas.getContext('2d');
    if (sCtx) {
      const grad = sCtx.createRadialGradient(32, 32, 2, 32, 32, 30);
      grad.addColorStop(0, 'rgba(255,255,255,1)');
      grad.addColorStop(0.4, 'rgba(255,230,245,0.85)');
      grad.addColorStop(1, 'rgba(255,230,245,0)');
      sCtx.fillStyle = grad;
      sCtx.beginPath();
      sCtx.arc(32, 32, 30, 0, Math.PI * 2);
      sCtx.fill();
    }
    const spriteTexture = new THREE.CanvasTexture(spriteCanvas);

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const pMat = new THREE.PointsMaterial({
      size: isMobile ? 0.42 : 0.52,
      map: spriteTexture,
      transparent: true,
      opacity: 0.82,
      vertexColors: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });

    const particles = new THREE.Points(pGeo, pMat);
    fgScene.add(particles);

    const targetPointer = { x: 0.5, y: 0.5 };
    const currentPointer = { x: 0.5, y: 0.5 };
    let targetScroll = 0;
    let currentScroll = 0;

    const handlePointerMove = (e: PointerEvent) => {
      targetPointer.x = e.clientX / window.innerWidth;
      targetPointer.y = 1 - e.clientY / window.innerHeight;
    };

    const handleScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      targetScroll = window.scrollY / maxScroll;
    };

    const handleResize = () => {
      const nextDpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 1.75);
      renderer.setPixelRatio(nextDpr);
      renderer.setSize(window.innerWidth, window.innerHeight);
      fgCamera.aspect = window.innerWidth / window.innerHeight;
      fgCamera.updateProjectionMatrix();
      uniforms.uResolution.value.set(
        window.innerWidth * nextDpr,
        window.innerHeight * nextDpr
      );
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    let rafId = 0;
    const clock = new THREE.Clock();
    renderer.autoClear = false;

    const renderFrame = () => {
      rafId = requestAnimationFrame(renderFrame);
      if (document.hidden) return;

      const dt = Math.min(clock.getDelta(), 0.05);
      if (!reducedMotion) {
        uniforms.uTime.value += dt;
      }

      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.055;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.055;
      currentScroll += (targetScroll - currentScroll) * 0.07;

      uniforms.uPointer.value.set(currentPointer.x, currentPointer.y);
      uniforms.uScroll.value = currentScroll;

      if (!reducedMotion) {
        const posAttr = pGeo.getAttribute('position') as THREE.BufferAttribute;
        const arr = posAttr.array as Float32Array;
        const elapsed = uniforms.uTime.value;

        for (let i = 0; i < particleCount; i += 1) {
          const idx = i * 3;
          arr[idx + 1] -= dt * speeds[i] * 0.42;
          arr[idx] += Math.sin(elapsed * 0.8 + phases[i]) * dt * 0.25;

          if (arr[idx + 1] < -10.5) {
            arr[idx + 1] = 10.5;
            arr[idx] = (Math.random() - 0.5) * 26;
          }
        }
        posAttr.needsUpdate = true;

        fgCamera.position.x = (currentPointer.x - 0.5) * 1.4;
        fgCamera.position.y = (currentPointer.y - 0.5) * 1.1 - currentScroll * 2.2;
        fgCamera.lookAt(0, -currentScroll * 2.2, 0);
      }

      renderer.clear();
      renderer.render(bgScene, bgCamera);
      renderer.clearDepth();
      renderer.render(fgScene, fgCamera);
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      bgGeo.dispose();
      bgMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      spriteTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion, liteMode]);

  if (liteMode) {
    return (
      <div
        aria-hidden="true"
        className="pastel-aurora-lite pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      />
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-gradient-to-br from-[#ffe8f2] via-[#f4eaff] to-[#e4f3ff]"
    />
  );
}
