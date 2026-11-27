import { useReducer } from 'react'
import { quizReducer, initialState } from '../../reducers/quizReducer'
import { QUESTIONS } from './questions'

const melanger = (tab) => [...tab].sort(() => Math.random() - 0.5)

function QuestionCard({ question, reponseChoisie, dispatch }) {
  const repondu = reponseChoisie !== null
  return (
    <div className="card">
      <h2>{question.question}</h2>
      {question.choix.map((c, i) => {
        let classe = 'choix'
        if (repondu && i === question.bonneReponse) classe += ' bonne'
        else if (repondu && i === reponseChoisie) classe += ' mauvaise'
        return (
          <button key={i} className={classe} disabled={repondu} onClick={() => dispatch({ type: 'REPONDRE', choix: i })}>
            {c}
          </button>
        )
      })}
      {repondu && <button onClick={() => dispatch({ type: 'SUIVANTE' })}>Suivante →</button>}
    </div>
  )
}

export default function TP5() {
  const [state, dispatch] = useReducer(quizReducer, initialState)
  const { statut, index, reponseChoisie, score, historique, questions } = state

  if (statut === 'accueil') {
    return (
      <div className="page">
        <h1>TP5 — Quiz JavaScript</h1>
        <p>{QUESTIONS.length} questions. Prêt ?</p>
        <button onClick={() => dispatch({ type: 'DEMARRER', questions: melanger(QUESTIONS) })}>Démarrer</button>
      </div>
    )
  }

  if (statut === 'termine') {
    const pct = Math.round((score / questions.length) * 100)
    const message = pct >= 75 ? 'Excellent' : pct >= 50 ? 'Pas mal' : 'À revoir'
    const ratees = historique.filter((h) => !h.juste).map((h) => questions.find((q) => q.id === h.questionId))
    return (
      <div className="page">
        <h1>Résultat</h1>
        <p style={{ fontSize: '1.5rem' }}>{score} / {questions.length} ({pct} %) — <strong>{message}</strong></p>
        {ratees.length > 0 && (
          <>
            <h3>Questions ratées</h3>
            <ul>{ratees.map((q) => <li key={q.id}>{q.question} → <em>{q.choix[q.bonneReponse]}</em></li>)}</ul>
          </>
        )}
        <button onClick={() => dispatch({ type: 'RECOMMENCER' })}>Recommencer</button>
      </div>
    )
  }

  return (
    <div className="page">
      <h1>TP5 — Quiz JavaScript</h1>
      <p>Question {index + 1} / {questions.length}</p>
      <div className="progress"><div style={{ width: `${((index + 1) / questions.length) * 100}%` }} /></div>
      <br />
      <QuestionCard question={questions[index]} reponseChoisie={reponseChoisie} dispatch={dispatch} />
    </div>
  )
}
