import { motion, useInView } from 'motion/react'
import { useRef } from 'react'
import { Palette, Megaphone, Search, Share2, BarChart3, Eye } from 'lucide-react'

const roles = [
  { title: 'Graphic Designer', icon: Palette, desc: 'Creating visually stunning designs that capture attention and communicate brand stories with impact.' },
  { title: 'Digital Marketing Specialist', icon: Megaphone, desc: 'Developing data-driven marketing strategies that increase visibility, engagement, and conversions.' },
  { title: 'SEO Specialist', icon: Search, desc: 'Optimizing websites and content to rank higher on search engines and drive organic traffic growth.' },
  { title: 'Social Media Manager', icon: Share2, desc: 'Building and managing social media presences that foster community and brand loyalty.' },
  { title: 'Content Creator', icon: BarChart3, desc: 'Producing compelling visual and written content that resonates with target audiences.' },
]

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="section-padding relative">
      <div className="mesh-gradient absolute inset-0 opacity-30" />
      <div ref={ref} className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 bg-[#1677FF] mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-2xl font-heading font-bold text-white mb-6">
              Who I Am
            </h3>
            <p className="text-[#AAB4C3] leading-relaxed text-base mb-6">
              I'm Toma — a passionate Graphic Designer and Digital Marketing Specialist with
              a keen eye for visual storytelling and a deep understanding of digital ecosystems.
              I blend creativity with strategy to craft designs and campaigns that don't just look
              beautiful — they perform.
            </p>
            <p className="text-[#AAB4C3] leading-relaxed text-base mb-8">
              From brand identities to social media strategies, from SEO optimization to
              compelling ad campaigns — I help businesses establish a powerful digital presence
              that drives real results. Every project I take on is an opportunity to push creative
              boundaries while staying laser-focused on goals.
            </p>

            <div className="glass-card p-6">
              <h4 className="text-lg font-heading font-bold text-white mb-4">Core Philosophy</h4>
              <div className="grid grid-cols-2 gap-3">
                {['Design with Purpose', 'Strategy-Driven Creativity', 'Results Over Aesthetics', 'Continuous Learning'].map((item, i) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                    className="flex items-center gap-2 text-[#AAB4C3]"
                  >
                    <div className="w-2 h-2 bg-[#1677FF] rounded-full" />
                    <span className="text-sm">{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-4"
          >
            <h3 className="text-2xl font-heading font-bold text-white mb-6">
              What I Do
            </h3>
            {roles.map((role, i) => (
              <motion.div
                key={role.title}
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="glass-card p-5 flex items-start gap-4 group hover:border-[#1677FF]/30 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-[#1677FF]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#1677FF]/20 transition-colors">
                  <role.icon size={20} className="text-[#1677FF]" />
                </div>
                <div>
                  <h4 className="text-white font-heading font-semibold text-sm mb-1">{role.title}</h4>
                  <p className="text-[#AAB4C3] text-xs leading-relaxed">{role.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
