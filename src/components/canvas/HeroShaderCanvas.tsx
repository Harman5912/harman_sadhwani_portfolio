import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function HeroShaderCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.domElement.setAttribute('data-renderer', 'shaders');
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(container.clientWidth, container.clientHeight) },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
    };

    const material = new THREE.ShaderMaterial({
      uniforms,
      transparent: true,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec2 uResolution;
        uniform vec2 uMouse;
        varying vec2 vUv;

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

        void main() {
          vec2 st = (gl_FragCoord.xy - 0.5 * uResolution.xy) / min(uResolution.x, uResolution.y);
          vec2 mouseShift = (uMouse - 0.5) * 0.14;
          st += mouseShift;

          float t = uTime * 0.18;

          // Architectural diagonal chrome ribs
          float diag = st.x * 0.72 + st.y * 0.55;
          float wave = sin(diag * 7.5 - t * 2.2 + noise(st * 1.8 + t * 0.4) * 1.4);
          float rib = smoothstep(0.92, 1.0, abs(wave));

          // Secondary fine steel grid lines
          float diag2 = st.x * -0.45 + st.y * 0.85;
          float fineLine = smoothstep(0.965, 1.0, abs(sin(diag2 * 14.0 + t * 1.3)));

          // Crimson silk energy pulse along diagonal
          float pulseWave = smoothstep(0.86, 1.0, sin(diag * 4.2 - t * 2.6 + 1.2));

          vec3 baseColor = vec3(0.027, 0.027, 0.035); // #070709
          vec3 chromeTone = vec3(0.84, 0.86, 0.90);   // Brushed liquid chrome
          vec3 crimsonTone = vec3(0.86, 0.15, 0.15);  // Saturated crimson #DC2626

          vec3 col = baseColor;
          col += chromeTone * rib * 0.14;
          col += chromeTone * fineLine * 0.06;
          col += crimsonTone * pulseWave * rib * 0.28;

          // Soft ambient vignette
          float dist = length(st);
          col *= smoothstep(1.65, 0.35, dist);

          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });

    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(quad);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      renderer.setSize(w, h);
      uniforms.uResolution.value.set(w, h);
    };

    const onMouseMove = (e: MouseEvent) => {
      uniforms.uMouse.value.set(
        e.clientX / window.innerWidth,
        1.0 - e.clientY / window.innerHeight
      );
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    let rafId = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      uniforms.uTime.value = clock.getElapsedTime();
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouseMove);
      quad.geometry.dispose();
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
      className="absolute inset-0 pointer-events-none animate-hero-fade opacity-65 mix-blend-screen"
      aria-hidden="true"
    />
  );
}
