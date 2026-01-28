import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-4xl px-6 pt-32 pb-16">
      <section className="mb-20">
        <div className="flex flex-col-reverse sm:flex-row sm:items-start sm:justify-between gap-8 mb-8">
          <div>
            <p className="mb-4 text-cyan-400 font-mono text-sm tracking-wider">
              // Re &lt; 1 · where viscosity dominates
            </p>
            <h1 className="mb-6 text-5xl font-bold tracking-tight">
              <span className="gradient-text">Thomas de Haas</span>
            </h1>
          </div>
          <div className="shrink-0">
            <Image
              src="/headshot.jpg"
              alt="Thomas de Haas"
              width={160}
              height={200}
              className="rounded-xl border-2 border-cyan-500/30 shadow-lg shadow-cyan-500/10"
              priority
            />
          </div>
        </div>
        <p className="mb-4 text-xl text-slate-300 max-w-2xl leading-relaxed">
          CEO & Co-Founder of <a href="https://interfacefluidics.com" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300">Interface Fluidics</a>.
          Building the world's first commercial PVT systems operating at 200°C and 1000 bar.
        </p>
        <p className="mb-8 text-lg text-slate-400 max-w-2xl leading-relaxed">
          P.Eng. with 7 publications, 9 patents, and $15M raised. Turning microfluidic research
          into industrial reality for oil & gas applications.
        </p>
        <div className="flex gap-4">
          <Link
            href="/cv"
            className="rounded-lg bg-cyan-500 px-5 py-2.5 text-sm font-medium text-slate-900 transition-all hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-500/25"
          >
            View Full CV
          </Link>
          <Link
            href="/blog"
            className="rounded-lg border border-cyan-500/30 px-5 py-2.5 text-sm font-medium text-cyan-400 transition-all hover:bg-cyan-500/10 hover:border-cyan-500/50"
          >
            Read Articles
          </Link>
        </div>
      </section>

      <section className="mb-16">
        <h2 className="mb-8 text-2xl font-semibold text-slate-100 flex items-center gap-3">
          <span className="h-px w-8 bg-gradient-to-r from-cyan-500 to-transparent" />
          Highlights
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="flow-card rounded-lg p-5 text-center">
            <p className="text-3xl font-bold gradient-text mb-1">200°C</p>
            <p className="text-sm text-slate-400">1000 bar systems</p>
          </div>
          <div className="flow-card rounded-lg p-5 text-center">
            <p className="text-3xl font-bold gradient-text mb-1">9</p>
            <p className="text-sm text-slate-400">Patents filed</p>
          </div>
          <div className="flow-card rounded-lg p-5 text-center">
            <p className="text-3xl font-bold gradient-text mb-1">$15M</p>
            <p className="text-sm text-slate-400">CAD raised</p>
          </div>
        </div>
      </section>

      <section className="mb-16">
        <h2 className="mb-8 text-2xl font-semibold text-slate-100 flex items-center gap-3">
          <span className="h-px w-8 bg-gradient-to-r from-cyan-500 to-transparent" />
          Recent Writing
        </h2>
        <div className="space-y-6">
          <article className="flow-card rounded-lg p-6 group">
            <a href="https://www.interfacefluidics.com/blog/from-dorm-room-to-pvt-on-a-chip-interface-fluidics-founders-story/" target="_blank" rel="noopener noreferrer" className="block relative z-10">
              <time className="text-xs text-cyan-500 font-mono">July 2023</time>
              <h3 className="mt-2 text-lg font-semibold text-slate-100 group-hover:text-cyan-400 transition-colors">
                From Dorm Room to PVT On A Chip: Interface Fluidics Founder's Story
              </h3>
              <p className="mt-2 text-slate-400 text-sm leading-relaxed">
                My journey from grad school at University of Toronto, to Suncor, to co-founding Interface Fluidics when oil was $27/barrel.
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm text-cyan-400">
                Read on Interface Fluidics <span aria-hidden="true">↗</span>
              </span>
            </a>
          </article>
          <article className="flow-card rounded-lg p-6 group">
            <a href="https://www.interfacefluidics.com/blog/developing-a-portable-lab" target="_blank" rel="noopener noreferrer" className="block relative z-10">
              <time className="text-xs text-cyan-500 font-mono">January 2023</time>
              <h3 className="mt-2 text-lg font-semibold text-slate-100 group-hover:text-cyan-400 transition-colors">
                Developing a Portable Lab: Engineering Perspectives
              </h3>
              <p className="mt-2 text-slate-400 text-sm leading-relaxed">
                How we built SapphireLab® - from mobilizing portable lab units to engineering commercial hardware.
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm text-cyan-400">
                Read on Interface Fluidics <span aria-hidden="true">↗</span>
              </span>
            </a>
          </article>
        </div>
        <Link
          href="/blog"
          className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
        >
          All articles <span aria-hidden="true">&rarr;</span>
        </Link>
      </section>

      <section>
        <h2 className="mb-8 text-2xl font-semibold text-slate-100 flex items-center gap-3">
          <span className="h-px w-8 bg-gradient-to-r from-violet-500 to-transparent" />
          Recognition
        </h2>
        <div className="flex flex-wrap gap-3">
          {[
            "Techstars Energy '18",
            "CDL Rockies Graduate",
            "ASTech Award Winner",
            "G20 YEA Delegate",
            "UT Austin Guest Lecturer"
          ].map((item) => (
            <span key={item} className="text-xs px-3 py-1.5 rounded-full bg-slate-800/50 text-slate-300 border border-slate-700">
              {item}
            </span>
          ))}
        </div>
      </section>
    </main>
  );
}
