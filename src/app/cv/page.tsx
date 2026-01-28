export default function CV() {
  return (
    <main className="mx-auto max-w-4xl px-6 pt-32 pb-16">
      <header className="mb-12">
        <h1 className="text-4xl font-bold tracking-tight mb-4">
          <span className="gradient-text">Thomas de Haas</span>
        </h1>
        <p className="text-xl text-cyan-400 mb-2">CEO and Co-Founder</p>
        <p className="text-slate-400 max-w-2xl">
          Building the world's leading high-pressure microfluidic systems for energy applications.
          P.Eng. with expertise spanning reservoir engineering, microfluidics, and deep-tech entrepreneurship.
        </p>
      </header>

      {/* Experience Section */}
      <section className="mb-16">
        <h2 className="text-xl font-semibold text-slate-100 mb-6 flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-cyan-500" />
          Experience
        </h2>

        <div className="space-y-8">
          <div className="flow-card rounded-lg p-6">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
              <div>
                <h3 className="font-semibold text-slate-100">CEO, Co-Founder & Board Member</h3>
                <p className="text-cyan-400">Interface Fluidics</p>
                <p className="text-sm text-slate-500">Edmonton, Canada</p>
              </div>
              <span className="text-sm text-slate-500 font-mono">2025 — Present</span>
            </div>
            <ul className="text-slate-400 text-sm leading-relaxed space-y-2 mb-3">
              <li>• Defining corporate strategy</li>
              <li>• Building team of industry-leading professionals in microfluidics for energy</li>
              <li>• Leading investor relations ($15M CAD raised to date)</li>
              <li>• Leading product definition</li>
            </ul>
            <div className="flex flex-wrap gap-2">
              {["Strategy", "Fundraising", "Team Building", "Product"].map(tag => (
                <span key={tag} className="text-xs px-2 py-1 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flow-card rounded-lg p-6">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
              <div>
                <h3 className="font-semibold text-slate-100">CTO, Co-Founder & Board Member</h3>
                <p className="text-cyan-400">Interface Fluidics</p>
                <p className="text-sm text-slate-500">Edmonton, Canada</p>
              </div>
              <span className="text-sm text-slate-500 font-mono">2016 — 2025</span>
            </div>
            <ul className="text-slate-400 text-sm leading-relaxed space-y-2 mb-3">
              <li>• Developed the world's first commercial PVT system capable of operating at 200°C and 1000 bar</li>
              <li>• Built teams to design and build category-leading high-pressure microfluidic systems</li>
              <li>• Led development of software for automated microfluidic testing and computer vision algorithms</li>
              <li>• Developed IP portfolio for the company (9 patents)</li>
              <li>• Defined corporate strategy around hardware and software development</li>
            </ul>
            <div className="flex flex-wrap gap-2">
              {["High-Pressure Systems", "Computer Vision", "IP Development", "Team Leadership"].map(tag => (
                <span key={tag} className="text-xs px-2 py-1 rounded bg-violet-500/10 text-violet-400 border border-violet-500/20">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flow-card rounded-lg p-6">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
              <div>
                <h3 className="font-semibold text-slate-100">Reservoir Engineer</h3>
                <p className="text-cyan-400">Suncor Energy</p>
                <p className="text-sm text-slate-500">Calgary, Canada</p>
              </div>
              <span className="text-sm text-slate-500 font-mono">2013 — 2016</span>
            </div>
            <ul className="text-slate-400 text-sm leading-relaxed space-y-2 mb-3">
              <li>• Developed novel sub-surface technologies (leading to two patents)</li>
              <li>• Managed reservoir engineering research projects with universities</li>
              <li>• Oversaw testing of completions components at vendor locations</li>
              <li>• Statistical analysis of field pilots to determine performance with limited datasets</li>
              <li>• Deployed laboratory equipment to measure produced fluid properties</li>
            </ul>
            <div className="flex flex-wrap gap-2">
              {["Reservoir Engineering", "Research Management", "Patents", "Field Testing"].map(tag => (
                <span key={tag} className="text-xs px-2 py-1 rounded bg-slate-500/10 text-slate-400 border border-slate-500/20">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="mb-16">
        <h2 className="text-xl font-semibold text-slate-100 mb-6 flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-violet-500" />
          Education
        </h2>

        <div className="space-y-4">
          <div className="flow-card rounded-lg p-6">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
              <div>
                <h3 className="font-semibold text-slate-100">MASc, Mechanical & Industrial Engineering</h3>
                <p className="text-cyan-400 text-sm">University of Toronto</p>
                <p className="text-slate-500 text-sm">Thesis: Microfluidics for Steam Assisted Gravity Drainage and Petroleum Applications</p>
              </div>
              <span className="text-sm text-slate-500 font-mono">2011 — 2013</span>
            </div>
          </div>

          <div className="flow-card rounded-lg p-6">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
              <div>
                <h3 className="font-semibold text-slate-100">BEng, Mechanical Engineering</h3>
                <p className="text-cyan-400 text-sm">University of Victoria</p>
              </div>
              <span className="text-sm text-slate-500 font-mono">2005 — 2010</span>
            </div>
          </div>

          <div className="flow-card rounded-lg p-6">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
              <div>
                <h3 className="font-semibold text-slate-100">Harvard Business School Online</h3>
                <p className="text-slate-500 text-sm">Management courses</p>
              </div>
              <span className="text-sm text-slate-500 font-mono">2018</span>
            </div>
          </div>
        </div>
      </section>

      {/* Publications Section */}
      <section className="mb-16">
        <h2 className="text-xl font-semibold text-slate-100 mb-6 flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-cyan-500" />
          Publications
        </h2>

        <div className="space-y-4">
          {[
            {
              authors: "W Song, TW de Haas, H Fadaei, D Sinton",
              title: "Chip-off-the-old-rock: the study of reservoir-relevant geological processes with real-rock micromodels",
              journal: "Lab on a Chip",
              details: "14 (22), 4382-43"
            },
            {
              authors: "TW de Haas, H Fadaei, U Guerrero, D Sinton",
              title: "Steam-on-a-chip for oil recovery: the role of alkaline additives in steam assisted gravity drainage",
              journal: "Lab on a Chip",
              details: "13 (19), 3832-3839"
            },
            {
              authors: "TW de Haas, H Fadaei, D Sinton",
              title: "Laminated thin-film Teflon chips for petrochemical applications",
              journal: "Lab on a Chip",
              details: "12 (21), 4236-4239"
            },
            {
              authors: "TW de Haas, B Bao, H Acosta Ramirez, A Abedini, D Sinton",
              title: "Screening high-temperature foams with microfluidics for thermal recovery processes",
              journal: "Energy & Fuels",
              details: "35 (9), 7866-7873"
            },
            {
              authors: "H Zhao, S Pierobon, A Pettigrew, J Doan-Prevost, OF Garnier, T de Haas",
              title: "Measurement of propane and butane diffusion into heavy oil using microfluidics",
              journal: "Abu Dhabi International Petroleum Exhibition and Conference",
              details: "D022S165R002"
            },
            {
              authors: "B Bao, A Sanders, G Ren, T de Haas",
              title: "Rapid Microfluidic Analysis of Thermal Foam Stability at 250°C",
              journal: "Abu Dhabi International Petroleum Exhibition and Conference",
              details: "D011S018R003"
            },
            {
              authors: "A Abedini, Z Qi, T de Haas, D O'Brian",
              title: "Large-Scale High-Throughput Sensitivity Analysis of CO2 MMP to Optimize Gas Injection EOR Processes",
              journal: "Abu Dhabi International Petroleum Exhibition and Conference",
              details: "D031S113R006"
            }
          ].map((pub, i) => (
            <div key={i} className="flow-card rounded-lg p-4">
              <p className="text-slate-100 font-medium text-sm mb-1">{pub.title}</p>
              <p className="text-slate-400 text-xs mb-1">{pub.authors}</p>
              <p className="text-cyan-400 text-xs"><em>{pub.journal}</em>, {pub.details}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Patents Section */}
      <section className="mb-16">
        <h2 className="text-xl font-semibold text-slate-100 mb-6 flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-violet-500" />
          Patents
          <span className="text-sm font-normal text-slate-500">(9 patents)</span>
        </h2>

        <div className="grid gap-3 sm:grid-cols-2">
          {[
            { title: "Downhole pressure pulse and pressurized chemical treatment for SAGD startup", id: "CA2832626A1", company: "Suncor Energy" },
            { title: "System and method for heating a bitumen or heavy oil reservoir", id: "CA2932090C", company: "Suncor Energy" },
            { title: "Holder for a microfluidic chip", id: "CA3109002A1", company: "Interface Fluidics" },
            { title: "Microfluidic injection and manifold assembly", id: "CA3075568A1", company: "Interface Fluidics" },
            { title: "Microfluidic assembly and method for operating a microfluidic assembly", id: "WO2023197061A1", company: "Interface Fluidics" },
            { title: "Manifolds for microfluidic chips", id: "CA3217503A1", company: "Interface Fluidics" },
            { title: "Microfluidic devices and systems", id: "CA3053595A1", company: "Interface Fluidics" },
            { title: "Microfluidic devices for assessing thermodynamic properties", id: "CA3199501A1", company: "Interface Fluidics" },
            { title: "Manifolds for microfluidic chips (international)", id: "WO2022251951A1", company: "Interface Fluidics" }
          ].map((patent, i) => (
            <div key={i} className="flow-card rounded-lg p-4">
              <p className="text-slate-100 text-sm font-medium mb-1">{patent.title}</p>
              <p className="text-xs">
                <span className="text-cyan-400 font-mono">{patent.id}</span>
                <span className="text-slate-500"> · {patent.company}</span>
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Awards Section */}
      <section className="mb-16">
        <h2 className="text-xl font-semibold text-slate-100 mb-6 flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-cyan-500" />
          Awards & Recognition
        </h2>

        <div className="grid gap-3 sm:grid-cols-2">
          {[
            { award: "Techstars Energy 2018 Cohort", org: "Techstars", year: "2018" },
            { award: "Creative Destruction Labs Graduate", org: "CDL Rockies", year: "2018" },
            { award: "Outstanding Science And Technology Start-Up", org: "ASTech Foundation", year: "2017" },
            { award: "Accelerate AB Pitch Competition Winner", org: "A100", year: "2017" },
            { award: "G20 Young Entrepreneur Alliance Summit Delegate", org: "Futurpreneur Canada", year: "2017" },
            { award: "The Doghouse Pitch Competition Winner", org: "Global Petroleum Show", year: "2016" },
            { award: "Energy New Ventures Competition (3rd Place)", org: "Hunter Centre", year: "2016" }
          ].map((item, i) => (
            <div key={i} className="flow-card rounded-lg p-4">
              <p className="text-slate-100 text-sm font-medium">{item.award}</p>
              <p className="text-xs text-slate-500">{item.org} · {item.year}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Speaking Section */}
      <section className="mb-16">
        <h2 className="text-xl font-semibold text-slate-100 mb-6 flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-violet-500" />
          Invited Lectures & Presentations
        </h2>

        <div className="space-y-3">
          {[
            { venue: "University of Texas at Austin", topic: "Designing advanced microfluidic systems for oil and gas", year: "2022-2023" },
            { venue: "Interpore Conference", topic: "Microfluidics for Flow and Transport in Porous Media (3hr course)", year: "2024" },
            { venue: "Edmonton Startup Week", topic: "From Spark to Scale: Building Meaningful AI in Startups", year: "2025" },
            { venue: "Society of Rheology Conference", topic: "Development and Commercialization of Microfluidic Fluid Testing", year: "2019" },
            { venue: "ADIPEC", topic: "Rapid Microfluidic Analysis of Thermal Foam Stability at 250°C", year: "2017" },
            { venue: "Association of Chemical Professionals of Alberta", topic: "Microfluidics at 1000 bar", year: "2022" },
            { venue: "SPE Thermal Well Integrity Symposium", topic: "Screening high temperature foams with microfluidics", year: "2023" },
            { venue: "University of Minnesota IPRIME Workshop", topic: "Microfluidic applications in the energy industry", year: "2021" }
          ].map((talk, i) => (
            <div key={i} className="flex items-start gap-4 text-sm">
              <span className="text-slate-500 font-mono w-16 shrink-0">{talk.year}</span>
              <div>
                <span className="text-cyan-400">{talk.venue}</span>
                <span className="text-slate-500"> — </span>
                <span className="text-slate-300">{talk.topic}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Professional Memberships */}
      <section>
        <h2 className="text-xl font-semibold text-slate-100 mb-6 flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-cyan-500" />
          Professional Memberships
        </h2>

        <div className="flex flex-wrap gap-4">
          <div className="flow-card rounded-lg px-4 py-3">
            <p className="text-slate-100 text-sm font-medium">P.Eng.</p>
            <p className="text-xs text-slate-500">APEGA · 2015–Present</p>
          </div>
          <div className="flow-card rounded-lg px-4 py-3">
            <p className="text-slate-100 text-sm font-medium">Member</p>
            <p className="text-xs text-slate-500">Society of Petroleum Engineers · 2013–Present</p>
          </div>
          <div className="flow-card rounded-lg px-4 py-3">
            <p className="text-slate-100 text-sm font-medium">Journal Reviewer</p>
            <p className="text-xs text-slate-500">J. Petroleum Exploration & Production Technology</p>
          </div>
        </div>
      </section>
    </main>
  );
}
