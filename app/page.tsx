import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CircuitBoard,
  Map as MapIcon,
  Smartphone,
  Users,
} from "lucide-react";
import { LiveMap } from "@/components/live-map";
import { getMeshStats, fmt, type StateCode } from "@/lib/mesh-stats";

type Region = {
  code: StateCode;
  name: string;
  cities: string;
  forceLive?: boolean;
};

const regions: Region[] = [
  { code: "TX", name: "South Texas", cities: "Corpus Christi · Houston · Galveston" },
  { code: "LA", name: "Louisiana", cities: "Lake Charles · Lafayette · Baton Rouge · New Orleans" },
  { code: "MS", name: "Mississippi Coast", cities: "Gulfport · Biloxi · Pascagoula", forceLive: true },
  { code: "AL", name: "Alabama Shore", cities: "Mobile · Dauphin Island · Gulf Shores" },
  { code: "FL", name: "Northwest Florida", cities: "Pensacola · Destin · Panama City" },
];

const steps = [
  {
    n: "01",
    icon: Users,
    title: "Join the community",
    body: "Say hello on our Discord or Facebook group, and optionally join us for the Monday voice meeting.",
    links: [
      { label: "Discord", href: "https://discord.gulfcoastmesh.org", internal: false },
      { label: "Facebook group", href: "https://www.facebook.com/groups/gulfcoastmesh", internal: false },
      { label: "Meetings", href: "/meetings", internal: true },
    ],
  },
  {
    n: "02",
    icon: CircuitBoard,
    title: "Pick your hardware",
    body: "View our docs of recommended devices. It's recommended to start with a companion and a repeater for your home.",
    links: [
      { label: "Companion setup guide", href: "https://docs.gulfcoastmesh.org/setting-up-meshcore-companion/", internal: false },
      { label: "Repeater setup", href: "https://docs.gulfcoastmesh.org/meshcore-repeater-setup/", internal: false },
    ],
  },
  {
    n: "03",
    icon: Smartphone,
    title: "Set up your hardware and get your repeater mounted",
    body: "Follow our docs, or ask in our Discord or Facebook group, to get your companion and repeater firmware updated and your settings configured. Then you'll be on the mesh!",
    links: [
      { label: "Setup wizard", href: "/setup", internal: true },
      { label: "Companion setup guide", href: "https://docs.gulfcoastmesh.org/setting-up-meshcore-companion/", internal: false },
      { label: "Frequency settings", href: "https://docs.gulfcoastmesh.org/freq-settings/", internal: false },
    ],
  },
];

