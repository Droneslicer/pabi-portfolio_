import { Label } from "@/components/ui/label";
import { DESIGN_TOKENS } from "@/lib/design/tokens";

const swatches = Object.entries(DESIGN_TOKENS.colors).filter(
  ([name]) => !name.startsWith("hairline")
);

export default function Home() {
  return (
    <section className="max-w-site px-gutter pb-section mx-auto w-full pt-[calc(var(--nav-height)+4rem)]">
      <Label>Foundation check</Label>
      <h1 className="mt-8 font-serif text-[clamp(3.25rem,10vw,10rem)] leading-[0.92] font-light tracking-tight">
        Photography <span className="italic">&amp;</span> film.
      </h1>
      <p className="text-grey mt-8 max-w-xl">
        Temporary page. The cinematic homepage replaces it in the next phase.
      </p>

      <dl className="border-hairline mt-20 grid gap-8 border-t pt-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Label as="dt">Display</Label>
          <dd className="font-display mt-3 text-5xl tracking-[0.18em]">Pabi</dd>
        </div>
        <div>
          <Label as="dt">Editorial</Label>
          <dd className="mt-3 font-serif text-4xl font-light italic">
            Light & Shadow
          </dd>
        </div>
        <div>
          <Label as="dt">Interface</Label>
          <dd className="mt-3 text-lg">Navigation and controls</dd>
        </div>
        <div>
          <Label as="dt">Metadata</Label>
          <dd className="mt-3 font-mono text-sm tracking-[0.18em] uppercase">
            Frame 001 / 24fps
          </dd>
        </div>
      </dl>

      <ul className="mt-16 grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-9">
        {swatches.map(([name, hex]) => (
          <li key={name}>
            <div
              className="border-hairline h-16 border"
              style={{ backgroundColor: hex }}
            />
            <p className="text-grey mt-2 font-mono text-[0.625rem] tracking-[0.12em] uppercase">
              {name}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
