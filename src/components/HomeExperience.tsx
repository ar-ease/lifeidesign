"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { HeroVideo, type HeroVideoHandle } from "@/components/HeroVideo";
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
        <div className="intro-content absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center">
          <h1 className="intro-headline max-w-none whitespace-nowrap font-mono text-sm tracking-[0.08em] uppercase sm:text-xl md:text-2xl lg:text-3xl">
            design and gamify your life in a weekend.
          </h1>
          <button
            type="button"
            onClick={handleContinue}
            className="intro-continue mt-8 font-mono text-sm tracking-[0.16em] uppercase"
          >
            PLAY
          </button>
        </div>
      ) : (
        <div className="absolute inset-x-0 bottom-0 z-10 flex justify-center px-6 pb-10 sm:pb-14">
          <WaitlistForm />
        </div>
      )}
    </main>
  );
}
