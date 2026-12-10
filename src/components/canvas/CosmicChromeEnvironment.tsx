import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

interface CosmicChromeEnvironmentProps {
  scrollProgress: number;
}

interface ShardSpec {
  id: number;
  basePos: [number, number, number];
  scale: number;
  speed: number;
  kind: 'octa' | 'box' | 'torus' | 'icosa';
  crimson: boolean;
}

function ZeroGravityField({
  scrollProgress,
  mouse,
}: {
  scrollProgress: number;
  mouse: { x: number; y: number };
}) {
  const spiralGroupRef = useRef<THREE.Group>(null);
  const ringsRef = useRef<THREE.Group>(null);
  const shardRefs = useRef<(THREE.Mesh | null)[]>([]);

  const chromeMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#F4F5F7'),
        metalness: 1.0,
        roughness: 0.06,
        envMapIntensity: 2.1,
      }),
    []
  );

  const darkChromeMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#1E1E24'),
        metalness: 0.96,
        roughness: 0.16,
        envMapIntensity: 1.6,
      }),
    []
  );

  const crimsonGlassMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#B91C1C'),
        emissive: new THREE.Color('#7F1D1D'),
        emissiveIntensity: 0.85,
        metalness: 0.2,
        roughness: 0.05,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
        envMapIntensity: 1.8,
      }),
    []
  );

  // 18 floating zero-gravity shards arranged in a deep 3D spiral corridor
  const shards = useMemo<ShardSpec[]>(() => {
    const kinds: ShardSpec['kind'][] = ['octa', 'box', 'torus', 'icosa'];
    const arr: ShardSpec[] = [];
    for (let i = 0; i < 18; i++) {
      const t = i / 18;
      const angle = t * Math.PI * 4.2;
      const radius = 3.2 + (i % 3) * 1.15;
      const y = (t - 0.5) * 12.0;
      arr.push({
        id: i,
        basePos: [Math.cos(angle) * radius, y, Math.sin(angle) * radius - 3.0],
        scale: 0.16 + (i % 4) * 0.08,
        speed: 0.4 + (i % 5) * 0.14,
        kind: kinds[i % kinds.length],
        crimson: i % 3 === 0,
      });
    }
    return arr;
  }, []);

  // Architectural spiral spine curve particles
  const spiralPoints = useMemo(() => {
    const count = 420;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const cSilver = new THREE.Color('#E4E4E7');
    const cRed = new THREE.Color('#DC2626');

    for (let i = 0; i < count; i++) {
      const t = i / count;
      const angle = t * Math.PI * 8.0;
      const rad = 2.6 + Math.sin(t * Math.PI * 3.0) * 1.4 + (Math.random() - 0.5) * 2.2;
      pos[i * 3] = Math.cos(angle) * rad;
      pos[i * 3 + 1] = (t - 0.5) * 16.0;
      pos[i * 3 + 2] = Math.sin(angle) * rad - 2.5;

      const c = i % 3 === 0 ? cRed : cSilver;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { pos, col };
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    // Camera-like spiral flight driven by scrollProgress + pointer zero-G drift
    if (spiralGroupRef.current) {
      const targetRotY = scrollProgress * Math.PI * 2.2 + mouse.x * 0.24;
      const targetRotX = -mouse.y * 0.14 + Math.sin(t * 0.25) * 0.04;
      const targetY = (scrollProgress - 0.35) * 5.2;

      spiralGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        spiralGroupRef.current.rotation.y,
        targetRotY,
        0.045
      );
      spiralGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        spiralGroupRef.current.rotation.x,
        targetRotX,
        0.045
      );
      spiralGroupRef.current.position.y = THREE.MathUtils.lerp(
        spiralGroupRef.current.position.y,
        targetY,
        0.045
      );
    }

    if (ringsRef.current) {
      ringsRef.current.rotation.z += delta * 0.12;
      ringsRef.current.rotation.y -= delta * 0.08;
    }

    // Individual zero-G shard rotation + subtle gravitational mouse repulsion
    shardRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const spec = shards[idx];
      mesh.rotation.x += delta * spec.speed * 0.45;
      mesh.rotation.y += delta * spec.speed * 0.65;
      mesh.position.x =
        spec.basePos[0] + Math.sin(t * spec.speed + idx) * 0.18 + mouse.x * 0.22;
      mesh.position.y =
        spec.basePos[1] + Math.cos(t * spec.speed * 0.8 + idx) * 0.22 - mouse.y * 0.18;
    });
  });

  return (
    <group ref={spiralGroupRef}>
      {/* Central Gyroscopic Chrome Sculpture */}
      <group ref={ringsRef} position={[1.8, 0.2, -2.2]}>
        <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.6}>
          <mesh>
            <torusKnotGeometry args={[1.1, 0.18, 180, 28, 2, 3]} />
            <primitive object={chromeMat} attach="material" />
          </mesh>
          <mesh rotation={[Math.PI / 3, 0.2, 0]}>
            <torusGeometry args={[2.2, 0.022, 24, 128]} />
            <primitive object={darkChromeMat} attach="material" />
          </mesh>
          <mesh rotation={[-Math.PI / 4, 0.6, 0]}>
            <torusGeometry args={[1.82, 0.015, 24, 128]} />
            <primitive object={chromeMat} attach="material" />
          </mesh>
          <mesh>
            <octahedronGeometry args={[0.36, 0]} />
            <primitive object={crimsonGlassMat} attach="material" />
          </mesh>
        </Float>
      </group>

      {/* Zero-Gravity Floating Chrome & Crimson Shards */}
      {shards.map((s, idx) => (
        <mesh
          key={s.id}
          ref={(el) => {
            shardRefs.current[idx] = el;
          }}
          position={s.basePos}
          scale={s.scale}
        >
          {s.kind === 'octa' && <octahedronGeometry args={[1, 0]} />}
          {s.kind === 'box' && <boxGeometry args={[1.2, 1.8, 0.45]} />}
          {s.kind === 'torus' && <torusGeometry args={[1, 0.22, 16, 48]} />}
          {s.kind === 'icosa' && <icosahedronGeometry args={[1, 0]} />}
          <primitive object={s.crimson ? crimsonGlassMat : chromeMat} attach="material" />
        </mesh>
      ))}

      {/* Action Spiral Particle Constellation */}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[spiralPoints.pos, 3]} />
          <bufferAttribute attach="attributes-color" args={[spiralPoints.col, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.036}
          vertexColors
          transparent
          opacity={0.65}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  );
}

