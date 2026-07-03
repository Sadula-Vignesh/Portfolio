export default function Contact({ id }: { id: string }) {
  return (
    <section id={id} className="relative w-full min-h-screen flex items-center justify-center bg-black text-white px-6 py-24 border-t border-neutral-900 overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute bottom-1/4 right-1/3 w-80 h-80 rounded-full bg-purple-500/5 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-[98%] w-[98%] border border-neutral-800/65 rounded-3xl bg-neutral-950/40 p-8 md:p-12 backdrop-blur-md shadow-2xl text-center">
        <div className="flex items-center gap-3 mb-6 justify-center">
          <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
          <span className="text-[10px] font-mono tracking-[0.25em] text-purple-400 uppercase font-semibold">05 / TELEMETRY</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-black tracking-wide mb-6">CONTACT</h2>
        
        <p className="text-neutral-400 font-light leading-relaxed text-base md:text-lg mb-4">
          Want to discuss a project, collaborate, or just say hello? Connect with me directly or send a digital transmission.
        </p>

        <p className="text-neutral-500 font-mono text-sm mb-8">
          Phone: +91 7989537315 | Email: sadulavignesh2005@gmail.com
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a 
            href="mailto:sadulavignesh2005@gmail.com" 
            className="px-8 py-3 rounded-full border border-neutral-800 bg-neutral-950 hover:bg-neutral-900 transition-colors text-sm font-semibold tracking-wider font-sans select-none"
          >
            SND_MAIL@VIGNESH
          </a>
          <a 
            href="https://github.com/sadulavignesh" 
            target="_blank" 
            rel="noreferrer" 
            className="px-8 py-3 rounded-full border border-neutral-800 bg-neutral-950 hover:bg-neutral-900 transition-colors text-sm font-semibold tracking-wider font-sans select-none"
          >
            SYS.GITHUB
          </a>
        </div>
      </div>
    </section>
  );
}
