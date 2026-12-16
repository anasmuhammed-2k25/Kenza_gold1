'use client';

import React, { useRef, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, Float } from '@react-three/drei';

/* =========================================================
   1. ORIGINAL 3D LUXURY GOLD CHAIN WITH DIAMOND PENDANT
   ========================================================= */
function GoldChainPendant({ scrollProgress = 0 }) {
  const chainRef = useRef();

  useFrame((state) => {
    if (chainRef.current) {
      const time = state.clock.getElapsedTime();
      const targetRotY = time * 0.3 + scrollProgress * Math.PI * 3.5;
      const targetRotX = Math.sin(time * 0.5) * 0.15 + scrollProgress * Math.PI * 0.3;
      
      const currentScale = 1.05 + scrollProgress * 0.45;
      chainRef.current.scale.set(currentScale, currentScale, currentScale);

      chainRef.current.rotation.y += (targetRotY - chainRef.current.rotation.y) * 0.08;
      chainRef.current.rotation.x += (targetRotX - chainRef.current.rotation.x) * 0.08;
      chainRef.current.rotation.z = Math.sin(time * 0.4) * 0.06;
    }
  });

  // Generate 20 interlocking 3D gold chain links along a curve
  const chainLinks = Array.from({ length: 22 }, (_, i) => {
    const angle = (i / 22) * Math.PI * 1.6 - Math.PI * 0.8;
    const radius = 1.35;
    const x = Math.sin(angle) * radius;
    const y = -Math.cos(angle) * radius * 0.7 + 0.6;
    const z = (Math.abs(i - 11) / 11) * 0.2;
    const isOdd = i % 2 === 0;

    return (
      <mesh
        key={i}
        position={[x, y, z]}
        rotation={[isOdd ? 0 : Math.PI / 2, angle, isOdd ? Math.PI / 4 : 0]}
        castShadow
        receiveShadow
      >
        <torusGeometry args={[0.13, 0.038, 16, 32]} />
        <meshStandardMaterial
          color="#E5C158"
          metalness={0.96}
          roughness={0.12}
          envMapIntensity={2.5}
        />
      </mesh>
    );
  });

  return (
    <group ref={chainRef} scale={1.1}>
      {/* Interlocking 3D Gold Chain Links */}
      {chainLinks}

      {/* Gold Bail / Connecting Loop at center of chain */}
      <mesh position={[0, -0.42, 0.1]} rotation={[0, 0, 0]}>
        <torusGeometry args={[0.12, 0.03, 16, 32]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.95} roughness={0.1} />
      </mesh>

      {/* 4-Prong Gold Setting for Solitaire Pendant */}
      {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((angle, i) => (
        <mesh
          key={i}
          position={[Math.cos(angle) * 0.32, -0.92 + Math.sin(angle) * 0.05, 0.1]}
          rotation={[0, angle, 0.2]}
        >
          <cylinderGeometry args={[0.035, 0.045, 0.5, 16]} />
          <meshStandardMaterial color="#D4AF37" metalness={0.95} roughness={0.1} />
        </mesh>
      ))}

      {/* Main Solitaire Diamond Gemstone Pendant */}
      <Float speed={2} rotationIntensity={0.15} floatIntensity={0.3}>
        <mesh position={[0, -0.85, 0.1]} castShadow receiveShadow scale={0.75}>
          <octahedronGeometry args={[1, 2]} />
          <meshPhysicalMaterial
            color="#FFFFFF"
            transmission={0.96}
            opacity={1}
            metalness={0.08}
            roughness={0.02}
            ior={2.417}
            thickness={1.2}
            envMapIntensity={3.5}
            clearcoat={1}
            clearcoatRoughness={0.05}
          />
        </mesh>
      </Float>
    </group>
  );
}

/* =========================================================
   2. ORIGINAL 3D DIAMOND SOLITAIRE RING
   ========================================================= */
