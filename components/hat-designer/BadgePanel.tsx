"use client";

import { useRef, useEffect, useState } from "react";
import { BADGE_DEFINITIONS } from "./badges";
import { useBadgeDrag } from "./useBadgeDrag";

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

export default function BadgePanel() {
  const { startDrag, updateDrag } = useBadgeDrag();
  const dragStartPos = useRef<{ x: number; y: number } | null>(null);
  const mobile = useIsMobile();

  return (
    <div
      style={{
        position: "relative",
        zIndex: 10,
        background: "rgba(255,255,255,0.72)",
        backdropFilter: "blur(16px)",
        borderTop: "1px solid rgba(255,255,255,0.5)",
        padding: mobile ? "12px 16px 16px" : "16px 24px 20px",
        userSelect: "none",
        flexShrink: 0,
      }}
    >
      <p
        style={{
          fontFamily: "var(--font-hat, Georgia, serif)",
          fontSize: "0.75rem",
          fontWeight: 700,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: "#1a3a5c",
          marginBottom: mobile ? 8 : 12,
          opacity: 0.7,
        }}
      >
        {mobile ? "Tap & drag a badge onto your hat" : "Drag a badge onto your hat"}
      </p>

      <div
        style={{
          display: "flex",
          gap: mobile ? 8 : 10,
          overflowX: "auto",
          paddingBottom: 4,
          scrollbarWidth: "none",
          touchAction: "pan-x",
        }}
      >
        {BADGE_DEFINITIONS.map((def) => (
          <div
            key={def.id}
            title={def.label}
            onMouseDown={(e) => {
              e.preventDefault();
              dragStartPos.current = { x: e.clientX, y: e.clientY };
              startDrag(def.id, e.clientX, e.clientY);
              updateDrag(e.clientX, e.clientY);
            }}
            onTouchStart={(e) => {
              const t = e.touches[0];
              dragStartPos.current = { x: t.clientX, y: t.clientY };
              startDrag(def.id, t.clientX, t.clientY);
              updateDrag(t.clientX, t.clientY);
            }}
            style={{
              flexShrink: 0,
              width: mobile ? 56 : 64,
              height: mobile ? 56 : 64,
              borderRadius: "50%",
              background: def.bgColor,
              border: "2.5px solid rgba(255,255,255,0.8)",
              boxShadow: "0 2px 10px rgba(0,0,0,0.15)",
              cursor: "grab",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              transition: "transform 0.15s ease, box-shadow 0.15s ease",
              gap: 3,
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLDivElement).style.transform = "scale(1.12)";
              (e.currentTarget as HTMLDivElement).style.boxShadow = "0 6px 20px rgba(0,0,0,0.25)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLDivElement).style.transform = "scale(1)";
              (e.currentTarget as HTMLDivElement).style.boxShadow = "0 2px 10px rgba(0,0,0,0.15)";
            }}
          >
            <BadgeIcon def={def} />
            <span
              style={{
                fontSize: 9,
                fontWeight: 700,
                color: "rgba(255,255,255,0.9)",
                letterSpacing: "0.05em",
                textShadow: "0 1px 3px rgba(0,0,0,0.5)",
                textTransform: "uppercase",
              }}
            >
              {def.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function BadgeIcon({ def }: { def: (typeof BADGE_DEFINITIONS)[0] }) {
  const icons: Record<string, string> = {
    star: "★", blossom: "❀", rainbow: "◓", heart: "♥",
    lightning: "⚡", moon: "☽", peace: "☮", bullseye: "◎",
    butterfly: "⋙", crown: "♛", diamond: "◆", sun: "☀",
  };
  return (
    <span
      style={{
        fontSize: 22,
        lineHeight: 1,
        color: def.primaryColor,
        filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.3))",
      }}
    >
      {icons[def.id] ?? "●"}
    </span>
  );
}
