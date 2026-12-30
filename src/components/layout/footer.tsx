"use client";

import Link from "next/link";
import { EngineLaunch } from '@/components/engine/engine-launch';
import { useState } from "react";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { siteCopy } from "@/content/site";
import { NewsletterForm } from "@/components/forms/newsletter-form";

type Panel = "project" | "newsletter";

export function Footer() {
  const [open, setOpen] = useState<Panel>("project");
  const footerLinks = [
    { label: "Explore planning tools", href: "/explore" },
    ...siteCopy.header.nav.filter((item) => item.href !== "/white-label"),
    { label: siteCopy.footer.whiteLabelLabel, href: "/white-label" },
    { label: siteCopy.footer.privacyLabel, href: "/privacy" },
    { label: siteCopy.footer.termsLabel, href: "/terms" },
  ];

  return (
    <footer className="border-t border-white/10 bg-primary text-white">
      <Container className="py-10 lg:py-14">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-eyebrow font-semibold uppercase text-[#9EC2F0]">Outgrow Networks</p>
            <h2 className="mt-3 font-serif text-h2 text-white">Let&apos;s build what&apos;s next.</h2>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <section className="rounded-3xl border border-white/10 bg-white/5">
            <button
              type="button"
              className="flex min-h-11 w-full items-center justify-between gap-4 px-6 py-5 text-left"
              aria-expanded={open === "project"}
              aria-controls="vault-project"
              onClick={() => setOpen((v) => (v === "project" ? "newsletter" : "project"))}
            >
              <span className="font-serif text-2xl text-white">Start a project</span>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-lg" aria-hidden="true">{open === "project" ? "-" : "+"}</span>
            </button>
            <div id="vault-project" className={open === "project" ? "px-6 pb-6" : "hidden px-6 pb-6"}>
              <p className="max-w-[44ch] text-body text-white/72">{siteCopy.footer.vaultCtaBody}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href={siteCopy.footer.vaultCtaHref} className="inline-flex min-h-11 items-center justify-center rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white hover:bg-accent-hover">{siteCopy.footer.vaultCtaLabel}</Link>
                <a href={`mailto:${siteCopy.global.footerContact.email}`} className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:bg-white/5">{siteCopy.global.footerContact.email}</a>
              </div>
            </div>
          </section>

          <section className="rounded-3xl border border-white/10 bg-white/5">
            <button
              type="button"
              className="flex min-h-11 w-full items-center justify-between gap-4 px-6 py-5 text-left"
              aria-expanded={open === "newsletter"}
              aria-controls="vault-newsletter"
              onClick={() => setOpen((v) => (v === "newsletter" ? "project" : "newsletter"))}
            >
              <span className="font-serif text-2xl text-white">Newsletter</span>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-lg" aria-hidden="true">{open === "newsletter" ? "-" : "+"}</span>
            </button>
            <div id="vault-newsletter" className={open === "newsletter" ? "px-6 pb-6" : "hidden px-6 pb-6"}>
              <p className="max-w-[44ch] text-body text-white/72">{siteCopy.footer.vaultNewsletterBody}</p>
              <NewsletterForm />
            </div>
          </section>
        </div>

        <div className="mt-12 grid gap-10 border-t border-white/10 pt-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo />
            <div className="mt-6"><EngineLaunch /></div>
            <p className="mt-6 max-w-[52ch] text-body text-white/72">{siteCopy.global.footerLine}</p>
          </div>
          <nav aria-label={siteCopy.footer.navLabel}>
            <p className="text-eyebrow font-semibold uppercase text-[#9EC2F0]">{siteCopy.footer.navLabel}</p>
            <ul className="mt-4 space-y-1">
              {footerLinks.map((item) => (
                <li key={item.href}><Link href={item.href} className="inline-flex min-h-11 min-w-11 items-center py-2 text-sm text-white/72 transition-colors hover:text-white">{item.label}</Link></li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="text-eyebrow font-semibold uppercase text-[#9EC2F0]">{siteCopy.footer.contactLabel}</p>
            <a href={`mailto:${siteCopy.global.footerContact.email}`} className="mt-4 inline-flex min-h-11 items-center text-sm text-white/72 hover:text-white">{siteCopy.global.footerContact.email}</a>
            <p className="text-sm text-white/72">{siteCopy.global.footerContact.phone}</p>
            <p className="mt-6 text-eyebrow font-semibold uppercase text-[#9EC2F0]">{siteCopy.footer.socialLabel}</p>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
              {siteCopy.global.footerContact.socials.map((social) => (
                <li key={social.href}><a href={social.href} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center text-sm text-white/72 transition-colors hover:text-white">{social.label}</a></li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-white/55">{siteCopy.global.copyright(2026)}</p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
