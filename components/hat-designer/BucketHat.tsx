"use client";

import { useMemo } from "react";
import * as THREE from "three";

interface Props {
  meshRef: React.RefObject<THREE.Mesh | null>;
}

export default function BucketHat({ meshRef }: Props) {
  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#C8A97E"),
        roughness: 0.82,
        metalness: 0.0,
      }),
    [],
  );

  return (
    <mesh
      ref={meshRef as React.RefObject<THREE.Mesh>}
      material={material}
      castShadow
      receiveShadow
    >
      <boxGeometry args={[1.8, 2.2, 1.8]} />
    </mesh>
  );
}