function DiamondRing({ scrollProgress = 0 }) {
  const groupRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      const time = state.clock.getElapsedTime();
      const targetRotY = time * 0.25 + scrollProgress * Math.PI * 3.5;
      const targetRotX = Math.sin(time * 0.5) * 0.12 + scrollProgress * Math.PI * 0.4;

      const currentScale = 1.2 + scrollProgress * 0.5;
      groupRef.current.scale.set(currentScale, currentScale, currentScale);

      groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * 0.1;
      groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * 0.1;
      groupRef.current.rotation.z = Math.sin(time * 0.4) * 0.08;
    }
  });

  return (
    <group ref={groupRef} scale={1.25}>
      {/* Golden Ring Band */}
      <mesh position={[0, -0.5, 0]} rotation={[Math.PI / 2.3, 0, 0]} castShadow receiveShadow>
        <torusGeometry args={[1.1, 0.13, 32, 64]} />
        <meshStandardMaterial color="#E5C158" metalness={0.95} roughness={0.12} envMapIntensity={2.5} />
      </mesh>

      {/* Ring Crown / Prongs */}
      {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((angle, i) => (
        <mesh
          key={i}
          position={[Math.cos(angle) * 0.42, 0.32, Math.sin(angle) * 0.42]}
          rotation={[0, angle, 0.22]}
        >
          <cylinderGeometry args={[0.04, 0.06, 0.65, 16]} />
          <meshStandardMaterial color="#D4AF37" metalness={0.95} roughness={0.1} />
        </mesh>
      ))}

      {/* Main Solitaire Diamond Gem */}
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.4}>
        <mesh position={[0, 0.6, 0]} castShadow receiveShadow scale={0.85}>
          <octahedronGeometry args={[1, 2]} />
          <meshPhysicalMaterial
            color="#FFFFFF"
            transmission={0.96}
            opacity={1}
            metalness={0.08}
            roughness={0.02}
            ior={2.417}
            thickness={1.2}
            envMapIntensity={3.5}
            clearcoat={1}
            clearcoatRoughness={0.05}
          />
        </mesh>
      </Float>

      {/* Side Accent Gems */}
      {[-0.85, 0.85].map((offset, i) => (
        <mesh key={i} position={[offset, 0.15, 0]} scale={0.22}>
          <octahedronGeometry args={[1, 1]} />
          <meshPhysicalMaterial
            color="#FFFFFF"
            transmission={0.95}
            roughness={0.05}
            ior={2.4}
            envMapIntensity={2.5}
          />
        </mesh>
      ))}
    </group>
  );
}

class ThreeErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.warn("WebGL/Three.js render error caught:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function FallbackGem() {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        minHeight: '400px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
      }}
    >
      <div
        style={{
          width: '240px',
          height: '240px',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(197,160,89,0.35) 0%, rgba(0,0,0,0) 70%)',
            animation: 'pulseGlow 3s ease-in-out infinite alternate',
          }}
        />

        <svg
          viewBox="0 0 100 100"
          style={{
            width: '160px',
            height: '160px',
            filter: 'drop-shadow(0 0 24px rgba(197,160,89,0.6))',
            animation: 'floatDiamond 4s ease-in-out infinite',
          }}
        >
          <ellipse cx="50" cy="65" rx="35" ry="14" fill="none" stroke="var(--secondary-color)" strokeWidth="3" />
          <ellipse cx="50" cy="65" rx="28" ry="10" fill="none" stroke="rgba(197,160,89,0.4)" strokeWidth="1.5" />
          <polygon points="50,12 72,32 50,75 28,32" fill="rgba(255,255,255,0.15)" stroke="var(--secondary-color)" strokeWidth="1.5" />
          <polygon points="50,12 60,32 50,75 40,32" fill="rgba(197,160,89,0.25)" stroke="var(--secondary-color)" strokeWidth="1" />
          <line x1="28" y1="32" x2="72" y2="32" stroke="var(--secondary-color)" strokeWidth="1.5" />
        </svg>
      </div>
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes pulseGlow {
          0% { transform: scale(0.95); opacity: 0.5; }
          100% { transform: scale(1.15); opacity: 0.9; }
        }
        @keyframes floatDiamond {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-12px) rotate(3deg); }
        }
      `,
        }}
      />
    </div>
  );
}

export default function ThreeCanvas({ scrollProgress = 0 }) {
  const [hasWebGL, setHasWebGL] = useState(true);
  const [activeModel, setActiveModel] = useState('ring'); // 'ring' | 'chain'

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) {
        setHasWebGL(false);
      }
    } catch (e) {
      setHasWebGL(false);
    }
  }, []);

  if (!hasWebGL) {
    return <FallbackGem />;
  }

  return (
    <div
      className="three-canvas-wrapper"
      style={{
        width: '100%',
        height: '100%',
        minHeight: '450px',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'transparent',
      }}
    >
      {/* 3D Model Toggle Buttons */}
      <div
        style={{
          position: 'absolute',
          top: '1rem',
          right: '1rem',
          zIndex: 20,
          display: 'flex',
          gap: '8px',
          background: 'rgba(5, 5, 5, 0.75)',
          padding: '4px',
          border: '1px solid var(--border-color)',
          backdropFilter: 'blur(8px)',
        }}
      >
        <button
          onClick={() => setActiveModel('ring')}
          style={{
            background: activeModel === 'ring' ? 'var(--secondary-color)' : 'transparent',
            color: activeModel === 'ring' ? '#000000' : 'var(--text-dark)',
            border: 'none',
            padding: '6px 14px',
            fontSize: '0.72rem',
            letterSpacing: '1px',
            cursor: 'pointer',
            fontWeight: 600,
            textTransform: 'uppercase',
            transition: 'all 0.3s',
          }}
        >
          3D SOLITAIRE RING
        </button>
        <button
          onClick={() => setActiveModel('chain')}
          style={{
            background: activeModel === 'chain' ? 'var(--secondary-color)' : 'transparent',
            color: activeModel === 'chain' ? '#000000' : 'var(--text-dark)',
            border: 'none',
            padding: '6px 14px',
            fontSize: '0.72rem',
            letterSpacing: '1px',
            cursor: 'pointer',
            fontWeight: 600,
            textTransform: 'uppercase',
            transition: 'all 0.3s',
          }}
        >
          3D GOLD CHAIN & PENDANT
        </button>
      </div>

      <ThreeErrorBoundary fallback={<FallbackGem />}>
        <Canvas
          camera={{ position: [0, 0, 4.5], fov: 45 }}
          gl={{ alpha: true, antialias: true, failIfMajorPerformanceCaveat: false }}
          style={{ width: '100%', height: '100%', minHeight: '450px', background: 'transparent' }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener(
              'webglcontextlost',
              (e) => {
                e.preventDefault();
                setHasWebGL(false);
              },
              false
            );
          }}
        >
          <ambientLight intensity={0.7} />
          <spotLight position={[10, 15, 10]} angle={0.3} penumbra={1} intensity={2.2} castShadow color="#C5A059" />
          <pointLight position={[-10, -10, -10]} intensity={1.8} color="#FFFFFF" />

          <Suspense fallback={null}>
            <Environment preset="city" />
          </Suspense>

          {activeModel === 'ring' ? (
            <DiamondRing scrollProgress={scrollProgress} />
          ) : (
            <GoldChainPendant scrollProgress={scrollProgress} />
          )}

          <ContactShadows position={[0, -1.8, 0]} opacity={0.6} scale={10} blur={2.5} far={5} color="#000000" />
          <OrbitControls enableZoom={false} enablePan={false} autoRotate={true} autoRotateSpeed={0.6} />
        </Canvas>
      </ThreeErrorBoundary>
    </div>
  );
}
