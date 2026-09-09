import { motion, useInView, AnimatePresence } from 'motion/react'
import { useRef, useState, useEffect } from 'react'
import { ExternalLink, X, ChevronLeft, ChevronRight } from 'lucide-react'

const projects = [
  {
    id: 1,
    title: 'Thai Food Promotional Design',
    category: 'Graphic Design / Social Media Design',
    filter: 'social',
    image: '/portfolio-thaifood.png',
    description: 'A vibrant and appetizing promotional design crafted for a Thai food brand. This piece combines warm, inviting color palettes with bold typography and mouth-watering food photography to create scroll-stopping social media content that drives engagement and orders.',
    tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Canva Pro'],
  },
  {
    id: 2,
    title: 'Creative Brochure Design',
    category: 'Graphic Design / Print Design',
    filter: 'print',
    image: '/portfolio-brochure.png',
    description: 'An elegantly designed brochure that blends modern layout principles with strategic visual hierarchy. This print design showcases how thoughtful composition, typography pairing, and whitespace management can transform brand messaging into a compelling physical experience.',
    tools: ['Adobe InDesign', 'Adobe Illustrator', 'Adobe Photoshop'],
  },
  {
    id: 3,
    title: 'Luxury Footwear Campaign',
    category: 'Graphic Design / Advertising',
    filter: 'advertising',
    image: '/portfolio-footwear.jpg',
    description: 'A premium advertising campaign designed for luxury footwear. This project demonstrates high-end product photography integration, sophisticated color grading, and aspirational lifestyle imagery that elevates the brand perception and drives desire among the target audience.',
    tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Figma'],
  },
]

const filters = [
  { name: 'All', value: 'all' },
  { name: 'Social Media', value: 'social' },
  { name: 'Print Design', value: 'print' },
  { name: 'Advertising', value: 'advertising' },
]

function ProjectCard({ project, index, onClick }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)
  const cardRef = useRef(null)

  const handleMouse = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 15
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -15
    setMousePos({ x, y })
  }

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 })
    setIsHovered(false)
  }

  return (
    <motion.div
      ref={cardRef}
      layout
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      onMouseMove={handleMouse}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={() => onClick(project)}
      className="group cursor-pointer relative rounded-2xl overflow-hidden"
      style={{
        perspective: '1000px',
      }}
    >
      <motion.div
        className="relative rounded-2xl overflow-hidden"
        style={{
          transform: `rotateY(${mousePos.x}deg) rotateX(${mousePos.y}deg)`,
          transition: 'transform 0.2s ease-out',
        }}
        whileHover={{ scale: 1.02 }}
      >
        {/* Blue glow on hover */}
        <div
          className="absolute inset-0 z-20 pointer-events-none transition-opacity duration-500 rounded-2xl"
          style={{
            opacity: isHovered ? 1 : 0,
            boxShadow: '0 0 30px rgba(22, 119, 255, 0.3), 0 0 60px rgba(22, 119, 255, 0.15), 0 0 100px rgba(56, 189, 248, 0.08)',
          }}
        />

        {/* Image */}
        <div className="relative overflow-hidden aspect-[4/5]">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
          />

          {/* Hover overlay */}
          <div
            className="absolute inset-0 z-10 flex flex-col items-center justify-center p-6 transition-all duration-500"
            style={{
              background: isHovered
                ? 'linear-gradient(180deg, rgba(5, 7, 11, 0.85) 0%, rgba(7, 26, 61, 0.95) 100%)'
                : 'linear-gradient(180deg, transparent 50%, rgba(5, 7, 11, 0.8) 100%)',
            }}
          >
            <motion.div
              initial={false}
              animate={isHovered ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.4 }}
              className="text-center"
            >
              <span className="text-xs font-heading text-[#38BDF8] uppercase tracking-wider mb-2 block">
                {project.category}
              </span>
              <h3 className="text-xl font-heading font-bold text-white mb-3">
                {project.title}
              </h3>
              <p className="text-[#AAB4C3] text-sm mb-4 line-clamp-2">
                {project.description}
              </p>
              <div className="inline-flex items-center gap-2 px-5 py-2 bg-[#1677FF] text-white text-sm font-heading font-semibold rounded-full">
                View Project
                <ExternalLink size={14} />
              </div>
            </motion.div>
          </div>

          {/* Corner accent */}
          <div className="absolute top-3 right-3 z-20">
            <div className="w-8 h-8 rounded-full bg-[#1677FF]/20 backdrop-blur-sm flex items-center justify-center border border-[#1677FF]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <ExternalLink size={12} className="text-[#1677FF]" />
            </div>
          </div>
        </div>

        {/* Bottom info bar */}
        <div className="absolute bottom-0 left-0 right-0 z-20 p-4 bg-gradient-to-t from-[#05070B] to-transparent">
          <span className="text-xs font-heading text-[#38BDF8] uppercase tracking-wider">
            {project.category}
          </span>
        </div>
      </motion.div>
    </motion.div>
  )
}

