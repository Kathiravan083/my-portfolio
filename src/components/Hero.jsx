import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <div className="z-10 text-center px-4 pointer-events-none">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-5xl md:text-7xl font-bold mb-6 text-white tracking-tight"
        >
          Building <span className="text-neon-blue drop-shadow-[0_0_15px_rgba(77,255,255,0.6)]">Digital</span> Experiences
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-xl md:text-2xl text-slate-300 max-w-2xl mx-auto mb-12"
        >
          I'm a Full-Stack Developer creating elegant, modern, and high-performance web applications.
        </motion.p>
        
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ duration: 1, delay: 0.8 }}
           className="pointer-events-auto"
        >
          <a href="#about" className="inline-flex items-center gap-2 bg-gradient-to-r from-neon-blue to-neon-purple text-white px-8 py-3 rounded-full font-medium hover:scale-105 transition-transform duration-300 shadow-[0_0_20px_rgba(176,38,255,0.3)]">
            Discover My Work
            <ChevronDown size={20} className="animate-bounce mt-1" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
