import { memo } from 'react'
import { Link } from 'react-router-dom'

export function StatCard({ label, valeur }) {
  return <div className="card stat"><strong>{valeur}</strong>{label}</div>
}

const COULEURS = { Roman: '#7c3aed', Histoire: '#b45309', 'Science-fiction': '#0e7490', Science: '#15803d', Poésie: '#be185d', BD: '#c2410c' }
export function GenreBadge({ genre }) {
  return <span className="badge" style={{ background: COULEURS[genre] || '#555' }}>{genre}</span>
}

// React.memo + callbacks stables (useCallback dans le parent) => pas de re-rendu inutile
export const BookCard = memo(function BookCard({ livre, onPreter, onSupprimer }) {
  return (
    <div className="card">
      <h3><Link to={`/biblio/livres/${livre.id}`}>{livre.titre}</Link></h3>
      <p>{livre.auteur} ({livre.annee})</p>
      <GenreBadge genre={livre.genre} />
      <p>{livre.disponible ? '✅ Disponible' : '📕 Prêté'}</p>
      <div className="row">
        <button disabled={!livre.disponible} onClick={() => onPreter(livre.id)}>Prêter</button>
        <button onClick={() => onSupprimer(livre.id, livre.titre)}>Supprimer</button>
      </div>
    </div>
  )
})
