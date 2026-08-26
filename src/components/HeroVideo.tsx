"use client";

import { forwardRef, useImperativeHandle, useRef, useState } from "react";

const EPICENTER_VIDEO =
  "https://lidbucketnew.s3.ap-south-1.amazonaws.com/toolVideos/Epicenter%20Walk%20through%20(1)%20(1).mp4";

export type HeroVideoHandle = {
  playWithSound: () => void;
};

type HeroVideoProps = {
  showControls?: boolean;
};

export const HeroVideo = forwardRef<HeroVideoHandle, HeroVideoProps>(
  function HeroVideo({ showControls = true }, ref) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [muted, setMuted] = useState(false);
    const [paused, setPaused] = useState(true);

    useImperativeHandle(ref, () => ({
      playWithSound() {
        const video = videoRef.current;
        if (!video) return;

        video.defaultMuted = false;
        video.muted = false;
        video.volume = 1;
        setMuted(false);
        void video
          .play()
          .then(() => setPaused(false))
          .catch(() => {});
      },
    }));

    function toggleMute() {
      const video = videoRef.current;
      if (!video) return;

      const next = !muted;
      video.muted = next;
      setMuted(next);

      if (!next) {
        video.volume = 1;
        void video
          .play()
          .then(() => setPaused(false))
          .catch(() => {});
      }
    }

    function pauseVideo() {
      const video = videoRef.current;
      if (!video || video.paused) return;
      video.pause();
      setPaused(true);
    }

    function resumeVideo() {
      const video = videoRef.current;
      if (!video) return;
      void video
        .play()
        .then(() => setPaused(false))
        .catch(() => {});
    }

    return (
      <>
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          onPlay={() => setPaused(false)}
          onPause={() => setPaused(true)}
        >
          <source src={EPICENTER_VIDEO} type="video/mp4" />
        </video>

        {showControls && !paused ? (
          <button
            type="button"
            onClick={pauseVideo}
            aria-label="Pause video"
            className="absolute inset-0 z-[5] cursor-pointer border-0 bg-transparent"
          />
        ) : null}

        {showControls && paused ? (
          <div className="pointer-events-none absolute inset-0 z-[15] flex items-center justify-center">
            <button
              type="button"
              onClick={resumeVideo}
              aria-label="Click to continue"
              className="video-play-resume pointer-events-auto"
            >
              <PlayTriangleIcon />
            </button>
          </div>
        ) : null}

        {showControls ? (
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? "Unmute video" : "Mute video"}
            aria-pressed={muted}
            className="video-mute-control absolute top-6 right-6 z-20 flex h-11 w-11 items-center justify-center sm:top-8 sm:right-8"
          >
            {muted ? <MuteIcon /> : <SoundIcon />}
          </button>
        ) : null}
      </>
    );
  },
);

export function PlayTriangleIcon() {
  return (
    <svg
      width="88"
      height="96"
      viewBox="0 0 88 96"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M78 42.5c3.5 2 3.5 7 0 9L16 87.5c-3.5 2-8-.5-8-4.5V13c0-4 4.5-6.5 8-4.5l62 34z"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinejoin="round"
      />
    </svg>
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
