import { CanvasTexture } from "three";
import type { BadgeDefinition } from "./types";

export const BADGE_DEFINITIONS: BadgeDefinition[] = [
  { id: "star",      label: "Star",       primaryColor: "#FFD700", accentColor: "#FFA500", bgColor: "#1B3A2D" },
  { id: "blossom",   label: "Blossom",    primaryColor: "#FF9EBC", accentColor: "#FF6B9D", bgColor: "#FFF0F5" },
  { id: "rainbow",   label: "Rainbow",    primaryColor: "#FF6B6B", accentColor: "#4ECDC4", bgColor: "#FFFFFF" },
  { id: "heart",     label: "Heart",      primaryColor: "#E8314A", accentColor: "#FF6B80", bgColor: "#FFE0E5" },
  { id: "lightning", label: "Lightning",  primaryColor: "#FFE44D", accentColor: "#FFC107", bgColor: "#1A1A3E" },
  { id: "moon",      label: "Moon",       primaryColor: "#C8D8E8", accentColor: "#8AAABB", bgColor: "#0D1B2A" },
  { id: "peace",     label: "Peace",      primaryColor: "#7A9E7E", accentColor: "#4A6E4E", bgColor: "#E8F5E9" },
  { id: "bullseye",  label: "Bullseye",   primaryColor: "#E8314A", accentColor: "#FFFFFF", bgColor: "#F5F5F5" },
  { id: "butterfly", label: "Butterfly",  primaryColor: "#9B59B6", accentColor: "#3498DB", bgColor: "#EDE7F6" },
  { id: "crown",     label: "Crown",      primaryColor: "#FFD700", accentColor: "#FFA500", bgColor: "#7B2D8B" },
  { id: "diamond",   label: "Diamond",    primaryColor: "#4FC3F7", accentColor: "#0288D1", bgColor: "#E3F2FD" },
  { id: "sun",       label: "Sun",        primaryColor: "#FFD700", accentColor: "#FF8C00", bgColor: "#FF6B35" },
];

function makeCanvas(size = 128): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  return c;
}

function drawCircleBase(ctx: CanvasRenderingContext2D, size: number, bg: string) {
  ctx.clearRect(0, 0, size, size);
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size / 2 - 2, 0, Math.PI * 2);
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.strokeStyle = "rgba(0,0,0,0.18)";
  ctx.lineWidth = 2;
  ctx.stroke();
}

function drawStar(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, points: number, fill: string) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const angle = (i * Math.PI) / points - Math.PI / 2;
    const radius = i % 2 === 0 ? r : r * 0.45;
    const px = cx + Math.cos(angle) * radius;
    const py = cy + Math.sin(angle) * radius;
    if (i === 0) { ctx.moveTo(px, py); } else { ctx.lineTo(px, py); }
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

