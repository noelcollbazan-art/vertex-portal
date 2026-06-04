/**
 * VERTEX Portal — Escena 3D Interactiva de la Landing Page
 * =========================================================
 * RF01 — Hero inmersivo con Three.js / React Three Fiber.
 *
 * Composición:
 *  - <ParticleField />   → constelación de partículas que reacciona al mouse
 *  - <TechCube />        → cubo flotante con facetas de colores VERTEX
 *  - <FloatingRings />   → anillos orbitales de identidad tecnológica
 *  - Post-processing     → bloom sutil para dar profundidad
 *
 * Rendimiento:
 *  - dpr limitado a [1, 1.5] para dispositivos móviles
 *  - frameloop="demand" activa el renderizado solo cuando hay cambios
 *  - Lazy-loaded con dynamic import en page.tsx
 */

"use client";

import { useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  OrbitControls,
  Float,
  MeshDistortMaterial,
  Sparkles,
  Environment,
} from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";

// ─────────────────────────────────────────────
// Constantes de identidad visual VERTEX
// ─────────────────────────────────────────────
const VERTEX_COLORS = {
  primary: "#6366f1", // Indigo
  secondary: "#8b5cf6", // Violeta
  accent: "#06b6d4", // Cyan
  dark: "#0f172a", // Fondo oscuro
};

// ─────────────────────────────────────────────
// Partículas reactivas al mouse
// ─────────────────────────────────────────────
function ParticleField({ count = 2000 }: { count?: number }) {
  const mesh = useRef<THREE.Points>(null);
  const { mouse } = useThree();

  /** Genera posiciones aleatorias en una esfera. */
  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color(VERTEX_COLORS.primary),
      new THREE.Color(VERTEX_COLORS.secondary),
      new THREE.Color(VERTEX_COLORS.accent),
    ];
    for (let i = 0; i < count; i++) {
      const r = Math.random() * 8 + 2;
      const phi = Math.acos(-1 + (2 * i) / count);
      const th = Math.sqrt(count * Math.PI) * phi;
      pos[i * 3] = r * Math.sin(phi) * Math.cos(th);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(th);
      pos[i * 3 + 2] = r * Math.cos(phi);
      const c = palette[i % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return [pos, col];
  }, [count]);

  useFrame(({ clock }) => {
    if (!mesh.current) return;
    const t = clock.getElapsedTime();
    // Rotación lenta + desplazamiento suave según posición del mouse
    mesh.current.rotation.y = t * 0.04 + mouse.x * 0.2;
    mesh.current.rotation.x = t * 0.02 + mouse.y * 0.1;
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        vertexColors
        transparent
        opacity={0.75}
        sizeAttenuation
      />
    </points>
  );
}

// ─────────────────────────────────────────────
// Cubo central — identidad tecnológica VERTEX
// ─────────────────────────────────────────────
function TechCube() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.4) * 0.3;
    meshRef.current.rotation.y = clock.getElapsedTime() * 0.25;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
      <mesh ref={meshRef} castShadow>
        <boxGeometry args={[1.6, 1.6, 1.6]} />
        <MeshDistortMaterial
          color={VERTEX_COLORS.primary}
          metalness={0.8}
          roughness={0.1}
          distort={0.25}
          speed={2}
          emissive={VERTEX_COLORS.secondary}
          emissiveIntensity={0.3}
        />
      </mesh>
    </Float>
  );
}

// ─────────────────────────────────────────────
// Anillos orbitales
// ─────────────────────────────────────────────
function FloatingRings() {
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (ring1.current) {
      ring1.current.rotation.x = t * 0.3;
      ring1.current.rotation.z = t * 0.15;
    }
    if (ring2.current) {
      ring2.current.rotation.y = t * 0.2;
      ring2.current.rotation.z = -t * 0.1;
    }
  });

  return (
    <>
      <mesh ref={ring1}>
        <torusGeometry args={[2.5, 0.015, 16, 100]} />
        <meshStandardMaterial
          color={VERTEX_COLORS.accent}
          emissive={VERTEX_COLORS.accent}
          emissiveIntensity={1}
          transparent
          opacity={0.6}
        />
      </mesh>
      <mesh ref={ring2} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[3.2, 0.01, 16, 100]} />
        <meshStandardMaterial
          color={VERTEX_COLORS.secondary}
          emissive={VERTEX_COLORS.secondary}
          emissiveIntensity={0.8}
          transparent
          opacity={0.4}
        />
      </mesh>
    </>
  );
}

// ─────────────────────────────────────────────
// Componente principal exportado
// ─────────────────────────────────────────────
export default function HeroScene() {
  return (
    <div className="absolute inset-0 w-full h-full" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 7], fov: 55 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          {/* Iluminación */}
          <ambientLight intensity={0.2} />
          <pointLight
            position={[5, 5, 5]}
            intensity={1.5}
            color={VERTEX_COLORS.primary}
          />
          <pointLight
            position={[-5, -3, -5]}
            intensity={0.8}
            color={VERTEX_COLORS.accent}
          />

          {/* Objetos 3D */}
          <ParticleField count={1800} />
          <TechCube />
          <FloatingRings />

          {/* Destellos decorativos */}
          <Sparkles
            count={80}
            scale={10}
            size={0.6}
            speed={0.3}
            color={VERTEX_COLORS.accent}
          />

          {/* Entorno HDRI para reflejos realistas */}
          <Environment preset="night" />

          {/* Controles de órbita limitados para no desorientar */}
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            maxPolarAngle={Math.PI / 1.8}
            minPolarAngle={Math.PI / 3}
            autoRotate
            autoRotateSpeed={0.4}
          />

          {/* Post-processing: bloom para efecto neón */}
          <EffectComposer>
            <Bloom
              luminanceThreshold={0.2}
              luminanceSmoothing={0.9}
              intensity={0.8}
            />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  );
}
