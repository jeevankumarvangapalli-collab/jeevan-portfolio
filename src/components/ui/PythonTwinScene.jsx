import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function PythonTwinCoils({ hoverRef }) {
  const groupRef = useRef(null);
  const ringRef = useRef(null);

  const geos = useMemo(() => {
    const curveA = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.55, 0.25, 0.15),
      new THREE.Vector3(-0.85, 0.65, 0.05),
      new THREE.Vector3(-0.25, 1.08, -0.05),
      new THREE.Vector3(0.45, 0.92, -0.05),
      new THREE.Vector3(0.55, 0.22, 0.1),
      new THREE.Vector3(0.05, -0.02, 0.22),
      new THREE.Vector3(-0.85, -0.02, 0.18),
      new THREE.Vector3(-1.12, -0.35, 0.02),
    ]);

    const curveB = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.55, -0.25, -0.15),
      new THREE.Vector3(0.85, -0.65, -0.05),
      new THREE.Vector3(0.25, -1.08, 0.05),
      new THREE.Vector3(-0.45, -0.92, 0.05),
      new THREE.Vector3(-0.55, -0.22, -0.1),
      new THREE.Vector3(-0.05, 0.02, -0.22),
      new THREE.Vector3(0.85, 0.02, -0.18),
      new THREE.Vector3(1.12, 0.35, -0.02),
    ]);

    const tubeA = new THREE.TubeGeometry(curveA, 96, 0.22, 20, false);
    const tubeB = new THREE.TubeGeometry(curveB, 96, 0.22, 20, false);
    const capGeo = new THREE.SphereGeometry(0.22, 20, 20);
    const eyeGeo = new THREE.SphereGeometry(0.075, 16, 16);
    const ringGeo = new THREE.TorusGeometry(1.65, 0.014, 12, 96);

    return { tubeA, tubeB, capGeo, eyeGeo, ringGeo };
  }, []);

  useEffect(
    () => () => {
      Object.values(geos).forEach((g) => g.dispose());
    },
    [geos]
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const targetSpeed = hoverRef.current ? 1.15 : 0.45;

    if (groupRef.current) {
      groupRef.current.rotation.y += dt * targetSpeed;
      groupRef.current.rotation.x = Math.sin(t * 0.7) * 0.16;
      groupRef.current.position.y = Math.sin(t * 1.1) * 0.08;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = -t * 0.35;
    }
  });

  return (
    <>
      <ambientLight color="#1e1b4b" intensity={1.25} />
      <directionalLight position={[4, 4, 5]} color="#f8fafc" intensity={2.5} />
      <pointLight position={[-3.2, 2.5, 2.5]} color="#3b82f6" intensity={18} distance={14} decay={1.4} />
      <pointLight position={[3.2, -2.5, 2.5]} color="#a855f7" intensity={18} distance={14} decay={1.4} />

      <group ref={groupRef}>
        <mesh geometry={geos.tubeA}>
          <meshPhysicalMaterial
            color="#2563eb"
            emissive="#1e3a8a"
            emissiveIntensity={0.35}
            metalness={0.38}
            roughness={0.14}
            clearcoat={1}
            clearcoatRoughness={0.06}
          />
        </mesh>
        <mesh geometry={geos.capGeo} position={[-0.55, 0.25, 0.15]}>
          <meshPhysicalMaterial color="#3b82f6" metalness={0.38} roughness={0.14} clearcoat={1} />
        </mesh>
        <mesh geometry={geos.capGeo} position={[-1.12, -0.35, 0.02]}>
          <meshPhysicalMaterial color="#2563eb" metalness={0.38} roughness={0.14} clearcoat={1} />
        </mesh>
        <mesh geometry={geos.eyeGeo} position={[-0.22, 0.85, 0.23]}>
          <meshBasicMaterial color="#e0f2fe" />
        </mesh>

        <mesh geometry={geos.tubeB}>
          <meshPhysicalMaterial
            color="#7c3aed"
            emissive="#4c1d95"
            emissiveIntensity={0.4}
            metalness={0.38}
            roughness={0.14}
            clearcoat={1}
            clearcoatRoughness={0.06}
          />
        </mesh>
        <mesh geometry={geos.capGeo} position={[0.55, -0.25, -0.15]}>
          <meshPhysicalMaterial color="#8b5cf6" metalness={0.38} roughness={0.14} clearcoat={1} />
        </mesh>
        <mesh geometry={geos.capGeo} position={[1.12, 0.35, -0.02]}>
          <meshPhysicalMaterial color="#7c3aed" metalness={0.38} roughness={0.14} clearcoat={1} />
        </mesh>
        <mesh geometry={geos.eyeGeo} position={[0.22, -0.85, 0.23]}>
          <meshBasicMaterial color="#f3e8ff" />
        </mesh>

        <group ref={ringRef} rotation={[Math.PI * 0.36, 0.25, 0]}>
          <mesh geometry={geos.ringGeo}>
            <meshBasicMaterial color="#a78bfa" transparent opacity={0.42} />
          </mesh>
        </group>
      </group>
    </>
  );
}

export default function PythonTwinScene({ hoverRef, isVisible, onContextLost }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 4.35], fov: 42 }}
      frameloop={isVisible ? 'always' : 'demand'}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener(
          'webglcontextlost',
          (e) => {
            e.preventDefault();
            onContextLost();
          },
          { once: true }
        );
      }}
    >
      <PythonTwinCoils hoverRef={hoverRef} />
    </Canvas>
  );
}
