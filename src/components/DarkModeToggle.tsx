'use client'

import { useState, useEffect } from 'react'
import { Sun, Moon } from 'lucide-react'
import { motion } from 'framer-motion'

const DarkModeToggle = () => {
  const [isDarkMode, setIsDarkMode] = useState(true)

  useEffect(() => {
    // Check if user has a preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const savedMode = localStorage.getItem('theme')
    
    if (savedMode === 'light') {
      setIsDarkMode(false)
      document.documentElement.classList.remove('dark')
      document.documentElement.classList.add('light')
    } else if (savedMode === 'dark') {
      setIsDarkMode(true)
      document.documentElement.classList.remove('light')
      document.documentElement.classList.add('dark')
    } else {
      // Use system preference
      if (prefersDark) {
        setIsDarkMode(true)
        document.documentElement.classList.add('dark')
      } else {
        setIsDarkMode(false)
        document.documentElement.classList.add('light')
      }
    }
  }, [])

  const toggleDarkMode = () => {
    if (isDarkMode) {
      // Switch to light mode
      document.documentElement.classList.remove('dark')
      document.documentElement.classList.add('light')
      localStorage.setItem('theme', 'light')
      setIsDarkMode(false)
    } else {
      // Switch to dark mode
      document.documentElement.classList.remove('light')
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
      setIsDarkMode(true)
    }
  }
console.log('Current mode:', isDarkMode ? 'dark' : 'light')
console.log('HTML classes:', document.documentElement.className)
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggleDarkMode}
      className={`p-2.5 rounded-lg transition-colors ${
        isDarkMode 
          ? 'bg-white text-navy hover:bg-gray-100' 
          : 'bg-navy text-white hover:bg-gray-900'
      }`}
      aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {isDarkMode ? (
        <Sun className="w-5 h-5" />
      ) : (
        <Moon className="w-5 h-5" />
      )}
    </motion.button>
  )
}

export default DarkModeToggle