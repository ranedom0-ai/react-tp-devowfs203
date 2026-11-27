import { createContext, useContext, useState } from 'react'

const TAUX = { MAD: 1, EUR: 0.092, USD: 0.1 } // taux fixes par rapport au MAD
const CurrencyContext = createContext(null)

export function CurrencyProvider({ children }) {
  const [devise, setDevise] = useState('MAD')

  const formatPrix = (montantEnMAD) =>
    new Intl.NumberFormat('fr-FR', { style: 'currency', currency: devise }).format(montantEnMAD * TAUX[devise])

  return (
    <CurrencyContext.Provider value={{ devise, setDevise, devises: Object.keys(TAUX), formatPrix }}>
      {children}
    </CurrencyContext.Provider>
  )
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext)
  if (!ctx) throw new Error('useCurrency doit être utilisé dans un <CurrencyProvider>')
  return ctx
}
