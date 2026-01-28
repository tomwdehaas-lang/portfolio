import Link from "next/link";

const interfacePosts = [
  {
    title: "From Dorm Room to PVT On A Chip: Interface Fluidics Founder's Story",
    date: "July 2023",
    description: "My journey from grad school at University of Toronto, to Suncor, to co-founding Interface Fluidics when oil was $27/barrel.",
    url: "https://www.interfacefluidics.com/blog/from-dorm-room-to-pvt-on-a-chip-interface-fluidics-founders-story/",
    tags: ["Founder Story", "Interface Fluidics"]
  },
  {
    title: "Why We Exist: An Intro to Interface",
    date: "August 2020",
    description: "The origin story of Interface Fluidics and our mission to revolutionize reservoir fluid and chemical screening.",
    url: "https://www.interfacefluidics.com/blog/why-we-exist-an-intro-to-interface",
    tags: ["Company", "Mission"]
  },
  {
    title: "The Journey of an Oil and Gas Startup",
    date: "2021",
    description: "Lessons learned building a deep-tech hardware company in the energy sector.",
    url: "https://www.interfacefluidics.com/blog/oil-and-gas-startup-journey",
    tags: ["Startups", "Energy"]
  },
  {
    title: "Developing a Portable Lab: Engineering Perspectives",
    date: "January 2023",
    description: "How we built SapphireLab® - from mobilizing portable lab units to engineering commercial hardware for offshore applications.",
    url: "https://www.interfacefluidics.com/blog/developing-a-portable-lab",
    tags: ["Engineering", "SapphireLab"]
  },
  {
    title: "A Scalable Pipeline For Your Commercial Microfluidic Workflow",
    date: "December 2024",
    description: "Solving data management challenges when running commercial volumes of microfluidic tests with our client portal and data pipeline.",
    url: "https://www.interfacefluidics.com/blog/a-scalable-pipeline-for-your-commercial-microfluidic-workflow",
    tags: ["Data", "Workflow"]
  }
];

export default function Blog() {
  return (
    <main className="mx-auto max-w-4xl px-6 pt-32 pb-16">
      <header className="mb-12">
        <h1 className="text-4xl font-bold tracking-tight mb-4">
          <span className="gradient-text">Writing</span>
        </h1>
        <p className="text-slate-400 max-w-2xl">
          Articles on microfluidics, building deep-tech companies, and lessons from the energy industry.
          Published on the <a href="https://interfacefluidics.com/blog" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300">Interface Fluidics blog</a>.
        </p>
      </header>

      <section className="mb-16">
        <h2 className="text-xl font-semibold text-slate-100 mb-6 flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-cyan-500" />
          Articles on Interface Fluidics
        </h2>

        <div className="space-y-6">
          {interfacePosts.map((post) => (
            <article key={post.url} className="flow-card rounded-lg p-6 group">
              <a href={post.url} target="_blank" rel="noopener noreferrer" className="block relative z-10">
                <div className="flex items-center gap-3 mb-3">
                  <time className="text-xs text-cyan-500 font-mono">
                    {post.date}
                  </time>
                  <div className="flex gap-2">
                    {post.tags.map(tag => (
                      <span key={tag} className="text-xs px-2 py-0.5 rounded bg-violet-500/10 text-violet-400 border border-violet-500/20">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-slate-100 group-hover:text-cyan-400 transition-colors mb-2">
                  {post.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {post.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm text-cyan-400 group-hover:text-cyan-300">
                  Read on Interface Fluidics <span aria-hidden="true">↗</span>
                </span>
              </a>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-slate-100 mb-6 flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-violet-500" />
          Conference Presentations
        </h2>

        <div className="space-y-4">
          {[
            { title: "Screening High Temperature Foams with Microfluidics for Thermal Recovery Processes", venue: "SPE Thermal Well Integrity Symposium", year: "2023" },
            { title: "Rapid Microfluidic Analysis of Thermal Foam Stability at 250°C", venue: "ADIPEC", year: "2017" },
            { title: "Measurement of Propane and Butane Diffusion into Heavy Oil using Microfluidics", venue: "ADIPEC", year: "2018" },
            { title: "Microfluidics at 1000 bar: Applications in the Energy Industry", venue: "ACPA", year: "2022" },
            { title: "Commercialization of Microfluidics for Oil and Gas Applications", venue: "Microfluidics and Energy Symposium", year: "2021" }
          ].map((talk, i) => (
            <div key={i} className="flow-card rounded-lg p-4">
              <p className="text-slate-100 font-medium text-sm">{talk.title}</p>
              <p className="text-xs text-slate-500 mt-1">{talk.venue} · {talk.year}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
