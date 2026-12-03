"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  useIsClient,
  usePrefersReducedMotion,
} from "@/hooks/useClientPreferences";

function StarField({ reducedMotion }: { reducedMotion: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const count = 1400;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const palette = [
      new THREE.Color("#ffffff"),
      new THREE.Color("#6366f1"),
      new THREE.Color("#8b5cf6"),
      new THREE.Color("#06b6d4"),
    ];

    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random distribution for clean hydration/render
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 24634.6345;
      const s3 = Math.sin(i * 39.425) * 18423.1234;
      const r1 = s1 - Math.floor(s1);
      const r2 = s2 - Math.floor(s2);
      const r3 = s3 - Math.floor(s3);

      const radius = 8 + r1 * 26;
      const theta = r2 * Math.PI * 2;
      const phi = Math.acos(2 * r3 - 1);

      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = radius * Math.cos(phi) - 6;

      const c = palette[i % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    return { positions: pos, colors: col };
  }, []);

  useFrame((state, delta) => {
    if (reducedMotion || !pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.018;
    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      state.pointer.y * 0.08,
      0.03
    );
    pointsRef.current.rotation.z = THREE.MathUtils.lerp(
      pointsRef.current.rotation.z,
      -state.pointer.x * 0.06,
      0.03
    );
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.085}
        vertexColors
        transparent
        opacity={0.78}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function OrbitalCore({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const ringOneRef = useRef<THREE.Mesh>(null);
  const ringTwoRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.14;
      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        3.4 + state.pointer.x * 0.45,
        0.04
      );
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        0.2 + state.pointer.y * 0.35,
        0.04
      );
    }
    if (ringOneRef.current) {
      ringOneRef.current.rotation.z += delta * 0.22;
    }
    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.x -= delta * 0.18;
    }
  });

  return (
    <group ref={groupRef} position={[3.4, 0.2, -4]}>
      <mesh>
        <icosahedronGeometry args={[1.45, 1]} />
        <meshBasicMaterial
          color="#6366f1"
          wireframe
          transparent
          opacity={0.28}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.72, 24, 24]} />
        <meshBasicMaterial
          color="#06b6d4"
          wireframe
          transparent
          opacity={0.18}
        />
      </mesh>
      <mesh ref={ringOneRef} rotation={[Math.PI / 3, 0.2, 0]}>
        <torusGeometry args={[2.35, 0.015, 12, 96]} />
        <meshBasicMaterial color="#06b6d4" transparent opacity={0.42} />
      </mesh>
      <mesh ref={ringTwoRef} rotation={[-Math.PI / 4, 0.5, 0.3]}>
        <torusGeometry args={[2.95, 0.012, 12, 96]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.32} />
      </mesh>
    </group>
  );
}

export function SpaceBackgroundCanvas() {
  const reducedMotion = usePrefersReducedMotion();
  const mounted = useIsClient();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#080D19]"
    >
      <div className="aurora-glow absolute inset-0" />
      <div className="cosmic-grid absolute inset-0 opacity-60" />
      {mounted && (
        <Canvas
          camera={{ position: [0, 0, 7], fov: 55 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <StarField reducedMotion={reducedMotion} />
          <OrbitalCore reducedMotion={reducedMotion} />
        </Canvas>
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#080D19]/35 to-[#080D19]" />
    </div>
  );
}
