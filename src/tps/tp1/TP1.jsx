import { useState } from 'react'

const RECETTES = [
  { id: 1, titre: 'Tajine de poulet', image: '/images/tajine.jpg', duree: 60, ingredients: ['Poulet', 'Oignons', 'Olives', 'Citron confit', 'Épices'] },
  { id: 2, titre: 'Salade marocaine', image: '/images/salade.jpg', duree: 15, ingredients: ['Tomates', 'Concombre', 'Oignon', 'Persil', "Huile d'olive"] },
  { id: 3, titre: 'Harira', image: '/images/harira.jpg', duree: 45, ingredients: ['Tomates', 'Lentilles', 'Pois chiches', 'Coriandre', 'Vermicelle'] },
  { id: 4, titre: 'Msemen', image: '/images/msemen.jpg', duree: 20, ingredients: ['Farine', 'Semoule', 'Sel', 'Beurre', 'Eau'] },
]

function Stars({ valeur, onChange }) {
  return (
    <div>
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          className={n <= valeur ? 'star on' : 'star'}
          onClick={() => onChange(n)}
          aria-label={`${n} étoiles`}
        >
          ★
        </button>
      ))}
    </div>
  )
}

function DureeBadge({ minutes }) {
  const rapide = minutes < 20
  return (
    <span className="badge" style={{ background: rapide ? '#2e9e4f' : '#e8890c' }}>
      {rapide ? 'Rapide' : 'Long'}
    </span>
  )
}

function RecipeCard({ recette: { id, titre, image, duree, ingredients }, onNoteChange }) {
  const [note, setNote] = useState(0)
  const [ouvert, setOuvert] = useState(false)

  const changerNote = (n) => {
    setNote(n)
    onNoteChange(id, n)
  }

  return (
    <div className="card">
      <img
        src={image}
        alt={titre}
        style={{ height: 180, objectFit: 'cover' }}
        onError={(e) => { e.currentTarget.src = 'https://placehold.co/320x180?text=Image' }}
      />
      <h3>{titre}</h3>
      <p>⏱ {duree} min <DureeBadge minutes={duree} /></p>
      <Stars valeur={note} onChange={changerNote} />
      <button onClick={() => setOuvert((o) => !o)}>Ingrédients</button>
      {ouvert && <ul>{ingredients.map((ing) => <li key={ing}>{ing}</li>)}</ul>}
    </div>
  )
}

export default function TP1() {
  const [notes, setNotes] = useState({})
  const onNoteChange = (id, n) => setNotes((prev) => ({ ...prev, [id]: n }))

  const meilleure = RECETTES.reduce(
    (best, r) => ((notes[r.id] ?? 0) > (notes[best?.id] ?? 0) ? r : best),
    null
  )

  return (
    <div className="page">
      <h1>TP1 — Fiches recettes notées</h1>
      {meilleure && (notes[meilleure.id] ?? 0) > 0 && (
        <p>🏆 Mieux notée : <strong>{meilleure.titre}</strong> ({notes[meilleure.id]}/5)</p>
      )}
      <div className="grid">
        {RECETTES.map((r) => (
          <RecipeCard key={r.id} recette={r} onNoteChange={onNoteChange} />
        ))}
      </div>
    </div>
  )
}