export default async function HomePage() {
  const mesh = await getMeshStats();

  const stats = mesh.ok
    ? [
        { value: fmt(mesh.totalMapped), label: "mapped nodes" },
        { value: fmt(mesh.repeaters), label: "repeaters" },
        { value: fmt(mesh.activeLast24h), label: "active in 24h" },
        { value: fmt(mesh.receivedTotal), label: "packets in 24 hours" },
      ]
    : [
        { value: "5", label: "Gulf states" },
        { value: "1,600 mi", label: "of coastline" },
        { value: "32", label: "max mesh hops" },
        { value: "100%", label: "open source" },
      ];

  return (
    <>
      {/* HERO */}
      <section className="container relative pb-24 pt-6 sm:pt-10 lg:pb-28">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT copy */}
          <div className="lg:col-span-5 lg:pt-6">
            <h1 className="font-display text-display-xl font-semibold tracking-tight text-balance text-ink-900 dark:text-white">
              Comms that hold
              <br />
              when the <span className="gradient-text">coast does not</span>.
            </h1>

            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-ink-600 dark:text-ink-300">
              Gulf Coast Mesh is a volunteer-built communications fabric anchored in Louisiana, growing across the
              US Gulf Coast. Open hardware. Decentralized routing. Real neighbors on the other end.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
                <a
                  href="https://discord.gulfcoastmesh.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full sm:w-auto"
                >
                  Join the Discord
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </a>
                <a
                  href="https://www.facebook.com/groups/gulfcoastmesh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-facebook w-full sm:w-auto"
                >
                  Join the Facebook
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </a>
              </div>
              <Link href="/meshmap" className="btn-ghost w-full sm:w-auto">
                See the live map
                <MapIcon className="h-4 w-4 opacity-80" aria-hidden />
              </Link>
              <a
                href="https://docs.gulfcoastmesh.org"
                target="_blank"
                rel="noopener noreferrer"
                className="group ml-1 inline-flex items-center gap-1.5 text-sm font-medium text-ink-700 hover:text-ink-950 dark:text-ink-200 dark:hover:text-white"
              >
                Read the docs
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden />
              </a>
            </div>
          </div>

          {/* RIGHT live map (now wider + taller) */}
          <div className="lg:col-span-7">
            <div className="relative">
              <LiveMap
                src="https://explorer.gulfcoastmesh.org/embed-light"
                srcDark="https://explorer.gulfcoastmesh.org/embed-dark"
                title="Gulf Coast Mesh Explorer (live)"
                showOpenLink={false}
                aspect="aspect-[5/4] sm:aspect-[4/3] lg:aspect-[5/4] xl:aspect-[6/5]"
                className="lg:min-h-[560px]"
              />
              <div className="pointer-events-none absolute -bottom-6 -right-6 h-32 w-32 rounded-full bg-gulf-400/20 blur-3xl" />
              <div className="pointer-events-none absolute -top-8 -left-6 h-24 w-24 rounded-full bg-sand-400/20 blur-3xl" />
            </div>
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="container">
        <div className="surface-strong relative overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-gulf-400/15 via-transparent to-transparent" aria-hidden />
          <div className="relative grid grid-cols-2 divide-x divide-ink-200/60 sm:grid-cols-4 dark:divide-white/10">
            {stats.map((s) => (
              <div key={s.label} className="px-5 py-7 sm:px-7 sm:py-8">
                <p className="font-display text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl dark:text-white">
                  {s.value}
                </p>
                <p className="mt-1 text-sm font-medium text-ink-700 dark:text-ink-100">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NETWORK / FEATURES BENTO */}
      <section id="network" className="container py-20 sm:py-28">
        <div className="max-w-2xl">
          <h2 className="font-display text-display-lg font-semibold tracking-tight text-ink-900 dark:text-white">
            Backyard, Rooftops, Towers, all helping power a community built and operated messaging layer.
          </h2>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-12 md:grid-rows-[auto_auto]">
          {/* Big feature: maps */}
          <div className="tile tile-accent flex flex-col justify-center md:col-span-7 md:row-span-2 md:p-9">
            <h3 className="font-display text-2xl font-semibold text-ink-900 dark:text-white">
              What we do
            </h3>
            <p className="mt-4 text-lg leading-relaxed text-ink-600 sm:text-xl sm:leading-relaxed dark:text-ink-300">
              The Gulf Coast Mesh helps build the community and help maintain the Gulf Coast Area&apos;s Meshcore
              Network. We hold weekly meetings every Monday to encourage discussion, improvements, and working together
              to build
              a strong messaging system for the entire Gulf Coast.
            </p>
          </div>

          {/* Resilience */}
          <div className="tile md:col-span-5">
            <h3 className="font-display text-lg font-semibold text-ink-900 dark:text-white">
              Built for hurricane season
            </h3>
            <p className="mt-3 text-base leading-relaxed text-ink-600 dark:text-ink-300">
              Meshcore operates without any internet, cellular, or satellite uplinks, with most repeaters operating
              completely independently. The mesh will continue to work during natural disasters or the loss of all
              major networking and power providers.
            </p>
          </div>

          {/* Open */}
          <div className="tile md:col-span-5">
            <h3 className="font-display text-lg font-semibold text-ink-900 dark:text-white">
              Open and tinkerable
            </h3>
            <p className="mt-3 text-base leading-relaxed text-ink-600 dark:text-ink-300">
              Meshcore is completely open source, ensuring your privacy and encouraging innovation and the next generation of makers.
            </p>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="container py-20 sm:py-28">
        <div className="max-w-2xl">
          <h2 className="font-display text-display-lg font-semibold tracking-tight text-ink-900 dark:text-white">
            How to get started
          </h2>
        </div>

        <ol className="mt-12 grid gap-4 lg:grid-cols-3">
          {steps.map((s) => (
            <li key={s.n} className="tile group flex h-full flex-col">
              <div className="flex items-center justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gulf-500/10 text-gulf-700 dark:text-gulf-300">
                  <s.icon className="h-5 w-5" aria-hidden />
                </span>
                <span className="font-mono text-xs font-semibold text-ink-400 dark:text-ink-500">{s.n}</span>
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-ink-900 dark:text-white">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600 dark:text-ink-300">{s.body}</p>
              {s.links?.length ? (
                <ul className="mt-5 flex flex-wrap gap-2 border-t border-ink-200/60 pt-4 dark:border-white/10">
                  {s.links.map((l) => {
                    const linkClass =
                      "group/link inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium text-gulf-700 transition hover:border-gulf-400/60 hover:bg-gulf-500/5 dark:border-white/10 dark:text-gulf-300";
                    const linkStyle = { borderColor: "rgb(var(--line) / 0.7)" };
                    const arrow = (
                      <ArrowUpRight
                        className="h-3 w-3 transition group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                        aria-hidden
                      />
                    );
                    return (
                      <li key={l.href}>
                        {l.internal ? (
                          <Link href={l.href} className={linkClass} style={linkStyle}>
                            {l.label}
                            {arrow}
                          </Link>
                        ) : (
                          <a
                            href={l.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={linkClass}
                            style={linkStyle}
                          >
                            {l.label}
                            {arrow}
                          </a>
                        )}
                      </li>
                    );
                  })}
                </ul>
              ) : null}
            </li>
          ))}
        </ol>
      </section>

      {/* REGIONS */}
      <section className="container">
        <div className="surface relative overflow-hidden p-8 sm:p-12">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-center">
            <div>
              <h2 className="font-display text-display-lg font-semibold tracking-tight text-ink-900 dark:text-white">
                Anchored in Louisiana,
                <br />
                growing the whole Gulf.
              </h2>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {regions.map((r) => {
                const count = mesh.byState[r.code] ?? 0;
                const live = count > 0 || r.forceLive === true;
                return (
                  <li
                    key={r.code}
                    className={
                      "group relative flex items-center gap-4 rounded-2xl border px-4 py-3.5 transition hover:-translate-y-0.5 " +
                      (live
                        ? "border-gulf-400/50 bg-gulf-500/5 dark:border-gulf-400/30 dark:bg-gulf-500/10"
                        : "hover:border-gulf-400/30 dark:border-white/10")
                    }
                    style={!live ? { borderColor: "rgb(var(--line) / 0.7)" } : undefined}
                  >
                    <span
                      className={
                        "grid h-10 w-10 shrink-0 place-items-center rounded-xl font-mono text-xs font-bold " +
                        (live
                          ? "bg-gulf-500/20 text-gulf-700 dark:text-gulf-200"
                          : "bg-ink-700/5 text-ink-500 dark:bg-white/5 dark:text-ink-400")
                      }
                    >
                      {r.code}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-display text-sm font-semibold text-ink-900 dark:text-white">{r.name}</p>
                        {live ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-gulf-500/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-gulf-700 dark:text-gulf-200">
                            <span className="h-1 w-1 rounded-full bg-gulf-500" />
                            {count > 0 ? `${fmt(count)} live` : "Live"}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full border px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-sand-700 dark:border-white/10 dark:text-sand-300" style={{ borderColor: "rgb(var(--line) / 0.7)" }}>
                            <span className="h-1 w-1 rounded-full bg-sand-400" />
                            Coming soon™
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-ink-500 dark:text-ink-400">{r.cities}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}