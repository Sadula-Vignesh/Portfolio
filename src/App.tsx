import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import Hero from './components/Hero'
import SplashScreen from './components/SplashScreen'
import Navbar from './components/Navbar'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Contact from './components/Contact'

function Home() {
  const [isSplashVisible, setIsSplashVisible] = useState(true)
  const [mountWebGL, setMountWebGL] = useState(false)

  // Reset scroll on load and disable browser scroll restoration history
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
    window.scrollTo(0, 0)
  }, [])

  // Force scroll to top when the splash screen disappears to reveal the home screen cleanly
  useEffect(() => {
    if (!isSplashVisible) {
      window.scrollTo(0, 0)
    }
  }, [isSplashVisible])

  return (
    <div className="bg-black text-white min-h-screen relative">
      <AnimatePresence mode="wait" onExitComplete={() => setMountWebGL(true)}>
        {isSplashVisible && (
          <SplashScreen onComplete={() => setIsSplashVisible(false)} />
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isSplashVisible ? 0 : 1 }}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
      >
        <Navbar />

        <div id="home">
          <Hero mountWebGL={mountWebGL} />
        </div>

        <About id="about" />
        <Skills id="skills" />
        <Projects id="projects" mountWebGL={mountWebGL} />
        <Experience id="experience" />
        <Contact id="contact" />
      </motion.div>
    </div>
  )
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </Router>
  )
}

export default App
