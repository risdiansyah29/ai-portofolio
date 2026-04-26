import { useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Mail, Phone, MapPin } from 'lucide-react'
import { contactService } from '../services/chatService'
import toast from 'react-hot-toast'

export const Contact = () => {
  const { t } = useTranslation()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      await contactService.sendContactMessage(formData)
      toast.success(t('contact.success'))
      setFormData({ name: '', email: '', message: '' })
    } catch (error) {
      toast.error(t('contact.error'))
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section className="min-h-screen py-20 px-4 dark:bg-dark-900">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold gradient-text mb-4">{t('contact.title')}</h1>
          <p className="text-gray-400 text-lg">{t('contact.subtitle')}</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="glass-dark p-6 rounded-xl flex gap-4">
              <Mail className="text-primary-500 flex-shrink-0" size={28} />
              <div>
                <h3 className="font-bold mb-1">Email</h3>
                <a href="mailto:risdiansyah29@gmail.com" className="text-gray-400 hover:text-primary-400 transition-smooth">
                  risdiansyah29@gmail.com
                </a>
              </div>
            </div>

            <div className="glass-dark p-6 rounded-xl flex gap-4">
              <Phone className="text-secondary-500 flex-shrink-0" size={28} />
              <div>
                <h3 className="font-bold mb-1">Phone</h3>
                <a href="tel:+6281234567890" className="text-gray-400 hover:text-secondary-400 transition-smooth">
                  +62 812 3456 7890
                </a>
              </div>
            </div>

            <div className="glass-dark p-6 rounded-xl flex gap-4">
              <MapPin className="text-accent flex-shrink-0" size={28} />
              <div>
                <h3 className="font-bold mb-1">Location</h3>
                <p className="text-gray-400">Indonesia</p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            onSubmit={handleSubmit}
            className="glass-dark p-8 rounded-xl space-y-6"
          >
            <div>
              <label className="block text-sm font-semibold mb-2">{t('contact.name')}</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-smooth"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">{t('contact.email')}</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-smooth"
                placeholder="john@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">{t('contact.message')}</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="5"
                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-smooth resize-none"
                placeholder="Your message..."
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              disabled={isLoading}
              className="w-full px-6 py-3 rounded-lg bg-gradient-to-r from-primary-500 to-secondary-500 text-white font-bold hover:shadow-lg transition-smooth disabled:opacity-50"
            >
              {isLoading ? 'Sending...' : t('contact.send')}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}