function ProjectModal({ project, onClose }) {
  const [currentIdx, setCurrentIdx] = useState(projects.findIndex(p => p.id === project.id))

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') setCurrentIdx(prev => (prev + 1) % projects.length)
      if (e.key === 'ArrowLeft') setCurrentIdx(prev => (prev - 1 + projects.length) % projects.length)
    }
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const current = projects[currentIdx]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-[#05070B]/95 backdrop-blur-xl" />

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="relative max-w-5xl w-full max-h-[90vh] overflow-y-auto glass-card p-0 rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-30 w-10 h-10 rounded-full bg-[#0B2A5B]/80 backdrop-blur-sm flex items-center justify-center text-white hover:bg-[#1677FF] transition-colors"
        >
          <X size={20} />
        </button>

        {/* Navigation arrows */}
        <button
          onClick={() => setCurrentIdx(prev => (prev - 1 + projects.length) % projects.length)}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-[#0B2A5B]/80 backdrop-blur-sm flex items-center justify-center text-white hover:bg-[#1677FF] transition-colors"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          onClick={() => setCurrentIdx(prev => (prev + 1) % projects.length)}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-[#0B2A5B]/80 backdrop-blur-sm flex items-center justify-center text-white hover:bg-[#1677FF] transition-colors"
        >
          <ChevronRight size={20} />
        </button>

        <div className="grid md:grid-cols-2 gap-0">
          {/* Image side */}
          <div className="relative overflow-hidden rounded-tl-2xl rounded-bl-2xl">
            <img
              src={current.image}
              alt={current.title}
              className="w-full h-full object-cover min-h-[300px] md:min-h-[500px]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0B2A5B]/20 pointer-events-none" />
          </div>

          {/* Info side */}
          <div className="p-8 md:p-10 flex flex-col justify-center">
            <span className="text-xs font-heading text-[#38BDF8] uppercase tracking-wider mb-3 block">
              {current.category}
            </span>

            <h3 className="text-2xl md:text-3xl font-heading font-bold text-white mb-4">
              {current.title}
            </h3>

            <p className="text-[#AAB4C3] leading-relaxed mb-6">
              {current.description}
            </p>

            <div className="mb-6">
              <h4 className="text-sm font-heading font-semibold text-white mb-3">Tools Used</h4>
              <div className="flex flex-wrap gap-2">
                {current.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1.5 text-xs font-heading rounded-full border border-[#1677FF]/20 text-[#AAB4C3]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Project counter */}
            <div className="flex items-center gap-2 mt-auto pt-4 border-t border-white/5">
              {projects.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIdx(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === currentIdx ? 'bg-[#1677FF] w-6' : 'bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Portfolio() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedProject, setSelectedProject] = useState(null)

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(p => p.filter === activeFilter)

  return (
    <section id="portfolio" className="section-padding relative">
      <div className="mesh-gradient absolute inset-0 opacity-20" />
      <div ref={ref} className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Selected <span className="gradient-text">Work</span>
          </h2>
          <div className="w-20 h-1 bg-[#1677FF] mx-auto rounded-full" />
          <p className="text-[#AAB4C3] mt-6 max-w-lg mx-auto">
            A curated selection of my recent design and marketing projects
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {filters.map((filter) => (
            <motion.button
              key={filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className={`px-5 py-2 text-sm font-heading font-medium rounded-full transition-all duration-300 ${
                activeFilter === filter.value
                  ? 'bg-[#1677FF] text-white shadow-lg shadow-[#1677FF]/25'
                  : 'bg-[#0B2A5B]/40 text-[#AAB4C3] hover:text-white hover:bg-[#0B2A5B]/60 border border-white/5'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {filter.name}
            </motion.button>
          ))}
        </motion.div>

        {/* Portfolio Grid - Asymmetric/Masonry */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-auto">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <div
                key={project.id}
                className={i === 0 ? 'md:row-span-1' : ''}
              >
                <ProjectCard
                  project={project}
                  index={i}
                  onClick={setSelectedProject}
                />
              </div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
