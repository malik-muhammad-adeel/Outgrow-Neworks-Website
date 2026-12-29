"use client";

import { useState } from "react";
import { siteCopy } from "@/content/site";

type Status = "idle" | "loading" | "success" | "error";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/newsletter", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, company }) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.message || siteCopy.footer.newsletterError);
      setStatus("success");
      setMessage(siteCopy.footer.newsletterSuccess);
      setEmail("");
      setCompany("");
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : siteCopy.footer.newsletterError);
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-6 space-y-3" noValidate>
      <label className="block">
        <span className="text-sm font-medium text-white/85">{siteCopy.footer.newsletterLabel}</span>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={siteCopy.footer.newsletterPlaceholder}
          className="mt-2 min-h-11 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-base text-white placeholder:text-white/35 outline-none focus:border-[#9EC2F0]"
          autoComplete="email"
        />
      </label>
      <label className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        Company
        <input tabIndex={-1} autoComplete="off" value={company} onChange={(e) => setCompany(e.target.value)} />
      </label>
      <div className="flex items-center gap-3">
        <button type="submit" disabled={status === "loading"} className="inline-flex min-h-11 items-center justify-center rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover disabled:opacity-60">
          {status === "loading" ? "Sending..." : siteCopy.footer.newsletterSubmit}
        </button>
        {message ? <p className={`text-sm ${status === "success" ? "text-[#B9D7FF]" : "text-[#FFB4B4]"}`} role="status">{message}</p> : null}
      </div>
    </form>
  );
}
