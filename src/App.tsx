import { useState } from "react";
import FloatingBlocksBackground from "./components/FloatingBlocksBackground";
import HeroMissionIntro from "./components/HeroMissionIntro";
import BuildInteraction from "./components/BuildInteraction";
import MissionDetailsCard from "./components/MissionDetailsCard";
import CelebrationScene from "./components/CelebrationScene";

type Step = "hero" | "build" | "details" | "celebration";

export default function App() {
  const [step, setStep] = useState<Step>("hero");

  return (
    <div
      style={{
        minHeight: "100svh",
        background: "linear-gradient(160deg, #FFF8F0 0%, #FFF3E8 40%, #F0F8FF 100%)",
        fontFamily: "'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
        overflowX: "hidden",
        position: "relative",
      }}
    >
      {/* Persistent decorative background — never unmounts */}
      <FloatingBlocksBackground />

      {step === "hero" && (
        <HeroMissionIntro onBegin={() => setStep("build")} />
      )}

      {step === "build" && (
        <BuildInteraction onComplete={() => setStep("details")} />
      )}

      {step === "details" && (
        <MissionDetailsCard onFinish={() => setStep("celebration")} />
      )}

      {step === "celebration" && (
        <CelebrationScene />
      )}
    </div>
  );
}
