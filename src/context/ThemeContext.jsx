import { createContext } from 'react'

export const ThemeContext = createContext()

export const ThemeProvider = ({ children }) => {
  // Always use light mode - white and blue theme
  const isDarkMode = false

  const toggleDarkMode = () => {
    // Dark mode is disabled
    console.log('Dark mode is disabled - using white and blue light theme')
  }

  const value = {
    isDarkMode,
    toggleDarkMode,
  }

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
