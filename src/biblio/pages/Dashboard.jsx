import { useEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useLibrary } from '../context/LibraryContext'
import { StatCard } from '../components/Cards'
import { aujourdhui } from '../libraryReducer'

export default function Dashboard() {
  const { livres } = useLibrary()
  useEffect(() => { document.title = 'BiblioApp — Tableau de bord' }, [])

  const retards = useMemo(() => {
    const today = aujourdhui()
    return livres.flatMap((l) => l.prets.filter((p) => !p.rendu && p.dateRetourPrevue < today).map((p) => ({ livre: l, pret: p })))
  }, [livres])

  const stats = useMemo(() => {
    const parGenre = {}
    livres.forEach((l) => { parGenre[l.genre] = (parGenre[l.genre] || 0) + l.prets.length })
    const top = Object.entries(parGenre).sort((a, b) => b[1] - a[1])[0]
    return {
      total: livres.length,
      pretes: livres.filter((l) => !l.disponible).length,
      genreTop: top && top[1] > 0 ? top[0] : '—',
    }
  }, [livres])

  return (
    <>
      <h1>Tableau de bord</h1>
      <div className="grid">
        <StatCard label="Livres au total" valeur={stats.total} />
        <StatCard label="Livres prêtés" valeur={stats.pretes} />
        <StatCard label="Prêts en retard" valeur={retards.length} />
        <StatCard label="Genre le plus emprunté" valeur={stats.genreTop} />
      </div>
      <h2>Prêts en retard</h2>
      {retards.length === 0 ? <p>Aucun retard 🎉</p> : (
        <ul>
          {retards.map(({ livre, pret }) => (
            <li key={livre.id + pret.dateSortie} className="retard">
              <Link to={`/biblio/livres/${livre.id}`}>{livre.titre}</Link> — {pret.eleve}, retour prévu le {pret.dateRetourPrevue}
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
