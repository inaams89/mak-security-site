"use client";
import { useState } from "react";

// Set NEXT_PUBLIC_FORM_ENDPOINT in Vercel (e.g. an n8n webhook URL) to receive call-back requests.
const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

export default function CallbackForm({ variant = "band" }: { variant?: "band" | "panel" }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    if (data.website) return; // honeypot
    setState("sending");
    try {
      if (!ENDPOINT) throw new Error("No form endpoint configured");
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, page: window.location.pathname, submittedAt: new Date().toISOString() }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState("sent");
      form.reset();
    } catch {
      setState("error");
    }
  }

  return (
    <section className={variant === "band" ? "callback" : "callback callback--panel"}>
      <div className={variant === "band" ? "container" : undefined}>
        {state === "sent" ? (
          <p className="callback-msg">Thank you — we&apos;ll call you back shortly.</p>
        ) : (
          <form onSubmit={onSubmit} className="callback-form">
            <label>Name *<input name="name" required placeholder="Enter your name" autoComplete="name" /></label>
            <label>Email *<input name="email" type="email" required placeholder="Enter your email" autoComplete="email" /></label>
            <label>Subject *<input name="subject" required placeholder="Subject" /></label>
            <label>Phone *<input name="phone" type="tel" required placeholder="Enter your phone" autoComplete="tel" /></label>
            <input name="website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden />
            <button type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : variant === "panel" ? "Ask for a call back" : "Request a call back"}</button>
          </form>
        )}
        {state === "error" && <p className="callback-msg">Sorry, that didn&apos;t send. Please call 0161 223 7281.</p>}
      </div>
    </section>
  );
}
