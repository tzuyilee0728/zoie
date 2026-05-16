"use client";

import { useEffect } from "react";
import { useBadgeDrag } from "./useBadgeDrag";
import { BADGE_DEFINITIONS } from "./badges";

export default function DraggingOverlay() {
  const { dragState, updateDrag, endDrag } = useBadgeDrag();

  useEffect(() => {
    if (!dragState.active) return;

    const onMouseMove = (e: MouseEvent) => updateDrag(e.clientX, e.clientY);
    const onMouseUp   = (e: MouseEvent) => {
      if (dragState.badgeId) {
        window.dispatchEvent(new CustomEvent("hat-badge-drop", {
          detail: { badgeId: dragState.badgeId, clientX: e.clientX, clientY: e.clientY },
        }));
      }
      endDrag();
    };

    const onTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      const t = e.touches[0];
      updateDrag(t.clientX, t.clientY);
    };
    const onTouchEnd = (e: TouchEvent) => {
      const t = e.changedTouches[0];
      if (dragState.badgeId) {
        window.dispatchEvent(new CustomEvent("hat-badge-drop", {
          detail: { badgeId: dragState.badgeId, clientX: t.clientX, clientY: t.clientY },
        }));
      }
      endDrag();
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [dragState.active, dragState.badgeId, updateDrag, endDrag]);

  if (!dragState.active || !dragState.badgeId) return null;

  const def = BADGE_DEFINITIONS.find((b) => b.id === dragState.badgeId);
  if (!def) return null;

  return (
    <div
      style={{
        position: "fixed",
        left: dragState.clientX - 30,
        top: dragState.clientY - 30,
        width: 60,
        height: 60,
        borderRadius: "50%",
        background: def.bgColor,
        border: "2px solid rgba(255,255,255,0.7)",
        boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
        opacity: 0.85,
        pointerEvents: "none",
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 11,
        color: "white",
        fontWeight: 600,
        letterSpacing: "0.02em",
      }}
    >
      <span style={{ textShadow: "0 1px 3px rgba(0,0,0,0.5)" }}>{def.label}</span>
    </div>
  );
}
