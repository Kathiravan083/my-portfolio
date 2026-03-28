import Section from './Section'
import skillsData from '../content/skills.json'
import { motion } from 'framer-motion'

export default function Skills() {
  return (
    <Section id="skills">
      <h2 className="text-4xl font-bold mb-16 text-center text-white">
        Technical Skills
      </h2>
      
      <div className="grid md:grid-cols-3 gap-8">
        {Object.entries(skillsData).map(([category, skills], idx) => (
          <motion.div 
            key={category}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: idx * 0.2 }}
            className="bg-space-800/40 backdrop-blur-md p-8 rounded-3xl shadow-2xl border border-space-700/50 hover:border-neon-blue/30 transition-all duration-300"
          >
            <h3 className="text-2xl font-semibold mb-8 text-neon-blue">{category}</h3>
            
            <div className="flex flex-wrap gap-3">
              {skills.map(skill => (
                <span 
                  key={skill.name}
                  className="bg-space-900 text-slate-200 border border-space-700 shadow-[0_0_5px_rgba(77,255,255,0.05)] px-4 py-2 rounded-xl font-medium hover:border-neon-purple/50 transition-colors hover:shadow-[0_0_10px_rgba(176,38,255,0.3)] hover:text-white"
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
