import { motion, useInView } from 'motion/react'
import { useRef, useState } from 'react'
import { Mail, Phone, MapPin, Send, ExternalLink, Globe, Code2 } from 'lucide-react'

const contactInfo = [
  { icon: Phone, label: 'Phone', value: '01715-950308', color: '#1677FF', href: 'tel:+8801715950308' },
  { icon: Globe, label: 'LinkedIn', value: 'toma-akter', color: '#38BDF8', href: 'https://www.linkedin.com/in/toma-akter/', external: true },
  { icon: Code2, label: 'GitHub', value: 'tanzin-toma', color: '#1677FF', href: 'https://github.com/tanzin-toma', external: true },
]

const socialLinks = [
  { label: 'Behance', value: 'tomaakter4', href: 'https://www.behance.net/tomaakter4', icon: ExternalLink },
]

export default function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
    setFormState({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="section-padding relative">
      <div className="mesh-gradient absolute inset-0 opacity-30" />
      <div ref={ref} className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-[#1677FF] mx-auto rounded-full" />
          <p className="text-[#AAB4C3] mt-6 max-w-lg mx-auto">
            Have a project in mind? Let's create something extraordinary together.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-6 mb-16">
          {contactInfo.map((info, i) => (
            <motion.a
              key={info.label}
              href={info.href}
              target={info.external ? '_blank' : undefined}
              rel={info.external ? 'noopener noreferrer' : undefined}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
              className="glass-card p-5 text-center group hover:border-[#1677FF]/30 transition-all duration-300"
              whileHover={{ y: -5, scale: 1.02 }}
            >
              <motion.div
                className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3"
                style={{ background: `${info.color}12` }}
                whileHover={{ rotate: 10 }}
              >
                <info.icon size={20} style={{ color: info.color }} />
              </motion.div>
              <p className="text-xs text-[#AAB4C3] uppercase tracking-wider mb-1">{info.label}</p>
              <p className="text-white font-heading font-medium text-sm">{info.value}</p>
            </motion.a>
          ))}

          <motion.a
            href="https://www.behance.net/tomaakter4"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="glass-card p-5 text-center group hover:border-[#1677FF]/30 transition-all duration-300"
            whileHover={{ y: -5, scale: 1.02 }}
          >
            <motion.div
              className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3 bg-[#1677FF]/10"
              whileHover={{ rotate: 10 }}
            >
              <ExternalLink size={20} className="text-[#38BDF8]" />
            </motion.div>
            <p className="text-xs text-[#AAB4C3] uppercase tracking-wider mb-1">Behance</p>
            <p className="text-white font-heading font-medium text-sm">tomaakter4</p>
          </motion.a>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3 className="text-2xl font-heading font-bold text-white mb-6">
              Let's Work Together
            </h3>
            <p className="text-[#AAB4C3] leading-relaxed mb-8">
              I'm always excited to collaborate on new projects. Whether you need a brand refresh,
              a digital marketing strategy, or stunning social media content — let's make it happen.
            </p>

            <div className="glass-card p-6 space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#1677FF]/10 flex items-center justify-center">
                  <MapPin size={18} className="text-[#1677FF]" />
                </div>
                <div>
                  <p className="text-xs text-[#AAB4C3] uppercase tracking-wider">Location</p>
                  <p className="text-white font-heading text-sm">Bangladesh</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#1677FF]/10 flex items-center justify-center">
                  <Mail size={18} className="text-[#1677FF]" />
                </div>
                <div>
                  <p className="text-xs text-[#AAB4C3] uppercase tracking-wider">Available For</p>
                  <p className="text-white font-heading text-sm">Freelance & Full-time Projects</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <form onSubmit={handleSubmit} className="glass-card p-8 space-y-5">
              <div>
                <label className="block text-sm font-heading font-medium text-[#AAB4C3] mb-2">Name</label>
                <input
                  type="text"
                  value={formState.name}
                  onChange={(e) => setFormState(s => ({ ...s, name: e.target.value }))}
                  placeholder="Your Name"
                  required
                  className="w-full px-4 py-3 bg-[#05070B]/60 rounded-xl border border-white/10 text-white font-body text-sm focus:border-[#1677FF] focus:outline-none transition-colors placeholder:text-white/20"
                />
              </div>
              <div>
                <label className="block text-sm font-heading font-medium text-[#AAB4C3] mb-2">Email</label>
                <input
                  type="email"
                  value={formState.email}
                  onChange={(e) => setFormState(s => ({ ...s, email: e.target.value }))}
                  placeholder="your@email.com"
                  required
                  className="w-full px-4 py-3 bg-[#05070B]/60 rounded-xl border border-white/10 text-white font-body text-sm focus:border-[#1677FF] focus:outline-none transition-colors placeholder:text-white/20"
                />
              </div>
              <div>
                <label className="block text-sm font-heading font-medium text-[#AAB4C3] mb-2">Message</label>
                <textarea
                  rows={5}
                  value={formState.message}
                  onChange={(e) => setFormState(s => ({ ...s, message: e.target.value }))}
                  placeholder="Tell me about your project..."
                  required
                  className="w-full px-4 py-3 bg-[#05070B]/60 rounded-xl border border-white/10 text-white font-body text-sm focus:border-[#1677FF] focus:outline-none transition-colors resize-none placeholder:text-white/20"
                />
              </div>
              <motion.button
                type="submit"
                className="w-full px-8 py-3.5 bg-[#1677FF] text-white font-heading font-semibold rounded-full flex items-center justify-center gap-2 hover:bg-[#0B2A5B] transition-all duration-300"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                {submitted ? (
                  <>Message Sent!</>
                ) : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
