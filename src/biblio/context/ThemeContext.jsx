import { createContext, useContext, useState } from 'react'

const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('biblioapp:theme') || 'clair')
  const basculer = () => setTheme((t) => {
    const n = t === 'clair' ? 'sombre' : 'clair'
    localStorage.setItem('biblioapp:theme', n)
    return n
  })
  return <ThemeContext.Provider value={{ theme, basculer }}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme doit être utilisé dans un <ThemeProvider>')
  return ctx
}
