"use client";

import { useRef, useMemo, useCallback } from "react";
import { useThree, useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { BADGE_DEFINITIONS, createBadgeTexture } from "./badges";
import type { PlacedBadge as PlacedBadgeType } from "./types";

interface Props {
  badge: PlacedBadgeType;
  selected: boolean;
  onSelect: (id: string) => void;
  onConfirm: (id: string) => void;
  onDelete: (id: string) => void;
  onReposition: (id: string, point: THREE.Vector3, normal: THREE.Vector3) => void;
  onRotate: (id: string, delta: number) => void;
  hatMeshRef: React.RefObject<THREE.Mesh | null>;
}

export default function PlacedBadge({
  badge, selected, onSelect, onConfirm, onDelete, onReposition, onRotate, hatMeshRef,
}: Props) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const handleRef = useRef<THREE.Mesh>(null!);
  const { camera, gl } = useThree();
  const raycaster = useMemo(() => new THREE.Raycaster(), []);
  const isDraggingBadge = useRef(false);
  const isDraggingHandle = useRef(false);
  const lastAngle = useRef(0);

  const def = useMemo(() => BADGE_DEFINITIONS.find((b) => b.id === badge.badgeId), [badge.badgeId]);
  const texture = useMemo(() => def ? createBadgeTexture(def) : null, [def]);

  useFrame(() => {
    if (!meshRef.current) return;
    meshRef.current.position.copy(badge.position);

    const up = badge.normal.clone();
    const target = badge.position.clone().add(up);
    meshRef.current.lookAt(target);
    meshRef.current.rotateZ(badge.rotation);

    if (handleRef.current) {
      handleRef.current.position.copy(badge.position);
      handleRef.current.lookAt(target);
      handleRef.current.rotateZ(badge.rotation);
      handleRef.current.translateY(0.2);
    }
  });

  const getNDC = useCallback((e: MouseEvent | PointerEvent) => {
    const rect = gl.domElement.getBoundingClientRect();
    return new THREE.Vector2(
      ((e.clientX - rect.left) / rect.width) * 2 - 1,
      -((e.clientY - rect.top) / rect.height) * 2 + 1,
    );
  }, [gl]);

  const onBadgePointerDown = useCallback((e: THREE.Event) => {
    const pe = e as unknown as { nativeEvent: PointerEvent; stopPropagation: () => void };
    pe.stopPropagation();
    if (badge.confirmed) return;
    onSelect(badge.id);
    isDraggingBadge.current = true;

    const onMove = (me: MouseEvent) => {
      if (!isDraggingBadge.current || !hatMeshRef.current) return;
      const ndc = getNDC(me);
      raycaster.setFromCamera(ndc, camera);
      const hits = raycaster.intersectObject(hatMeshRef.current, false);
      if (hits.length > 0) {
        const point = hits[0].point.clone();
        const normal = hits[0].face!.normal.clone().transformDirection(hatMeshRef.current.matrixWorld).normalize();
        point.addScaledVector(normal, 0.015);
        onReposition(badge.id, point, normal);
      }
    };
    const onUp = () => {
      isDraggingBadge.current = false;
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  }, [badge.id, badge.confirmed, onSelect, onReposition, hatMeshRef, getNDC, raycaster, camera]);

  const onHandlePointerDown = useCallback((e: THREE.Event) => {
    const pe = e as unknown as { nativeEvent: PointerEvent; stopPropagation: () => void };
    pe.stopPropagation();
    isDraggingHandle.current = true;
    const cx = badge.position.clone().project(camera);
    const rect = gl.domElement.getBoundingClientRect();
    const screenX = (cx.x * 0.5 + 0.5) * rect.width + rect.left;
    const screenY = (-cx.y * 0.5 + 0.5) * rect.height + rect.top;
    lastAngle.current = Math.atan2(
      (pe.nativeEvent.clientY - screenY),
      (pe.nativeEvent.clientX - screenX),
    );

    const onMove = (me: MouseEvent) => {
      if (!isDraggingHandle.current) return;
      const angle = Math.atan2(me.clientY - screenY, me.clientX - screenX);
      const delta = angle - lastAngle.current;
      lastAngle.current = angle;
      onRotate(badge.id, delta);
    };
    const onUp = () => {
      isDraggingHandle.current = false;
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  }, [badge.id, badge.position, camera, gl, onRotate]);

  if (!def || !texture) return null;

  return (
    <group>
      <mesh
        ref={meshRef}
        onPointerDown={onBadgePointerDown}
        onClick={(e) => { (e as unknown as { stopPropagation: () => void }).stopPropagation(); onSelect(badge.id); }}
      >
        <planeGeometry args={[0.34, 0.34]} />
        <meshStandardMaterial
          map={texture}
          transparent
          depthWrite={false}
          emissive={selected && !badge.confirmed ? new THREE.Color(0xffffff) : new THREE.Color(0x000000)}
          emissiveIntensity={selected && !badge.confirmed ? 0.15 : 0}
        />
      </mesh>

      {/* rotate handle — only shown when selected and not confirmed */}
      {selected && !badge.confirmed && (
        <mesh ref={handleRef} onPointerDown={onHandlePointerDown}>
          <torusGeometry args={[0.06, 0.018, 8, 16]} />
          <meshStandardMaterial color="#ffffff" emissive="#6699ff" emissiveIntensity={0.8} />
        </mesh>
      )}

      {/* HTML overlay buttons */}
      {selected && !badge.confirmed && (
        <Html
          position={badge.position.toArray()}
          style={{ pointerEvents: "none", transform: "translate(-50%, -130%)" }}
          zIndexRange={[100, 0]}
        >
          <div style={{ display: "flex", gap: 6, pointerEvents: "all" }}>
            <button
              onClick={() => onConfirm(badge.id)}
              style={{
                background: "#22c55e",
                color: "white",
                border: "none",
                borderRadius: 20,
                padding: "4px 14px",
                fontSize: 11,
                fontWeight: 700,
                cursor: "pointer",
                boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
                letterSpacing: "0.06em",
                fontFamily: "Georgia, serif",
              }}
            >
              Confirm
            </button>
            <button
              onClick={() => onDelete(badge.id)}
              style={{
                background: "#ef4444",
                color: "white",
                border: "none",
                borderRadius: 20,
                padding: "4px 10px",
                fontSize: 11,
                fontWeight: 700,
                cursor: "pointer",
                boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
                fontFamily: "Georgia, serif",
              }}
            >
              ✕
            </button>
          </div>
        </Html>
      )}
    </group>
  );
}
