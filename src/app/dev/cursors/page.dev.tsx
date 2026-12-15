import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { siteCopy } from "@/content/site";

const cursorFiles = [
  { file: "default.svg", label: "Default" },
  { file: "pointer.svg", label: "Pointer" },
  { file: "text.svg", label: "Text" },
] as const;

function Panel({ cream = false }: { cream?: boolean }) {
  const sendingLabel = siteCopy.pages.contact.sendingLabel;
  const borderClass = cream ? "border-green-950/20" : "border-cream-100/20";

  return (
    <div
      className={`${cream ? "on-cream bg-cream-100 text-green-950" : "bg-ink-950 text-cream-100"} min-h-[22rem] rounded-3xl border p-6 ${cream ? "border-green-950/15" : "border-cream-100/15"}`}
    >
      <h2 className="font-serif text-h3">{cream ? "Cream backgrounds" : "Dark backgrounds"}</h2>
      <p className="mt-3 max-w-prose text-sm opacity-80">Default cursor over this text.</p>
      <div className="mt-6 flex gap-6">
        {cursorFiles.map(({ file, label }) => (
          <div key={file}>
            <div
              aria-hidden="true"
              className="h-8 w-8"
              style={{
                backgroundImage: `url("/cursors/${file}")`,
                backgroundRepeat: "no-repeat",
              }}
            />
            <span className="mt-2 block text-xs opacity-70">{label}</span>
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Button href="/contact" tone={cream ? "cream" : "dark"}>
          Target link
        </Button>
        <Button tone={cream ? "cream" : "dark"} disabled>
          Disabled
        </Button>
        <span aria-busy="true" className="rounded-full border px-4 py-3 text-sm">
          Busy state
        </span>
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <label className="text-sm">
          Text input
          <input className={`mt-2 w-full rounded-xl border bg-transparent p-2 ${borderClass}`} type="text" />
        </label>
        <label className="text-sm">
          Select
          <select className={`mt-2 w-full rounded-xl border bg-transparent p-2 ${borderClass}`}>
            <option>One</option>
            <option>Two</option>
          </select>
        </label>
        <label className="text-sm sm:col-span-2">
          Textarea
          <textarea className={`mt-2 w-full rounded-xl border bg-transparent p-2 ${borderClass}`} rows={2} />
        </label>
      </div>
      <div className="mt-6">
        <Spinner
          label={sendingLabel}
          reducedLabel={sendingLabel}
          tone={cream ? "cream" : "dark"}
        />
      </div>
    </div>
  );
}

export default function CursorLabPage() {
  return (
    <main id="main-content" className="min-h-dvh bg-ink-950 px-6 py-28 text-cream-100">
      <div className="mx-auto max-w-[1100px]">
        <h1 className="font-serif text-h2">Cursor and spinner test</h1>
        <p className="mt-4 max-w-prose text-sm text-cream-100/70">
          Temporary development-only page. Test pointer hotspots, disabled states, and reduced motion.
        </p>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <Panel />
          <Panel cream />
        </div>
      </div>
    </main>
  );
}
