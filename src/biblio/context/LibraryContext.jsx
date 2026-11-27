import { createContext, useContext, useEffect, useReducer, useState } from 'react'
import { libraryReducer, SEED } from '../libraryReducer'

const LibraryContext = createContext(null)
const KEY = 'biblioapp:livres'

export function LibraryProvider({ children }) {
  const [livres, dispatch] = useReducer(libraryReducer, [])
  const [pret, setPret] = useState(false) // évite d'écraser le localStorage avant le chargement

  // Chargement au démarrage
  useEffect(() => {
    let data = SEED
    try { data = JSON.parse(localStorage.getItem(KEY)) ?? SEED } catch { /* données corrompues : on repart du jeu initial */ }
    dispatch({ type: 'CHARGER', livres: data })
    setPret(true)
  }, [])

  // Sauvegarde à chaque modification
  useEffect(() => {
    if (pret) localStorage.setItem(KEY, JSON.stringify(livres))
  }, [livres, pret])

  if (!pret) return null
  return <LibraryContext.Provider value={{ livres, dispatch }}>{children}</LibraryContext.Provider>
}

export function useLibrary() {
  const ctx = useContext(LibraryContext)
  if (!ctx) throw new Error('useLibrary doit être utilisé dans un <LibraryProvider>')
  return ctx
}
