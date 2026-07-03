import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';

interface SplashScreenProps {
  onComplete: () => void;
}

interface TwinkleStar {
  x: number;
  y: number;
  size: number;
  twinkle: number;
  twinkleSpeed: number;
}

interface CosmicDust {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  alphaSpeed: number;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // 1. Page Load Event Monitor
  useEffect(() => {
    const handleLoad = () => {
      setIsLoaded(true);
    };

    if (document.readyState === 'complete') {
      setIsLoaded(true);
    } else {
      window.addEventListener('load', handleLoad);
      return () => window.removeEventListener('load', handleLoad);
    }
  }, []);

  // 2. Simulated Progress and 3.2s Minimum Timer (matching sequential text timings)
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    const startTime = Date.now();
    const minDuration = 3200; // 3.2s minimum duration

    const updateProgress = () => {
      const elapsed = Date.now() - startTime;

      if (elapsed < minDuration) {
        // Curve to simulate loading up to 90%
        const simulatedProgress = (elapsed / minDuration) * 90;
        setProgress(Math.round(simulatedProgress));
      } else {
        // Minimum duration reached, check if window load has completed
        if (isLoaded) {
          setProgress(100);
          clearInterval(interval);
          // Allow the progress bar to dwell at 100% momentarily before warp-dissolving
          const timer = setTimeout(() => {
            onComplete();
          }, 450);
          return () => clearTimeout(timer);
        } else {
          // Slowly crawl up to 99% if the page assets are still downloading
          setProgress((prev) => {
            if (prev >= 99) return prev;
            return prev + 1;
          });
        }
      }
    };

