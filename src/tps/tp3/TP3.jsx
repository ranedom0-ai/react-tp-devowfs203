import { useCallback, useEffect, useRef, useState } from 'react'

function AudioPlayer() {
  const audioRef = useRef(null)
  return (
    <div className="card">
      <h2>Partie A — Lecteur audio</h2>
      <audio ref={audioRef} src="/musique.wav" />
      <div className="row">
        <button onClick={() => audioRef.current.play()}>▶ Lecture</button>
        <button onClick={() => audioRef.current.pause()}>⏸ Pause</button>
        <button onClick={() => { audioRef.current.pause(); audioRef.current.currentTime = 0 }}>⏹ Stop</button>
        <label>Volume
          <input type="range" min="0" max="1" step="0.05" defaultValue="1"
            onChange={(e) => { audioRef.current.volume = Number(e.target.value) }} />
        </label>
      </div>
    </div>
  )
}

const format = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`

function Pomodoro() {
  const [secondes, setSecondes] = useState(25 * 60)
  const [mode, setMode] = useState('travail') 
  const [enCours, setEnCours] = useState(false)
  const [sessions, setSessions] = useState(0)
  const intervalRef = useRef(null)
  const sonRef = useRef(null)

  const arreter = useCallback(() => {
    clearInterval(intervalRef.current)
    intervalRef.current = null
    setEnCours(false)
  }, [])

  const demarrer = () => {
    if (intervalRef.current) return 
    setEnCours(true)
    intervalRef.current = setInterval(() => setSecondes((s) => s - 1), 1000)
  }

  const reinitialiser = () => {
    arreter()
    setMode('travail')
    setSecondes(25 * 60)
  }

  useEffect(() => {
    if (secondes > 0) return
    arreter()
    sonRef.current?.play()
    if (mode === 'travail') {
      setSessions((n) => n + 1)
      setMode('pause')
      setSecondes(5 * 60)
    } else {
      setMode('travail')
      setSecondes(25 * 60)
    }
  }, [secondes, mode, arreter])

  useEffect(() => () => clearInterval(intervalRef.current), [])

  useEffect(() => {
    document.title = `${format(secondes)} — ${mode}`
    return () => { document.title = 'Série de TP React — DEVOWFS203' }
  }, [secondes, mode])

  return (
    <div className="card">
      <h2>Partie B — Pomodoro</h2>
      <audio ref={sonRef} src="/alarme.wav" />
      <p>Mode : <strong>{mode === 'travail' ? 'Travail' : 'Pause'}</strong></p>
      <p style={{ fontSize: '3rem', margin: '.3rem 0' }}>{format(secondes)}</p>
      <div className="row">
        <button onClick={demarrer} disabled={enCours}>Démarrer</button>
        <button onClick={arreter} disabled={!enCours}>Pause</button>
        <button onClick={reinitialiser}>Réinitialiser</button>
      </div>
      <p>Sessions terminées : {sessions}</p>
    </div>
  )
}

export default function TP3() {
  return (
    <div className="page">
      <h1>TP3 — Minuteur Pomodoro et lecteur audio</h1>
      <AudioPlayer />
      <br />
      <Pomodoro />
    </div>
  )
}
