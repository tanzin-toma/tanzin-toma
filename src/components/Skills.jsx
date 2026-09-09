import { motion, useInView } from 'motion/react'
import { useRef } from 'react'

const skills = [
  { name: 'Graphic Design', level: 95, color: '#1677FF' },
  { name: 'Digital Marketing', level: 90, color: '#38BDF8' },
  { name: 'SEO', level: 85, color: '#1677FF' },
  { name: 'Social Media Management', level: 92, color: '#38BDF8' },
  { name: 'Facebook Ads', level: 88, color: '#1677FF' },
  { name: 'Google Ads', level: 82, color: '#38BDF8' },
  { name: 'Content Creation', level: 90, color: '#1677FF' },
  { name: 'Business Strategy', level: 78, color: '#38BDF8' },
  { name: 'Landing Page Design', level: 85, color: '#1677FF' },
  { name: 'Keyword Research', level: 80, color: '#38BDF8' },
]

const tools = [
  { name: 'Adobe Photoshop', level: 90, color: '#1677FF' },
  { name: 'Adobe Illustrator', level: 88, color: '#38BDF8' },
  { name: 'Figma', level: 85, color: '#1677FF' },
  { name: 'Canva Pro', level: 92, color: '#38BDF8' },
  { name: 'Google Analytics', level: 80, color: '#1677FF' },
  { name: 'Meta Business Suite', level: 85, color: '#38BDF8' },
]

export default function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="skills" className="section-padding relative">
      <div ref={ref} className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            My <span className="gradient-text">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-[#1677FF] mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <motion.h3
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl font-heading font-bold text-white mb-8"
            >
              Professional Skills
            </motion.h3>
            <div className="space-y-5">
              {skills.map((skill, i) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 + i * 0.06 }}
                >
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-heading font-medium text-white">{skill.name}</span>
                    <span className="text-sm font-heading" style={{ color: skill.color }}>{skill.level}%</span>
                  </div>
                  <div className="h-2 bg-[#0B2A5B]/60 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: `linear-gradient(90deg, ${skill.color}, ${skill.color}88)` }}
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${skill.level}%` } : {}}
                      transition={{ duration: 1.2, delay: 0.5 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <motion.h3
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xl font-heading font-bold text-white mb-8"
            >
              Tools & Platforms
            </motion.h3>
            <div className="space-y-5">
              {tools.map((tool, i) => (
                <motion.div
                  key={tool.name}
                  initial={{ opacity: 0, x: 30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.5 + i * 0.1 }}
                >
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-heading font-medium text-white">{tool.name}</span>
                    <span className="text-sm font-heading" style={{ color: tool.color }}>{tool.level}%</span>
                  </div>
                  <div className="h-2 bg-[#0B2A5B]/60 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: `linear-gradient(90deg, ${tool.color}, ${tool.color}88)` }}
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${tool.level}%` } : {}}
                      transition={{ duration: 1.2, delay: 0.7 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="mt-10 glass-card p-6"
            >
              <h4 className="text-lg font-heading font-bold text-white mb-4">Languages</h4>
              <div className="flex flex-wrap gap-3">
                {[
                  { name: 'Bangla', level: 'Native' },
                  { name: 'English', level: 'Professional' },
                ].map((lang, i) => (
                  <motion.div
                    key={lang.name}
                    className="px-4 py-2 text-sm font-heading rounded-full border border-[#1677FF]/20 text-[#AAB4C3] hover:border-[#1677FF]/50 hover:text-white transition-all cursor-default"
                    whileHover={{ scale: 1.05, y: -2 }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.4, delay: 1.1 + i * 0.1 }}
                  >
                    {lang.name} — {lang.level}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
