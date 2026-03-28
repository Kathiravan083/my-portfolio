import Section from './Section'
import { projects } from '../content/projects.mdx'
import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { FiGithub } from 'react-icons/fi'

export default function Projects() {
  return (
    <Section id="projects" className="bg-transparent mt-12">
      <h2 className="text-4xl font-bold mb-16 text-center text-white">
        Featured Projects
      </h2>
      
      <div className="grid md:grid-cols-2 gap-10">
        {projects.map((project, idx) => (
           <motion.div 
             key={project.title}
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true, margin: '-50px' }}
             transition={{ duration: 0.6, delay: idx * 0.1 }}
             className="group bg-space-800/40 backdrop-blur-md rounded-3xl overflow-hidden shadow-2xl border border-space-700/50 hover:border-neon-purple/50 transition-all duration-500"
           >
             <div className="aspect-video relative overflow-hidden">
               <div className="absolute inset-0 bg-space-900/40 mix-blend-multiply group-hover:bg-transparent transition-colors duration-500 z-10"></div>
               <img 
                 src={project.image} 
                 alt={project.title} 
                 className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 grayscale-[40%] group-hover:grayscale-0"
               />
             </div>
             
             <div className="p-8">
               <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-neon-blue transition-colors">{project.title}</h3>
               <p className="text-slate-400 mb-8 leading-relaxed h-16">
                 {project.summary}
               </p>
               
               <div className="flex items-center gap-4">
                 <a href={project.demo} target="_blank" rel="noopener noreferrer" className="flex-1 text-center bg-neon-purple/10 text-neon-purple hover:bg-neon-purple hover:text-white border border-neon-purple/50 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 hover:shadow-[0_0_15px_rgba(176,38,255,0.4)]">
                   <ExternalLink size={18} />
                   Live Demo
                 </a>
                 <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex-1 text-center bg-space-700 text-white hover:bg-space-600 border border-space-600 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2">
                   <FiGithub size={18} />
                   Source Code
                 </a>
               </div>
             </div>
           </motion.div>
        ))}
      </div>
    </Section>
  )
}
