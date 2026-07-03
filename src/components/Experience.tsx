export default function Experience({ id }: { id: string }) {
  const jobs = [
    { year: '2024 - Present', role: 'Full Stack Developer', company: 'Webaura', desc: 'Designing, building, and deploying modern web applications. Integrating responsive frontend designs, developing server-side logic in Python/Django, and managing SQL databases.' },
    { year: '2025', role: 'AI Accelerator Participant', company: 'NxtWave Institute of Advanced Technologies (NIAT)', desc: 'Participated in the intensive AI Accelerator Program. Focused on building production-grade web systems like NxtHub using AI-assisted coding (vibe coding) and collaborative git version control workflows.' },
  ];

  return (
    <section id={id} className="relative w-full min-h-screen flex items-center justify-center bg-black text-white px-6 py-24 border-t border-neutral-900">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/3 w-80 h-80 rounded-full bg-blue-500/5 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-[98%] w-[98%]">
        <div className="flex items-center gap-3 mb-6 justify-center">
          <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
          <span className="text-[10px] font-mono tracking-[0.25em] text-blue-400 uppercase font-semibold">04 / JOURNEY</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-black tracking-wide mb-12 font-sans text-center">EXPERIENCE</h2>

        <div className="relative border-l border-neutral-800 ml-4 md:ml-6 pl-6 md:pl-8 space-y-12">
          {jobs.map((job, idx) => (
            <div key={idx} className="relative">
              {/* Timeline marker */}
              <span className="absolute -left-[31px] md:-left-[39px] top-1.5 w-4 h-4 rounded-full border border-neutral-800 bg-black flex items-center justify-center shadow-lg">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
              </span>

              <div className="border border-neutral-800/65 rounded-3xl bg-neutral-950/40 p-6 md:p-8 backdrop-blur-md shadow-xl shadow-blue-500/0">
                <span className="text-xs font-mono text-blue-400 tracking-wider font-semibold block mb-2">{job.year}</span>
                <h3 className="text-lg md:text-xl font-bold tracking-wide font-sans text-white mb-1">{job.role}</h3>
                <span className="text-sm text-neutral-400 font-sans block mb-4">{job.company}</span>
                <p className="text-neutral-400 font-light text-sm md:text-base leading-relaxed">{job.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
