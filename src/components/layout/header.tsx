"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { SoundToggle } from "@/components/ui/sound-toggle";
import { siteCopy } from "@/content/site";
import { servicesByGroup } from "@/content/services";

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
      {open ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
    </svg>
  );
}

function Chevron({ open }: { open: boolean }) {
  return <svg className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M5 7.5 10 12.5 15 7.5" /></svg>;
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuTop, setMenuTop] = useState(80);
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const syncHeight = () => {
      document.documentElement.style.setProperty("--header-height", `${Math.round(header.getBoundingClientRect().height)}px`);
    };
    syncHeight();
    const observer = new ResizeObserver(syncHeight);
    observer.observe(header);
    window.addEventListener("resize", syncHeight);
    return () => { observer.disconnect(); window.removeEventListener("resize", syncHeight); };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const syncMenuTop = () => {
      const bar = headerRef.current;
      if (bar) setMenuTop(Math.round(bar.getBoundingClientRect().bottom));
    };
    syncMenuTop();
    window.addEventListener("resize", syncMenuTop);
    const focusableItems = () => Array.from(menuRef.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []);
    focusableItems()[0]?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setMenuOpen(false); toggleRef.current?.focus(); return; }
      if (event.key !== "Tab") return;
      const items = focusableItems();
      if (items.length === 0) return;
      const first = items[0]; const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", syncMenuTop);
    };
  }, [menuOpen]);

  useEffect(() => {
    const onPointer = (e: MouseEvent) => { if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) setDesktopServicesOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setDesktopServicesOpen(false); };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onPointer); document.removeEventListener("keydown", onKey); };
  }, []);

  const isActive = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(href));
  const nav = siteCopy.header.nav.filter((i) => i.label !== "Services");

  return (
    <>
      <div role="region" aria-label={siteCopy.announcement.label} className="bg-primary text-white">
        <Container className="flex min-h-11 items-center justify-between gap-4 py-2 text-xs sm:text-sm">
          <p className="text-white/80">{siteCopy.announcement.text}</p>
          <Link prefetch={false} href={siteCopy.announcement.href} onClick={() => { setMenuOpen(false); setDesktopServicesOpen(false); }} className="inline-flex min-h-11 shrink-0 items-center whitespace-nowrap font-semibold text-[#B9D7FF] hover:text-white">
            {siteCopy.announcement.ctaLabel}
          </Link>
        </Container>
      </div>

      <header ref={headerRef} className="site-navigation sticky top-0 z-50">
      <div className={`border-b transition-colors ${scrolled || menuOpen ? "border-border/80 bg-background/95 backdrop-blur" : "border-transparent bg-background/90"}`}>
        <Container className="flex h-20 items-center justify-between gap-4">
          <Link prefetch={false} href="/" aria-label={siteCopy.global.brandName} onClick={() => { setMenuOpen(false); setDesktopServicesOpen(false); }} className="inline-flex min-h-11 shrink-0 items-center text-primary">
            <Logo />
          </Link>

          <nav aria-label={siteCopy.header.primaryLabel} className="hidden items-center gap-1 rounded-full bg-[#EAF0F7] p-1 xl:flex">
            <div ref={servicesRef} className="relative" onMouseEnter={() => setDesktopServicesOpen(true)} onMouseLeave={() => setDesktopServicesOpen(false)}>
              <button
                type="button"
                className={`inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap px-3 text-sm font-medium transition-colors ${isActive("/services") ? "rounded-full bg-primary text-white" : "rounded-full text-primary/80 hover:bg-primary/5 hover:text-primary"}`}
                aria-expanded={desktopServicesOpen}
                aria-haspopup="true"
                onClick={() => setDesktopServicesOpen((v) => !v)}
              >
                {siteCopy.header.servicesLabel}
                <Chevron open={desktopServicesOpen} />
              </button>
              {desktopServicesOpen ? (
                <div className="absolute left-1/2 top-full w-[min(56rem,calc(100vw-2rem))] -translate-x-1/2 pt-3">
                  <div className="rounded-3xl border border-border bg-surface p-6 shadow-[0_20px_60px_rgba(16,29,53,0.12)]">
                    <div className="grid gap-6 md:grid-cols-3">
                      {servicesByGroup.map((group) => (
                        <div key={group.name}>
                          <p className="text-eyebrow font-semibold uppercase text-accent">{group.name}</p>
                          <ul className="mt-3 space-y-1">
                            {group.items.map((item) => (
                              <li key={item.slug}>
                                <Link href={item.href} className="block rounded-xl px-3 py-2 text-sm text-primary/80 hover:bg-background hover:text-primary" onClick={() => setDesktopServicesOpen(false)}>
                                  {item.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    <div className="mt-5 border-t border-border pt-4">
                      <Link href="/services" className="inline-flex min-h-11 items-center text-sm font-semibold text-accent hover:text-accent-hover" onClick={() => setDesktopServicesOpen(false)}>
                        View all services
                      </Link>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>

            {nav.map((item) => (
              <Link key={item.href} href={item.href} aria-current={isActive(item.href) ? "page" : undefined} className={`inline-flex min-h-11 items-center whitespace-nowrap px-3 text-sm font-medium transition-colors ${isActive(item.href) ? "rounded-full bg-primary text-white" : "rounded-full text-primary/80 hover:bg-primary/5 hover:text-primary"}`}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <SoundToggle />
            <div className="hidden xl:block">
              <Button href="/contact" tone="cream" className="whitespace-nowrap">{siteCopy.global.navCta}</Button>
            </div>
            <button ref={toggleRef} type="button" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-primary/20 text-primary xl:hidden" aria-label={menuOpen ? siteCopy.header.closeMenuLabel : siteCopy.header.openMenuLabel} aria-expanded={menuOpen} aria-controls="site-mobile-menu" onClick={() => { if (!menuOpen) { const bar = headerRef.current; if (bar) setMenuTop(Math.round(bar.getBoundingClientRect().bottom)); } setMenuOpen((open) => !open); }}>
              <MenuIcon open={menuOpen} />
            </button>
          </div>
        </Container>
      </div>

      {menuOpen ? (
        <div id="site-mobile-menu" ref={menuRef} aria-label={siteCopy.header.menuLabel} style={{ top: menuTop }} className="fixed inset-x-0 bottom-0 z-40 overflow-y-auto bg-background px-6 pb-10 xl:hidden">
          <nav aria-label={siteCopy.header.menuLabel} className="flex flex-col">
            <div className="border-b border-border">
              <button type="button" className="flex min-h-11 w-full items-center justify-between py-4 font-serif text-[1.75rem] text-primary" aria-expanded={mobileServicesOpen} onClick={() => setMobileServicesOpen((v) => !v)}>
                <span>{siteCopy.header.servicesLabel}</span>
                <Chevron open={mobileServicesOpen} />
              </button>
              {mobileServicesOpen ? (
                <div className="pb-4">
                  {servicesByGroup.map((group) => (
                    <div key={group.name} className="pt-3">
                      <p className="text-eyebrow font-semibold uppercase text-accent">{group.name}</p>
                      <ul className="mt-2 space-y-1">
                        {group.items.map((item) => (
                          <li key={item.slug}><Link href={item.href} onClick={() => setMenuOpen(false)} className="flex min-h-11 items-center text-sm text-primary/80">{item.name}</Link></li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  <Link href="/services" onClick={() => setMenuOpen(false)} className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-accent">All services</Link>
                </div>
              ) : null}
            </div>
            {nav.map((item) => (
              <Link key={item.href} href={item.href} aria-current={isActive(item.href) ? "page" : undefined} onClick={() => setMenuOpen(false)} className={`flex min-h-11 items-center border-b border-border py-4 font-serif text-[1.75rem] ${isActive(item.href) ? "text-accent" : "text-primary"}`}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-8"><Button href="/contact" tone="cream" onClick={() => setMenuOpen(false)}>{siteCopy.global.navCta}</Button></div>
        </div>
      ) : null}
      </header>
    </>
  );
}
