import { useEffect, useState } from 'react'
import { Routes, Route, Navigate, Outlet, useNavigate, useLocation } from 'react-router-dom'

const B = '/tp8'
const PRODUITS = [
  { id: 1, nom: 'Casque audio', prix: 600 },
  { id: 2, nom: 'Clé USB 64 Go', prix: 90 },
  { id: 3, nom: 'Webcam HD', prix: 350 },
]

function Boutique() {
  const navigate = useNavigate()
  return (
    <div className="grid">
      {PRODUITS.map((produit) => (
        <div className="card" key={produit.id}>
          <h3>{produit.nom}</h3>
          <p>{produit.prix} DH</p>
          <button onClick={() => navigate(`${B}/commande/livraison`, { state: { produit } })}>Commander</button>
        </div>
      ))}
    </div>
  )
}

const ETAPES = [
  ['livraison', '1 Livraison'],
  ['paiement', '2 Paiement'],
  ['confirmation', '3 Confirmation'],
]

function Stepper() {
  const { pathname } = useLocation()
  return (
    <div className="stepper">
      {ETAPES.map(([slug, label]) => (
        <span key={slug} className={pathname.endsWith(slug) ? 'actif' : ''}>{label}</span>
      ))}
    </div>
  )
}

function CommandeLayout() {
  return (
    <>
      <Stepper />
      <Outlet />
    </>
  )
}

function Livraison() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const [adresse, setAdresse] = useState('')
  if (!state?.produit) return <Navigate to={`${B}/boutique`} replace /> 
  return (
    <div className="card">
      <h2>Livraison — {state.produit.nom}</h2>
      <input placeholder="Adresse de livraison" value={adresse} onChange={(e) => setAdresse(e.target.value)} style={{ width: '100%' }} />
      <div className="row">
        <button onClick={() => navigate(-1)}>Retour</button>
        <button disabled={!adresse.trim()} onClick={() => navigate(`${B}/commande/paiement`, { state: { produit: state.produit, adresse } })}>Continuer</button>
      </div>
    </div>
  )
}

function Paiement() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const [mode, setMode] = useState('carte')
  if (!state?.produit || !state?.adresse) return <Navigate to={`${B}/boutique`} replace />
  return (
    <div className="card">
      <h2>Paiement</h2>
      <select value={mode} onChange={(e) => setMode(e.target.value)}>
        <option value="carte">Carte bancaire</option>
        <option value="cash">Paiement à la livraison</option>
      </select>
      <div className="row">
        <button onClick={() => navigate(-1)}>Retour</button>
        {/* replace : « Précédent » ne ramène pas au paiement après confirmation */}
        <button onClick={() => navigate(`${B}/commande/confirmation`, { replace: true, state: { ...state, modePaiement: mode } })}>Payer</button>
      </div>
    </div>
  )
}

function Confirmation() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const [reste, setReste] = useState(5)

  useEffect(() => {
    const id = setInterval(() => setReste((r) => r - 1), 1000)
    return () => clearInterval(id) 
  }, [])

  useEffect(() => {
    if (reste <= 0) navigate(`${B}/boutique`, { replace: true })
  }, [reste, navigate])

  if (!state?.modePaiement) return <Navigate to={`${B}/boutique`} replace />
  return (
    <div className="card">
      <h2>✅ Commande confirmée</h2>
      <p>Produit : {state.produit.nom} ({state.produit.prix} DH)</p>
      <p>Adresse : {state.adresse}</p>
      <p>Paiement : {state.modePaiement}</p>
      <p>Retour à la boutique dans {reste} s…</p>
    </div>
  )
}

export default function TP8() {
  return (
    <div className="page">
      <h1>TP8 — Commande en plusieurs étapes</h1>
      <Routes>
        <Route index element={<Navigate to="boutique" replace />} />
        <Route path="boutique" element={<Boutique />} />
        <Route path="commande" element={<CommandeLayout />}>
          <Route path="livraison" element={<Livraison />} />
          <Route path="paiement" element={<Paiement />} />
          <Route path="confirmation" element={<Confirmation />} />
        </Route>
      </Routes>
    </div>
  )
}
