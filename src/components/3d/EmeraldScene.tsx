"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";

function Crystal({ light }: { light: boolean }) {
  const group = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((_, delta) => {
    const g = group.current;
    if (!g) return;
    g.rotation.y += delta * 0.28;
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, pointer.current.y * 0.45, 3, delta);
    g.position.x = THREE.MathUtils.damp(g.position.x, pointer.current.x * 0.25, 3, delta);
  });

  return (
    <Float speed={1.4} rotationIntensity={0.35} floatIntensity={0.7}>
      <group ref={group}>
        <mesh>
          <icosahedronGeometry args={[1.3, 0]} />
          <MeshTransmissionMaterial
            backside
            samples={light ? 3 : 6}
            resolution={light ? 256 : 512}
            thickness={0.7}
            roughness={0.04}
            transmission={1}
            ior={1.45}
            chromaticAberration={0.05}
            anisotropicBlur={0.1}
            distortion={0.12}
            distortionScale={0.3}
            temporalDistortion={0.08}
            color="#00c781"
            attenuationColor="#00c781"
            attenuationDistance={1.4}
          />
        </mesh>
        <mesh scale={0.42}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#39ffb0" emissive="#39ffb0" emissiveIntensity={2.2} />
        </mesh>
      </group>
    </Float>
  );
}

export default function EmeraldScene({ light = false }: { light?: boolean }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

  // Met le rendu en pause quand la scène n'est plus visible (performances)
  useEffect(() => {
    if (!wrap.current) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0 });
    io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="h-full w-full">
      <Canvas
        camera={{ position: [0, 0, 5.2], fov: 35 }}
        dpr={[1, light ? 1.5 : 2]}
        frameloop={inView ? "always" : "never"}
        gl={{ alpha: true, antialias: !light, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.5} />
        <Crystal light={light} />
        {/* Environnement 100 % local (aucun fichier HDR externe) */}
        <Environment resolution={256}>
          <Lightformer form="rect" intensity={4} position={[-3, 2, 3]} scale={[4, 4, 1]} color="#39ffb0" />
          <Lightformer form="rect" intensity={3} position={[3, -1, 2]} scale={[3, 5, 1]} color="#ffffff" />
          <Lightformer form="ring" intensity={2} position={[0, 3, -3]} scale={4} color="#00c781" />
          <Lightformer form="circle" intensity={2} position={[0, -3, 3]} scale={3} color="#c5d1cb" />
        </Environment>
      </Canvas>
    </div>
  );
}
