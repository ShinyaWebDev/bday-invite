import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";

type Props = {
  onComplete: () => void;
};

type BlockDef = {
  id: number;
  label: string;
  color: string;
  shadowColor: string;
  icon: string;
};

const BLOCKS: BlockDef[] = [
  { id: 0, label: "Location",  color: "#E3000B", shadowColor: "#9b0007", icon: "📍" },
  { id: 1, label: "Date",      color: "#006CB7", shadowColor: "#004a80", icon: "📅" },
  { id: 2, label: "Time",      color: "#00A650", shadowColor: "#007036", icon: "⏰" },
  { id: 3, label: "Mission",   color: "#9B59B6", shadowColor: "#6c3483", icon: "🎯" },
];

export default function BuildInteraction({ onComplete }: Props) {
  const [snapped, setSnapped] = useState<Set<number>>(new Set());
  const [completed, setCompleted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const blockRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const instructionRef = useRef<HTMLParagraphElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const completeRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance: header
      gsap.from(headerRef.current, {
        y: -30,
        opacity: 0,
        duration: 0.6,
        ease: "back.out(1.4)",
      });

      // Instruction text
      gsap.from(instructionRef.current, {
        y: 20,
        opacity: 0,
        duration: 0.5,
        delay: 0.2,
        ease: "power3.out",
      });

      // Blocks stagger in
      gsap.from(blockRefs.current, {
        y: 80,
        opacity: 0,
        scale: 0.6,
        stagger: 0.12,
        duration: 0.7,
        delay: 0.35,
        ease: "back.out(2)",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleBlockTap = (id: number) => {
    if (snapped.has(id) || completed) return;

    const el = blockRefs.current[id];
    if (!el) return;

    // Snap animation
    const tl = gsap.timeline();
    tl.to(el, { scale: 0.88, duration: 0.08, ease: "power2.in" });
    tl.to(el, {
      scale: 1.12,
      duration: 0.18,
      ease: "back.out(3)",
    });
    tl.to(el, {
      scale: 1,
      duration: 0.25,
      ease: "elastic.out(1, 0.5)",
    });

    // Emit snap particles
    spawnParticles(el, BLOCKS[id].color);

    const newSnapped = new Set(snapped);
    newSnapped.add(id);
    setSnapped(newSnapped);

    // Update progress bar
    const pct = (newSnapped.size / BLOCKS.length) * 100;
    gsap.to(progressRef.current, {
      width: `${pct}%`,
      duration: 0.4,
      ease: "power2.out",
    });

    if (newSnapped.size === BLOCKS.length) {
      // All snapped — show complete
      setCompleted(true);
      setTimeout(() => {
        gsap.to(completeRef.current, {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          ease: "back.out(2)",
          onComplete: () => {
            setTimeout(() => {
              gsap.to(containerRef.current, {
                opacity: 0,
                y: -40,
                duration: 0.5,
                ease: "power3.in",
                onComplete: onComplete,
              });
            }, 900);
          },
        });
      }, 300);
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative flex flex-col items-center justify-center min-h-screen px-6 py-12"
      style={{ zIndex: 10 }}
    >
      {/* Header */}
      <div ref={headerRef} className="text-center mb-2">
        <span
          style={{
            display: "inline-block",
            background: "#1A1A2E",
            color: "#FFD700",
            fontFamily: "monospace",
            fontSize: "0.68rem",
            fontWeight: 700,
            letterSpacing: "0.22em",
            padding: "5px 16px",
            borderRadius: "999px",
            border: "2px solid #FFD700",
            marginBottom: "12px",
          }}
        >
          AGENT TASK // STEP 01
        </span>
        <h2
          style={{
            fontSize: "clamp(1.8rem, 6vw, 2.6rem)",
            fontWeight: 900,
            color: "#1A1A2E",
            lineHeight: 1.1,
            marginBottom: "0.5rem",
          }}
        >
          Assemble the Blocks
        </h2>
      </div>

      {/* Instruction */}
      <p
        ref={instructionRef}
        style={{
          fontSize: "1rem",
          color: "#666",
          fontWeight: 500,
          textAlign: "center",
          maxWidth: "300px",
          marginBottom: "2rem",
          lineHeight: 1.5,
        }}
      >
        Tap each block to lock it into your mission file.
      </p>

      {/* Progress bar */}
      <div
        style={{
          width: "100%",
          maxWidth: "360px",
          height: "10px",
          background: "#e8e8e8",
          borderRadius: "999px",
          marginBottom: "2rem",
          overflow: "hidden",
          boxShadow: "inset 0 2px 4px rgba(0,0,0,0.1)",
        }}
      >
        <div
          ref={progressRef}
          style={{
            width: "0%",
            height: "100%",
            borderRadius: "999px",
            background: "linear-gradient(90deg, #FFD700, #00A650)",
            boxShadow: "0 0 8px rgba(0,166,80,0.5)",
          }}
        />
      </div>

      {/* Block grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "16px",
          width: "100%",
          maxWidth: "360px",
        }}
      >
        {BLOCKS.map((block, i) => {
          const isSnapped = snapped.has(block.id);
          return (
            <button
              key={block.id}
              ref={(el) => { blockRefs.current[i] = el; }}
              onClick={() => handleBlockTap(block.id)}
              disabled={isSnapped}
              style={{
                background: isSnapped
                  ? `linear-gradient(180deg, ${block.color} 0%, ${darken(block.color, 0.1)} 100%)`
                  : "linear-gradient(180deg, #f0f0f0 0%, #e0e0e0 100%)",
                color: isSnapped ? "#fff" : "#aaa",
                border: isSnapped ? `3px solid ${block.color}` : "3px solid #d0d0d0",
                borderRadius: "20px",
                padding: "24px 12px",
                cursor: isSnapped ? "default" : "pointer",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "10px",
                fontSize: "1rem",
                fontWeight: 800,
                boxShadow: isSnapped
                  ? `0 6px 0 ${block.shadowColor}, 0 8px 20px rgba(0,0,0,0.15)`
                  : "0 4px 0 #bbb, 0 6px 12px rgba(0,0,0,0.08)",
                transition: "background 0.3s, color 0.3s, border-color 0.3s",
                touchAction: "manipulation",
                WebkitTapHighlightColor: "transparent",
                position: "relative",
                overflow: "visible",
              }}
            >
              {/* Stud on top */}
              <div
                style={{
                  position: "absolute",
                  top: -10,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 24,
                  height: 24,
                  borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%",
                  background: isSnapped ? block.color : "#d8d8d8",
                  boxShadow: isSnapped
                    ? `0 3px 0 ${block.shadowColor}`
                    : "0 3px 0 #aaa",
                  border: isSnapped ? `2px solid ${darken(block.color, 0.15)}` : "2px solid #c0c0c0",
                  transition: "background 0.3s",
                }}
              />

              <span style={{ fontSize: "2rem", lineHeight: 1 }}>{block.icon}</span>
              <span style={{ fontSize: "0.85rem", letterSpacing: "0.05em", textTransform: "uppercase" }}>
                {block.label}
              </span>

              {isSnapped && (
                <span
                  style={{
                    position: "absolute",
                    top: 8,
                    right: 10,
                    fontSize: "0.75rem",
                    fontWeight: 900,
                    color: "#fff",
                    background: "rgba(255,255,255,0.25)",
                    borderRadius: "999px",
                    padding: "2px 8px",
                  }}
                >
                  ✓ LOCKED
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Completion overlay */}
      <div
        ref={completeRef}
        style={{
          position: "fixed",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "rgba(26,26,46,0.88)",
          backdropFilter: "blur(6px)",
          opacity: 0,
          scale: "0.9",
          zIndex: 50,
          pointerEvents: completed ? "auto" : "none",
        }}
      >
        <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>🔓</div>
        <p
          style={{
            color: "#FFD700",
            fontSize: "1.8rem",
            fontWeight: 900,
            letterSpacing: "0.05em",
            textAlign: "center",
          }}
        >
          Mission File Unlocked!
        </p>
        <p style={{ color: "#ccc", fontSize: "1rem", marginTop: "0.5rem" }}>
          Loading mission details...
        </p>
      </div>
    </div>
  );
}

function spawnParticles(anchor: HTMLElement, color: string) {
  const rect = anchor.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;

  for (let i = 0; i < 8; i++) {
    const p = document.createElement("div");
    p.style.cssText = `
      position: fixed;
      width: 10px;
      height: 10px;
      border-radius: 3px;
      background: ${color};
      left: ${cx}px;
      top: ${cy}px;
      pointer-events: none;
      z-index: 999;
      box-shadow: 0 2px 6px rgba(0,0,0,0.3);
    `;
    document.body.appendChild(p);

    const angle = (i / 8) * Math.PI * 2;
    const dist = 50 + Math.random() * 50;
    gsap.to(p, {
      x: Math.cos(angle) * dist,
      y: Math.sin(angle) * dist - 30,
      opacity: 0,
      scale: 0.2,
      rotation: Math.random() * 360,
      duration: 0.7 + Math.random() * 0.3,
      ease: "power2.out",
      onComplete: () => p.remove(),
    });
  }
}

function darken(hex: string, amount: number): string {
  const num = parseInt(hex.replace("#", ""), 16);
  const r = Math.max(0, (num >> 16) - Math.round(255 * amount));
  const g = Math.max(0, ((num >> 8) & 0xff) - Math.round(255 * amount));
  const b = Math.max(0, (num & 0xff) - Math.round(255 * amount));
  return `rgb(${r},${g},${b})`;
}
