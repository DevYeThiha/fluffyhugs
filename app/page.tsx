"use client";

import FloatingSection from "@/components/FloatingSection";
import GroupSection from "@/components/GroupSection";
import LoadingScreen from "@/components/LoadingScreen";

import { useState } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";
import GirlComp from "@/components/GirlComp";

const SECTIONS = ["group", "floating", "waking"] as const;
type SectionId = (typeof SECTIONS)[number];

export default function Home() {
  const [activeSection, setActiveSection] = useState<SectionId>("group");
  const [overallProgress, setOverallProgress] = useState(0);

  // Track scroll of the main container (not the whole window)
  const { scrollYProgress } = useScroll();

  console.log({scrollYProgress})

  // Map scrollYProgress (0 → 1) to which section is active
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setOverallProgress(latest);

    const sectionCount = SECTIONS.length;

    // Which chunk of the scroll are we in?
    const idx = Math.min(
      sectionCount - 1,
      Math.max(0, Math.floor(latest * sectionCount))
    );

    setActiveSection(SECTIONS[idx]);
  });
  return (
    <main className="w-screen flex-y h-max min-h-screen">
      <LoadingScreen />
      <GirlComp
      scrollYProgress={scrollYProgress}
        activeSection={activeSection}
        overallProgress={overallProgress}
      />
      <GroupSection />
      <FloatingSection />
      <GroupSection />
    </main>
  );
}
