"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { m, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { EASE } from "@/components/motion/config";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { siteCopy } from "@/content/site";

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
      {open ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
    </svg>
  );
}

export function Header() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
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
    return () => { document.body.style.overflow = previousOverflow; document.removeEventListener("keydown", onKeyDown); };
  }, [menuOpen]);

  const isActive = (href: string) => pathname === href;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-transparent">
      <m.div
        aria-hidden="true"
        className="absolute inset-0 -z-10 border-b border-border/80 bg-background/92 backdrop-blur"
        initial={false}
        animate={{ opacity: scrolled || menuOpen ? 1 : 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.2, ease: EASE }}
      />
      <div className="relative z-50">
        <Container className="flex h-20 items-center justify-between gap-6">
          <Link href="/" aria-label={siteCopy.global.brandName} className="inline-flex min-h-11 items-center text-primary">
            <Logo />
          </Link>
          <nav aria-label={siteCopy.header.primaryLabel} className="hidden items-center gap-6 lg:flex">
            {siteCopy.header.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`inline-flex min-h-11 min-w-11 items-center justify-center text-sm font-medium transition-colors ${isActive(item.href) ? "text-accent" : "text-primary/75 hover:text-primary"}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="hidden lg:block">
            <Button href="/contact" variant="secondary" tone="cream">
              {siteCopy.global.navCta}
            </Button>
          </div>
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-primary/20 text-primary lg:hidden"
            aria-label={menuOpen ? siteCopy.header.closeMenuLabel : siteCopy.header.openMenuLabel}
            aria-expanded={menuOpen}
            aria-controls="site-mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <MenuIcon open={menuOpen} />
          </button>
        </Container>
      </div>

      {menuOpen ? (
        <div id="site-mobile-menu" ref={menuRef} aria-label={siteCopy.header.menuLabel} className="fixed inset-0 z-40 flex flex-col bg-background px-6 pb-12 pt-28 lg:hidden">
          <nav aria-label={siteCopy.header.menuLabel} className="flex flex-col">
            {siteCopy.header.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
                className={`border-b border-border py-4 font-serif text-h3 ${isActive(item.href) ? "text-accent" : "text-primary"}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-10">
            <Button href="/contact" tone="cream">{siteCopy.global.navCta}</Button>
          </div>
        </div>
      ) : null}
    </header>
  );
}




