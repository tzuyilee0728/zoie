"use client";

import { useRef, useMemo } from "react";
import * as THREE from "three";

interface Props {
  meshRef: React.RefObject<THREE.Mesh | null>;
}

export default function BucketHat({ meshRef }: Props) {
  const brimRef = useRef<THREE.Mesh>(null!);

  /* Bucket hat outer surface via LatheGeometry */
  const outerGeo = useMemo(() => {
    const points = [
      new THREE.Vector2(0.04, 1.38),
      new THREE.Vector2(0.30, 1.28),
      new THREE.Vector2(0.52, 1.10),
      new THREE.Vector2(0.70, 0.88),
      new THREE.Vector2(0.84, 0.65),
      new THREE.Vector2(0.92, 0.48),
      new THREE.Vector2(0.97, 0.36),
      new THREE.Vector2(1.00, 0.24),
    ];
    return new THREE.LatheGeometry(points, 48);
  }, []);

  /* Brim as a flat ring */
  const brimGeo = useMemo(() => {
    const geo = new THREE.RingGeometry(1.00, 1.88, 48, 2);
    geo.rotateX(-Math.PI / 2);
    return geo;
  }, []);

  /* Brim underside (slight downward tilt) */
  const brimUndersideGeo = useMemo(() => {
    const geo = new THREE.RingGeometry(1.00, 1.88, 48, 2);
    geo.rotateX(Math.PI / 2);
    return geo;
  }, []);

  /* Fabric weave canvas texture */
  const fabricTexture = useMemo(() => {
    const size = 256;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#C8A97E";
    ctx.fillRect(0, 0, size, size);
    for (let x = 0; x < size; x += 4) {
      for (let y = 0; y < size; y += 4) {
        const v = Math.random() * 18 - 9;
        ctx.fillStyle = `rgba(${v > 0 ? "255,255,255" : "0,0,0"},${Math.abs(v) / 100})`;
        ctx.fillRect(x, y, 4, 4);
      }
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3, 3);
    return tex;
  }, []);

  const hatMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: fabricTexture,
        color: new THREE.Color("#C8A97E"),
        roughness: 0.85,
        metalness: 0.0,
        side: THREE.FrontSide,
      }),
    [fabricTexture],
  );

  const brimMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: fabricTexture,
        color: new THREE.Color("#C8A97E"),
        roughness: 0.88,
        metalness: 0.0,
        side: THREE.DoubleSide,
      }),
    [fabricTexture],
  );

  /* decorative band */
  const bandGeo = useMemo(() => {
    const g = new THREE.CylinderGeometry(0.985, 1.00, 0.07, 48);
    return g;
  }, []);

  const bandMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#8B6914"),
        roughness: 0.7,
        metalness: 0.1,
      }),
    [],
  );

  return (
    <group position={[0, -0.5, 0]}>
      {/* crown — the main surface users drop badges onto */}
      <mesh ref={meshRef as React.RefObject<THREE.Mesh>} geometry={outerGeo} material={hatMaterial} castShadow receiveShadow />

      {/* brim top */}
      <mesh ref={brimRef} geometry={brimGeo} material={brimMaterial} position={[0, 0.24, 0]} castShadow receiveShadow />

      {/* brim underside */}
      <mesh geometry={brimUndersideGeo} material={brimMaterial} position={[0, 0.22, 0]} />

      {/* band */}
      <mesh geometry={bandGeo} material={bandMaterial} position={[0, 0.32, 0]} />
    </group>
  );
}
