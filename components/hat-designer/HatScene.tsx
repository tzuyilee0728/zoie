"use client";

import { useRef, useCallback, useEffect } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsType } from "three-stdlib";
import * as THREE from "three";
import BucketHat from "./BucketHat";
import PlacedBadge from "./PlacedBadge";
import { useBadgeDrag } from "./useBadgeDrag";
import { useHatDesign } from "./HatDesignContext";
import type { PlacedBadge as PlacedBadgeType } from "./types";

let badgeCounter = 0;
const OVERLAP_THRESHOLD = 0.36;

function SceneContent() {
  const hatMeshRef = useRef<THREE.Mesh | null>(null);
  const controlsRef = useRef<OrbitControlsType>(null!);
  const { camera, gl, raycaster } = useThree();
  const { dragState } = useBadgeDrag();
  const { placedBadges, setPlacedBadges, selectedId, setSelectedId } = useHatDesign();

  const showOverlap = useCallback(() => {
    window.dispatchEvent(new CustomEvent("hat-overlap-warning"));
  }, []);

  const attemptPlace = useCallback(
    (hit: THREE.Intersection, badgeId: string) => {
      const normal = hit.face!.normal.clone().transformDirection(hit.object.matrixWorld).normalize();
      const pos = hit.point.clone().addScaledVector(normal, 0.018);

      for (const b of placedBadges) {
        if (b.position.distanceTo(pos) < OVERLAP_THRESHOLD) {
          showOverlap();
          return;
        }
      }

      const newBadge: PlacedBadgeType = {
        id: `badge-${++badgeCounter}`,
        badgeId,
        position: pos,
        normal,
        rotation: 0,
        confirmed: false,
      };
      setPlacedBadges((prev) => [...prev, newBadge]);
      setSelectedId(newBadge.id);
    },
    [placedBadges, showOverlap, setPlacedBadges, setSelectedId],
  );

  /* Listen for drop events from the HTML drag system */
  useEffect(() => {
    const handler = (e: Event) => {
      const { badgeId, clientX, clientY } = (e as CustomEvent).detail;
      if (!hatMeshRef.current) return;

      const rect = gl.domElement.getBoundingClientRect();
      const ndc = new THREE.Vector2(
        ((clientX - rect.left) / rect.width) * 2 - 1,
        -((clientY - rect.top) / rect.height) * 2 + 1,
      );
      raycaster.setFromCamera(ndc, camera);
      const hits = raycaster.intersectObject(hatMeshRef.current, false);
      if (hits.length > 0) {
        attemptPlace(hits[0], badgeId);
      }
    };
    window.addEventListener("hat-badge-drop", handler);
    return () => window.removeEventListener("hat-badge-drop", handler);
  }, [attemptPlace, camera, gl, raycaster]);

  /* Disable orbit while dragging a badge */
  useEffect(() => {
    if (!controlsRef.current) return;
    controlsRef.current.enabled = !dragState.active;
  }, [dragState.active]);

  /* Click on empty canvas → deselect */
  const onCanvasClick = useCallback(() => setSelectedId(null), [setSelectedId]);

  const handleConfirm = useCallback((id: string) => {
    setPlacedBadges((prev) => prev.map((b) => (b.id === id ? { ...b, confirmed: true } : b)));
    setSelectedId(null);
  }, [setPlacedBadges, setSelectedId]);

  const handleDelete = useCallback((id: string) => {
    setPlacedBadges((prev) => prev.filter((b) => b.id !== id));
    setSelectedId(null);
  }, [setPlacedBadges, setSelectedId]);

  const handleReposition = useCallback((id: string, point: THREE.Vector3, normal: THREE.Vector3) => {
    setPlacedBadges((prev) =>
      prev.map((b) => {
        if (b.id !== id) {
          if (b.position.distanceTo(point) < OVERLAP_THRESHOLD) return b;
        }
        return b.id === id ? { ...b, position: point, normal } : b;
      }),
    );
  }, [setPlacedBadges]);

  const handleRotate = useCallback((id: string, delta: number) => {
    setPlacedBadges((prev) =>
      prev.map((b) => (b.id === id ? { ...b, rotation: b.rotation + delta } : b)),
    );
  }, [setPlacedBadges]);

  return (
    <>
      <ambientLight intensity={2.2} color="#fff8f0" />
      <directionalLight position={[4, 8, 4]} intensity={2.8} castShadow color="#fffbe8" />
      <directionalLight position={[-3, 2, -3]} intensity={0.9} color="#c8e0ff" />
      <directionalLight position={[0, -4, 2]} intensity={0.4} color="#ffeedd" />

      <OrbitControls
        ref={controlsRef}
        enablePan={false}
        enableZoom={false}
        minPolarAngle={Math.PI / 6}
        maxPolarAngle={(Math.PI * 2) / 3}
        rotateSpeed={0.55}
        makeDefault
      />

      {/* invisible click-catcher plane to deselect */}
      <mesh position={[0, 0, -5]} onClick={onCanvasClick}>
        <planeGeometry args={[100, 100]} />
        <meshBasicMaterial visible={false} />
      </mesh>

      <BucketHat meshRef={hatMeshRef} />

      {placedBadges.map((badge) => (
        <PlacedBadge
          key={badge.id}
          badge={badge}
          selected={selectedId === badge.id}
          onSelect={setSelectedId}
          onConfirm={handleConfirm}
          onDelete={handleDelete}
          onReposition={handleReposition}
          onRotate={handleRotate}
          hatMeshRef={hatMeshRef}
        />
      ))}

    </>
  );
}


export default function HatScene() {
  return (
    <div style={{ width: "100%", height: "100%", position: "relative" }}>
      <Canvas
        shadows
        camera={{ position: [0, 1.2, 3.8], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <SceneContent />
      </Canvas>
      <HintText />
    </div>
  );
}

function HintText() {
  return (
    <div
      style={{
        position: "absolute",
        bottom: 12,
        left: 0,
        right: 0,
        textAlign: "center",
        pointerEvents: "none",
      }}
    >
      <span
        style={{
          fontSize: "0.72rem",
          fontWeight: 600,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,0.75)",
          textShadow: "0 1px 4px rgba(0,0,0,0.4)",
          fontFamily: "Georgia, serif",
        }}
      >
        Drag to spin · Drop badge to place
      </span>
    </div>
  );
}
