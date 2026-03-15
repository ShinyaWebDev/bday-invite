import { useEffect, useRef } from "react";
import gsap from "gsap";

type BlockConfig = {
  id: number;
  color: string;
  size: number;
  studs: number;
  x: number;
  y: number;
  rotation: number;
  duration: number;
  delay: number;
  driftX: number;
  driftY: number;
};

const BLOCK_COLORS = [
  "#E3000B", // red
  "#FFD700", // yellow
  "#006CB7", // blue
  "#00A650", // green
  "#FF6B35", // orange
  "#9B59B6", // purple
];

const BLOCKS: BlockConfig[] = [
  { id: 0,  color: BLOCK_COLORS[0], size: 52, studs: 2, x: 5,  y: 8,  rotation: -12, duration: 7,   delay: 0,    driftX: 8,  driftY: -20 },
  { id: 1,  color: BLOCK_COLORS[1], size: 40, studs: 1, x: 85, y: 5,  rotation: 15,  duration: 9,   delay: 1.2,  driftX: -10, driftY: -18 },
  { id: 2,  color: BLOCK_COLORS[2], size: 60, studs: 2, x: 78, y: 30, rotation: -8,  duration: 11,  delay: 0.5,  driftX: 12,  driftY: -25 },
  { id: 3,  color: BLOCK_COLORS[3], size: 36, studs: 1, x: 12, y: 55, rotation: 20,  duration: 8,   delay: 2,    driftX: -8,  driftY: -15 },
  { id: 4,  color: BLOCK_COLORS[4], size: 48, studs: 2, x: 90, y: 65, rotation: -18, duration: 10,  delay: 0.8,  driftX: -15, driftY: -22 },
  { id: 5,  color: BLOCK_COLORS[5], size: 44, studs: 1, x: 50, y: 3,  rotation: 10,  duration: 12,  delay: 1.8,  driftX: 6,   driftY: -28 },
  { id: 6,  color: BLOCK_COLORS[0], size: 32, studs: 1, x: 30, y: 80, rotation: -22, duration: 9,   delay: 3,    driftX: 10,  driftY: -12 },
  { id: 7,  color: BLOCK_COLORS[1], size: 56, studs: 2, x: 70, y: 85, rotation: 14,  duration: 8,   delay: 0.3,  driftX: -12, driftY: -20 },
  { id: 8,  color: BLOCK_COLORS[2], size: 38, studs: 1, x: 8,  y: 35, rotation: -6,  duration: 13,  delay: 2.5,  driftX: 15,  driftY: -18 },
  { id: 9,  color: BLOCK_COLORS[3], size: 50, studs: 2, x: 60, y: 70, rotation: 25,  duration: 7.5, delay: 1,    driftX: -6,  driftY: -24 },
  { id: 10, color: BLOCK_COLORS[4], size: 34, studs: 1, x: 40, y: 92, rotation: -16, duration: 10,  delay: 3.5,  driftX: 8,   driftY: -16 },
  { id: 11, color: BLOCK_COLORS[5], size: 46, studs: 2, x: 95, y: 45, rotation: 8,   duration: 11,  delay: 2.2,  driftX: -10, driftY: -20 },
];

function LegoBlock({ block }: { block: BlockConfig }) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;

    // Entrance fade-in
    gsap.fromTo(
      el,
      { opacity: 0, scale: 0.4, rotation: block.rotation - 20 },
      {
        opacity: 0.18,
        scale: 1,
        rotation: block.rotation,
        duration: 1.2,
        delay: block.delay,
        ease: "back.out(1.4)",
      }
    );

    // Floating drift loop
    gsap.to(el, {
      x: block.driftX,
      y: block.driftY,
      rotation: block.rotation + (block.id % 2 === 0 ? 12 : -12),
      duration: block.duration,
      delay: block.delay,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
    });

    return () => {
      gsap.killTweensOf(el);
    };
  }, [block]);

  const studsPerRow = block.studs;
  const blockWidth = block.size * studsPerRow;
  const blockHeight = block.size * 0.75;
  const studRadius = block.size * 0.18;
  const studHeight = block.size * 0.12;
  const sideFaceH = block.size * 0.15;
  const darkenColor = darken(block.color, 0.28);
  const lightColor = lighten(block.color, 0.2);

  return (
    <svg
      ref={ref}
      width={blockWidth + 8}
      height={blockHeight + studHeight + sideFaceH + 8}
      style={{
        position: "absolute",
        left: `${block.x}%`,
        top: `${block.y}%`,
        transformOrigin: "center center",
        willChange: "transform, opacity",
      }}
      viewBox={`0 0 ${blockWidth + 8} ${blockHeight + studHeight + sideFaceH + 8}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Side face (3D depth illusion) */}
      <rect
        x={4}
        y={studHeight + blockHeight + 4}
        width={blockWidth}
        height={sideFaceH}
        rx={3}
        fill={darkenColor}
      />
      {/* Main face */}
      <rect
        x={4}
        y={studHeight + 4}
        width={blockWidth}
        height={blockHeight}
        rx={6}
        fill={block.color}
      />
      {/* Top highlight */}
      <rect
        x={4}
        y={studHeight + 4}
        width={blockWidth}
        height={8}
        rx={6}
        fill={lightColor}
        opacity={0.5}
      />
      {/* Studs */}
      {Array.from({ length: studsPerRow }).map((_, i) => {
        const cx = 4 + (blockWidth / studsPerRow) * (i + 0.5);
        return (
          <g key={i}>
            <ellipse
              cx={cx}
              cy={studHeight + 4}
              rx={studRadius}
              ry={studRadius * 0.42}
              fill={darkenColor}
            />
            <rect
              x={cx - studRadius}
              y={4}
              width={studRadius * 2}
              height={studHeight}
              rx={studRadius * 0.5}
              fill={block.color}
            />
            <ellipse
              cx={cx}
              cy={4}
              rx={studRadius}
              ry={studRadius * 0.42}
              fill={lightColor}
            />
          </g>
        );
      })}
    </svg>
  );
}

function darken(hex: string, amount: number): string {
  const num = parseInt(hex.replace("#", ""), 16);
  const r = Math.max(0, (num >> 16) - Math.round(255 * amount));
  const g = Math.max(0, ((num >> 8) & 0xff) - Math.round(255 * amount));
  const b = Math.max(0, (num & 0xff) - Math.round(255 * amount));
  return `rgb(${r},${g},${b})`;
}

function lighten(hex: string, amount: number): string {
  const num = parseInt(hex.replace("#", ""), 16);
  const r = Math.min(255, (num >> 16) + Math.round(255 * amount));
  const g = Math.min(255, ((num >> 8) & 0xff) + Math.round(255 * amount));
  const b = Math.min(255, (num & 0xff) + Math.round(255 * amount));
  return `rgb(${r},${g},${b})`;
}

export default function FloatingBlocksBackground() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 0,
        overflow: "hidden",
      }}
    >
      {BLOCKS.map((block) => (
        <LegoBlock key={block.id} block={block} />
      ))}
    </div>
  );
}
