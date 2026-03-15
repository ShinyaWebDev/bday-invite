import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { eventDetails } from "../data/eventDetails";
import LocationCard from "./LocationCard";
import legoLeon from "../assets/legoLeon.png";

const CONFETTI_COLORS = ["#E3000B", "#FFD700", "#006CB7", "#00A650", "#9B59B6", "#FF6B35"];
const CONFETTI_COUNT = 60;

type Particle = {
    el: HTMLDivElement;
    x: number;
    vy: number;
    vx: number;
    rotation: number;
    rotSpeed: number;
    color: string;
};

export default function CelebrationScene() {
    const containerRef = useRef<HTMLDivElement>(null);
    const burstRef = useRef<HTMLDivElement>(null);
    const messageRef = useRef<HTMLDivElement>(null);
    const signoffRef = useRef<HTMLDivElement>(null);
    const nameRef = useRef<HTMLSpanElement>(null);
    const studRowRef = useRef<HTMLDivElement>(null);
    const directionsRef = useRef<HTMLDivElement>(null);
    const leonRef = useRef<HTMLImageElement>(null);
    const particlesRef = useRef<Particle[]>([]);
    const rafRef = useRef<number>(0);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

            // Burst ring expands
            tl.fromTo(
                burstRef.current,
                { scale: 0, opacity: 1 },
                { scale: 4, opacity: 0, duration: 0.8, ease: "power2.out" },
            );

            // Leon image pops in right after burst
            tl.from(leonRef.current, { y: 60, opacity: 0, scale: 0.85, duration: 0.7, ease: "back.out(1.8)" }, "-=0.3");

            // Name pops in
            tl.from(
                nameRef.current,
                {
                    scale: 0.3,
                    opacity: 0,
                    rotation: -15,
                    duration: 0.7,
                    ease: "back.out(2.5)",
                },
                "-=0.4",
            );

            // Message block stagger
            const msgLines = messageRef.current?.querySelectorAll(".msg-line");
            if (msgLines) {
                tl.from(
                    msgLines,
                    {
                        y: 40,
                        opacity: 0,
                        stagger: 0.15,
                        duration: 0.55,
                        ease: "back.out(1.6)",
                    },
                    "-=0.2",
                );
            }

            // Signoff
            tl.from(
                signoffRef.current,
                { y: 30, opacity: 0, scale: 0.85, duration: 0.55, ease: "back.out(2)" },
                "-=0.1",
            );

            // Stud row
            const studs = studRowRef.current?.querySelectorAll(".stud");
            if (studs) {
                tl.from(
                    studs,
                    {
                        scale: 0,
                        opacity: 0,
                        stagger: 0.07,
                        duration: 0.4,
                        ease: "back.out(3)",
                    },
                    "-=0.2",
                );
            }

            // Directions block slides up
            tl.from(directionsRef.current, { y: 50, opacity: 0, duration: 0.6, ease: "back.out(1.5)" }, "-=0.1");

            // Ongoing name float
            tl.to(nameRef.current, {
                y: -10,
                duration: 1.6,
                ease: "sine.inOut",
                yoyo: true,
                repeat: -1,
            });
        }, containerRef);

        // Launch confetti
        launchConfetti();

        return () => {
            ctx.revert();
            cancelAnimationFrame(rafRef.current);
            particlesRef.current.forEach((p) => p.el.remove());
            particlesRef.current = [];
        };
    }, []);

    function launchConfetti() {
        if (!containerRef.current) return;

        const particles: Particle[] = [];
        const W = window.innerWidth;

        for (let i = 0; i < CONFETTI_COUNT; i++) {
            const el = document.createElement("div");
            const color = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
            const size = 8 + Math.random() * 10;
            const isRect = Math.random() > 0.5;

            el.style.cssText = `
        position: fixed;
        width: ${isRect ? size * 1.6 : size}px;
        height: ${size}px;
        background: ${color};
        border-radius: ${isRect ? "3px" : "50%"};
        left: ${W / 2}px;
        top: 40%;
        pointer-events: none;
        z-index: 100;
        box-shadow: 0 2px 6px rgba(0,0,0,0.2);
      `;
            document.body.appendChild(el);

            const angle = Math.random() * Math.PI * 2;
            const speed = 4 + Math.random() * 8;
            particles.push({
                el,
                x: W / 2,
                vy: -Math.abs(Math.sin(angle) * speed) - 2,
                vx: Math.cos(angle) * speed,
                rotation: Math.random() * 360,
                rotSpeed: (Math.random() - 0.5) * 12,
                color,
            });
        }

        particlesRef.current = particles;

        let lastTime = performance.now();

        function tick(now: number) {
            const dt = Math.min((now - lastTime) / 16, 3);
            lastTime = now;

            let alive = false;
            particles.forEach((p) => {
                if (!p.el.isConnected) return;
                p.vy += 0.35 * dt; // gravity
                p.vx *= 0.995;
                p.x += p.vx * dt;
                const currentY = parseFloat(p.el.style.top || "0") + p.vy * dt;
                p.rotation += p.rotSpeed * dt;

                if (currentY > window.innerHeight + 40) {
                    p.el.remove();
                    return;
                }

                alive = true;
                p.el.style.left = `${p.x}px`;
                p.el.style.top = `${currentY}px`;
                p.el.style.transform = `rotate(${p.rotation}deg)`;

                // Fade out near bottom
                const progress = currentY / window.innerHeight;
                p.el.style.opacity = String(Math.max(0, 1 - Math.max(0, progress - 0.7) * 3.3));
            });

            if (alive) {
                rafRef.current = requestAnimationFrame(tick);
            }
        }

        rafRef.current = requestAnimationFrame(tick);
    }

    return (
        <div
            ref={containerRef}
            className="relative flex flex-col items-center justify-center min-h-screen px-6 py-12 text-center"
            style={{ zIndex: 10 }}>
            {/* Burst ring */}
            <div
                ref={burstRef}
                style={{
                    position: "absolute",
                    width: 120,
                    height: 120,
                    borderRadius: "50%",
                    border: "6px solid #FFD700",
                    top: "40%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    pointerEvents: "none",
                }}
            />

            {/* Hero name */}
            <div style={{ marginBottom: "1.5rem" }}>
                <p
                    style={{
                        fontSize: "0.85rem",
                        fontWeight: 700,
                        color: "#999",
                        letterSpacing: "0.15em",
                        textTransform: "uppercase",
                        marginBottom: "8px",
                    }}>
                    Happy Birthday
                </p>
                <span
                    ref={nameRef}
                    style={{
                        display: "inline-block",
                        fontSize: "clamp(3rem, 14vw, 5.5rem)",
                        fontWeight: 900,
                        color: "#FFD700",
                        WebkitTextStroke: "3px #1A1A2E",
                        textShadow: "0 6px 0 #b8860b, 0 12px 30px rgba(255,215,0,0.4)",
                        lineHeight: 1,
                    }}>
                    {eventDetails.heroName}!
                </span>
            </div>

            {/* Leon image */}
            <img
                ref={leonRef}
                src={legoLeon}
                alt="LEGO Leon at Legoland"
                style={{
                    // marginTop: "2.5rem",
                    marginBottom: "2rem",
                    width: "min(320px, 85vw)",
                    borderRadius: "24px",
                    boxShadow: "0 12px 0 #1A1A2E, 0 20px 50px rgba(0,0,0,0.2)",
                    border: "4px solid #1A1A2E",
                    display: "block",
                }}
            />

            {/* Message block */}
            <div
                ref={messageRef}
                style={{
                    background: "#fff",
                    borderRadius: "24px",
                    border: "3px solid #1A1A2E",
                    boxShadow: "0 8px 0 #1A1A2E, 0 14px 40px rgba(0,0,0,0.12)",
                    padding: "24px 28px",
                    maxWidth: "360px",
                    width: "100%",
                    marginBottom: "2rem",
                    position: "relative",
                }}>
                {/* Corner studs */}
                {[
                    { top: -8, left: 16 },
                    { top: -8, right: 16 },
                ].map((pos, i) => (
                    <div
                        key={i}
                        style={{
                            position: "absolute",
                            width: 16,
                            height: 16,
                            borderRadius: "50%",
                            background: i === 0 ? "#E3000B" : "#006CB7",
                            boxShadow: `0 3px 0 ${i === 0 ? "#9b0007" : "#004a80"}`,
                            ...pos,
                        }}
                    />
                ))}

                <p
                    className="msg-line"
                    style={{
                        fontSize: "clamp(1.1rem, 4vw, 1.35rem)",
                        fontWeight: 900,
                        color: "#1A1A2E",
                        lineHeight: 1.3,
                        marginBottom: "12px",
                    }}>
                    Your mission is complete, Agent!
                </p>
                <p
                    className="msg-line"
                    style={{
                        fontSize: "0.95rem",
                        color: "#555",
                        fontWeight: 500,
                        lineHeight: 1.55,
                        marginBottom: "12px",
                    }}>
                    Save the date, rally your squad, and get ready for the most epic birthday mission ever assembled.
                </p>
                <p
                    className="msg-line"
                    style={{
                        fontSize: "0.9rem",
                        color: "#888",
                        fontWeight: 500,
                        fontStyle: "italic",
                    }}>
                    {eventDetails.date} • {eventDetails.time}
                </p>
            </div>
            {/* Section label */}
            <p
                style={{
                    fontSize: "0.7rem",
                    fontWeight: 800,
                    color: "#999",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    marginBottom: "10px",
                    textAlign: "left",
                }}>
                Mission HQ
            </p>

            {/* Location card (no button) */}
            <LocationCard />

            {/* Sign-off badge */}
            <div
                ref={signoffRef}
                style={{
                    background: "linear-gradient(180deg, #FFD700 0%, #FFC200 100%)",
                    color: "#1A1A2E",
                    fontSize: "1.15rem",
                    fontWeight: 900,
                    padding: "16px 36px",
                    borderRadius: "20px",
                    boxShadow: "0 7px 0 #b8860b, 0 12px 28px rgba(255,215,0,0.35)",
                    marginBottom: "2rem",
                    letterSpacing: "0.02em",
                }}>
                {eventDetails.signoff}
            </div>

            {/* Decorative stud row */}
            <div ref={studRowRef} style={{ display: "flex", gap: "10px", marginBottom: "2rem" }}>
                {CONFETTI_COLORS.map((c, i) => (
                    <div
                        key={i}
                        className="stud"
                        style={{
                            width: 16,
                            height: 16,
                            borderRadius: "50%",
                            background: c,
                            boxShadow: `0 4px 0 ${darken(c, 0.3)}`,
                        }}
                    />
                ))}
            </div>

            {/* Directions block */}
            <div
                ref={directionsRef}
                style={{
                    width: "100%",
                    maxWidth: "380px",
                }}>
                {/* Full-width Get Directions CTA */}
                {/* <DirectionsButton /> */}
            </div>
        </div>
    );
}

