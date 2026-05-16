"use client";

import { useReducer, useCallback, useState, useEffect } from "react";
import dynamic from "next/dynamic";
import SkyBackground from "./SkyBackground";
import BadgePanel from "./BadgePanel";
import DraggingOverlay from "./DraggingOverlay";
import OrderDrawer from "./OrderDrawer";
import { DragContext } from "./useBadgeDrag";
import { HatDesignContext } from "./HatDesignContext";
import type { DragState, PlacedBadge } from "./types";

const HatScene = dynamic(() => import("./HatScene"), {
  ssr: false,
  loading: () => (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <span style={{ fontFamily: "Georgia, serif", fontSize: "0.85rem", fontWeight: 600, letterSpacing: "0.12em", color: "rgba(255,255,255,0.7)", textTransform: "uppercase" }}>
        Loading hat…
      </span>
    </div>
  ),
});

/* ── drag state ── */
type DragAction =
  | { type: "start"; badgeId: string; clientX: number; clientY: number }
  | { type: "move"; clientX: number; clientY: number }
  | { type: "end" };

function dragReducer(state: DragState, action: DragAction): DragState {
  switch (action.type) {
    case "start": return { active: true, badgeId: action.badgeId, clientX: action.clientX, clientY: action.clientY };
    case "move":  return { ...state, clientX: action.clientX, clientY: action.clientY };
    case "end":   return { active: false, badgeId: null, clientX: 0, clientY: 0 };
  }
}

/* ── responsive hook ── */
function useIsMobile(bp = 768) {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const check = () => setMobile(window.innerWidth < bp);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, [bp]);
  return mobile;
}

