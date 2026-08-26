"use client";

import { useEffect, useRef, useState } from "react";

const EPICENTER_VIDEO =
  "https://lidbucketnew.s3.ap-south-1.amazonaws.com/toolVideos/Epicenter%20Walk%20through%20(1)%20(1).mp4";

export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = muted;
    const attempt = video.play();
    if (attempt) {
      attempt.catch(() => {
        // Browsers block autoplay with sound; keep the video running muted
        // until the user explicitly unmutes.
        video.muted = true;
        setMuted(true);
        void video.play().catch(() => {});
      });
    }
  }, []);

  function toggleMute() {
    const video = videoRef.current;
    const next = !muted;
    setMuted(next);
    if (!video) return;

    video.muted = next;
    if (!next) {
      void video.play().catch(() => {});
    }
  }

  return (
    <>
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted={muted}
        loop
        playsInline
        aria-hidden="true"
      >
        <source src={EPICENTER_VIDEO} type="video/mp4" />
      </video>

      <button
        type="button"
        onClick={toggleMute}
        aria-label={muted ? "Unmute video" : "Mute video"}
        aria-pressed={muted}
        className="neon-button absolute top-6 right-6 z-20 flex h-11 w-11 items-center justify-center sm:top-8 sm:right-8"
      >
        {muted ? <MuteIcon /> : <SoundIcon />}
      </button>
    </>
  );
}

function SoundIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M11 5 6 9H3v6h3l5 4V5z" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7" />
      <path d="M18.5 5.5a9 9 0 0 1 0 13" />
    </svg>
  );
}

function MuteIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M11 5 6 9H3v6h3l5 4V5z" />
      <path d="M23 9 17 15" />
      <path d="M17 9l6 6" />
    </svg>
  );
}
