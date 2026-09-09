import { motion, useInView } from 'motion/react'
import { useRef, useState, useEffect } from 'react'
import { Palette, Share2, Megaphone, Search, Target, Gem } from 'lucide-react'

const services = [
  {
    title: 'Graphic Design',
    icon: Palette,
    desc: 'Eye-catching logos, brand identities, marketing materials, and visual assets that make your brand unforgettable.',
    color: '#1677FF',
  },
  {
    title: 'Social Media Design',
    icon: Share2,
    desc: 'Scroll-stopping social media posts, stories, and campaign visuals optimized for engagement across all platforms.',
    color: '#38BDF8',
  },
  {
    title: 'Digital Marketing',
    icon: Megaphone,
    desc: 'Comprehensive digital marketing strategies encompassing SEO, content marketing, email campaigns, and analytics.',
    color: '#1677FF',
  },
  {
    title: 'SEO',
    icon: Search,
    desc: 'Search engine optimization that improves rankings, drives organic traffic, and establishes your online authority.',
    color: '#38BDF8',
  },
  {
    title: 'Facebook & Google Ads',
    icon: Target,
    desc: 'Precision-targeted advertising campaigns on Facebook, Instagram, and Google that maximize ROI and conversions.',
    color: '#1677FF',
  },
  {
    title: 'Branding & Visual Content',
    icon: Gem,
    desc: 'Complete brand development from strategy to execution — visual guidelines, content systems, and brand storytelling.',
    color: '#38BDF8',
  },
]

function ServiceCard({ service, index, isInView }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const cardRef = useRef(null)

  const handleMouse = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 15
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -15
    setMousePos({ x, y })
  }

  const handleMouseLeave = () => setMousePos({ x: 0, y: 0 })

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50, rotateX: 15 }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.2 + index * 0.12 }}
      onMouseMove={handleMouse}
      onMouseLeave={handleMouseLeave}
      className="glass-card p-8 group cursor-default relative overflow-hidden"
      style={{
        perspective: '1000px',
        transform: `rotateY(${mousePos.x}deg) rotateX(${mousePos.y}deg)`,
        transition: 'transform 0.2s ease-out, box-shadow 0.3s ease',
      }}
    >
      {/* Glow overlay on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(400px circle at ${(mousePos.x / 15 + 0.5) * 100}% ${(mousePos.y / -15 + 0.5) * 100}%, ${service.color}15, transparent 60%)`,
        }}
      />

      <motion.div
        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 relative z-10"
        style={{ background: `${service.color}12` }}
        whileHover={{ rotate: 10, scale: 1.1 }}
      >
        <service.icon size={28} style={{ color: service.color }} />
      </motion.div>

      <h3 className="text-xl font-heading font-bold text-white mb-3 relative z-10">
        {service.title}
      </h3>
      <p className="text-[#AAB4C3] text-sm leading-relaxed relative z-10">{service.desc}</p>

      <div
        className="absolute bottom-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(90deg, transparent, ${service.color}, transparent)` }}
      />
    </motion.div>
  )
}

export default function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="services" className="section-padding relative">
      <div className="mesh-gradient absolute inset-0 opacity-20" />
      <div ref={ref} className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            My <span className="gradient-text">Services</span>
          </h2>
          <div className="w-20 h-1 bg-[#1677FF] mx-auto rounded-full" />
          <p className="text-[#AAB4C3] mt-6 max-w-lg mx-auto">
            Premium creative and digital solutions tailored to elevate your brand
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  )
}
