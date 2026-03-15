import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { eventDetails } from "../data/eventDetails";

type Props = {
    onFinish: () => void;
};

type CardDef = {
    icon: string;
    label: string;
    value: string;
    sub?: string;
    color: string;
    shadowColor: string;
    accentColor: string;
};

const CARDS: CardDef[] = [
    {
        icon: "📍",
        label: "Mission Location",
        value: eventDetails.location,
        sub: eventDetails.locationDetail,
        color: "#E3000B",
        shadowColor: "#9b0007",
        accentColor: "#fff0f0",
    },
    {
        icon: "📅",
        label: "Mission Date",
        value: eventDetails.date,
        color: "#006CB7",
        shadowColor: "#004a80",
        accentColor: "#f0f6ff",
    },
    {
        icon: "⏰",
        label: "Drop Off Time",
        value: eventDetails.time,
        sub: "At Lego Land entrance!",
        color: "#00A650",
        shadowColor: "#007036",
        accentColor: "#f0fff6",
    },
    {
        icon: "🍕",
        label: "After-Mission Dinner",
        value: eventDetails.dinner,
        sub: eventDetails.dinnerNote,
        color: "#9B59B6",
        shadowColor: "#6c3483",
        accentColor: "#f8f0ff",
    },
];

export default function MissionDetailsCard({ onFinish }: Props) {
    const containerRef = useRef<HTMLDivElement>(null);
    const headerRef = useRef<HTMLDivElement>(null);
    const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
    const btnRef = useRef<HTMLButtonElement>(null);
    const stampRef = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

            // Header drops in
            tl.from(headerRef.current, {
                y: -40,
                opacity: 0,
                duration: 0.6,
                ease: "back.out(1.4)",
            });

            // Cards stagger up
            tl.from(
                cardsRef.current,
                {
                    y: 70,
                    opacity: 0,
                    scale: 0.88,
                    stagger: 0.14,
                    duration: 0.65,
                    ease: "back.out(1.7)",
                },
                "-=0.2",
            );

            // Stamp slaps in
            tl.from(
                stampRef.current,
                {
                    scale: 2.5,
                    opacity: 0,
                    rotation: -20,
                    duration: 0.35,
                    ease: "power4.out",
                },
                "-=0.1",
            );

            // Button
            tl.from(btnRef.current, { y: 30, opacity: 0, duration: 0.5, ease: "back.out(2)" }, "-=0.1");

            // Button pulse loop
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

    const handleFinish = () => {
        gsap.to(containerRef.current, {
            opacity: 0,
            y: -40,
            duration: 0.45,
            ease: "power3.in",
            onComplete: onFinish,
        });
    };

    return (
        <div
            ref={containerRef}
            className="relative flex flex-col items-center min-h-screen px-5 py-10"
            style={{ zIndex: 10 }}>
            {/* Header */}
            <div ref={headerRef} className="text-center mb-6 w-full max-w-sm">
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
                        marginBottom: "14px",
                    }}>
                    AGENT TASK // STEP 02
                </span>
                <h2
                    style={{
                        fontSize: "clamp(1.7rem, 5.5vw, 2.4rem)",
                        fontWeight: 900,
                        color: "#1A1A2E",
                        lineHeight: 1.1,
                        marginBottom: "0.4rem",
                    }}>
                    Your Mission Dossier
                </h2>
                <p style={{ color: "#777", fontSize: "0.95rem", fontWeight: 500 }}>Memorise these details, Agent.</p>
            </div>

            {/* Cards */}
            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "14px",
                    width: "100%",
                    maxWidth: "380px",
                    marginBottom: "20px",
                }}>
                {CARDS.map((card, i) => (
                    <div
                        key={i}
                        ref={(el) => {
                            cardsRef.current[i] = el;
                        }}
                        style={{
                            background: card.accentColor,
                            borderRadius: "20px",
                            border: `3px solid ${card.color}`,
                            boxShadow: `0 6px 0 ${card.shadowColor}, 0 10px 24px rgba(0,0,0,0.10)`,
                            padding: "18px 20px",
                            display: "flex",
                            alignItems: "flex-start",
                            gap: "16px",
                            position: "relative",
                            overflow: "hidden",
                        }}>
                        {/* Color bar accent */}
                        <div
                            style={{
                                position: "absolute",
                                left: 0,
                                top: 0,
                                bottom: 0,
                                width: "6px",
                                background: card.color,
                                borderRadius: "20px 0 0 20px",
                            }}
                        />

                        {/* Icon badge */}
                        <div
                            style={{
                                width: 52,
                                height: 52,
                                borderRadius: "14px",
                                background: card.color,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: "1.6rem",
                                flexShrink: 0,
                                boxShadow: `0 4px 0 ${card.shadowColor}`,
                                marginLeft: "8px",
                            }}>
                            {card.icon}
                        </div>

                        {/* Text */}
                        <div style={{ flex: 1 }}>
                            <p
                                style={{
                                    fontSize: "0.72rem",
                                    fontWeight: 800,
                                    color: card.color,
                                    letterSpacing: "0.1em",
                                    textTransform: "uppercase",
                                    marginBottom: "4px",
                                }}>
                                {card.label}
                            </p>
                            <p
                                style={{
                                    fontSize: "clamp(1rem, 4vw, 1.2rem)",
                                    fontWeight: 900,
                                    color: "#1A1A2E",
                                    lineHeight: 1.2,
                                    marginBottom: card.sub ? "4px" : 0,
                                }}>
                                {card.value}
                            </p>
                            {card.sub && (
                                <p
                                    style={{
                                        fontSize: "0.8rem",
                                        color: "#888",
                                        fontWeight: 500,
                                        lineHeight: 1.3,
                                    }}>
                                    {card.sub}
                                </p>
                            )}
                        </div>

                        {/* Stud decorations top-right */}
                        <div
                            style={{
                                position: "absolute",
                                top: 10,
                                right: 12,
                                display: "flex",
                                gap: "5px",
                            }}>
                            {[0, 1].map((s) => (
                                <div
                                    key={s}
                                    style={{
                                        width: 10,
                                        height: 10,
                                        borderRadius: "50%",
                                        background: card.color,
                                        opacity: 0.3,
                                        boxShadow: `0 2px 0 ${card.shadowColor}`,
                                    }}
                                />
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* Classified stamp */}
            <div
                ref={stampRef}
                style={{
                    display: "inline-block",
                    border: "4px solid #00A650",
                    borderRadius: "12px",
                    padding: "8px 20px",
                    color: "#00A650",
                    fontFamily: "monospace",
                    fontWeight: 900,
                    fontSize: "1.1rem",
                    letterSpacing: "0.18em",
                    transform: "rotate(-3deg)",
                    boxShadow: "0 0 20px rgba(0,166,80,0.25)",
                    marginBottom: "28px",
                    opacity: 0.85,
                }}>
                CONFIRMED ✓
            </div>

            {/* CTA */}
            <button
                ref={btnRef}
                onClick={handleFinish}
                style={{
                    background: "linear-gradient(180deg, #E3000B 0%, #c40009 100%)",
                    color: "#fff",
                    fontSize: "1.15rem",
                    fontWeight: 900,
                    letterSpacing: "0.04em",
                    padding: "18px 44px",
                    borderRadius: "20px",
                    border: "none",
                    boxShadow: "0 7px 0 #7a0005, 0 12px 28px rgba(227,0,11,0.35)",
                    cursor: "pointer",
                    textTransform: "uppercase",
                    touchAction: "manipulation",
                    WebkitTapHighlightColor: "transparent",
                }}>
                Mission Accepted! 🎉
            </button>
        </div>
    );
}
