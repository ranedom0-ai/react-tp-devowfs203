import { memo, useCallback, useMemo, useState } from 'react'

const CATEGORIES = ['Informatique', 'Maison', 'Sport', 'Mode', 'Jouets']
const PRODUITS = Array.from({ length: 5000 }, (_, i) => ({
  id: i + 1,
  nom: `Produit ${i + 1}`,
  categorie: CATEGORIES[i % 5],
  prix: Math.round(10 + Math.random() * 4990),
  stock: Math.floor(Math.random() * 30),
}))

const ProductRow = memo(function ProductRow({ produit, estFavori, onToggleFavori }) {
  console.log('render ProductRow', produit.id)
  return (
    <tr>
      <td>{produit.nom}</td>
      <td>{produit.categorie}</td>
      <td>{produit.prix} DH</td>
      <td>{produit.stock}</td>
      <td><button onClick={() => onToggleFavori(produit.id)}>{estFavori ? '★' : '☆'}</button></td>
    </tr>
  )
})

export default function TP6() {
  const [categorie, setCategorie] = useState('toutes')
  const [prixMax, setPrixMax] = useState(5000)
  const [enStock, setEnStock] = useState(false)
  const [compact, setCompact] = useState(false) 
  const [favoris, setFavoris] = useState([])

  const filtres = useMemo(() => {
    console.time('filtrage')
    const res = PRODUITS.filter(
      (p) => (categorie === 'toutes' || p.categorie === categorie) && p.prix <= prixMax && (!enStock || p.stock > 0)
    )
    console.timeEnd('filtrage')
    return res
  }, [categorie, prixMax, enStock])

  const stats = useMemo(() => {
    if (filtres.length === 0) return null
    return {
      moyenne: filtres.reduce((s, p) => s + p.prix, 0) / filtres.length,
      plusCher: filtres.reduce((a, b) => (b.prix > a.prix ? b : a)),
      valeurStock: filtres.reduce((s, p) => s + p.prix * p.stock, 0),
    }
  }, [filtres])

  const onToggleFavori = useCallback((id) => {
    setFavoris((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }, [])

  return (
    <div className="page" style={{ maxWidth: compact ? 700 : 960 }}>
      <h1>TP6 — Catalogue filtrable</h1>
      <div className="row">
        <select value={categorie} onChange={(e) => setCategorie(e.target.value)}>
          <option value="toutes">Toutes catégories</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <label>Prix max : {prixMax} DH
          <input type="range" min="10" max="5000" step="10" value={prixMax} onChange={(e) => setPrixMax(Number(e.target.value))} />
        </label>
        <label><input type="checkbox" checked={enStock} onChange={(e) => setEnStock(e.target.checked)} /> En stock uniquement</label>
        <button onClick={() => setCompact((c) => !c)}>Mode compact : {compact ? 'oui' : 'non'}</button>
      </div>

      <p>{filtres.length} produits (affichage limité à 200 lignes)</p>
      {stats && (
        <p>Prix moyen : {stats.moyenne.toFixed(0)} DH · Plus cher : {stats.plusCher.nom} ({stats.plusCher.prix} DH) · Valeur du stock : {stats.valeurStock.toLocaleString('fr-FR')} DH</p>
      )}

      <table>
        <thead><tr><th>Nom</th><th>Catégorie</th><th>Prix</th><th>Stock</th><th>Favori</th></tr></thead>
        <tbody>
          {filtres.slice(0, 200).map((p) => (
            <ProductRow key={p.id} produit={p} estFavori={favoris.includes(p.id)} onToggleFavori={onToggleFavori} />
          ))}
        </tbody>
      </table>
    </div>
  )
}
