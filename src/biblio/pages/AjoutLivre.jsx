import { useEffect, useRef } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { useLibrary } from '../context/LibraryContext'
import { GENRES } from '../libraryReducer'

export default function AjoutLivre() {
  const { dispatch } = useLibrary()
  const navigate = useNavigate()
  const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues: { genre: GENRES[0] } })
  const titreRef = useRef(null)
  const { ref: titreRegisterRef, ...titreProps } = register('titre', {
    required: 'Le titre est obligatoire',
    minLength: { value: 2, message: 'Au moins 2 caractères' },
  })

  useEffect(() => { document.title = 'BiblioApp — Ajouter un livre'; titreRef.current?.focus() }, [])

  const onSubmit = (data) => {
    dispatch({ type: 'AJOUTER_LIVRE', livre: { id: Date.now(), ...data, titre: data.titre.trim(), disponible: true, prets: [] } })
    navigate('/biblio/livres', { state: { flash: `Livre « ${data.titre.trim()} » ajouté` } })
  }

  return (
    <>
      <h1>Ajouter un livre</h1>
      <form className="card" onSubmit={handleSubmit(onSubmit)} noValidate>
        <label>Titre</label>
        <input {...titreProps} ref={(el) => { titreRegisterRef(el); titreRef.current = el }} />
        {errors.titre && <p className="err">{errors.titre.message}</p>}

        <label>Auteur</label>
        <input {...register('auteur', { required: "L'auteur est obligatoire" })} />
        {errors.auteur && <p className="err">{errors.auteur.message}</p>}

        <label>Genre</label>
        <select {...register('genre')}>{GENRES.map((g) => <option key={g}>{g}</option>)}</select>

        <label>Année</label>
        <input type="number" {...register('annee', {
          valueAsNumber: true,
          required: "L'année est obligatoire",
          max: { value: new Date().getFullYear(), message: "L'année ne peut pas dépasser l'année courante" },
        })} />
        {errors.annee && <p className="err">{errors.annee.message}</p>}

        <div className="row"><button type="button" onClick={() => navigate(-1)}>Retour</button><button type="submit">Ajouter</button></div>
      </form>
    </>
  )
}
