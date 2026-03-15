import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { eventDetails } from "../data/eventDetails";

type Props = {
  onBegin: () => void;
};

export default function HeroMissionIntro({ onBegin }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const codeRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const agentRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const scanlineRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Scanline sweep across the screen
      tl.fromTo(
        scanlineRef.current,
        { scaleX: 0, opacity: 1 },
        { scaleX: 1, opacity: 0, duration: 0.9, ease: "power2.inOut" }
      );

      // Mission code badge drops in
      tl.from(codeRef.current, { y: -30, opacity: 0, duration: 0.5 }, "-=0.2");

      // Agent greeting
      tl.from(agentRef.current, { y: 20, opacity: 0, duration: 0.5 }, "-=0.1");

      // Title words stagger
      const words = titleRef.current?.querySelectorAll(".word");
      if (words) {
        tl.from(
          words,
          {
            y: 60,
            opacity: 0,
            rotationX: -40,
            stagger: 0.08,
            duration: 0.7,
            ease: "back.out(1.5)",
          },
          "-=0.1"
        );
      }

      // Subtitle
      tl.from(subtitleRef.current, { y: 20, opacity: 0, duration: 0.5 }, "-=0.2");

      // Button pops in then pulses
      tl.from(
        btnRef.current,
        { scale: 0.5, opacity: 0, duration: 0.6, ease: "back.out(2)" },
        "-=0.1"
      );

      // Ongoing button pulse
      tl.to(btnRef.current, {
        scale: 1.04,
        duration: 1.1,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Split title into word spans
  const titleWords = eventDetails.title.split(" ");

  const handleBegin = () => {
    const tl = gsap.timeline({
      onComplete: onBegin,
    });
    tl.to(btnRef.current, {
      scale: 0.92,
      duration: 0.12,
      ease: "power2.in",
    });
    tl.to(containerRef.current, {
      opacity: 0,
      y: -30,
      duration: 0.45,
      ease: "power3.in",
    });
  };

  return (
    <div
      ref={containerRef}
      className="relative flex flex-col items-center justify-center min-h-screen px-6 py-12 text-center"
      style={{ zIndex: 10 }}
    >
      {/* Scanline sweep overlay */}
      <div
        ref={scanlineRef}
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(90deg, transparent 0%, rgba(255,215,0,0.18) 50%, transparent 100%)",
          transformOrigin: "left center",
          pointerEvents: "none",
          zIndex: 20,
        }}
      />

      {/* Mission code badge */}
      <div ref={codeRef} className="mb-6">
        <span
          style={{
            display: "inline-block",
            background: "#1A1A2E",
            color: "#FFD700",
            fontFamily: "monospace",
            fontSize: "0.7rem",
            fontWeight: 700,
            letterSpacing: "0.25em",
            padding: "6px 18px",
            borderRadius: "999px",
            border: "2px solid #FFD700",
            boxShadow: "0 0 18px rgba(255,215,0,0.35)",
          }}
        >
          {eventDetails.missionCode}
        </span>
      </div>

      {/* Agent greeting */}
      <div ref={agentRef} className="mb-3">
        <span
          style={{
            display: "inline-block",
            background: "#E3000B",
            color: "#fff",
            fontSize: "1rem",
            fontWeight: 800,
            letterSpacing: "0.05em",
            padding: "5px 20px",
            borderRadius: "12px",
            boxShadow: "0 4px 0 #9b0007",
            textTransform: "uppercase",
          }}
        >
          {eventDetails.agentGreeting}
        </span>
      </div>

      {/* Hero title */}
      <h1
        ref={titleRef}
        style={{
          fontSize: "clamp(2.2rem, 8vw, 4.2rem)",
          fontWeight: 900,
          lineHeight: 1.1,
          color: "#1A1A2E",
          marginBottom: "1.25rem",
          perspective: "600px",
        }}
      >
        {titleWords.map((word, i) => (
          <span
            key={i}
            className="word"
            style={{
              display: "inline-block",
              marginRight: "0.22em",
              color: getWordColor(i),
              WebkitTextStroke: "2px rgba(0,0,0,0.12)",
              textShadow: "0 4px 0 rgba(0,0,0,0.12)",
            }}
          >
            {word}
          </span>
        ))}
      </h1>

      {/* Subtitle */}
      <p
        ref={subtitleRef}
        style={{
          fontSize: "clamp(1rem, 3.5vw, 1.3rem)",
          color: "#555",
          fontWeight: 500,
          maxWidth: "340px",
          lineHeight: 1.5,
          marginBottom: "2.5rem",
        }}
      >
        {eventDetails.subtitle}
      </p>

      {/* CTA Button */}
      <button
        ref={btnRef}
        onClick={handleBegin}
        style={{
          background: "linear-gradient(180deg, #FFD700 0%, #FFC200 100%)",
          color: "#1A1A2E",
          fontSize: "1.2rem",
          fontWeight: 900,
          letterSpacing: "0.04em",
          padding: "18px 48px",
          borderRadius: "20px",
          border: "none",
          boxShadow: "0 8px 0 #b8860b, 0 12px 30px rgba(255,215,0,0.35)",
          cursor: "pointer",
          textTransform: "uppercase",
          touchAction: "manipulation",
          WebkitTapHighlightColor: "transparent",
        }}
      >
        Begin Mission
      </button>

      {/* Decorative studs row */}
      <div style={{ display: "flex", gap: "10px", marginTop: "3rem", opacity: 0.35 }}>
        {["#E3000B", "#FFD700", "#006CB7", "#00A650", "#E3000B"].map((c, i) => (
          <div
            key={i}
            style={{
              width: 14,
              height: 14,
              borderRadius: "50%",
              background: c,
              boxShadow: `0 3px 0 ${darken(c, 0.3)}`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

function getWordColor(index: number): string {
  const colors = ["#E3000B", "#1A1A2E", "#006CB7", "#00A650", "#E3000B", "#1A1A2E"];
  return colors[index % colors.length];
}

function darken(hex: string, amount: number): string {
  const num = parseInt(hex.replace("#", ""), 16);
  const r = Math.max(0, (num >> 16) - Math.round(255 * amount));
  const g = Math.max(0, ((num >> 8) & 0xff) - Math.round(255 * amount));
  const b = Math.max(0, (num & 0xff) - Math.round(255 * amount));
  return `rgb(${r},${g},${b})`;
}
