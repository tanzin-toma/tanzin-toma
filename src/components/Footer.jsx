import { motion } from 'motion/react'
import { Heart, ArrowUp } from 'lucide-react'

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Services', href: '#services' },
  { name: 'Portfolio', href: '#portfolio' },
  { name: 'Contact', href: '#contact' },
]

const socialLinks = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/toma-akter/' },
  { name: 'Behance', href: 'https://www.behance.net/tomaakter4' },
  { name: 'GitHub', href: 'https://github.com/tanzin-toma' },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-display font-bold gradient-text mb-3">Toma's Quest</h3>
            <p className="text-[#AAB4C3] text-sm">Creative Design • Digital Marketing • Growth</p>
          </motion.div>

          {/* Nav Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-sm font-heading font-semibold text-white mb-4">Navigation</h4>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm text-[#AAB4C3] hover:text-[#1677FF] transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Social */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-sm font-heading font-semibold text-white mb-4">Connect</h4>
            <div className="flex flex-col gap-2">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#AAB4C3] hover:text-[#1677FF] transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="border-t border-white/5 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <motion.p
            className="text-[#AAB4C3]/60 text-sm font-body flex items-center gap-1"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Built with <Heart size={14} className="text-[#1677FF]" /> by Toma Akter
          </motion.p>

          <motion.p
            className="text-[#AAB4C3]/40 text-xs font-body"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            &copy; {new Date().getFullYear()} Toma's Quest. All rights reserved.
          </motion.p>

          <motion.a
            href="#home"
            className="w-10 h-10 rounded-full bg-[#0B2A5B]/50 border border-white/10 flex items-center justify-center text-[#AAB4C3] hover:text-[#1677FF] hover:border-[#1677FF]/30 transition-all"
            whileHover={{ y: -3, scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ArrowUp size={18} />
          </motion.a>
        </div>
      </div>
    </footer>
  )
}
