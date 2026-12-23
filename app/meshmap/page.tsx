import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata = {
  title: "Live mesh maps",
  description:
    "Live packet analyzer and mesh explorer — real-time views of MeshCore activity and deployed nodes across the entire Gulf Coast.",
};

export default function MeshmapPage() {
  return (
    <div className="container pb-24">
      <header className="mx-auto max-w-3xl text-center">
        <h1 className="font-display text-display-xl font-semibold tracking-tight text-balance text-ink-900 dark:text-white">
          View our live maps showing repeaters and traffic across the mesh.
        </h1>
      </header>

      {/* MeshCore Explorer */}
      <section className="mt-12">
        <MapLinkCard
          href="https://explorer.gulfcoastmesh.org/"
          label="Gulf Coast Explorer"
          sub="View our nodes deployed across the mesh."
          cta="Open Explorer"
        />
      </section>

      {/* MeshCore Analyzer */}
      <section className="mt-12">
        <MapLinkCard
          href="https://analyzer.gulfcoastmesh.org/#/home"
          label="Gulf Coast Analyzer"
          sub="View messages from public channels and more in-depth data from the mesh here."
          cta="Open Analyzer"
        />
      </section>

      {/* How is this data gathered? */}
      <section className="surface relative mt-16 overflow-hidden p-8 sm:p-12">
        <div className="max-w-3xl">
          <h2 className="font-display text-display-lg font-semibold tracking-tight text-ink-900 dark:text-white">
            How is this data gathered?
          </h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-600 dark:text-ink-300">
            <p>
              Observers placed across the Gulf Coast take in everything they hear and publish it to our servers. Our
              servers then take that information and decode what is publicly viewable, along with channels that are
              publicly able to be decrypted. Private channels are always private and mathematically impossible to view.
            </p>
            <p>
              After processing on our servers, this allows us to monitor the mesh&apos;s health and learn about the mesh&apos;s
              patterns. We then show this data on our explorer and analyzer, and we also allow others to come in and use
              this data to better understand and make decisions on the mesh.
            </p>
            <p>
              Hosting an observer helps us better understand and keep the mesh a stable and reliable communication
              platform. You can view our{" "}
              <a
                href="https://docs.gulfcoastmesh.org"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-gulf-700 underline-offset-4 hover:underline dark:text-gulf-300"
              >
                docs
              </a>{" "}
              for more information.
            </p>
          </div>
        </div>

        <p className="mt-8 text-sm text-ink-600 dark:text-ink-300">
          Questions? Hop into{" "}
          <a
            href="https://discord.gulfcoastmesh.org"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-gulf-700 underline-offset-4 hover:underline dark:text-gulf-300"
          >
            Discord
          </a>{" "}
          or browse{" "}
          <a
            href="https://docs.gulfcoastmesh.org"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-gulf-700 underline-offset-4 hover:underline dark:text-gulf-300"
          >
            the docs
          </a>
          .
        </p>
      </section>

      <p className="mt-12 text-center text-sm text-ink-500 dark:text-ink-400">
        <Link href="/" className="font-medium text-gulf-700 hover:underline dark:text-gulf-300">
          ← Back to home
        </Link>
      </p>
    </div>
  );
}

function MapLinkCard({ href, label, sub, cta }: { href: string; label: string; sub: string; cta: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="surface group flex items-center justify-between gap-4 p-6 transition hover:border-gulf-400/60 sm:p-8"
      style={{ borderColor: "rgb(var(--line) / 0.6)" }}
    >
      <div className="min-w-0">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-700 sm:tracking-[0.18em] dark:text-ink-100">
          {label}
        </p>
        <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">{sub}</p>
      </div>
      <span className="btn-primary shrink-0">
        {cta}
        <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
      </span>
    </a>
  );
}