const DRAWERS: Record<string, (ctx: CanvasRenderingContext2D, def: BadgeDefinition, size: number) => void> = {
  star(ctx, def, size) {
    drawCircleBase(ctx, size, def.bgColor);
    drawStar(ctx, size / 2, size / 2, size * 0.36, 5, def.primaryColor);
    ctx.strokeStyle = def.accentColor;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  },

  blossom(ctx, def, size) {
    drawCircleBase(ctx, size, def.bgColor);
    const cx = size / 2, cy = size / 2, r = size * 0.15;
    for (let i = 0; i < 5; i++) {
      const angle = (i * Math.PI * 2) / 5 - Math.PI / 2;
      ctx.beginPath();
      ctx.ellipse(cx + Math.cos(angle) * r, cy + Math.sin(angle) * r, r, r * 0.65, angle, 0, Math.PI * 2);
      ctx.fillStyle = def.primaryColor;
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.5, 0, Math.PI * 2);
    ctx.fillStyle = "#FFE066";
    ctx.fill();
  },

  rainbow(ctx, def, size) {
    drawCircleBase(ctx, size, def.bgColor);
    const colors = ["#E8314A", "#FF8C00", "#FFD700", "#4CAF50", "#2196F3", "#9C27B0"];
    const cx = size / 2, cy = size * 0.68;
    colors.forEach((color, i) => {
      const r = size * (0.38 - i * 0.052);
      ctx.beginPath();
      ctx.arc(cx, cy, r, Math.PI, 0);
      ctx.strokeStyle = color;
      ctx.lineWidth = size * 0.05;
      ctx.stroke();
    });
  },

  heart(ctx, def, size) {
    drawCircleBase(ctx, size, def.bgColor);
    const s = size * 0.55, ox = size / 2 - s / 2, oy = size / 2 - s * 0.38;
    ctx.beginPath();
    ctx.moveTo(ox + s / 2, oy + s * 0.25);
    ctx.bezierCurveTo(ox + s / 2, oy, ox, oy, ox, oy + s * 0.3);
    ctx.bezierCurveTo(ox, oy + s * 0.65, ox + s / 2, oy + s * 0.85, ox + s / 2, oy + s);
    ctx.bezierCurveTo(ox + s / 2, oy + s * 0.85, ox + s, oy + s * 0.65, ox + s, oy + s * 0.3);
    ctx.bezierCurveTo(ox + s, oy, ox + s / 2, oy, ox + s / 2, oy + s * 0.25);
    ctx.closePath();
    ctx.fillStyle = def.primaryColor;
    ctx.fill();
  },

  lightning(ctx, def, size) {
    drawCircleBase(ctx, size, def.bgColor);
    const cx = size / 2;
    ctx.beginPath();
    ctx.moveTo(cx + size * 0.08, size * 0.18);
    ctx.lineTo(cx - size * 0.12, size * 0.52);
    ctx.lineTo(cx + size * 0.06, size * 0.52);
    ctx.lineTo(cx - size * 0.08, size * 0.82);
    ctx.lineTo(cx + size * 0.22, size * 0.44);
    ctx.lineTo(cx + size * 0.04, size * 0.44);
    ctx.closePath();
    ctx.fillStyle = def.primaryColor;
    ctx.fill();
  },

  moon(ctx, def, size) {
    drawCircleBase(ctx, size, def.bgColor);
    const cx = size / 2, cy = size / 2, r = size * 0.3;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = def.primaryColor;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx + r * 0.45, cy - r * 0.15, r * 0.78, 0, Math.PI * 2);
    ctx.fillStyle = def.bgColor;
    ctx.fill();
  },

  peace(ctx, def, size) {
    drawCircleBase(ctx, size, def.bgColor);
    const cx = size / 2, cy = size / 2, r = size * 0.33;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = def.primaryColor;
    ctx.lineWidth = size * 0.065;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx, cy - r);
    ctx.lineTo(cx, cy + r);
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx - r * Math.cos(Math.PI / 6), cy + r * Math.sin(Math.PI / 6) + r * 0.5);
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + r * Math.cos(Math.PI / 6), cy + r * Math.sin(Math.PI / 6) + r * 0.5);
    ctx.stroke();
  },

  bullseye(ctx, def, size) {
    drawCircleBase(ctx, size, def.bgColor);
    const cx = size / 2, cy = size / 2;
    [0.36, 0.26, 0.16].forEach((rs, i) => {
      ctx.beginPath();
      ctx.arc(cx, cy, size * rs, 0, Math.PI * 2);
      ctx.fillStyle = i % 2 === 0 ? def.primaryColor : def.accentColor;
      ctx.fill();
    });
  },

  butterfly(ctx, def, size) {
    drawCircleBase(ctx, size, def.bgColor);
    const cx = size / 2, cy = size / 2;
    const wingColors = [def.primaryColor, def.accentColor];
    [[-1, 0], [1, 0]].forEach(([dx], wi) => {
      ctx.beginPath();
      ctx.ellipse(cx + dx * size * 0.2, cy - size * 0.08, size * 0.2, size * 0.14, dx * 0.4, 0, Math.PI * 2);
      ctx.fillStyle = wingColors[wi];
      ctx.globalAlpha = 0.85;
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.beginPath();
      ctx.ellipse(cx + dx * size * 0.18, cy + size * 0.1, size * 0.14, size * 0.1, dx * 0.6, 0, Math.PI * 2);
      ctx.fillStyle = wingColors[wi];
      ctx.globalAlpha = 0.65;
      ctx.fill();
      ctx.globalAlpha = 1;
    });
    ctx.beginPath();
    ctx.ellipse(cx, cy, size * 0.04, size * 0.18, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#1A1A1A";
    ctx.fill();
  },

  crown(ctx, def, size) {
    drawCircleBase(ctx, size, def.bgColor);
    const b = size * 0.18, t = size * 0.28, w = size * 0.62;
    const ox = size / 2 - w / 2, oy = size * 0.32;
    ctx.beginPath();
    ctx.moveTo(ox, oy + b + t);
    ctx.lineTo(ox, oy + t);
    ctx.lineTo(ox + w * 0.25, oy);
    ctx.lineTo(ox + w * 0.5, oy + t * 0.6);
    ctx.lineTo(ox + w * 0.75, oy);
    ctx.lineTo(ox + w, oy + t);
    ctx.lineTo(ox + w, oy + b + t);
    ctx.closePath();
    ctx.fillStyle = def.primaryColor;
    ctx.fill();
    ctx.strokeStyle = def.accentColor;
    ctx.lineWidth = 2;
    ctx.stroke();
  },

  diamond(ctx, def, size) {
    drawCircleBase(ctx, size, def.bgColor);
    const cx = size / 2, cy = size / 2;
    const pts: [number, number][] = [
      [cx, cy - size * 0.34],
      [cx + size * 0.28, cy - size * 0.06],
      [cx, cy + size * 0.38],
      [cx - size * 0.28, cy - size * 0.06],
    ];
    ctx.beginPath();
    pts.forEach(([x, y], i) => i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y));
    ctx.closePath();
    ctx.fillStyle = def.primaryColor;
    ctx.fill();
    ctx.strokeStyle = def.accentColor;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx, cy - size * 0.34);
    ctx.lineTo(cx + size * 0.28, cy - size * 0.06);
    ctx.lineTo(cx - size * 0.28, cy - size * 0.06);
    ctx.closePath();
    ctx.fillStyle = "rgba(255,255,255,0.4)";
    ctx.fill();
  },

  sun(ctx, def, size) {
    drawCircleBase(ctx, size, def.bgColor);
    const cx = size / 2, cy = size / 2, r = size * 0.22, rayLen = size * 0.12;
    for (let i = 0; i < 8; i++) {
      const angle = (i * Math.PI * 2) / 8;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(angle) * r, cy + Math.sin(angle) * r);
      ctx.lineTo(cx + Math.cos(angle) * (r + rayLen), cy + Math.sin(angle) * (r + rayLen));
      ctx.strokeStyle = def.primaryColor;
      ctx.lineWidth = size * 0.055;
      ctx.lineCap = "round";
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = def.primaryColor;
    ctx.fill();
  },
};

export function createBadgeTexture(def: BadgeDefinition): CanvasTexture {
  const size = 128;
  const canvas = makeCanvas(size);
  const ctx = canvas.getContext("2d")!;
  DRAWERS[def.id]?.(ctx, def, size);
  const texture = new CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export function getBadgeById(id: string): BadgeDefinition | undefined {
  return BADGE_DEFINITIONS.find((b) => b.id === id);
}
