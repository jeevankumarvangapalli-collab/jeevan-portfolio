import { Component, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { Hero3DFallback } from './Hero3DFallback';

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    // Graceful fallback handled via render()
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

/**
 * Generates an instant procedural studio reflection map (PMREM) with electric-blue,
 * violet, cyan-white, and deep magenta light panels — zero external HDR fetch.
 */
function ProceduralStudioEnv() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    pmrem.compileEquirectangularShader();

    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color('#070412');

    const panelGeo = new THREE.PlaneGeometry(1, 1);
    const panels = [
      { pos: [-6, 4.5, 5], rot: [0.35, 0.7, 0], scale: [9, 4.5, 1], color: '#c084fc', intensity: 4.5 },
      { pos: [6.5, -2.5, 5], rot: [-0.2, -0.8, 0], scale: [8.5, 5, 1], color: '#38bdf8', intensity: 5.0 },
      { pos: [0, 7.5, -2], rot: [Math.PI / 2.2, 0, 0], scale: [10, 4, 1], color: '#f5f3ff', intensity: 3.6 },
      { pos: [-3, -6, 3], rot: [-Math.PI / 2.4, 0, 0], scale: [7, 4, 1], color: '#4f46e5', intensity: 3.8 },
      { pos: [4, 4.5, -6], rot: [0.3, Math.PI - 0.5, 0], scale: [9, 5, 1], color: '#818cf8', intensity: 3.5 },
    ];

    const mats = [];
    panels.forEach((p) => {
      const mat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(p.color).multiplyScalar(p.intensity),
        side: THREE.DoubleSide,
      });
      mats.push(mat);
      const mesh = new THREE.Mesh(panelGeo, mat);
      mesh.position.set(...p.pos);
      mesh.rotation.set(...p.rot);
      mesh.scale.set(...p.scale);
      envScene.add(mesh);
    });

    const renderTarget = pmrem.fromScene(envScene, 0.04);
    const previousEnv = scene.environment;
    scene.environment = renderTarget.texture;

    return () => {
      scene.environment = previousEnv;
      renderTarget.dispose();
      pmrem.dispose();
      panelGeo.dispose();
      mats.forEach((m) => m.dispose());
    };
  }, [gl, scene]);

  return null;
}

