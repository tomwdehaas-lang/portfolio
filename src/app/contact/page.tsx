export default function Contact() {
  return (
    <main className="mx-auto max-w-4xl px-6 pt-32 pb-16">
      <header className="mb-12">
        <h1 className="text-4xl font-bold tracking-tight mb-4">
          <span className="gradient-text">Get in Touch</span>
        </h1>
        <p className="text-slate-400 max-w-2xl">
          Interested in microfluidics, high-pressure systems, or energy tech?
          Let's connect.
        </p>
      </header>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-6">
          <div className="flow-card rounded-lg p-6">
            <h2 className="font-semibold text-slate-100 mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-500" />
              Email
            </h2>
            <a
              href="mailto:tom@tomdehaas.com"
              className="text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              tom@tomdehaas.com
            </a>
            <p className="text-sm text-slate-500 mt-2">
              Best for detailed discussions and collaboration inquiries.
            </p>
          </div>

          <div className="flow-card rounded-lg p-6">
            <h2 className="font-semibold text-slate-100 mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-violet-500" />
              LinkedIn
            </h2>
            <a
              href="https://www.linkedin.com/in/thomasdehaas/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              linkedin.com/in/thomasdehaas
            </a>
            <p className="text-sm text-slate-500 mt-2">
              Connect for professional networking.
            </p>
          </div>

          <div className="flow-card rounded-lg p-6">
            <h2 className="font-semibold text-slate-100 mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-500" />
              Interface Fluidics
            </h2>
            <a
              href="https://interfacefluidics.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              interfacefluidics.com
            </a>
            <p className="text-sm text-slate-500 mt-2">
              Learn more about our high-pressure microfluidic systems.
            </p>
          </div>
        </div>

        <div className="flow-card rounded-lg p-6 h-fit">
          <h2 className="font-semibold text-slate-100 mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-violet-500" />
            Happy to Discuss
          </h2>

          <ul className="space-y-4 text-slate-300">
            <li className="flex items-start gap-3">
              <span className="text-cyan-400 mt-1">→</span>
              <div>
                <span className="font-medium text-slate-100">High-pressure microfluidics</span>
                <p className="text-sm text-slate-500">Systems operating at 200°C and 1000 bar for PVT analysis.</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-cyan-400 mt-1">→</span>
              <div>
                <span className="font-medium text-slate-100">Energy industry applications</span>
                <p className="text-sm text-slate-500">SAGD, EOR, thermal recovery, and reservoir characterization.</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-cyan-400 mt-1">→</span>
              <div>
                <span className="font-medium text-slate-100">Deep-tech entrepreneurship</span>
                <p className="text-sm text-slate-500">Taking hardware from lab to market. Fundraising. Team building.</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-cyan-400 mt-1">→</span>
              <div>
                <span className="font-medium text-slate-100">Speaking & teaching</span>
                <p className="text-sm text-slate-500">Guest lectures, conference presentations, workshops.</p>
              </div>
            </li>
          </ul>

          <div className="mt-8 pt-6 border-t border-slate-700">
            <p className="text-sm text-slate-500">
              <span className="text-cyan-400">Based in:</span> Edmonton, Canada
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
