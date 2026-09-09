import { useState } from 'react'
import { motion } from 'motion/react'

export default function FloatingParticles() {
  const [particles] = useState(() =>
    Array.from({ length: 35 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 25 + 18,
      delay: Math.random() * 12,
      color: ['#1677FF', '#38BDF8', '#071A3D'][Math.floor(Math.random() * 3)],
    }))
  )

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: p.color,
            filter: `blur(${p.size > 2.5 ? 1 : 0}px)`,
          }}
          animate={{
            y: [0, -window.innerHeight * 0.25, 0],
            x: [0, Math.sin(p.id) * 40, 0],
            opacity: [0, 0.5, 0],
            scale: [0.5, 1.2, 0.5],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}
