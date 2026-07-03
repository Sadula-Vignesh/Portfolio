import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const navLinks = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Contact', id: 'contact' }
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // States for the sliding hover pill background
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [lastHoveredId, setLastHoveredId] = useState<string | null>(null);
  const [showHoverPill, setShowHoverPill] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnterItem = (id: string) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setHoveredId(id);
    setLastHoveredId(id);
    setShowHoverPill(true);
  };

  const handleMouseLeaveMenu = () => {
    setHoveredId(null);
    // Start 3-second timer to fade out the hover pill
    timeoutRef.current = setTimeout(() => {
      setShowHoverPill(false);
    }, 3000);
  };

  // Clear timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  // 1. Monitor scroll to shrink navbar height
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 40);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 2. Track which section is in view using IntersectionObserver
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-40% 0px -50% 0px', // trigger when section occupies the mid-upper viewport
      threshold: 0
    };

    const sectionElements = navLinks.map(link => document.getElementById(link.id));

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sectionElements.forEach(el => {
      if (el) observer.observe(el);
    });

    return () => {
      sectionElements.forEach(el => {
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  // 3. Smooth scroll handler
  const handleScrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Framer Motion Hamburger menu variants
  const line1Variants = {
    closed: { rotate: 0, y: 0 },
    open: { rotate: 45, y: 6 }
  };
  const line2Variants = {
    closed: { opacity: 1 },
    open: { opacity: 0 }
  };
  const line3Variants = {
    closed: { rotate: 0, y: 0 },
    open: { rotate: -45, y: -6 }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -50, x: '-50%', opacity: 0 }}
        animate={{ y: 0, x: '-50%', opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed left-1/2 z-40 transition-all duration-500 ease-out border rounded-full ${
          isScrolled 
            ? 'top-4 w-[85%] md:w-[72%] py-3 bg-neutral-950/80 backdrop-blur-lg border-neutral-800/60 shadow-[0_12px_40px_rgba(0,0,0,0.8)] shadow-purple-500/5' 
            : 'top-6 w-[90%] md:w-[80%] py-4.5 bg-neutral-950/55 backdrop-blur-md border-neutral-850/30 shadow-[0_8px_32px_rgba(0,0,0,0.5)] shadow-purple-500/2'
        }`}
      >
        <div className="w-full px-6 md:px-10 flex items-center justify-between">
          {/* Logo Name (Space Grotesk Font) */}
          <button 
            onClick={() => handleScrollToSection('home')}
            className="text-xs md:text-sm font-black tracking-[0.18em] text-white uppercase select-none cursor-pointer focus:outline-none hover:scale-[1.02] active:scale-95 transition-transform duration-300"
            style={{
              textShadow: '0 0 10px rgba(255, 255, 255, 0.3)'
            }}
          >
            Sadula Vignesh
          </button>

          {/* Desktop Nav links */}
          <div 
            className="hidden md:flex items-center gap-2"
            onMouseLeave={handleMouseLeaveMenu}
          >
            {navLinks.map(link => {
              const isPillActive = showHoverPill && (hoveredId ? hoveredId === link.id : lastHoveredId === link.id);
              const isActiveSection = activeSection === link.id;
              
              return (
                <button
                  key={link.id}
                  onMouseEnter={() => handleMouseEnterItem(link.id)}
                  onClick={() => handleScrollToSection(link.id)}
                  className={`relative px-4 py-1.5 text-[10px] md:text-xs tracking-[0.18em] uppercase font-mono font-medium focus:outline-none transition-colors duration-300 cursor-pointer rounded-full ${
                    isPillActive 
                      ? 'text-black font-bold' 
                      : (isActiveSection ? 'text-white font-semibold' : 'text-neutral-400 hover:text-neutral-200')
                  }`}
                >
                  <span className="relative z-10">{link.label}</span>
                  
                  {/* Sliding hover pill background */}
                  {isPillActive && (
                    <motion.div
                      layoutId={hoveredId ? "hover-pill-bg" : undefined}
                      className="absolute inset-0 bg-white rounded-full -z-10 shadow-[0_4px_12px_rgba(255,255,255,0.25)]"
                      transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                    />
                  )}
                  
                  {/* Sliding active underline indicator (only show if hover pill is NOT on this item) */}
                  {isActiveSection && !isPillActive && (
                    <motion.div
                      layoutId="active-nav-underline"
                      className="absolute bottom-1 left-4 right-4 h-[1.5px] bg-gradient-to-r from-blue-400 to-indigo-500 shadow-[0_0_8px_rgba(59,130,246,0.6)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Mobile hamburger button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden flex flex-col justify-between w-6 h-4.5 focus:outline-none cursor-pointer z-50 relative"
            aria-label="Toggle Menu"
          >
            <motion.span 
              variants={line1Variants}
              animate={isMobileMenuOpen ? 'open' : 'closed'}
              transition={{ duration: 0.25 }}
              className="w-full h-[1.5px] bg-white rounded-full origin-left"
            />
            <motion.span 
              variants={line2Variants}
              animate={isMobileMenuOpen ? 'open' : 'closed'}
              transition={{ duration: 0.15 }}
              className="w-full h-[1.5px] bg-white rounded-full"
            />
            <motion.span 
              variants={line3Variants}
              animate={isMobileMenuOpen ? 'open' : 'closed'}
              transition={{ duration: 0.25 }}
              className="w-full h-[1.5px] bg-white rounded-full origin-left"
            />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop click dismiss */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.65 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-[#000] z-40 pointer-events-auto md:hidden"
            />

            {/* Mobile Slide-in Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 220 }}
              className="fixed inset-y-0 right-0 w-[260px] bg-black/85 backdrop-blur-xl border-l border-neutral-850/60 z-45 flex flex-col p-8 pt-28 gap-6 md:hidden shadow-2xl rounded-l-3xl"
            >
              {navLinks.map(link => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => handleScrollToSection(link.id)}
                    className={`text-left text-xs tracking-[0.2em] uppercase font-mono font-medium focus:outline-none transition-colors duration-300 py-2 w-full border-b border-neutral-900/40 cursor-pointer ${
                      isActive ? 'text-white font-bold' : 'text-neutral-400 hover:text-neutral-200'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
