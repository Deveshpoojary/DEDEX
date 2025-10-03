'use client'
import { motion } from 'framer-motion'

export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Rotating Pixel Globe */}
      <motion.div
        className="absolute top-1/2 left-1/2 w-96 h-96 -translate-x-1/2 -translate-y-1/2"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      >
        <div className="w-full h-full relative">
          {/* Pixel circles */}
          <div className="absolute inset-0 border-2 border-orange-400/30 rounded-full"></div>
          <div className="absolute inset-8 border border-white/20 rounded-full"></div>
          <div className="absolute inset-16 border border-orange-300/40 rounded-full"></div>
          
          {/* Grid lines */}
          <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-orange-400/40 to-transparent"></div>
          <div className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-white/30 to-transparent"></div>
        </div>
      </motion.div>

      {/* Floating Pixels */}
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          className={`absolute w-1 h-1 ${
            i % 3 === 0 ? 'bg-orange-400' : i % 3 === 1 ? 'bg-white' : 'bg-orange-300'
          }`}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [-30, 30],
            x: [-10, 10],
            opacity: [0.2, 1, 0.2],
          }}
          transition={{
            duration: 4 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 3,
          }}
        />
      ))}


    </div>
  )
}