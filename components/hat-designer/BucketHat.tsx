"use client";

import { useRef, useMemo } from "react";
import * as THREE from "three";

interface Props {
  meshRef: React.RefObject<THREE.Mesh | null>;
}

const HAT_COLOR = "#C8A97E";
const STITCH_COLOR = "#B8956A";
const BAND_COLOR = "#7A6040";

export default function BucketHat({ meshRef }: Props) {

  /* ── Canvas texture: fabric weave + 6 vertical panel seams + top-cap seam ── */
  const hatTexture = useMemo(() => {
    const size = 512;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d")!;

    ctx.fillStyle = HAT_COLOR;
    ctx.fillRect(0, 0, size, size);

    /* fabric noise */
    for (let i = 0; i < 18000; i++) {
      const bright = Math.random() > 0.5;
      ctx.fillStyle = `rgba(${bright ? "255,255,255" : "0,0,0"},${Math.random() * 0.045})`;
      ctx.fillRect(Math.random() * size, Math.random() * size, 2, 2);
    }

    /* 6 vertical panel seams */
    ctx.strokeStyle = "rgba(0,0,0,0.25)";
    ctx.lineWidth = 1.8;
    for (let i = 0; i < 6; i++) {
      const x = Math.round((i / 6) * size);
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, size);
      ctx.stroke();
    }

    /* horizontal top-cap seam (~27% down from apex) */
    const capSeamY = Math.round(size * 0.27);
    ctx.beginPath();
    ctx.moveTo(0, capSeamY);
    ctx.lineTo(size, capSeamY);
    ctx.stroke();

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.needsUpdate = true;
    return tex;
  }, []);

  /* ── Crown: rounded dome → near-cylindrical sides ── */
  const crownGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.01, 1.52),  // apex
      new THREE.Vector2(0.10, 1.50),
      new THREE.Vector2(0.28, 1.44),  // dome shoulder
      new THREE.Vector2(0.52, 1.30),  // dome → cylinder transition
      new THREE.Vector2(0.72, 1.14),
      new THREE.Vector2(0.82, 0.92),  // nearly vertical from here down
      new THREE.Vector2(0.85, 0.60),
      new THREE.Vector2(0.86, 0.28),
      new THREE.Vector2(0.86, 0.00),  // crown base / brim junction
    ];
    return new THREE.LatheGeometry(pts, 56);
  }, []);

  /* ── Brim top surface: wide, slight downward droop ── */
  const brimTopGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.86, 0.00),
      new THREE.Vector2(1.02, -0.01),
      new THREE.Vector2(1.28, -0.05),
      new THREE.Vector2(1.55, -0.12),
      new THREE.Vector2(1.80, -0.20),
      new THREE.Vector2(1.96, -0.26),
    ];
    return new THREE.LatheGeometry(pts, 56);
  }, []);

  /* ── Brim underside (slightly lower to give thickness) ── */
  const brimBotGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.86, -0.04),
      new THREE.Vector2(1.02, -0.05),
      new THREE.Vector2(1.28, -0.09),
      new THREE.Vector2(1.55, -0.16),
      new THREE.Vector2(1.80, -0.25),
      new THREE.Vector2(1.96, -0.31),
    ];
    return new THREE.LatheGeometry(pts, 56);
  }, []);

  /* ── Materials ── */
  const crownMat = useMemo(() => new THREE.MeshStandardMaterial({
    map: hatTexture,
    color: new THREE.Color(HAT_COLOR),
    roughness: 0.82,
    metalness: 0.0,
  }), [hatTexture]);

  const brimMat = useMemo(() => new THREE.MeshStandardMaterial({
    map: hatTexture,
    color: new THREE.Color(HAT_COLOR),
    roughness: 0.86,
    metalness: 0.0,
    side: THREE.DoubleSide,
  }), [hatTexture]);

  const bandMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color(BAND_COLOR),
    roughness: 0.65,
    metalness: 0.12,
  }), []);

  const stitchMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color(STITCH_COLOR),
    roughness: 0.92,
  }), []);

  /* Brim stitch rings: radius + matching droop height from brim profile */
  const stitchRings: [number, number][] = [
    [0.96, -0.01],
    [1.14, -0.04],
    [1.36, -0.08],
    [1.58, -0.14],
    [1.78, -0.21],
  ];

  return (
    <group position={[0, -0.62, 0]}>
      {/* Crown — primary raycasting target for badge placement */}
      <mesh
        ref={meshRef as React.RefObject<THREE.Mesh>}
        geometry={crownGeo}
        material={crownMat}
        castShadow
        receiveShadow
      />

      {/* Brim top */}
      <mesh geometry={brimTopGeo} material={brimMat} castShadow receiveShadow />

      {/* Brim underside */}
      <mesh geometry={brimBotGeo} material={brimMat} />

      {/* Brim outer edge cap (thin torus sealing the edge) */}
      <mesh position={[0, -0.285, 0]}>
        <torusGeometry args={[1.96, 0.025, 8, 64]} />
        <primitive object={brimMat} />
      </mesh>

      {/* Crown–brim junction band */}
      <mesh position={[0, 0.02, 0]} material={bandMat}>
        <cylinderGeometry args={[0.89, 0.89, 0.055, 56]} />
      </mesh>

      {/* Top-cap seam ring */}
      <mesh position={[0, 1.30, 0]}>
        <torusGeometry args={[0.52, 0.010, 6, 56]} />
        <primitive object={stitchMat} />
      </mesh>

      {/* Brim stitching rings */}
      {stitchRings.map(([r, h], i) => (
        <mesh key={i} position={[0, h, 0]} material={stitchMat}>
          <torusGeometry args={[r, 0.007, 6, 64]} />
        </mesh>
      ))}
    </group>
  );
}