    interval = setInterval(updateProgress, 35);
    return () => clearInterval(interval);
  }, [isLoaded, onComplete]);

  // 3. Canvas Space Dust & Stars Animation Engine
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let stars: TwinkleStar[] = [];
    let dust: CosmicDust[] = [];

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    // Initialize Twinkling Stars
    const generateStars = () => {
      stars = [];
      const starCount = Math.floor((canvas.width * canvas.height) / 11000);
      for (let i = 0; i < Math.min(220, starCount); i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: 0.4 + Math.random() * 1.2,
          twinkle: Math.random(),
          twinkleSpeed: 0.003 + Math.random() * 0.01,
        });
      }
    };
    generateStars();

    // Initialize Cosmic Dust (Drifting slowly)
    const generateDust = () => {
      dust = [];
      for (let i = 0; i < 75; i++) {
        dust.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          // Slow drifting velocities
          vx: 0.04 + Math.random() * 0.08,
          vy: -0.02 - Math.random() * 0.04,
          size: 0.6 + Math.random() * 1.4,
          alpha: Math.random(),
          alphaSpeed: 0.005 + Math.random() * 0.01,
        });
      }
    };
    generateDust();

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw Twinkling Background Stars
      stars.forEach((s) => {
        s.twinkle += s.twinkleSpeed;
        if (s.twinkle > 1) s.twinkle = 0;

        const opacity = 0.2 + Math.abs(Math.sin(s.twinkle * Math.PI * 2)) * 0.65;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${opacity * 0.55})`;
        ctx.fill();
      });

      // Draw Slow Drifting Cosmic Dust
      dust.forEach((d) => {
        d.x += d.vx;
        d.y += d.vy;
        d.alpha += d.alphaSpeed;

        if (d.alpha > 1 || d.alpha < 0) {
          d.alphaSpeed = -d.alphaSpeed;
        }

        // Wrap around boundaries
        if (d.x > canvas.width) d.x = 0;
        if (d.y < 0) d.y = canvas.height;

        const currentAlpha = Math.max(0, Math.min(1, d.alpha));
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.size, 0, Math.PI * 2);
        // Soft white-blue glow for space dust
        ctx.fillStyle = `rgba(224, 242, 254, ${currentAlpha * 0.3})`;
        ctx.fill();
      });

      animationId = requestAnimationFrame(loop);
    };

    loop();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0, filter: 'blur(16px)', scale: 1.08 }}
      transition={{ duration: 1.0, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#000000] text-white select-none overflow-hidden font-sans"
    >
      {/* 1. Twinkling / Cosmic Dust Canvas Backdrop */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-10" />

      {/* 2. Soft Centered Blue-White Ambient Glow */}
      <div className="absolute w-[450px] h-[450px] rounded-full bg-blue-500/5 blur-3xl pointer-events-none z-15" />

      {/* 3. Faint Trajectory / Keplerian Orbit Lines */}
      <div className="absolute inset-0 z-15 pointer-events-none flex items-center justify-center">
        <svg className="w-[320px] h-[320px] opacity-[0.03]" viewBox="0 0 200 200">
          <circle cx="100" cy="100" r="90" fill="none" stroke="white" strokeWidth="0.5" />
          <circle cx="100" cy="100" r="75" fill="none" stroke="white" strokeWidth="0.5" strokeDasharray="3 9" />
          <circle cx="100" cy="100" r="50" fill="none" stroke="white" strokeWidth="0.5" />
        </svg>
      </div>

      {/* 4. Translucent Corner HUD Readouts */}
      {/* Top-Left */}
      <div className="absolute top-8 left-8 z-20 text-[9px] text-white/35 tracking-[0.25em] text-left hidden sm:block font-mono uppercase">
        <p className="font-semibold text-white/50 mb-0.5">MISSION PROFILE</p>
        <p>SYSTEM STATUS // NOMINAL</p>
      </div>

      {/* Top-Right */}
      <div className="absolute top-8 right-8 z-20 text-[9px] text-white/35 tracking-[0.25em] text-right hidden sm:block font-mono uppercase">
        <p className="font-semibold text-white/50 mb-0.5">OBSERVATORY LINK</p>
        <p>SECTOR // 0.14-ALPHA</p>
      </div>

      {/* Bottom-Left */}
      <div className="absolute bottom-8 left-8 z-20 text-[9px] text-white/35 tracking-[0.25em] text-left hidden sm:block font-mono uppercase">
        <p>COORD // DEC -62.68°</p>
      </div>

      {/* Bottom-Right */}
      <div className="absolute bottom-8 right-8 z-20 text-[9px] text-white/35 tracking-[0.25em] text-right hidden sm:block font-mono uppercase">
        <p>TELEMETRY // SYNCED</p>
      </div>

      {/* 5. Center Container with Slow Camera Zoom */}
      <motion.div
        animate={{ scale: 1.03 }}
        transition={{ duration: 4.5, ease: "easeOut" }}
        className="relative z-20 flex flex-col items-center max-w-xl px-6 text-center"
      >
        {/* Name Title: Space Grotesk layout with soft glow */}
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.2, ease: "easeOut" }}
          className="text-4xl sm:text-5xl font-black tracking-[0.3em] md:tracking-[0.38em] text-white uppercase select-none leading-none ml-[0.3em] mb-8"
          style={{
            textShadow: '0 0 15px rgba(255, 255, 255, 0.4)'
          }}
        >
          SADULA VIGNESH
        </motion.h1>

        {/* Sequential Subtitles (Staggered Delays) */}
        <div className="flex flex-col gap-2 font-mono tracking-[0.25em] text-neutral-400 font-semibold text-[9px] sm:text-[10px] uppercase">
          {/* Subtitle Line 1 */}
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 1.1, ease: "easeOut" }}
          >
            A CURIOUS DEVELOPER
          </motion.p>

          {/* Subtitle Line 2 */}
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 1.8, ease: "easeOut" }}
          >
            WHO CHOOSES TO BUILD THINGS DIFFERENTLY
          </motion.p>

          {/* Welcome Message */}
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 2.5, ease: "easeOut" }}
            className="text-white mt-4 tracking-[0.3em]"
          >
            WELCOME TO MY DIGITAL UNIVERSE
          </motion.p>
        </div>

        {/* Minimal Progress Line Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.55 }}
          transition={{ duration: 0.8, delay: 3.1 }}
          className="w-32 h-[1px] bg-neutral-900 overflow-hidden relative mt-8 rounded-full"
        >
          <motion.div
            className="h-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.7)]"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.1, ease: "easeOut" }}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