export default function CosmicChromeEnvironment({ scrollProgress }: CosmicChromeEnvironmentProps) {
  const [hasWebGL, setHasWebGL] = useState(true);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    try {
      const c = document.createElement('canvas');
      const gl = c.getContext('webgl2') || c.getContext('webgl');
      if (!gl) setHasWebGL(false);
    } catch {
      setHasWebGL(false);
    }
  }, []);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setMouse({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  if (!hasWebGL) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 7.2], fov: 44, near: 0.1, far: 60 }}
        dpr={[1, 1.65]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <fog attach="fog" args={['#070709', 6, 20]} />
        <ambientLight intensity={0.22} />
        <directionalLight position={[6, 8, 5]} intensity={2.4} color="#FFFFFF" />
        <directionalLight position={[-6, -4, 3]} intensity={2.0} color="#DC2626" />
        <pointLight position={[2, 1, 4]} intensity={3.2} distance={12} color="#EF4444" />

        <Suspense fallback={null}>
          <Environment resolution={256}>
            <group rotation={[-Math.PI / 4, 0, 0]}>
              <Lightformer
                form="rect"
                intensity={3.6}
                color="#FFFFFF"
                scale={[12, 2.2, 1]}
                position={[0, 5, -3]}
              />
              <Lightformer
                form="rect"
                intensity={2.4}
                color="#E4E4E7"
                scale={[8, 1.5, 1]}
                position={[-5, 2, 2]}
                rotation={[0, Math.PI / 2, 0]}
              />
              <Lightformer
                form="rect"
                intensity={4.0}
                color="#DC2626"
                scale={[8, 1.6, 1]}
                position={[5, -2, 1]}
                rotation={[0, -Math.PI / 2, 0]}
              />
              <Lightformer
                form="ring"
                intensity={1.8}
                color="#F4F5F7"
                scale={[6, 6, 1]}
                position={[0, -4, 0]}
                rotation={[Math.PI / 2, 0, 0]}
              />
            </group>
          </Environment>

          <ZeroGravityField scrollProgress={scrollProgress} mouse={mouse} />
        </Suspense>
      </Canvas>

      {/* Contrast Protection Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 75% 65% at 50% 45%, rgba(7,7,9,0.22) 0%, rgba(7,7,9,0.68) 72%, rgba(7,7,9,0.92) 100%)',
        }}
      />
    </div>
  );
}
