"use client";
import RadialImg from "@/components/RadialImg";
import { useState } from "react";

export default function Home() {
  const [activeIndex, setActiveIndex] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <RadialImg
        activeIndex={activeIndex}
        setActiveIndex={setActiveIndex}
        isTransitioning={isTransitioning}
        setIsTransitioning={setIsTransitioning}
      ></RadialImg>
    </div>
  );
}
