import { motion } from 'framer-motion'

export const SkillCard = ({ skill, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.05 }}
      viewport={{ once: true }}
      className="group"
    >
      <div className="glass-dark p-6 rounded-xl text-center h-full hover:border-primary-500/50 transition-all duration-300">
        <div className="text-4xl mb-3">{skill.icon}</div>
        <h4 className="font-bold text-lg mb-2">{skill.name}</h4>
        <p className="text-gray-400 text-sm">{skill.level}</p>
        
        {/* Proficiency bar */}
        <div className="mt-4 w-full bg-white/5 rounded-full h-2">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${skill.proficiency}%` }}
            transition={{ duration: 1, delay: index * 0.05 }}
            viewport={{ once: true }}
            className="h-full bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full"
          />
        </div>
      </div>
    </motion.div>
  )
}