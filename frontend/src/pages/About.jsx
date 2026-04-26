import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { SkillCard } from '../components/SkillCard'
import { skillsData } from '../data/skills'
import { experienceData } from '../data/experience'

export const About = () => {
  const { t } = useTranslation()

  return (
    <section className="min-h-screen py-20 px-4 dark:bg-dark-900">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold gradient-text mb-4">{t('about.title')}</h1>
        </motion.div>

        {/* About Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-dark p-8 rounded-2xl mb-16 max-w-3xl mx-auto"
        >
          <p className="text-gray-300 text-lg leading-relaxed">
            I'm a Full Stack Developer with a passion for building innovative digital solutions.
            With 3+ years of experience in web development and a strong interest in AI/ML technologies,
            I create applications that are not only functional but also delightful to use.
            I believe in continuous learning and staying updated with the latest technologies.
          </p>
        </motion.div>

        {/* Skills Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-12 text-center gradient-text">{t('about.skills')}</h2>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {skillsData.map((skill, idx) => (
              <SkillCard key={skill.id} skill={skill} index={idx} />
            ))}
          </motion.div>
        </div>

        {/* Experience Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-12 text-center gradient-text">{t('about.experience')}</h2>
          <div className="space-y-6 max-w-3xl mx-auto">
            {experienceData.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="glass-dark p-6 rounded-xl border-l-4 border-primary-500"
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold">{exp.role}</h3>
                  <span className="text-sm text-gray-400">{exp.period}</span>
                </div>
                <p className="text-primary-400 font-semibold mb-2">{exp.company}</p>
                <p className="text-gray-400">{exp.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}