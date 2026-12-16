import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sparkles } from '@react-three/drei';

function FloatingArtifact() {
  const meshRef = useRef(null);
  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.25;
    meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.15;
  });

  return (
    <Float speed={1.6} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh ref={meshRef} scale={1.55}>
        <icosahedronGeometry args={[1, 1]} />
        <MeshDistortMaterial
          color="#FF713D"
          emissive="#FF713D"
          emissiveIntensity={0.22}
          roughness={0.25}
          metalness={0.85}
          distort={0.22}
          speed={1.4}
          wireframe
        />
      </mesh>
    </Float>
  );
}

export default function Hero3DCanvas() {
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    return (
      <div className="w-full h-full flex items-center justify-center rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)]">
        <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-[#FF713D]/30 to-[#FF915F]/10 blur-xl" />
      </div>
    );
  }

  return (
    <div className="w-full h-full min-h-[340px] rounded-3xl overflow-hidden border border-[var(--border-color)] bg-[var(--bg-secondary)] relative">
      <Canvas camera={{ position: [0, 0, 4.5], fov: 45 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.4} />
        <pointLight position={[4, 4, 4]} intensity={2.2} color="#FF713D" />
        <pointLight position={[-4, -3, 2]} intensity={1.1} color="#FF915F" />
        <FloatingArtifact />
        <Sparkles count={36} scale={5} size={2} speed={0.4} color="#FF915F" opacity={0.55} />
      </Canvas>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--bg-secondary)] via-transparent to-transparent opacity-60" />
    </div>
  );
}
