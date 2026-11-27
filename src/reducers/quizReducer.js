// Reducer pur : ne mute jamais l'état, toute la logique de score est ici.
export const initialState = {
  statut: 'accueil', // 'accueil' | 'en_cours' | 'termine'
  index: 0,
  reponseChoisie: null,
  score: 0,
  historique: [],
  questions: [],
}

export function quizReducer(state, action) {
  switch (action.type) {
    case 'DEMARRER':
      // les questions (éventuellement mélangées) arrivent dans l'action
      return { ...initialState, statut: 'en_cours', questions: action.questions }

    case 'REPONDRE': {
      if (state.statut !== 'en_cours' || state.reponseChoisie !== null) return state // pas de double réponse
      const question = state.questions[state.index]
      const juste = action.choix === question.bonneReponse
      return {
        ...state,
        reponseChoisie: action.choix,
        score: state.score + (juste ? 1 : 0),
        historique: [...state.historique, { questionId: question.id, choix: action.choix, juste }],
      }
    }

    case 'SUIVANTE': {
      const suivant = state.index + 1
      if (suivant >= state.questions.length) return { ...state, statut: 'termine', reponseChoisie: null }
      return { ...state, index: suivant, reponseChoisie: null }
    }

    case 'RECOMMENCER':
      return initialState

    default:
      throw new Error(`Action inconnue : ${action.type}`)
  }
}
