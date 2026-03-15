import { useRef } from "react";
import { eventDetails } from "../data/eventDetails";

// Grid cell types for the fake map illustration
type CellType = "road-h" | "road-v" | "block" | "park" | "water" | "empty";

const MAP_GRID: CellType[][] = [
    ["block", "road-h", "block", "road-h", "park", "block"],
    ["road-v", "empty", "road-v", "empty", "road-v", "empty"],
    ["block", "road-h", "block", "road-h", "block", "road-h"],
    ["road-v", "empty", "road-v", "empty", "road-v", "empty"],
    ["park", "road-h", "block", "road-h", "water", "block"],
    ["road-v", "empty", "road-v", "empty", "road-v", "empty"],
];

const CELL_COLORS: Record<CellType, string> = {
    "road-h": "#e8e0d4",
    "road-v": "#e8e0d4",
    block: "#d4cec7",
    park: "#c8e6c9",
    water: "#b3d9f5",
    empty: "#ede8e1",
};

// Pin position in the grid (col%, row%)
const PIN_X = 52;
const PIN_Y = 38;

export default function LocationCard() {
    return (
        <div
            style={{
                borderRadius: "20px",
                border: "3px solid #E3000B",
                boxShadow: "0 6px 0 #9b0007, 0 10px 24px rgba(0,0,0,0.12)",
                overflow: "hidden",
                background: "#fff0f0",
                position: "relative",
                marginBottom: "2rem",
            }}>
            {/* Left accent bar */}
            <div
                style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: "6px",
                    background: "#E3000B",
                    zIndex: 2,
                }}
            />

            {/* Map illustration */}
            <div
                style={{
                    position: "relative",
                    width: "100%",
                    height: 148,
                    overflow: "hidden",
                    background: "#ede8e1",
                }}
                aria-hidden="true">
                {/* Grid cells */}
                {MAP_GRID.map((row, ri) =>
                    row.map((cell, ci) => (
                        <div
                            key={`${ri}-${ci}`}
                            style={{
                                position: "absolute",
                                left: `${(ci / MAP_GRID[0].length) * 100}%`,
                                top: `${(ri / MAP_GRID.length) * 100}%`,
                                width: `${(1 / MAP_GRID[0].length) * 100}%`,
                                height: `${(1 / MAP_GRID.length) * 100}%`,
                                background: CELL_COLORS[cell],
                                borderRadius: cell === "block" ? "4px" : cell === "park" ? "6px" : 0,
                            }}
                        />
                    )),
                )}

                {/* Road lane markings */}
                {[1, 3].map((col) => (
                    <div
                        key={`lane-v-${col}`}
                        style={{
                            position: "absolute",
                            left: `${((col + 0.5) / MAP_GRID[0].length) * 100}%`,
                            top: 0,
                            bottom: 0,
                            width: 2,
                            background: "rgba(255,255,255,0.55)",
                            transform: "translateX(-50%)",
                        }}
                    />
                ))}
                {[1, 3, 5].map((row) => (
                    <div
                        key={`lane-h-${row}`}
                        style={{
                            position: "absolute",
                            top: `${((row + 0.5) / MAP_GRID.length) * 100}%`,
                            left: 0,
                            right: 0,
                            height: 2,
                            background: "rgba(255,255,255,0.55)",
                            transform: "translateY(-50%)",
                        }}
                    />
                ))}

                {/* Park label */}
                <div
                    style={{
                        position: "absolute",
                        left: `${(4 / MAP_GRID[0].length) * 100 + 1}%`,
                        top: `${(4 / MAP_GRID.length) * 100 + 2}%`,
                        fontSize: "0.45rem",
                        fontWeight: 700,
                        color: "#2e7d32",
                        letterSpacing: "0.04em",
                        pointerEvents: "none",
                    }}>
                    PARK
                </div>

                {/* Map pin SVG */}
                <div
                    style={{
                        position: "absolute",
                        left: `${PIN_X}%`,
                        top: `${PIN_Y}%`,
                        transform: "translate(-50%, -100%)",
                        filter: "drop-shadow(0 4px 8px rgba(227,0,11,0.5))",
                        zIndex: 10,
                    }}>
                    <svg width="32" height="40" viewBox="0 0 32 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M16 0C7.163 0 0 7.163 0 16c0 10.627 14.4 23.2 15.04 23.76a1.333 1.333 0 001.92 0C17.6 39.2 32 26.627 32 16 32 7.163 24.837 0 16 0z"
                            fill="#E3000B"
                        />
                        <circle cx="16" cy="16" r="7" fill="white" />
                        {/* Mini LEGO stud inside pin */}
                        <circle cx="16" cy="16" r="3.5" fill="#E3000B" />
                        <ellipse cx="16" cy="14.5" rx="3.5" ry="1.4" fill="#ff4444" />
                    </svg>
                </div>

                {/* Pulse ring around pin */}
                <div
                    style={{
                        position: "absolute",
                        left: `${PIN_X}%`,
                        top: `${PIN_Y}%`,
                        transform: "translate(-50%, -50%)",
                        width: 36,
                        height: 36,
                        borderRadius: "50%",
                        border: "3px solid rgba(227,0,11,0.35)",
                        animation: "mapPulse 1.8s ease-out infinite",
                        zIndex: 9,
                    }}
                />

                {/* Subtle map overlay vignette */}
                <div
                    style={{
                        position: "absolute",
                        inset: 0,
                        background: "linear-gradient(to bottom, transparent 60%, rgba(255,240,240,0.6) 100%)",
                        pointerEvents: "none",
                    }}
                />
            </div>

            {/* Info row */}
            <div
                style={{
                    padding: "14px 20px 16px 20px",
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                    marginLeft: "6px", // offset for the left bar
                }}>
                {/* Icon */}
                <div
                    style={{
                        width: 48,
                        height: 48,
                        borderRadius: "14px",
                        background: "#E3000B",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "1.5rem",
                        flexShrink: 0,
                        boxShadow: "0 4px 0 #9b0007",
                    }}>
                    📍
                </div>

                {/* Text */}
                <div style={{ flex: 1, minWidth: 0 }}>
                    <p
                        style={{
                            fontSize: "0.7rem",
                            fontWeight: 800,
                            color: "#E3000B",
                            letterSpacing: "0.1em",
                            textTransform: "uppercase",
                            marginBottom: "3px",
                        }}>
                        Mission Location
                    </p>
                    <p
                        style={{
                            fontSize: "1rem",
                            fontWeight: 900,
                            color: "#1A1A2E",
                            lineHeight: 1.2,
                            marginBottom: "2px",
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                        }}>
                        {eventDetails.location}
                    </p>
                    <p style={{ fontSize: "0.75rem", color: "#888", fontWeight: 500 }}>{eventDetails.locationDetail}</p>
                </div>
            </div>
            {/* Full-width Get Directions CTA */}
            <DirectionsButton />

            {/* Pulse animation keyframes injected inline */}
            <style>{`
        @keyframes mapPulse {
          0%   { transform: translate(-50%, -50%) scale(1);   opacity: 0.8; }
          100% { transform: translate(-50%, -50%) scale(2.8); opacity: 0; }
        }
      `}</style>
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
                // alignItems: "center",
                justifyContent: "center",
                // gap: "12px",
                // marginTop: "12px",
                width: "100%",
                padding: "18px 24px",
                // background: "linear-gradient(180deg, #FFD700 0%, #FFC200 100%)",
                color: "#1A1A2E",
                borderRadius: "20px",
                border: "none",
                // boxShadow: "0 7px 0 #b8860b, 0 12px 28px rgba(255,215,0,0.35)",
                fontSize: "1.1rem",
                fontWeight: 900,
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                textDecoration: "none",
                cursor: "pointer",
                touchAction: "manipulation",
                WebkitTapHighlightColor: "transparent",
            }}>
            {/* <span style={{ fontSize: "1.4rem", lineHeight: 1 }}>🗺️</span>
            <span>Get Directions</span> */}
            <span
                style={{
                    marginLeft: "auto",
                    background: "linear-gradient(180deg, #FFD700 0%, #FFC200 100%)",
                    borderRadius: "10px",
                    padding: "18px 24px",
                    fontSize: "0.72rem",
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                }}>
                OPEN MAPS →
            </span>
        </a>
    );
}
