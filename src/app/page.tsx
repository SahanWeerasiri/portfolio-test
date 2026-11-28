"use client";

import React, { useState } from "react";
import { GameProvider } from "@/context/GameContext";
import HUD from "@/components/HUD";
import HeroSection from "@/components/HeroSection";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import ArcadeSection from "@/components/ArcadeSection";
import TimelineSection from "@/components/TimelineSection";
import GuestbookSection from "@/components/GuestbookSection";
import Footer from "@/components/Footer";
import GlobalHUDModals from "@/components/GlobalHUDModals";

function PortfolioApp() {
  const [questLogOpen, setQuestLogOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 font-sans selection:bg-amber-400 selection:text-slate-950 relative">
      <HUD onOpenQuestLog={() => setQuestLogOpen(true)} />

      <main className="flex-1 space-y-4">
        <HeroSection />
        <ProjectsSection />
        <SkillsSection />
        <ArcadeSection />
        <TimelineSection />
        <GuestbookSection />
      </main>

      <Footer />

      <GlobalHUDModals
        questLogOpen={questLogOpen}
        onCloseQuestLog={() => setQuestLogOpen(false)}
      />
    </div>
  );
}

export default function Home() {
  return (
    <GameProvider>
      <PortfolioApp />
    </GameProvider>
  );
}
