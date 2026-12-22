import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface CosmicHorizonCanvasProps {
  paused?: boolean;
}

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

// Mercury-inspired atmospheric planetary horizon rim with soft volumetric light rays
const FRAGMENT_SHADER = `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec2 uResolution;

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
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
    vec2 uv = (vUv - 0.5) * aspect;
    vec2 mouseShift = (uMouse - 0.5) * 0.16;

    // Deep obsidian base gradient with subtle indigo zenith
    vec3 col = mix(vec3(0.066, 0.066, 0.098), vec3(0.090, 0.095, 0.145), smoothstep(0.55, -0.35, uv.y));

    // Curved planetary horizon centered far below viewport
    vec2 planetCenter = vec2(mouseShift.x * 0.6, -2.18 + mouseShift.y * 0.2);
    float planetRadius = 1.92;
    float dist = length(uv - planetCenter);
    float rim = dist - planetRadius;

    // Crisp atmospheric rim curve
    float rimLine = exp(-abs(rim) * 95.0) * smoothstep(0.95, 0.1, abs(uv.x - mouseShift.x * 0.35));
    float innerAtmosphere = exp(-max(rim, 0.0) * 6.5) * step(-0.02, rim);
    float outerHalo = exp(-max(rim, 0.0) * 2.3) * step(-0.04, rim);

    // Volumetric upward light rays fanning from horizon peak
    float angle = atan(uv.x - planetCenter.x, uv.y - planetCenter.y);
    float rayDrift = uTime * 0.06;
    float rays = fbm(vec2(angle * 16.0 + rayDrift, rim * 2.5 - uTime * 0.04));
    float rayMask = smoothstep(-0.01, 0.08, rim) * exp(-max(rim, 0.0) * 2.9);
    float centerFocus = exp(-angle * angle * 14.0);
    float volumetric = rays * rayMask * centerFocus * 0.55;

    // Subtle animated nebula wisps above the horizon
    float cloud = fbm(uv * vec2(1.8, 2.8) + vec2(uTime * 0.03, -uTime * 0.02) + mouseShift * 0.5);
    float cloudBand = smoothstep(0.0, 0.55, rim) * exp(-max(rim, 0.0) * 2.2);

    // Color palette: electric cobalt, periwinkle, crisp atmospheric silver
    vec3 cobalt = vec3(0.322, 0.396, 1.0);
    vec3 periwinkle = vec3(0.56, 0.61, 1.0);
    vec3 silver = vec3(0.88, 0.90, 0.98);

    // Add outer glow & drifting volumetric light
    col += cobalt * outerHalo * 0.28 * (0.65 + 0.35 * centerFocus);
    col += periwinkle * volumetric * 0.85;
    col += mix(cobalt, periwinkle, cloud) * cloud * cloudBand * 0.14;
    col += mix(periwinkle, silver, 0.5) * innerAtmosphere * 0.42 * (0.5 + 0.5 * centerFocus);

    // Sharp luminous planet rim highlight
    col += silver * rimLine * 0.88;
    col += cobalt * rimLine * 0.45;

    // Subtle planetary occlusion below horizon rim
    float planetMask = smoothstep(0.008, -0.025, rim);
    vec3 planetDark = vec3(0.055, 0.056, 0.085);
    col = mix(col, planetDark, planetMask * 0.96);

    // Top soft radial atmospheric sheen
    float topGlow = exp(-length(vec2(uv.x * 0.8, uv.y - 0.55)) * 2.1);
    col += cobalt * topGlow * 0.055;

    // Whisper-fine film grain for editorial depth
    float grain = (hash(vUv * uResolution + fract(uTime)) - 0.5) * 0.018;
    col += grain;

    gl_FragColor = vec4(col, 1.0);
  }
`;

export default function CosmicHorizonCanvas({ paused = false }: CosmicHorizonCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uResolution: { value: new THREE.Vector2(container.clientWidth, container.clientHeight) },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      depthWrite: false,
      depthTest: false,
    });

    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(mesh);

    const targetMouse = new THREE.Vector2(0.5, 0.5);

    const handlePointerMove = (e: PointerEvent) => {
      targetMouse.x = e.clientX / Math.max(window.innerWidth, 1);
      targetMouse.y = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      renderer.setSize(w, h);
      uniforms.uResolution.value.set(w, h);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', handleResize);

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const animate = (now: number) => {
      const dt = Math.min((now - lastTime) * 0.001, 0.05);
      lastTime = now;

      if (!pausedRef.current && !prefersReduced) {
        elapsed += dt;
      }

      uniforms.uTime.value = elapsed;
      uniforms.uMouse.value.lerp(targetMouse, 0.045);

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      mesh.geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}
