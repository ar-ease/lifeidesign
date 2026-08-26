"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  HeroVideo,
  PlayTriangleIcon,
  type HeroVideoHandle,
} from "@/components/HeroVideo";
import { WaitlistForm } from "@/components/WaitlistForm";

type Step = "intro" | "waitlist";

export function HomeExperience() {
  const [step, setStep] = useState<Step>("intro");
  const videoRef = useRef<HeroVideoHandle>(null);

  function handleContinue() {
    videoRef.current?.playWithSound();
    setStep("waitlist");
  }

  return (
    <main
      className={`relative h-dvh w-full overflow-hidden bg-black ${
        step === "intro" ? "home-intro" : "home-waitlist"
      }`}
    >
      <HeroVideo ref={videoRef} showControls={step === "waitlist"} />

      <div
        className={`pointer-events-none absolute inset-0 ${
          step === "intro" ? "intro-glass-overlay" : "bg-black/25"
        }`}
      />

      <header className="animate-fade-up absolute top-0 left-0 z-20 p-6 sm:p-8">
        <a href="/" className="inline-block">
          <Image
            src="/up.png"
            alt="LIFE i DESIGN"
            width={220}
            height={48}
            priority
            className="h-8 w-auto sm:h-10"
          />
        </a>
      </header>

      {step === "intro" ? (
        <div className="intro-content absolute inset-0 z-10">
          <h1 className="intro-headline absolute top-[calc(50%-7.5rem)] left-1/2 w-full max-w-none -translate-x-1/2 px-6 text-center font-mono text-sm tracking-[0.08em] whitespace-nowrap uppercase sm:top-[calc(50%-8.5rem)] sm:text-xl md:text-2xl lg:text-3xl">
            design and gamify your life in a weekend.
          </h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <button
              type="button"
              onClick={handleContinue}
              aria-label="Play"
              className="video-play-resume"
            >
              <PlayTriangleIcon />
            </button>
          </div>
        </div>
      ) : (
        <div className="absolute inset-x-0 bottom-0 z-10 flex justify-center px-6 pb-10 sm:pb-14">
          <WaitlistForm />
        </div>
      )}
    </main>
  );
}
