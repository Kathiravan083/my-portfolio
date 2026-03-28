import Section from './Section'
import AboutContent from '../content/about.mdx'
import { motion } from 'framer-motion'
import profileImg from '../assets/profile.jpg'

export default function About() {
  return (
    <Section id="about" className="bg-space-800/30 backdrop-blur-md border border-space-700/30 rounded-[3rem] my-12 shadow-2xl">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl font-bold mb-8 text-white inline-block relative">
            <span className="relative z-10">About Me</span>
            <span className="absolute bottom-2 left-0 w-full h-3 bg-neon-purple/30 -z-10 rounded"></span>
          </h2>
          
          <div className="text-slate-300 leading-relaxed text-lg">
            <AboutContent />
          </div>
        </div>
        
        <motion.div 
          className="relative rounded-2xl overflow-hidden aspect-square opacity-90 mx-auto max-w-sm"
          whileHover={{ opacity: 1, scale: 1.02 }}
          transition={{ duration: 0.3 }}
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-neon-blue/20 to-neon-purple/20 mix-blend-overlay z-10 rounded-2xl"></div>
          <img 
            src={profileImg} 
            alt="Profile Picture"
            className="w-full h-full object-cover rounded-2xl shadow-[0_0_30px_rgba(77,255,255,0.15)]"
          />
        </motion.div>
      </div>
    </Section>
  )
}
