import { useRef, useMemo, useEffect, useState } from 'react'
import { motion, useInView } from 'motion/react'
import { ArrowDown, ExternalLink } from 'lucide-react'
import Scene3D from './Scene3D'
import heroImg from '../assets/hero.png'

export default function Hero() {
  const ref = useRef(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouse = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20
      const y = (e.clientY / window.innerHeight - 0.5) * 20
      setMousePos({ x, y })
    }
    window.addEventListener('mousemove', handleMouse)
    return () => window.removeEventListener('mousemove', handleMouse)
  }, [])

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <Scene3D />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6 w-full py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* LEFT - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.p
              className="text-sm md:text-base font-heading text-[#38BDF8] tracking-[0.3em] uppercase mb-4"
              initial={{ opacity: 0, letterSpacing: '0.5em' }}
              animate={{ opacity: 1, letterSpacing: '0.3em' }}
              transition={{ duration: 1.5, delay: 0.3 }}
            >
              Welcome to
            </motion.p>

            <motion.h1
              className="text-5xl md:text-6xl lg:text-7xl font-display font-extrabold leading-tight mb-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <span className="text-white">TOMA'S</span>
              <br />
              <span className="gradient-text">QUEST</span>
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl font-heading font-medium text-white mb-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              Hello, I'm <span className="text-[#38BDF8]">Toma</span>
            </motion.p>

            <motion.p
              className="text-base md:text-lg text-[#1677FF] font-heading font-medium mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              Graphic Designer & Digital Marketing Specialist
            </motion.p>

            <motion.p
              className="text-[#AAB4C3] max-w-lg mb-10 text-base leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.9 }}
            >
              I create visually compelling designs and digital strategies that help
              brands communicate, connect, and grow.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.1 }}
            >
              <motion.a
                href="#portfolio"
                className="px-8 py-3.5 bg-[#1677FF] text-white font-heading font-semibold rounded-full hover:bg-[#0B2A5B] transition-all duration-300 animate-pulse-glow flex items-center gap-2"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                Explore My Work
              </motion.a>
              <motion.a
                href="#contact"
                className="px-8 py-3.5 border border-white/20 text-white font-heading font-semibold rounded-full hover:bg-white/5 transition-all duration-300 flex items-center gap-2"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                Let's Connect
              </motion.a>
            </motion.div>
          </motion.div>

          {/* RIGHT - Profile Photo in Glass Card */}
          <motion.div
            className="flex justify-center lg:justify-end"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="relative"
              style={{ perspective: '1000px' }}
            >
              {/* Orbital rings */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div
                  className="w-[340px] h-[340px] md:w-[420px] md:h-[420px] rounded-full border border-[#1677FF]/20"
                  style={{
                    animation: 'orbital 20s linear infinite',
                    position: 'absolute',
                  }}
                />
                <div
                  className="w-[280px] h-[280px] md:w-[360px] md:h-[360px] rounded-full border border-[#38BDF8]/15"
                  style={{
                    animation: 'orbital-reverse 25s linear infinite',
                    position: 'absolute',
                  }}
                />
              </div>

              {/* Floating particles around photo */}
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1.5 h-1.5 rounded-full bg-[#1677FF]"
                  style={{
                    left: `${50 + Math.cos(i * 0.785) * 45}%`,
                    top: `${50 + Math.sin(i * 0.785) * 45}%`,
                  }}
                  animate={{
                    opacity: [0.2, 0.8, 0.2],
                    scale: [0.8, 1.5, 0.8],
                  }}
                  transition={{
                    duration: 3,
                    delay: i * 0.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              ))}

              {/* Glass card with photo */}
              <motion.div
                className="relative w-[280px] h-[340px] md:w-[340px] md:h-[420px] rounded-2xl overflow-hidden glow-strong"
                style={{
                  background: 'linear-gradient(135deg, rgba(7, 26, 61, 0.6), rgba(11, 42, 91, 0.3))',
                  border: '1px solid rgba(22, 119, 255, 0.2)',
                  backdropFilter: 'blur(20px)',
                  transform: `rotateY(${mousePos.x * 0.15}deg) rotateX(${-mousePos.y * 0.15}deg)`,
                  transition: 'transform 0.3s ease-out',
                }}
                whileHover={{ scale: 1.02 }}
              >
                <img
                  src={heroImg}
                  alt="Toma - Graphic Designer"
                  className="w-full h-full object-cover"
                  style={{ filter: 'brightness(1.05) contrast(1.05)' }}
                />

                {/* Blue overlay glow at bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-[#1677FF]/30 to-transparent" />

                {/* Corner accents */}
                <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-[#1677FF]/40 rounded-tl-2xl" />
                <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-[#38BDF8]/40 rounded-br-2xl" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ArrowDown size={24} className="text-[#AAB4C3]" />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#05070B] pointer-events-none z-[5]" />
    </section>
  )
}
