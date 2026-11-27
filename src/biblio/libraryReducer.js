// Reducer pur de la bibliothèque (jamais de mutation).
export function libraryReducer(state, action) {
  switch (action.type) {
    case 'CHARGER':
      return action.livres
    case 'AJOUTER_LIVRE':
      return [...state, action.livre]
    case 'SUPPRIMER_LIVRE':
      return state.filter((l) => l.id !== action.id)
    case 'PRETER':
      return state.map((l) =>
        l.id !== action.id
          ? l
          : {
              ...l,
              disponible: false,
              prets: [...l.prets, { eleve: action.eleve, dateSortie: action.dateSortie, dateRetourPrevue: action.dateRetourPrevue, rendu: false }],
            }
      )
    case 'RENDRE':
      return state.map((l) =>
        l.id !== action.id ? l : { ...l, disponible: true, prets: l.prets.map((p) => (p.rendu ? p : { ...p, rendu: true })) }
      )
    default:
      throw new Error(`Action inconnue : ${action.type}`)
  }
}

export const aujourdhui = () => new Date().toLocaleDateString('en-CA') // AAAA-MM-JJ local

export const SEED = [
  { id: 1, titre: 'Le Petit Prince', auteur: 'Antoine de Saint-Exupéry', genre: 'Roman', annee: 1943, disponible: true, prets: [] },
  { id: 2, titre: 'Les Misérables', auteur: 'Victor Hugo', genre: 'Roman', annee: 1862, disponible: false,
    prets: [{ eleve: 'Salma', dateSortie: '2026-10-01', dateRetourPrevue: '2026-10-15', rendu: false }] },
  { id: 3, titre: 'Sapiens', auteur: 'Yuval Noah Harari', genre: 'Histoire', annee: 2011, disponible: true,
    prets: [{ eleve: 'Youssef', dateSortie: '2026-09-01', dateRetourPrevue: '2026-09-15', rendu: true }] },
  { id: 4, titre: 'Dune', auteur: 'Frank Herbert', genre: 'Science-fiction', annee: 1965, disponible: true, prets: [] },
  { id: 5, titre: 'Fondation', auteur: 'Isaac Asimov', genre: 'Science-fiction', annee: 1951, disponible: true, prets: [] },
]

export const GENRES = ['Roman', 'Histoire', 'Science-fiction', 'Science', 'Poésie', 'BD']
