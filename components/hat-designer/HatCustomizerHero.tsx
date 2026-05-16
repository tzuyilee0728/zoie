"use client";

import { useReducer, useCallback, useState, useEffect } from "react";
import dynamic from "next/dynamic";
import SkyBackground from "./SkyBackground";
import BadgePanel from "./BadgePanel";
import DraggingOverlay from "./DraggingOverlay";
import { DragContext } from "./useBadgeDrag";
import type { DragState } from "./types";

/* Load the 3D scene only on the client side */
const HatScene = dynamic(() => import("./HatScene"), {
  ssr: false,
  loading: () => (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <span
        style={{
          fontFamily: "Georgia, serif",
          fontSize: "0.85rem",
          fontWeight: 600,
          letterSpacing: "0.12em",
          color: "rgba(255,255,255,0.7)",
          textTransform: "uppercase",
        }}
      >
        Loading hat…
      </span>
    </div>
  ),
});

/* Drag state reducer */
type DragAction =
  | { type: "start"; badgeId: string; clientX: number; clientY: number }
  | { type: "move"; clientX: number; clientY: number }
  | { type: "end" };

function dragReducer(state: DragState, action: DragAction): DragState {
  switch (action.type) {
    case "start":
      return { active: true, badgeId: action.badgeId, clientX: action.clientX, clientY: action.clientY };
    case "move":
      return { ...state, clientX: action.clientX, clientY: action.clientY };
    case "end":
      return { active: false, badgeId: null, clientX: 0, clientY: 0 };
  }
}

export default function HatCustomizerHero() {
  const [dragState, dispatch] = useReducer(dragReducer, {
    active: false, badgeId: null, clientX: 0, clientY: 0,
  });

  const startDrag = useCallback((badgeId: string, clientX: number, clientY: number) => {
    dispatch({ type: "start", badgeId, clientX, clientY });
  }, []);
  const updateDrag = useCallback((clientX: number, clientY: number) => {
    dispatch({ type: "move", clientX, clientY });
  }, []);
  const endDrag = useCallback(() => dispatch({ type: "end" }), []);

  return (
    <DragContext.Provider value={{ dragState, startDrag, updateDrag, endDrag }}>
      <div
        style={{
          position: "relative",
          width: "100vw",
          height: "100dvh",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          fontFamily: "var(--font-hat, 'Playfair Display', Georgia, serif)",
          cursor: dragState.active ? "grabbing" : "default",
        }}
      >
        <SkyBackground />

        {/* nav */}
        <nav
          style={{
            position: "relative",
            zIndex: 10,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "20px 40px",
          }}
        >
          <span
            style={{
              fontSize: "1.15rem",
              fontWeight: 700,
              letterSpacing: "0.18em",
              color: "#ffffff",
              textShadow: "0 2px 8px rgba(0,0,0,0.25)",
              textTransform: "uppercase",
            }}
          >
            Zoie
          </span>
          <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
            <a
              href="#"
              style={{
                fontSize: "0.75rem",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.85)",
                textDecoration: "none",
                textShadow: "0 1px 4px rgba(0,0,0,0.2)",
              }}
            >
              About
            </a>
            <a
              href="#"
              style={{
                fontSize: "0.75rem",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#1B3A5C",
                background: "rgba(255,255,255,0.92)",
                padding: "8px 22px",
                borderRadius: 40,
                textDecoration: "none",
                boxShadow: "0 2px 12px rgba(0,0,0,0.18)",
                transition: "background 0.15s ease",
              }}
            >
              Order Now →
            </a>
          </div>
        </nav>

        {/* main content area */}
        <div
          style={{
            position: "relative",
            zIndex: 5,
            flex: 1,
            display: "grid",
            gridTemplateColumns: "1fr 2fr",
            alignItems: "center",
            padding: "0 40px",
            gap: 24,
            minHeight: 0,
          }}
        >
          {/* left copy */}
          <div>
            <p
              style={{
                fontSize: "0.75rem",
                fontWeight: 700,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.75)",
                marginBottom: 16,
                textShadow: "0 1px 4px rgba(0,0,0,0.2)",
              }}
            >
              Custom Embroidery
            </p>
            <h1
              style={{
                fontSize: "clamp(2.4rem, 4.5vw, 3.8rem)",
                fontWeight: 700,
                lineHeight: 1.08,
                color: "#ffffff",
                textShadow: "0 3px 18px rgba(0,0,80,0.22)",
                marginBottom: 20,
                letterSpacing: "-0.01em",
              }}
            >
              Design
              <br />
              Your Story.
            </h1>
            <p
              style={{
                fontSize: "clamp(1rem, 1.6vw, 1.18rem)",
                fontWeight: 400,
                color: "rgba(255,255,255,0.88)",
                lineHeight: 1.6,
                marginBottom: 32,
                textShadow: "0 1px 6px rgba(0,0,0,0.18)",
                maxWidth: 300,
              }}
            >
              Pick your embroidery badges, place them exactly where you want, and we&apos;ll stitch it to life.
            </p>
            <a
              href="#"
              style={{
                display: "inline-block",
                fontSize: "0.75rem",
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#1B3A5C",
                background: "rgba(255,255,255,0.95)",
                padding: "14px 32px",
                borderRadius: 40,
                textDecoration: "none",
                boxShadow: "0 4px 20px rgba(0,0,0,0.22)",
              }}
            >
              Order Now →
            </a>
          </div>

          {/* 3D hat scene */}
          <div
            style={{
              height: "min(70vh, 520px)",
              borderRadius: 24,
              overflow: "hidden",
              position: "relative",
            }}
          >
            <HatScene />
          </div>
        </div>

        {/* badge panel */}
        <BadgePanel />

        {/* cursor ghost during drag */}
        <DraggingOverlay />

        {/* overlap warning toast */}
        <OverlapToast />
      </div>
    </DragContext.Provider>
  );
}

function OverlapToast() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handler = () => {
      setVisible(true);
      setTimeout(() => setVisible(false), 2200);
    };
    window.addEventListener("hat-overlap-warning", handler);
    return () => window.removeEventListener("hat-overlap-warning", handler);
  }, []);

  if (!visible) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 80,
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 9998,
        background: "rgba(239,68,68,0.92)",
        color: "white",
        padding: "10px 24px",
        borderRadius: 40,
        fontSize: "0.75rem",
        fontWeight: 700,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        fontFamily: "Georgia, serif",
        boxShadow: "0 4px 20px rgba(0,0,0,0.25)",
        backdropFilter: "blur(8px)",
        pointerEvents: "none",
        animation: "fadeIn 0.2s ease",
      }}
    >
      Badges can&apos;t overlap — try a different spot
    </div>
  );
}
