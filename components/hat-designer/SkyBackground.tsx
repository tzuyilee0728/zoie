"use client";

const CLOUDS = [
  { width: 220, height: 60, top: "8%",  left: "-5%",  duration: 90, delay: 0 },
  { width: 160, height: 44, top: "18%", left: "60%",  duration: 120, delay: -35 },
  { width: 280, height: 70, top: "30%", left: "-15%", duration: 105, delay: -60 },
  { width: 140, height: 40, top: "12%", left: "30%",  duration: 80,  delay: -20 },
  { width: 200, height: 55, top: "42%", left: "70%",  duration: 95,  delay: -50 },
];

export default function SkyBackground() {
  return (
    <div
      aria-hidden
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        background: "linear-gradient(180deg, #2D7EC4 0%, #4EA8DC 28%, #7DC4EE 55%, #B8DDF5 78%, #D9EEFA 100%)",
        zIndex: 0,
      }}
    >
      <style>{`
        @keyframes cloud-drift {
          from { transform: translateX(0); }
          to   { transform: translateX(110vw); }
        }
      `}</style>
      {CLOUDS.map((c, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: c.top,
            left: c.left,
            width: c.width,
            height: c.height,
            background: "rgba(255,255,255,0.88)",
            borderRadius: "50%",
            filter: "blur(12px)",
            animation: `cloud-drift ${c.duration}s ${c.delay}s linear infinite`,
          }}
        />
      ))}
      {/* subtle sun glow top-right */}
      <div
        style={{
          position: "absolute",
          top: "-80px",
          right: "-80px",
          width: 320,
          height: 320,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,230,100,0.35) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}
