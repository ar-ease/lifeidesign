"use client";

import { FormEvent, useState } from "react";

type Status = "idle" | "loading" | "sent" | "error";

export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim() || status === "loading") return;

    setStatus("loading");
    setError("");

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });

      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        setStatus("error");
        setError(data.error ?? "Failed to submit. Please try again.");
        return;
      }

      setStatus("sent");
      setEmail("");
    } catch {
      setStatus("error");
      setError("Failed to submit. Please try again.");
    }
  }

  return (
    <div className="animate-fade-up-delay flex w-full max-w-lg flex-col items-center gap-4">
      <p className="max-w-md text-center font-mono text-xs leading-relaxed tracking-[0.08em] text-neon-dim uppercase sm:text-sm">
        If you want to join as a beta tester, submit with your mail — we will
        get back to you.
      </p>
      <form
        onSubmit={handleSubmit}
        className="flex w-full max-w-md flex-col items-stretch gap-3 sm:flex-row sm:items-center"
      >
        <label className="sr-only" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="your email"
          value={email}
          disabled={status === "loading"}
          onChange={(event) => {
            setStatus("idle");
            setError("");
            setEmail(event.target.value);
          }}
          className="neon-field h-12 w-full flex-1 px-4 font-mono text-sm uppercase tracking-[0.12em] disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="neon-button animate-glow-pulse h-12 shrink-0 px-6 font-mono text-sm disabled:cursor-wait disabled:opacity-60"
        >
          {status === "loading"
            ? "Sending"
            : status === "sent"
              ? "Sent"
              : "Submit"}
        </button>
      </form>
      {error ? (
        <p className="text-center font-mono text-xs tracking-[0.08em] text-red-400 uppercase">
          {error}
        </p>
      ) : null}
    </div>
  );
}
