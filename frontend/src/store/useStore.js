import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useStore = create(
  persist(
    (set) => ({
      // Theme state
      isDarkMode: true,
      setIsDarkMode: (mode) => set({ isDarkMode: mode }),

      // Language state
      language: 'en',
      setLanguage: (lang) => set({ language: lang }),

      // User profile
      userProfile: {
        name: 'Risdiansyah',
        title: 'Full Stack Developer & AI Enthusiast',
        email: 'risdiansyah29@gmail.com',
        bio: 'Building innovative solutions with modern web technologies and AI',
        location: 'Indonesia',
        github: 'risdiansyah29',
        linkedin: 'risdiansyah29',
      },
      
      // Chat state
      chatMessages: [],
      addChatMessage: (message) => 
        set((state) => ({
          chatMessages: [...state.chatMessages, message]
        })),
      clearChatMessages: () => set({ chatMessages: [] }),

      // Loading states
      isLoading: false,
      setIsLoading: (loading) => set({ isLoading: loading }),
    }),
    {
      name: 'portfolio-store',
      partialize: (state) => ({
        isDarkMode: state.isDarkMode,
        language: state.language,
      })
    }
  )
)