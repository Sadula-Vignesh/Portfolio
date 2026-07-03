import { motion } from 'motion/react'
import Galaxy from './Galaxy'

export default function Hero({ mountWebGL = false }: { mountWebGL?: boolean }) {
  return (
    <section className="relative flex min-h-screen w-full flex-col items-center justify-center bg-black text-white px-6 overflow-hidden">
      {/* Galaxy WebGL starfield animation in background */}
      {mountWebGL && (
        <div className="absolute inset-0 z-0 pointer-events-none opacity-70">
          <Galaxy
            mouseRepulsion={true}
            mouseInteraction={true}
            density={1.2}
            glowIntensity={0.5}
            saturation={0.8}
            hueShift={280} // Deep violet/purple color to match the Projects branding
            twinkleIntensity={0.6}
            rotationSpeed={0.03}
            repulsionStrength={2.5}
            starSpeed={0.3}
            speed={0.8}
            transparent={true}
          />
        </div>
      )}

      {/* Subtle ambient light glow for a premium feel, keeping the overall background black */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.01)_0%,transparent_60%)] pointer-events-none z-0" />
      
      <div className="relative z-10 flex flex-col items-center text-center max-w-4xl">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1.2,
            ease: [0.16, 1, 0.3, 1], // Custom cubic-bezier for a smooth, premium ease-out feel
          }}
          className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-tight text-white select-none"
        >
          Sadula Vignesh
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.5,
            duration: 1.0,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="mt-6 text-lg sm:text-xl md:text-2xl font-light text-neutral-400 tracking-wide font-sans max-w-2xl"
        >
          Full Stack Developer & Designer crafting high-performance digital experiences.
        </motion.p>
      </div>
    </section>
  )
}
