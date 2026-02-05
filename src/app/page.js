"use client";
import RadialImg from "@/components/RadialImg";
import Image from "next/image";
// import images from "../constants/constants";
import { useState } from "react";

export default function Home() {
  const [activeIndex, setActiveIndex] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="">
        <RadialImg
          activeIndex={activeIndex}
          setActiveIndex={setActiveIndex}
          isTransitioning={isTransitioning}
          setIsTransitioning={setIsTransitioning}
        ></RadialImg>
      </main>
    </div>
  );
}
