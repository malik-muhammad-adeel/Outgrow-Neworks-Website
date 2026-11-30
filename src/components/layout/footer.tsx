"use cache";

import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { siteCopy } from "@/content/site";

export async function Footer() {
  const footerLinks = [...siteCopy.header.nav, { label: siteCopy.footer.privacyLabel, href: "/privacy" }];

  return (
    <footer className="border-t border-cream-100/[0.12] bg-ink-950 text-cream-100">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-6 max-w-[52ch] text-body text-cream-100/70">{siteCopy.global.footerLine}</p>
        </div>

        <nav aria-label={siteCopy.footer.navLabel}>
          <p className="text-eyebrow font-medium uppercase text-sage-300">{siteCopy.footer.navLabel}</p>
          <ul className="mt-4 space-y-2">
            {footerLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-cream-100/70 hover:text-cream-100">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-eyebrow font-medium uppercase text-sage-300">{siteCopy.footer.contactLabel}</p>
          <p className="mt-4 text-sm text-cream-100/70">{siteCopy.global.footerContact.email}</p>
          <p className="mt-1 text-sm text-cream-100/70">{siteCopy.global.footerContact.phone}</p>
          <p className="mt-6 text-eyebrow font-medium uppercase text-sage-300">
            {siteCopy.footer.socialLabel}
          </p>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
            {siteCopy.global.footerContact.socials.map((social) => (
              <li key={social.href}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-cream-100/70 hover:text-cream-100"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-cream-100/70">
            {siteCopy.global.copyright(new Date().getFullYear())}
          </p>
        </div>
      </Container>
    </footer>
  );
}
