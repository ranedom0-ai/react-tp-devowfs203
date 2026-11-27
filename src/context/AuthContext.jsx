import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  // Bonus : on relit l'utilisateur dans sessionStorage
  const [user, setUser] = useState(() => {
    try { return JSON.parse(sessionStorage.getItem('user')) } catch { return null }
  })

  const login = (nom) => {
    const u = { nom, role: nom.trim().toLowerCase() === 'admin' ? 'admin' : 'user' }
    setUser(u)
    sessionStorage.setItem('user', JSON.stringify(u))
  }
  const logout = () => {
    setUser(null)
    sessionStorage.removeItem('user')
  }

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth doit être utilisé dans un <AuthProvider>')
  return ctx
}
