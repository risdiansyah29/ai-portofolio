import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { ChevronDown, Github, Linkedin, Mail } from 'lucide-react'
import { useStore } from '../store/useStore'

export const HeroSection = ({ onChatOpen }) => {
  const { t } = useTranslation()
  const { userProfile } = useStore()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden dark:bg-dark-900">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 -left-40 w-80 h-80 bg-primary-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
        <div className="absolute -bottom-40 right-40 w-80 h-80 bg-secondary-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-accent rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Greeting */}
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-block px-4 py-2 rounded-full glass-dark text-primary-300 text-sm font-semibold">
              👋 {t('hero.subtitle')}
            </span>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 gradient-text"
          >
            {t('hero.title')}
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-400 dark:text-gray-300 mb-8 max-w-2xl mx-auto"
          >
            {t('hero.description')}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onChatOpen}
              className="px-8 py-4 rounded-lg bg-gradient-to-r from-primary-500 to-secondary-500 text-white font-bold text-lg hover:shadow-2xl transition-smooth"
            >
              {t('common.chat')} →
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-lg glass-dark text-white font-bold text-lg hover:bg-white/20 transition-smooth"
            >
              {t('hero.cta')} ↓
            </motion.button>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center gap-6"
          >
            <a href={`https://github.com/${userProfile.github}`} target="_blank" rel="noopener noreferrer"
              className="p-3 rounded-full glass-dark hover:bg-primary-500/20 transition-smooth"
            >
              <Github size={24} />
            </a>
            <a href={`https://linkedin.com/in/${userProfile.linkedin}`} target="_blank" rel="noopener noreferrer"
              className="p-3 rounded-full glass-dark hover:bg-primary-500/20 transition-smooth"
            >
              <Linkedin size={24} />
            </a>
            <a href={`mailto:${userProfile.email}`}
              className="p-3 rounded-full glass-dark hover:bg-primary-500/20 transition-smooth"
            >
              <Mail size={24} />
            </a>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          variants={itemVariants}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown size={32} className="text-gray-400" />
        </motion.div>
      </div>
    </section>
  )
}