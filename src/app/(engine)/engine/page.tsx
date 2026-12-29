import Link from "next/link";
import { Container } from "@/components/ui/container";

export default function EnginePage() {
  return (
    <main id="main-content" className="relative flex min-h-dvh items-center overflow-hidden bg-dark text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_45%,rgba(77,131,197,0.22),transparent_65%),linear-gradient(180deg,#101D35_0%,#0B1426_100%)]"
      />
      <Container className="relative z-10 py-20">
        <p className="text-eyebrow font-semibold uppercase tracking-[0.18em] text-[#9EC2F0]">Outgrow Engine</p>
        <h1 className="mt-6 max-w-[12ch] font-serif text-h1 text-white [text-wrap:balance]">
          Enter the Growth Engine.
        </h1>
        <p className="mt-6 max-w-[58ch] text-base leading-7 text-white/76 sm:text-body">
          Foundation route isolation is in place. The immersive engine experience will be built in the next phases.
        </p>
        <div className="mt-10">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-dark"
          >
            Exit experience
          </Link>
        </div>
      </Container>
    </main>
  );
}
