import { motion } from 'framer-motion'

export default function Section({ children, className = '', id = '' }) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`relative w-full py-24 px-6 md:px-12 lg:px-24 mx-auto max-w-7xl ${className}`}
    >
      {children}
    </motion.section>
  )
}