function DirectionsButton() {
    const btnRef = useRef<HTMLAnchorElement>(null);

    const handleTap = () => {
        gsap.timeline()
            .to(btnRef.current, { scale: 0.94, duration: 0.1, ease: "power2.in" })
            .to(btnRef.current, { scale: 1, duration: 0.5, ease: "elastic.out(1, 0.45)" });
    };

    return (
        <a
            ref={btnRef}
            href={eventDetails.locationMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleTap}
            style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "12px",
                marginTop: "12px",
                width: "100%",
                padding: "18px 24px",
                background: "linear-gradient(180deg, #FFD700 0%, #FFC200 100%)",
                color: "#1A1A2E",
                borderRadius: "20px",
                border: "none",
                boxShadow: "0 7px 0 #b8860b, 0 12px 28px rgba(255,215,0,0.35)",
                fontSize: "1.1rem",
                fontWeight: 900,
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                textDecoration: "none",
                cursor: "pointer",
                touchAction: "manipulation",
                WebkitTapHighlightColor: "transparent",
            }}>
            <span style={{ fontSize: "1.4rem", lineHeight: 1 }}>🗺️</span>
            <span>Get Directions</span>
            <span
                style={{
                    marginLeft: "auto",
                    background: "rgba(0,0,0,0.12)",
                    borderRadius: "10px",
                    padding: "3px 10px",
                    fontSize: "0.72rem",
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                }}>
                OPEN MAPS →
            </span>
        </a>
    );
}

function darken(hex: string, amount: number): string {
    const num = parseInt(hex.replace("#", ""), 16);
    const r = Math.max(0, (num >> 16) - Math.round(255 * amount));
    const g = Math.max(0, ((num >> 8) & 0xff) - Math.round(255 * amount));
    const b = Math.max(0, (num & 0xff) - Math.round(255 * amount));
    return `rgb(${r},${g},${b})`;
}
