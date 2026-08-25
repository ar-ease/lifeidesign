import Image from "next/image";
import { WaitlistForm } from "@/components/WaitlistForm";

export default function Home() {
  return (
    <main className="relative h-dvh w-full overflow-hidden bg-black">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        poster="/hero-poster.jpg"
        aria-hidden="true"
      >
        <source src="/hero.mp4" type="video/mp4" />
      </video>

      <div className="pointer-events-none absolute inset-0 bg-black/25" />

      <header className="animate-fade-up absolute top-0 left-0 z-10 p-6 sm:p-8">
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

      <div className="absolute inset-x-0 bottom-0 z-10 flex justify-center px-6 pb-10 sm:pb-14">
        <WaitlistForm />
      </div>
    </main>
  );
}
