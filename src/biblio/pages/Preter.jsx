import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useLibrary } from '../context/LibraryContext'
import { aujourdhui } from '../libraryReducer'

export default function Preter() {
  const { id } = useParams()
  const { livres, dispatch } = useLibrary()
  const navigate = useNavigate()
  const livre = livres.find((l) => String(l.id) === id)
  const { register, handleSubmit, formState: { errors } } = useForm()

  useEffect(() => { document.title = 'BiblioApp — Prêter un livre' }, [])

  if (!livre) return <p className="err">Livre introuvable. <Link to="/biblio/livres">Catalogue</Link></p>
  if (!livre.disponible) return <p className="err">Ce livre est déjà prêté. <Link to={`/biblio/livres/${livre.id}`}>Retour à la fiche</Link></p>

  const onSubmit = ({ eleve, dateRetour }) => {
    dispatch({ type: 'PRETER', id: livre.id, eleve: eleve.trim(), dateSortie: aujourdhui(), dateRetourPrevue: dateRetour })
    navigate(`/biblio/livres/${livre.id}`, { state: { flash: `Livre prêté à ${eleve.trim()}` } })
  }

  return (
    <>
      <h1>Prêter « {livre.titre} »</h1>
      <form className="card" onSubmit={handleSubmit(onSubmit)} noValidate>
        <label>Nom de l'élève</label>
        <input {...register('eleve', { required: "Le nom de l'élève est obligatoire" })} />
        {errors.eleve && <p className="err">{errors.eleve.message}</p>}

        <label>Date de retour prévue</label>
        <input type="date" {...register('dateRetour', {
          required: 'La date de retour est obligatoire',
          validate: (v) => v > aujourdhui() || 'La date de retour doit être dans le futur',
        })} />
        {errors.dateRetour && <p className="err">{errors.dateRetour.message}</p>}

        <div className="row"><button type="button" onClick={() => navigate(-1)}>Retour</button><button type="submit">Confirmer le prêt</button></div>
      </form>
    </>
  )
}