export default function HatCustomizerHero() {
  const [dragState, dispatch] = useReducer(dragReducer, { active: false, badgeId: null, clientX: 0, clientY: 0 });
  const startDrag  = useCallback((badgeId: string, clientX: number, clientY: number) => dispatch({ type: "start", badgeId, clientX, clientY }), []);
  const updateDrag = useCallback((clientX: number, clientY: number) => dispatch({ type: "move", clientX, clientY }), []);
  const endDrag    = useCallback(() => dispatch({ type: "end" }), []);

  /* hat design state — lifted so OrderDrawer can read confirmed badges */
  const [placedBadges, setPlacedBadges] = useState<PlacedBadge[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const [orderOpen, setOrderOpen] = useState(false);
  const mobile = useIsMobile();

  const font = "var(--font-hat, 'Playfair Display', Georgia, serif)";

  return (
    <HatDesignContext.Provider value={{ placedBadges, setPlacedBadges, selectedId, setSelectedId }}>
      <DragContext.Provider value={{ dragState, startDrag, updateDrag, endDrag }}>
        <div
          style={{
            position: "relative",
            width: "100vw",
            height: "100dvh",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            fontFamily: font,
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
              padding: mobile ? "16px 20px" : "20px 40px",
              flexShrink: 0,
            }}
          >
            <span style={{ fontSize: "1.15rem", fontWeight: 700, letterSpacing: "0.18em", color: "#ffffff", textShadow: "0 2px 8px rgba(0,0,0,0.25)", textTransform: "uppercase" }}>
              Zoie
            </span>
            <div style={{ display: "flex", gap: mobile ? 16 : 32, alignItems: "center" }}>
              {!mobile && (
                <a href="#" style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.85)", textDecoration: "none", textShadow: "0 1px 4px rgba(0,0,0,0.2)" }}>
                  About
                </a>
              )}
              <button
                onClick={() => setOrderOpen(true)}
                style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#1B3A5C", background: "rgba(255,255,255,0.92)", padding: mobile ? "8px 16px" : "8px 22px", borderRadius: 40, border: "none", cursor: "pointer", boxShadow: "0 2px 12px rgba(0,0,0,0.18)", fontFamily: font }}
              >
                Order Now →
              </button>
            </div>
          </nav>

          {/* main content */}
          {mobile ? (
            /* ── mobile: stacked column ── */
            <div style={{ position: "relative", zIndex: 5, flex: 1, display: "flex", flexDirection: "column", padding: "0 16px 8px", gap: 8, minHeight: 0 }}>
              {/* copy */}
              <div style={{ textAlign: "center", flexShrink: 0 }}>
                <p style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,255,255,0.75)", marginBottom: 8, textShadow: "0 1px 4px rgba(0,0,0,0.2)" }}>
                  Custom Embroidery
                </p>
                <h1 style={{ fontSize: "clamp(2rem, 8vw, 2.8rem)", fontWeight: 700, lineHeight: 1.08, color: "#ffffff", textShadow: "0 3px 18px rgba(0,0,80,0.22)", marginBottom: 8, letterSpacing: "-0.01em" }}>
                  Design Your Story.
                </h1>
                <p style={{ fontSize: "0.9rem", fontWeight: 400, color: "rgba(255,255,255,0.85)", lineHeight: 1.5, margin: "0 auto" }}>
                  Drag badges onto your hat, then order.
                </p>
              </div>
              {/* hat scene */}
              <div style={{ flex: 1, minHeight: 0, borderRadius: 20, overflow: "hidden", position: "relative" }}>
                <HatScene />
              </div>
            </div>
          ) : (
            /* ── desktop: 1fr 2fr grid ── */
            <div style={{ position: "relative", zIndex: 5, flex: 1, display: "grid", gridTemplateColumns: "1fr 2fr", alignItems: "center", padding: "0 40px", gap: 24, minHeight: 0 }}>
              {/* copy */}
              <div>
                <p style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,255,255,0.75)", marginBottom: 16, textShadow: "0 1px 4px rgba(0,0,0,0.2)" }}>
                  Custom Embroidery
                </p>
                <h1 style={{ fontSize: "clamp(2.4rem, 4.5vw, 3.8rem)", fontWeight: 700, lineHeight: 1.08, color: "#ffffff", textShadow: "0 3px 18px rgba(0,0,80,0.22)", marginBottom: 20, letterSpacing: "-0.01em" }}>
                  Design<br />Your Story.
                </h1>
                <p style={{ fontSize: "clamp(1rem, 1.6vw, 1.18rem)", fontWeight: 400, color: "rgba(255,255,255,0.88)", lineHeight: 1.6, marginBottom: 32, textShadow: "0 1px 6px rgba(0,0,0,0.18)", maxWidth: 300 }}>
                  Pick your embroidery badges, place them exactly where you want, and we&apos;ll stitch it to life.
                </p>
                <button
                  onClick={() => setOrderOpen(true)}
                  style={{ display: "inline-block", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#1B3A5C", background: "rgba(255,255,255,0.95)", padding: "14px 32px", borderRadius: 40, border: "none", cursor: "pointer", boxShadow: "0 4px 20px rgba(0,0,0,0.22)", fontFamily: font }}
                >
                  Order Now →
                </button>
              </div>
              {/* hat scene */}
              <div style={{ height: "min(70vh, 520px)", borderRadius: 24, overflow: "hidden", position: "relative" }}>
                <HatScene />
              </div>
            </div>
          )}

          {/* badge panel */}
          <BadgePanel />

          {/* drag ghost */}
          <DraggingOverlay />

          {/* overlap toast */}
          <OverlapToast />

          {/* order drawer */}
          <OrderDrawer open={orderOpen} onClose={() => setOrderOpen(false)} />
        </div>
      </DragContext.Provider>
    </HatDesignContext.Provider>
  );
}

function OverlapToast() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const handler = () => { setVisible(true); setTimeout(() => setVisible(false), 2200); };
    window.addEventListener("hat-overlap-warning", handler);
    return () => window.removeEventListener("hat-overlap-warning", handler);
  }, []);
  if (!visible) return null;
  return (
    <div style={{ position: "fixed", top: 80, left: "50%", transform: "translateX(-50%)", zIndex: 9998, background: "rgba(239,68,68,0.92)", color: "white", padding: "10px 24px", borderRadius: 40, fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", fontFamily: "Georgia, serif", boxShadow: "0 4px 20px rgba(0,0,0,0.25)", backdropFilter: "blur(8px)", pointerEvents: "none", animation: "fadeIn 0.2s ease" }}>
      Badges can&apos;t overlap — try a different spot
    </div>
  );
}
