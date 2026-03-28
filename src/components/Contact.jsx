import Section from './Section'
import { motion } from 'framer-motion'
import { Mail } from 'lucide-react'
import { FiGithub, FiLinkedin } from 'react-icons/fi'

export default function Contact() {
  return (
    <Section id="contact" className="bg-space-800/30 backdrop-blur-md border-t border-space-700/30 rounded-t-[3rem] mt-12 pb-12 pt-20 shadow-2xl">
      <h2 className="text-4xl font-bold mb-16 text-center text-white">
        Get In Touch
      </h2>
      
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center px-4">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
        >
          <h3 className="text-3xl md:text-5xl font-semibold mb-6 text-white tracking-tight">Let's build something <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple">amazing!</span></h3>
          <p className="text-slate-400 mb-12 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            Feel free to reach out for collaborations, freelance projects, or just a friendly hello. I'm always open to discussing new ideas, opportunities, and visions.
          </p>
          
          <div className="flex flex-wrap flex-col md:flex-row justify-center items-center gap-6 mt-12 w-full">
            <a href="mailto:kathircsp2006@gmail.com" className="w-full md:w-auto flex items-center justify-center gap-4 text-slate-300 hover:text-white transition-all duration-300 text-lg group bg-space-900/60 px-8 py-4 rounded-2xl border border-space-700 backdrop-blur-sm hover:border-neon-blue/80 hover:shadow-[0_0_20px_rgba(77,255,255,0.2)] hover:-translate-y-1">
              <span className="bg-space-800 flex items-center justify-center w-10 h-10 rounded-xl group-hover:scale-110 transition-transform duration-300"><Mail size={20} className="text-neon-blue group-hover:text-white transition-colors" /></span>
              kathircsp2006@gmail.com
            </a>
            
            <a href="https://www.linkedin.com/in/kathir2006" target="_blank" rel="noopener noreferrer" className="w-full md:w-auto flex items-center justify-center gap-4 text-slate-300 hover:text-white transition-all duration-300 text-lg group bg-space-900/60 px-8 py-4 rounded-2xl border border-space-700 backdrop-blur-sm hover:border-neon-purple/80 hover:shadow-[0_0_20px_rgba(176,38,255,0.2)] hover:-translate-y-1">
              <span className="bg-space-800 flex items-center justify-center w-10 h-10 rounded-xl group-hover:scale-110 transition-transform duration-300"><FiLinkedin size={20} className="text-neon-purple group-hover:text-white transition-colors" /></span>
              linkedin.com/in/kathir2006
            </a>
            
            <a href="https://github.com/Kathiravan083" target="_blank" rel="noopener noreferrer" className="w-full md:w-auto flex items-center justify-center gap-4 text-slate-300 hover:text-white transition-all duration-300 text-lg group bg-space-900/60 px-8 py-4 rounded-2xl border border-space-700 backdrop-blur-sm hover:border-white/80 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:-translate-y-1">
              <span className="bg-space-800 flex items-center justify-center w-10 h-10 rounded-xl group-hover:scale-110 transition-transform duration-300"><FiGithub size={20} className="text-white" /></span>
              github.com/Kathiravan083
            </a>
          </div>
        </motion.div>
      </div>
      
      <div className="mt-24 text-center border-t border-space-700/50 pt-8">
        <p className="text-slate-500">© {new Date().getFullYear()} Designed & Built with ❤️. All rights reserved.</p>
      </div>
    </Section>
  )
}