function GlossyPurpleSculpture({ pointerRef, scrollRef }) {
  const rootRef = useRef(null);
  const knotRef = useRef(null);
  const cageRef = useRef(null);
  const ringARef = useRef(null);
  const ringBRef = useRef(null);
  const ringCRef = useRef(null);
  const particlesRef = useRef(null);
  const purpleLightRef = useRef(null);
  const blueLightRef = useRef(null);
  const smoothPointer = useRef({ x: 0, y: 0 });

  const assets = useMemo(() => {
    // 1. Primary sculpted glossy purple TorusKnot
    const knotGeo = new THREE.TorusKnotGeometry(1.14, 0.36, 160, 32, 2, 3);

    // 2. Fine geometric geodesic wireframe shell
    const baseIco = new THREE.IcosahedronGeometry(1.96, 1);
    const cageEdges = new THREE.EdgesGeometry(baseIco);

    // 3. Connecting geometric radial filaments linking outer cage vertices inward
    const posAttr = baseIco.getAttribute('position');
    const lineCoords = [];
    const seen = new Set();
    for (let i = 0; i < posAttr.count; i += 1) {
      const x = posAttr.getX(i);
      const y = posAttr.getY(i);
      const z = posAttr.getZ(i);
      const key = `${x.toFixed(1)},${y.toFixed(1)},${z.toFixed(1)}`;
      if (!seen.has(key) && seen.size < 14) {
        seen.add(key);
        const factor = 1.24;
        lineCoords.push(x * 0.99, y * 0.99, z * 0.99, x * factor, y * factor, z * factor);
      }
    }
    baseIco.dispose();

    const radialGeo = new THREE.BufferGeometry();
    radialGeo.setAttribute('position', new THREE.Float32BufferAttribute(lineCoords, 3));

    // 4. Orbital rings & faceted satellite nodes
    const ringAGeo = new THREE.TorusGeometry(2.28, 0.013, 14, 128);
    const ringBGeo = new THREE.TorusGeometry(2.62, 0.01, 12, 128);
    const ringCGeo = new THREE.TorusGeometry(2.94, 0.006, 10, 128);
    const satGeo = new THREE.OctahedronGeometry(0.088, 0);
    const innerCoreGeo = new THREE.SphereGeometry(0.72, 28, 28);

    // 5. Floating 3D particle halo
    const count = 210;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const cViolet = new THREE.Color('#c084fc');
    const cBlue = new THREE.Color('#60a5fa');
    const cWhite = new THREE.Color('#f1f5f9');

    for (let i = 0; i < count; i += 1) {
      const radius = 2.15 + Math.random() * 2.55;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);

      const pick = i % 3 === 0 ? cBlue : i % 2 === 0 ? cViolet : cWhite;
      colors[i * 3] = pick.r;
      colors[i * 3 + 1] = pick.g;
      colors[i * 3 + 2] = pick.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    return {
      knotGeo,
      cageEdges,
      radialGeo,
      ringAGeo,
      ringBGeo,
      ringCGeo,
      satGeo,
      innerCoreGeo,
      particleGeo,
    };
  }, []);

  useEffect(
    () => () => {
      Object.values(assets).forEach((geo) => geo.dispose());
    },
    [assets]
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    smoothPointer.current.x = THREE.MathUtils.lerp(
      smoothPointer.current.x,
      pointerRef.current.x,
      dt * 3.2
    );
    smoothPointer.current.y = THREE.MathUtils.lerp(
      smoothPointer.current.y,
      pointerRef.current.y,
      dt * 3.2
    );

    const px = smoothPointer.current.x;
    const py = smoothPointer.current.y;
    const scroll = scrollRef.current;

    if (knotRef.current) {
      knotRef.current.rotation.x = t * 0.2 + py * 0.28;
      knotRef.current.rotation.y = t * 0.28 + px * 0.4;
    }

    if (cageRef.current) {
      cageRef.current.rotation.y = -t * 0.1 + px * 0.14;
      cageRef.current.rotation.z = t * 0.06;
    }

    if (ringARef.current) {
      ringARef.current.rotation.z = t * 0.24;
    }

    if (ringBRef.current) {
      ringBRef.current.rotation.y = -t * 0.2;
    }

    if (ringCRef.current) {
      ringCRef.current.rotation.z = -t * 0.12;
      ringCRef.current.rotation.x = Math.PI * 0.44 + Math.sin(t * 0.3) * 0.08;
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y = t * 0.05 + px * 0.08;
      particlesRef.current.rotation.x = t * 0.025;
    }

    if (purpleLightRef.current) {
      purpleLightRef.current.position.x = -3.8 + Math.sin(t * 0.55) * 1.3;
      purpleLightRef.current.position.y = 2.0 + Math.cos(t * 0.42) * 1.0;
    }

    if (blueLightRef.current) {
      blueLightRef.current.position.x = 3.9 + Math.cos(t * 0.48) * 1.2;
      blueLightRef.current.position.y = -2.1 + Math.sin(t * 0.58) * 1.0;
    }

    if (rootRef.current) {
      rootRef.current.rotation.x = py * 0.18 + scroll * 0.26;
      rootRef.current.rotation.y = px * 0.22;
      rootRef.current.position.y = Math.sin(t * 0.85) * 0.11 - scroll * 0.3;
    }
  });

  return (
    <>
      <ProceduralStudioEnv />

      {/* Electric Purple & Blue Reflection Lighting Rig */}
      <ambientLight color="#221240" intensity={1.1} />
      <directionalLight position={[4, 5, 5]} color="#f5f3ff" intensity={2.4} />
      <pointLight
        ref={purpleLightRef}
        position={[-3.8, 2, 3.4]}
        color="#a855f7"
        intensity={22}
        distance={18}
        decay={1.4}
      />
      <pointLight
        ref={blueLightRef}
        position={[3.9, -2.1, 3.2]}
        color="#3b82f6"
        intensity={24}
        distance={18}
        decay={1.4}
      />
      <pointLight position={[0, 3.8, -3.2]} color="#38bdf8" intensity={14} distance={15} decay={1.4} />

      <group ref={rootRef}>
        {/* Inner glowing violet energy core */}
        <mesh geometry={assets.innerCoreGeo}>
          <meshBasicMaterial color="#9333ea" transparent opacity={0.14} />
        </mesh>

        {/* Primary Deep Glossy Purple Abstract Sculpture */}
        <mesh ref={knotRef} geometry={assets.knotGeo}>
          <meshPhysicalMaterial
            color="#6d28d9"
            emissive="#3b0764"
            emissiveIntensity={0.45}
            metalness={0.42}
            roughness={0.08}
            clearcoat={1}
            clearcoatRoughness={0.04}
            reflectivity={1}
            envMapIntensity={1.85}
          />
        </mesh>

        {/* Fine Geodesic Wireframe Shell + Radial Geometric Connectors */}
        <group ref={cageRef}>
          <lineSegments geometry={assets.cageEdges}>
            <lineBasicMaterial color="#a78bfa" transparent opacity={0.22} />
          </lineSegments>
          <lineSegments geometry={assets.radialGeo}>
            <lineBasicMaterial color="#60a5fa" transparent opacity={0.34} />
          </lineSegments>
        </group>

        {/* Orbital Ring A (Violet) + Satellite */}
        <group ref={ringARef} rotation={[Math.PI * 0.37, Math.PI * 0.14, 0]}>
          <mesh geometry={assets.ringAGeo}>
            <meshBasicMaterial color="#c084fc" transparent opacity={0.55} />
          </mesh>
          <mesh geometry={assets.satGeo} position={[2.28, 0, 0]}>
            <meshBasicMaterial color="#e9d5ff" />
          </mesh>
          <mesh geometry={assets.satGeo} position={[-2.28, 0, 0]} scale={0.75}>
            <meshBasicMaterial color="#a78bfa" />
          </mesh>
        </group>

        {/* Orbital Ring B (Electric Blue) + Satellite */}
        <group ref={ringBRef} rotation={[-Math.PI * 0.28, 0, Math.PI * 0.18]}>
          <mesh geometry={assets.ringBGeo}>
            <meshBasicMaterial color="#60a5fa" transparent opacity={0.44} />
          </mesh>
          <mesh geometry={assets.satGeo} position={[-2.62, 0, 0]}>
            <meshBasicMaterial color="#bae6fd" />
          </mesh>
        </group>

        {/* Orbital Ring C (Hairline Outer Halo) */}
        <group ref={ringCRef} rotation={[Math.PI * 0.44, -Math.PI * 0.2, 0.2]}>
          <mesh geometry={assets.ringCGeo}>
            <meshBasicMaterial color="#818cf8" transparent opacity={0.24} />
          </mesh>
        </group>

        {/* Floating 3D Particle Halo */}
        <points ref={particlesRef} geometry={assets.particleGeo}>
          <pointsMaterial
            size={0.048}
            vertexColors
            transparent
            opacity={0.78}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>
      </group>
    </>
  );
}

