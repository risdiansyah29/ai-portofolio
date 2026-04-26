import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'

export const ProjectCard = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      className="group"
    >
      <div className="glass-dark overflow-hidden rounded-xl h-full hover:border-primary-500/50 transition-all duration-300">
        {/* Image */}
        <div className="relative h-48 overflow-hidden bg-gradient-to-br from-primary-500/20 to-secondary-500/20">
          {project.image && (
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent" />
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex gap-2 mb-3 flex-wrap">
            {project.tags?.map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 rounded text-xs font-semibold bg-primary-500/20 text-primary-300"
              >
                {tag}
              </span>
            ))}
          </div>

          <h3 className="text-xl font-bold mb-2">{project.title}</h3>
          <p className="text-gray-400 text-sm mb-4 line-clamp-2">{project.description}</p>

          <div className="flex gap-3">
            {project.liveUrl && (
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-500/20 text-primary-300 hover:bg-primary-500/40 transition-smooth text-sm font-semibold"
              >
                <ExternalLink size={16} />
                Live Demo
              </motion.a>
            )}
            {project.githubUrl && (
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary-500/20 text-secondary-300 hover:bg-secondary-500/40 transition-smooth text-sm font-semibold"
              >
                <Github size={16} />
                Code
              </motion.a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
}