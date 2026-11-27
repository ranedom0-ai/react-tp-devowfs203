import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLibrary } from '../context/LibraryContext'
import { BookCard } from '../components/Cards'
import { GENRES } from '../libraryReducer'

export default function Catalogue() {
  const { livres, dispatch } = useLibrary()
  const navigate = useNavigate()
  const [recherche, setRecherche] = useState('')
  const [genre, setGenre] = useState('tous')
  const [dispo, setDispo] = useState('tous')
  const rechercheRef = useRef(null)

  useEffect(() => { document.title = 'BiblioApp — Catalogue'; rechercheRef.current?.focus() }, [])

  const filtres = useMemo(() => {
    const q = recherche.trim().toLowerCase()
    return livres.filter((l) =>
      (!q || l.titre.toLowerCase().includes(q) || l.auteur.toLowerCase().includes(q)) &&
      (genre === 'tous' || l.genre === genre) &&
      (dispo === 'tous' || (dispo === 'disponibles' ? l.disponible : !l.disponible))
    )
  }, [livres, recherche, genre, dispo])

  const handlePreter = useCallback((id) => navigate(`/biblio/livres/${id}/preter`), [navigate])
  const handleSupprimer = useCallback((id, titre) => {
    if (!window.confirm(`Supprimer « ${titre} » ?`)) return
    dispatch({ type: 'SUPPRIMER_LIVRE', id })
    navigate('/biblio/livres', { state: { flash: `Livre « ${titre} » supprimé` } })
  }, [dispatch, navigate])

  return (
    <>
      <h1>Catalogue</h1>
      <div className="row">
        <input ref={rechercheRef} placeholder="Titre ou auteur…" value={recherche} onChange={(e) => setRecherche(e.target.value)} />
        <select value={genre} onChange={(e) => setGenre(e.target.value)}>
          <option value="tous">Tous les genres</option>
          {GENRES.map((g) => <option key={g}>{g}</option>)}
        </select>
        <select value={dispo} onChange={(e) => setDispo(e.target.value)}>
          <option value="tous">Tous</option>
          <option value="disponibles">Disponibles</option>
          <option value="pretes">Prêtés</option>
        </select>
      </div>
      <p>{filtres.length} livre(s)</p>
      <div className="grid">
        {filtres.map((l) => <BookCard key={l.id} livre={l} onPreter={handlePreter} onSupprimer={handleSupprimer} />)}
      </div>
    </>
  )
}