/**
 * React Three Fiber + Three.js interactive 3D hero showcase.
 * Pauses rendering when scrolled out of view, handles WebGL context loss,
 * and falls back gracefully on unsupported devices.
 */
export default function Hero3DScene() {
  const wrapRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollRef = useRef(0);
  const [isVisible, setIsVisible] = useState(true);
  const [tabActive, setTabActive] = useState(true);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return undefined;

    const onPointerMove = (event) => {
      pointerRef.current.x = (event.clientX / window.innerWidth - 0.5) * 2;
      pointerRef.current.y = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      scrollRef.current = Math.min(window.scrollY / Math.max(1, window.innerHeight), 1.4);
    };

    const onVisibilityChange = () => {
      setTabActive(document.visibilityState !== 'hidden');
    };

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.02 }
    );
    observer.observe(el);

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      observer.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  if (contextLost) {
    return <Hero3DFallback />;
  }

  return (
    <SceneErrorBoundary fallback={<Hero3DFallback />}>
      <div ref={wrapRef} className="relative h-full w-full" aria-hidden="true">
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 6.25], fov: 40 }}
          frameloop={isVisible && tabActive ? 'always' : 'demand'}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.3,
          }}
          onCreated={({ gl }) => {
            const handleLost = (event) => {
              event.preventDefault();
              setContextLost(true);
            };
            gl.domElement.addEventListener('webglcontextlost', handleLost, { once: true });
          }}
          className="h-full w-full"
        >
          <GlossyPurpleSculpture pointerRef={pointerRef} scrollRef={scrollRef} />
        </Canvas>
      </div>
    </SceneErrorBoundary>
  );
}
