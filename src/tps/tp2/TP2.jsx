import { useEffect, useState } from 'react'

const REGIONS = ['africa', 'europe', 'asia', 'americas', 'oceania', 'regioninvalide']

const API = 'https://api.restcountries.com/countries/v5'
const KEY = import.meta.env.VITE_RESTCOUNTRIES_KEY

export default function TP2() {
  const [pays, setPays] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [region, setRegion] = useState('africa')
  const [diaporama, setDiaporama] = useState(false)
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError(null)
    setIndex(0)

    if (!KEY) {
      setError('Clé API manquante : ajoutez VITE_RESTCOUNTRIES_KEY dans le fichier .env puis relancez npm run dev')
      setLoading(false)
      return
    }

    const url =
      `${API}/region/${region}` +
      `?limit=100&response_fields=names.common,capitals,population,codes.alpha_2`

    fetch(url, {
      headers: { Authorization: `Bearer ${KEY}` },
      signal: controller.signal,
    })
      .then(async (res) => {
        const json = await res.json().catch(() => null)
        if (!res.ok) {
          const msg = json?.errors?.[0]?.message
          throw new Error(msg || `Région introuvable ou erreur serveur (code ${res.status})`)
        }
        const liste = json?.data?.objects ?? []
        if (liste.length === 0) throw new Error(`Région introuvable : « ${region} »`)
        return liste
      })
      .then((liste) => {
        setPays(liste)
        setLoading(false)
      })
      .catch((e) => {
        if (e.name === 'AbortError') return
        setPays([])
        setError(e.message)
        setLoading(false)
      })

    return () => controller.abort()
  }, [region])

  useEffect(() => {
    document.title = `${pays.length} pays — ${region}`
    return () => { document.title = 'Série de TP React — DEVOWFS203' }
  }, [pays, region])

  useEffect(() => {
    if (!diaporama || pays.length === 0) return
    const id = setInterval(() => setIndex((i) => (i + 1) % pays.length), 3000)
    return () => clearInterval(id)
  }, [diaporama, pays.length])

  const affiches = diaporama && pays.length ? [pays[index]] : pays

  return (
    <div className="page">
      <h1>TP2 — Explorateur de pays</h1>
      <div className="row">
        <select value={region} onChange={(e) => setRegion(e.target.value)}>
          {REGIONS.map((r) => (
            <option key={r} value={r}>
              {r}{r === 'regioninvalide' ? ' (test erreur)' : ''}
            </option>
          ))}
        </select>
        <button onClick={() => setDiaporama((d) => !d)}>
          {diaporama ? 'Arrêter le diaporama' : 'Mode diaporama'}
        </button>
      </div>

      {loading && <p>Chargement…</p>}
      {error && <p className="err">⚠ {error}</p>}
      {!loading && !error && (
        <div className="grid">
          {affiches.map((p) => (
            <div className="card" key={p.codes.alpha_2}>
              <img
                src={`https://flags.restcountries.com/v5/w320/${p.codes.alpha_2.toLowerCase()}.png`}
                alt={`Drapeau : ${p.names.common}`}
              />
              <h3>{p.names.common}</h3>
              <p>Capitale : {p.capitals?.[0]?.name ?? '—'}</p>
              <p>Population : {p.population?.toLocaleString('fr-FR') ?? '—'}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}