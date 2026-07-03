export default function Skills({ id }: { id: string }) {
  const skillCategories = [
    { title: 'Web Development', items: ['HTML & CSS', 'Tailwind CSS', 'Bootstrap', 'JavaScript', 'Django', 'PHP'] },
    { title: 'Programming & DB', items: ['Python', 'Node.js', 'C++', 'SQL Database'] },
    { title: 'Tools & Talents', items: ['Android Development', '3D Animation & VFX', 'WordPress', 'ADB & Platform Tools', 'Git & Vercel'] },
  ];

  return (
    <section id={id} className="relative w-full min-h-screen flex items-center justify-center bg-black text-white px-6 py-24 border-t border-neutral-900">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/3 right-1/4 w-80 h-80 rounded-full bg-purple-500/5 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-[98%] w-[98%]">
        <div className="flex items-center gap-3 mb-6 justify-center">
          <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
          <span className="text-[10px] font-mono tracking-[0.25em] text-purple-400 uppercase font-semibold">02 / EXPERTISE</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-black tracking-wide mb-12 font-sans text-center">CORE SKILLS</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skillCategories.map((cat, idx) => (
            <div key={idx} className="border border-neutral-800/65 rounded-3xl bg-neutral-950/40 p-8 backdrop-blur-md shadow-xl shadow-purple-500/1">
              <h3 className="text-xl font-bold tracking-wide mb-5 text-purple-300 font-sans">{cat.title}</h3>
              <ul className="space-y-3.5">
                {cat.items.map((item, index) => (
                  <li key={index} className="flex items-center gap-2.5 text-neutral-400 text-sm md:text-base font-light">
                    <span className="w-1.5 h-1.5 rounded-full bg-neutral-700" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
