import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

interface ProjectChromeModelProps {
  type: 'monolith' | 'crystal' | 'prism' | 'sphere' | 'torus';
  isHovered?: boolean;
}

function SculptureMesh({ type, isHovered }: ProjectChromeModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  const chromeMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#F4F5F7'),
        metalness: 1.0,
        roughness: 0.08,
        envMapIntensity: 1.9,
      }),
    []
  );

  const crimsonGlassMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#DC2626'),
        emissive: new THREE.Color('#7F1D1D'),
        emissiveIntensity: 0.75,
        metalness: 0.15,
        roughness: 0.08,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        transparent: true,
        opacity: 0.92,
      }),
    []
  );

  useFrame((_, delta) => {
    const speed = isHovered ? 1.35 : 0.48;
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * speed;
      if (isHovered) {
        groupRef.current.rotation.x += delta * 0.28;
      }
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.8;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.65;
    }
  });

  return (
    <group ref={groupRef}>
      {type === 'monolith' && (
        <>
          <mesh>
            <boxGeometry args={[0.82, 1.65, 0.42]} />
            <primitive object={chromeMat} attach="material" />
          </mesh>
          <mesh ref={innerRef}>
            <octahedronGeometry args={[0.36, 0]} />
            <primitive object={crimsonGlassMat} attach="material" />
          </mesh>
          <mesh ref={ringRef} rotation={[Math.PI / 3, 0, 0]}>
            <torusGeometry args={[1.28, 0.024, 16, 72]} />
            <primitive object={chromeMat} attach="material" />
          </mesh>
        </>
      )}

      {type === 'crystal' && (
        <>
          <mesh>
            <dodecahedronGeometry args={[0.96, 0]} />
            <primitive object={chromeMat} attach="material" />
          </mesh>
          <mesh ref={innerRef}>
            <icosahedronGeometry args={[0.52, 0]} />
            <primitive object={crimsonGlassMat} attach="material" />
          </mesh>
          <mesh ref={ringRef} rotation={[Math.PI / 4, 0.3, 0]}>
            <torusGeometry args={[1.38, 0.024, 16, 72]} />
            <primitive object={chromeMat} attach="material" />
          </mesh>
        </>
      )}

      {type === 'prism' && (
        <>
          <mesh>
            <octahedronGeometry args={[1.08, 0]} />
            <primitive object={chromeMat} attach="material" />
          </mesh>
          <mesh ref={innerRef}>
            <sphereGeometry args={[0.42, 28, 28]} />
            <primitive object={crimsonGlassMat} attach="material" />
          </mesh>
          <mesh ref={ringRef} rotation={[-Math.PI / 4, 0, 0]}>
            <torusGeometry args={[1.42, 0.022, 16, 72]} />
            <primitive object={chromeMat} attach="material" />
          </mesh>
        </>
      )}

      {type === 'sphere' && (
        <>
          <mesh>
            <icosahedronGeometry args={[0.92, 2]} />
            <primitive object={chromeMat} attach="material" />
          </mesh>
          <mesh ref={innerRef}>
            <octahedronGeometry args={[0.55, 0]} />
            <primitive object={crimsonGlassMat} attach="material" />
          </mesh>
        </>
      )}

      {type === 'torus' && (
        <>
          <mesh>
            <torusKnotGeometry args={[0.72, 0.2, 110, 20]} />
            <primitive object={chromeMat} attach="material" />
          </mesh>
          <mesh ref={innerRef}>
            <sphereGeometry args={[0.32, 24, 24]} />
            <primitive object={crimsonGlassMat} attach="material" />
          </mesh>
        </>
      )}
    </group>
  );
}

export default function ProjectChromeModel(props: ProjectChromeModelProps) {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[3, 4, 4]} intensity={2.4} color="#FFFFFF" />
      <directionalLight position={[-3, -2, 2]} intensity={1.8} color="#DC2626" />
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={3.5} color="#FFFFFF" scale={[6, 2, 1]} position={[0, 4, 2]} />
        <Lightformer form="rect" intensity={3.2} color="#DC2626" scale={[5, 1.5, 1]} position={[4, -2, 1]} rotation={[0, -Math.PI / 2, 0]} />
        <Lightformer form="rect" intensity={2} color="#E4E4E7" scale={[5, 1.5, 1]} position={[-4, 1, 1]} rotation={[0, Math.PI / 2, 0]} />
      </Environment>
      <SculptureMesh {...props} />
    </>
  );
}
