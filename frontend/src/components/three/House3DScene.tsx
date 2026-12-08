'use client';

import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function EcoHouseMesh() {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * (hovered ? 0.55 : 0.25);
    }
  });

  return (
    <group
      ref={groupRef}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      scale={hovered ? 1.06 : 1}
    >
      <mesh position={[0, -0.35, 0]} castShadow>
        <boxGeometry args={[1.6, 1.1, 1.3]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.55, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[1.35, 0.85, 4]} />
        <meshStandardMaterial color="#3A5A40" roughness={0.45} />
      </mesh>
      <mesh position={[1.05, -0.55, 0.45]} rotation={[0.2, 0.4, -0.3]}>
        <sphereGeometry args={[0.32, 16, 16]} />
        <meshStandardMaterial color="#588157" roughness={0.35} />
      </mesh>
    </group>
  );
}

export default function House3DScene({ heightClass = 'h-56' }: { heightClass?: string }) {
  return (
    <div className={`w-full ${heightClass} rounded-2xl overflow-hidden bg-[#DAD7CD]/60 border border-[#3A5A40]/15 relative`}>
      <Canvas camera={{ position: [2.4, 1.4, 2.8], fov: 42 }} dpr={[1, 2]}>
        <ambientLight intensity={0.85} />
        <directionalLight position={[4, 6, 4]} intensity={1.1} />
        <EcoHouseMesh />
      </Canvas>
      <div className="sr-only">Interactive 3D home illustration for LifeNextWay</div>
    </div>
  );
}
