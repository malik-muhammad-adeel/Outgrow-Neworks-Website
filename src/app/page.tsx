import { Logo } from "@/components/ui/logo";
import { siteCopy } from "@/content/site";

export default function Home() {
  const { foundations } = siteCopy;

  return (
    <main id="main-content" className="min-h-dvh">
      <div className="mx-auto max-w-[1240px] px-6 pb-16 pt-40 lg:px-10 lg:pb-24 lg:pt-48">
        <p className="text-eyebrow font-medium uppercase text-sage-300">{foundations.eyebrow}</p>
        <h1 className="mt-4 font-serif text-h2 text-cream-100">{foundations.title}</h1>
        <p className="mt-4 max-w-[62ch] text-body text-cream-100/70">{foundations.intro}</p>
        <p className="mt-12 max-w-[18ch] font-serif text-h1 text-cream-100">
          {foundations.signature.before}
          <em className="text-sage-300">{foundations.signature.accent}</em>
        </p>
      </div>

      <section aria-labelledby="palette-title" className="border-t border-cream-100/[0.12] py-16 lg:py-24">
        <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
          <p className="text-eyebrow font-medium uppercase text-sage-300">{foundations.palette.eyebrow}</p>
          <h2 id="palette-title" className="mt-3 font-serif text-h2 text-cream-100">
            {foundations.palette.title}
          </h2>
          <p className="mt-4 max-w-[62ch] text-body text-cream-100/70">{foundations.palette.note}</p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {foundations.palette.swatches.map((swatch) => (
              <li key={swatch.token} className="overflow-hidden rounded-3xl border border-cream-100/[0.12]">
                <div className={`h-28 ${swatch.className}`} />
                <div className="bg-green-950/60 p-4">
                  <p className={`font-medium ${swatch.textClassName}`}>{swatch.token}</p>
                  <p className={`mt-1 text-sm ${swatch.textClassName} opacity-70`}>{swatch.hex}</p>
                  <p className={`mt-3 text-sm ${swatch.textClassName} opacity-70`}>{swatch.use}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="typography-title" className="border-t border-cream-100/[0.12] py-16 lg:py-24">
        <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
          <p className="text-eyebrow font-medium uppercase text-sage-300">{foundations.typography.eyebrow}</p>
          <h2 id="typography-title" className="mt-3 font-serif text-h2 text-cream-100">
            {foundations.typography.title}
          </h2>
          <p className="mt-4 max-w-[62ch] text-body text-cream-100/70">{foundations.typography.note}</p>
          <ul className="mt-12 space-y-10">
            {foundations.typography.specimens.map((specimen) => (
              <li key={specimen.label} className="border-t border-cream-100/[0.12] pt-6">
                <p className="text-eyebrow font-medium uppercase text-sage-300">{specimen.label}</p>
                <p className={`mt-4 max-w-[62ch] text-cream-100 ${specimen.className}`}>{specimen.sample}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="logo-title" className="border-t border-cream-100/[0.12] py-16 lg:py-24">
        <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
          <p className="text-eyebrow font-medium uppercase text-sage-300">{foundations.logo.eyebrow}</p>
          <h2 id="logo-title" className="mt-3 font-serif text-h2 text-cream-100">
            {foundations.logo.title}
          </h2>
          <p className="mt-4 max-w-[62ch] text-body text-cream-100/70">{foundations.logo.note}</p>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-cream-100/[0.12] bg-ink-950 p-8 text-cream-100 lg:p-10">
              <p className="text-eyebrow font-medium uppercase text-sage-300">{foundations.logo.darkLabel}</p>
              <div className="mt-10 flex flex-wrap items-end gap-12">
                <div>
                  <Logo />
                  <p className="mt-4 text-xs uppercase tracking-[0.16em] text-cream-100/70">
                    {foundations.logo.fullLabel}
                  </p>
                </div>
                <div>
                  <Logo variant="mark" className="h-16 w-16" />
                  <p className="mt-4 text-xs uppercase tracking-[0.16em] text-cream-100/70">
                    {foundations.logo.markLabel}
                  </p>
                </div>
              </div>
            </div>

            <div className="on-cream rounded-3xl border border-green-950/[0.12] bg-cream-100 p-8 text-green-950 lg:p-10">
              <p className="text-eyebrow font-medium uppercase text-green-900">{foundations.logo.creamLabel}</p>
              <div className="mt-10 flex flex-wrap items-end gap-12">
                <div>
                  <Logo />
                  <p className="mt-4 text-xs uppercase tracking-[0.16em] text-green-900/75">
                    {foundations.logo.fullLabel}
                  </p>
                </div>
                <div>
                  <Logo variant="mark" className="h-16 w-16" />
                  <p className="mt-4 text-xs uppercase tracking-[0.16em] text-green-900/75">
                    {foundations.logo.markLabel}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="border-t border-cream-100/[0.12]">
        <div className="mx-auto max-w-[1240px] px-6 py-10 text-sm text-cream-100/70 lg:px-10">
          <p>{foundations.footer}</p>
        </div>
      </div>
    </main>
  );
}
