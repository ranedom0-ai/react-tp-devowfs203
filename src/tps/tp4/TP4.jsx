import { useState } from 'react'
import { AuthProvider, useAuth } from '../../context/AuthContext'
import { CurrencyProvider, useCurrency } from '../../context/CurrencyContext'

const PRODUITS = [
  { id: 1, nom: 'Clavier mécanique', prix: 450 },
  { id: 2, nom: 'Souris sans fil', prix: 180 },
  { id: 3, nom: 'Écran 24"', prix: 1500 },
]

function UserMenu() {
  const { user, login, logout } = useAuth()
  const [nom, setNom] = useState('')
  if (!user) {
    return (
      <span className="row">
        <input placeholder='Nom (essayez "admin")' value={nom} onChange={(e) => setNom(e.target.value)} />
        <button onClick={() => nom.trim() && login(nom.trim())}>Se connecter</button>
      </span>
    )
  }
  return (
    <span className="row">
      Bonjour {user.nom} — <button onClick={logout}>Déconnexion</button>
      {user.role === 'admin' && <a href="#admin">Administration</a>}
    </span>
  )
}

function Navbar() {
  const { devise, setDevise, devises } = useCurrency()
  return (
    <header className="card row" style={{ justifyContent: 'space-between' }}>
      <UserMenu />
      <select value={devise} onChange={(e) => setDevise(e.target.value)}>
        {devises.map((d) => <option key={d}>{d}</option>)}
      </select>
    </header>
  )
}

function ProductCard({ produit }) {
  const { user } = useAuth()
  const { formatPrix } = useCurrency()
  return (
    <div className="card">
      <h3>{produit.nom}</h3>
      <p>{formatPrix(produit.prix)}</p>
      {user && <button>Ajouter au panier</button>}
    </div>
  )
}

function Shop() {
  return <div className="grid">{PRODUITS.map((p) => <ProductCard key={p.id} produit={p} />)}</div>
}

function Layout() {
  return (
    <>
      <Navbar />
      <br />
      <Shop />
    </>
  )
}

export default function TP4() {
  return (
    <div className="page">
      <h1>TP4 — Connexion simulée et devise</h1>
      <AuthProvider>
        <CurrencyProvider>
          <Layout />
        </CurrencyProvider>
      </AuthProvider>
    </div>
  )
}
