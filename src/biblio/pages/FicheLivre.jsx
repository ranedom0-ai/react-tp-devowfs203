import { useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useLibrary } from '../context/LibraryContext'
import { GenreBadge } from '../components/Cards'
import { aujourdhui } from '../libraryReducer'

export default function FicheLivre() {
  const { id } = useParams()
  const { livres, dispatch } = useLibrary()
  const navigate = useNavigate()
  const livre = livres.find((l) => String(l.id) === id)

  useEffect(() => { document.title = livre ? `BiblioApp — ${livre.titre}` : 'BiblioApp — Livre introuvable' }, [livre])

  if (!livre) return <p className="err">Livre introuvable. <Link to="/biblio/livres">Retour au catalogue</Link></p>

  const rendre = () => {
    dispatch({ type: 'RENDRE', id: livre.id })
    navigate(`/biblio/livres/${livre.id}`, { state: { flash: `« ${livre.titre} » a été rendu` } })
  }
  const supprimer = () => {
    if (!window.confirm(`Supprimer « ${livre.titre} » ?`)) return
    dispatch({ type: 'SUPPRIMER_LIVRE', id: livre.id })
    navigate('/biblio/livres', { state: { flash: `Livre « ${livre.titre} » supprimé` } })
  }

  return (
    <>
      <h1>{livre.titre}</h1>
      <p>{livre.auteur} — {livre.annee} <GenreBadge genre={livre.genre} /></p>
      <p>{livre.disponible ? '✅ Disponible' : '📕 Actuellement prêté'}</p>
      <div className="row">
        <button onClick={() => navigate(-1)}>Retour</button>
        {livre.disponible
          ? <button onClick={() => navigate(`/biblio/livres/${livre.id}/preter`)}>Prêter</button>
          : <button onClick={rendre}>Rendre</button>}
        <button onClick={supprimer}>Supprimer</button>
      </div>
      <h2>Historique des prêts</h2>
      {livre.prets.length === 0 ? <p>Aucun prêt pour l'instant.</p> : (
        <table>
          <thead><tr><th>Élève</th><th>Sortie</th><th>Retour prévu</th><th>Statut</th></tr></thead>
          <tbody>
            {livre.prets.map((p, i) => {
              const enRetard = !p.rendu && p.dateRetourPrevue < aujourdhui()
              return (
                <tr key={i} className={enRetard ? 'retard' : ''}>
                  <td>{p.eleve}</td><td>{p.dateSortie}</td><td>{p.dateRetourPrevue}</td>
                  <td>{p.rendu ? 'Rendu' : enRetard ? 'En retard' : 'En cours'}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      )}
    </>
  )
}
