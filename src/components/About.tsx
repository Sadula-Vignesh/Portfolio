export default function About({ id }: { id: string }) {
  return (
    <section id={id} className="relative w-full min-h-screen flex items-center justify-center bg-black text-white px-6 py-24 border-t border-neutral-900 overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 rounded-full bg-blue-500/5 blur-3xl pointer-events-none" />
      
      <div className="relative z-10 max-w-[98%] w-[98%] grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
        {/* Left Profile Panel */}
        <div className="lg:col-span-7 border border-neutral-850/60 bg-neutral-950/45 p-8 md:p-10 backdrop-blur-md rounded-3xl shadow-2xl shadow-blue-500/1 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
              <span className="text-[10px] font-mono tracking-[0.25em] text-blue-400 uppercase font-semibold">01 / PROFILE</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black tracking-wide mb-6">ABOUT ME</h2>
            <p className="text-neutral-400 font-light leading-relaxed text-sm md:text-base mb-6">
              Curious and self-driven developer with foundational knowledge in programming and growing expertise in Android development, WordPress, and full-stack web development. Proficient in Python, JavaScript, Django, and SQL with hands-on experience building real-world projects.
            </p>
            <p className="text-neutral-400 font-light leading-relaxed text-sm md:text-base">
              Passionate about mobile apps, 3D animation, and exploring technology across domains. Eager to contribute technical skills toward building innovative solutions in a collaborative environment.
            </p>
            <div className="mt-6">
              <a 
                href="/resume.pdf" 
                download="Vignesh_Sadula_Resume.pdf"
                className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full border border-neutral-800 bg-neutral-950 hover:bg-neutral-900 transition-colors text-[10px] md:text-xs font-bold tracking-wider font-sans select-none text-white cursor-pointer shadow-lg hover:border-blue-500/20 active:scale-95 duration-200"
              >
                <span>DOWNLOAD CV</span>
                <span className="text-blue-400">&#x2193;</span>
              </a>
            </div>
          </div>
          
          <div className="mt-8 border-t border-neutral-900 pt-6 grid grid-cols-2 gap-4">
            <div>
              <span className="text-[10px] font-mono tracking-wider text-neutral-500 block mb-1">INTERESTS</span>
              <span className="text-xs text-neutral-300 font-mono">3D Modeling & VFX</span>
            </div>
            <div>
              <span className="text-[10px] font-mono tracking-wider text-neutral-500 block mb-1">DEVELOPMENT</span>
              <span className="text-xs text-neutral-300 font-mono">Vibe Coding & AI-Assisted</span>
            </div>
          </div>
        </div>

        {/* Right Education Panel */}
        <div className="lg:col-span-5 border border-neutral-850/60 bg-neutral-950/45 p-8 md:p-10 backdrop-blur-md rounded-3xl shadow-2xl shadow-indigo-500/1 flex flex-col">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
            <span className="text-[10px] font-mono tracking-[0.25em] text-indigo-400 uppercase font-semibold">02 / EDUCATION</span>
          </div>
          <h2 className="text-3xl font-black tracking-wide mb-8">MY PATH</h2>
          
          <div className="flex flex-col gap-6 relative pl-4 border-l border-neutral-800">
            {/* Education Items */}
            <div className="relative group">
              <span className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-indigo-400 border border-black group-hover:scale-125 transition-transform duration-300" />
              <span className="text-[10px] font-mono text-neutral-500">2024 - 2028</span>
              <h4 className="text-sm font-bold text-white mt-1">NxtWave Institute of Advanced Technologies (NIAT)</h4>
              <p className="text-xs text-neutral-400 mt-1 font-light">CSE in Data Science and Machine Learning Specialization</p>
            </div>

            <div className="relative group">
              <span className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-neutral-500 border border-black group-hover:scale-125 transition-transform duration-300" />
              <span className="text-[10px] font-mono text-neutral-500">2024 - 2027</span>
              <h4 className="text-sm font-bold text-white mt-1">BITS Pilani, Hyderabad</h4>
              <p className="text-xs text-neutral-400 mt-1 font-light">Bachelor of Science</p>
            </div>

            <div className="relative group">
              <span className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-neutral-500 border border-black group-hover:scale-125 transition-transform duration-300" />
              <span className="text-[10px] font-mono text-neutral-500">2022 - 2024</span>
              <h4 className="text-sm font-bold text-white mt-1">Sri Chaitanya, Bowrampet</h4>
              <p className="text-xs text-neutral-400 mt-1 font-light">Intermediate in MPC</p>
            </div>

            <div className="relative group">
              <span className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-neutral-500 border border-black group-hover:scale-125 transition-transform duration-300" />
              <span className="text-[10px] font-mono text-neutral-500">2015 - 2022</span>
              <h4 className="text-sm font-bold text-white mt-1">Kendriya Vidyalaya Sangathan</h4>
              <p className="text-xs text-neutral-400 mt-1 font-light">Schooling at Bodhan</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
