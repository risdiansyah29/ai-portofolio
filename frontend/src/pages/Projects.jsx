import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { ProjectCard } from '../components/ProjectCard'
import { projectsData } from '../data/projects'

export const Projects = () => {
  const { t } = useTranslation()
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = ['all', ...new Set(projectsData.map(p => p.category))]

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'all') return projectsData
    return projectsData.filter(p => p.category === selectedCategory)
  }, [selectedCategory])

  return (
    <section className="min-h-screen py-20 px-4 dark:bg-dark-900">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold gradient-text mb-4">{t('projects.title')}</h1>
          <p className="text-gray-400 text-lg">Showcase of my recent work and projects</p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((cat) => (
            <motion.button
              key={cat}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2 rounded-lg font-semibold transition-smooth capitalize ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white'
                  : 'glass-dark hover:bg-white/10'
              }`}
            >
              {cat === 'all' ? t('projects.all') : cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredProjects.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}