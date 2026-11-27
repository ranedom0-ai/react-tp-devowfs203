import { useState } from 'react'
import { useForm } from 'react-hook-form'

const CHAMBRES = { simple: 400, double: 600, suite: 1200 }
const aujourdhui = () => new Date().toLocaleDateString('en-CA')

function FormulaireClassique() {
  const [nom, setNom] = useState('')
  const [tel, setTel] = useState('')
  const [erreurs, setErreurs] = useState({})
  const envoyer = (e) => {
    e.preventDefault()
    const err = {}
    if (nom.trim().length < 3) err.nom = 'Nom : 3 caractères minimum'
    if (!/^0[67]\d{8}$/.test(tel)) err.tel = 'Téléphone invalide'
    setErreurs(err)
    if (!Object.keys(err).length) alert('Formulaire classique valide')
  }
  return (
    <form className="card" onSubmit={envoyer}>
      <h3>Version classique (useState)</h3>
      <input placeholder="Nom" value={nom} onChange={(e) => setNom(e.target.value)} />
      {erreurs.nom && <p className="err">{erreurs.nom}</p>}
      <input placeholder="Téléphone" value={tel} onChange={(e) => setTel(e.target.value)} />
      {erreurs.tel && <p className="err">{erreurs.tel}</p>}
      <button>Envoyer</button>
    </form>
  )
}

function FormulaireHotel() {
  const { register, handleSubmit, watch, reset, formState: { errors, isSubmitting } } = useForm({
    defaultValues: { chambre: 'simple', personnes: 2 }, 
  })
  const [recap, setRecap] = useState(null)

  const [arrivee, depart, chambre, petitDej] = watch(['arrivee', 'depart', 'chambre', 'petitDej'])
  const nuits = arrivee && depart ? Math.max(0, Math.round((new Date(depart) - new Date(arrivee)) / 86400000)) : 0
  const total = nuits * (CHAMBRES[chambre] + (petitDej ? 80 : 0))

  const onSubmit = async (data) => {
    await new Promise((r) => setTimeout(r, 1000)) 
    setRecap({ ...data, nuits, total })
    reset()
  }

  return (
    <form className="card" onSubmit={handleSubmit(onSubmit)} noValidate>
      <h3>Réservation d'hôtel (react-hook-form)</h3>

      <label>Nom complet</label>
      <input {...register('nom', { required: 'Le nom est obligatoire', minLength: { value: 3, message: '3 caractères minimum' } })} />
      {errors.nom && <p className="err">{errors.nom.message}</p>}

      <label>Téléphone</label>
      <input {...register('telephone', { required: 'Le téléphone est obligatoire', pattern: { value: /^0[67]\d{8}$/, message: '10 chiffres commençant par 06 ou 07' } })} />
      {errors.telephone && <p className="err">{errors.telephone.message}</p>}

      <label>Date d'arrivée</label>
      <input type="date" {...register('arrivee', { required: "La date d'arrivée est obligatoire", validate: (v) => v >= aujourdhui() || "La date d'arrivée ne peut pas être dans le passé" })} />
      {errors.arrivee && <p className="err">{errors.arrivee.message}</p>}

      <label>Date de départ</label>
      <input type="date" {...register('depart', { required: 'La date de départ est obligatoire', validate: (v) => v > watch('arrivee') || "Le départ doit être après l'arrivée" })} />
      {errors.depart && <p className="err">{errors.depart.message}</p>}

      <label>Type de chambre</label>
      <div className="row">
        {Object.entries(CHAMBRES).map(([type, prix]) => (
          <label key={type} style={{ fontWeight: 400 }}>
            <input type="radio" value={type} {...register('chambre')} /> {type} ({prix} DH)
          </label>
        ))}
      </div>

      <label>Nombre de personnes (1 à 4)</label>
      <input type="number" {...register('personnes', { valueAsNumber: true, required: 'Obligatoire', min: { value: 1, message: 'Minimum 1 personne' }, max: { value: 4, message: 'Maximum 4 personnes' } })} />
      {errors.personnes && <p className="err">{errors.personnes.message}</p>}

      <label style={{ fontWeight: 400 }}><input type="checkbox" {...register('petitDej')} /> Petit-déjeuner (+80 DH / nuit)</label>

      <p><strong>{nuits} nuit(s) — Total : {total} DH</strong></p>
      <button type="submit" disabled={isSubmitting}>{isSubmitting ? 'Envoi…' : 'Réserver'}</button>

      {recap && (
        <div className="flash">
          Réservation enregistrée pour {recap.nom} ({recap.telephone}) : chambre {recap.chambre}, {recap.personnes} pers.,
          du {recap.arrivee} au {recap.depart} — {recap.nuits} nuit(s), {recap.total} DH.
        </div>
      )}
    </form>
  )
}

export default function TP9() {
  return (
    <div className="page">
      <h1>TP9 — Formulaire de réservation d'hôtel</h1>
      <div className="grid" style={{ gridTemplateColumns: '1fr 2fr' }}>
        <FormulaireClassique />
        <FormulaireHotel />
      </div>
    </div>
  )
}
