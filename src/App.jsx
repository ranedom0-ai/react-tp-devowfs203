import { Routes, Route, Link } from 'react-router-dom'
import TP1 from './tps/tp1/TP1'
import TP2 from './tps/tp2/TP2'
import TP3 from './tps/tp3/TP3'
import TP4 from './tps/tp4/TP4'
import TP5 from './tps/tp5/TP5'
import TP6 from './tps/tp6/TP6'
import TP7 from './tps/tp7/TP7'
import TP8 from './tps/tp8/TP8'
import TP9 from './tps/tp9/TP9'
import BiblioApp from './biblio/BiblioApp'

const PAGES = [
  { path: '/tp1', titre: 'TP1 — Fiches recettes notées', hooks: 'props, useState', Comp: TP1 },
  { path: '/tp2', titre: 'TP2 — Explorateur de pays', hooks: 'useState, useEffect', Comp: TP2 },
  { path: '/tp3', titre: 'TP3 — Minuteur Pomodoro et lecteur audio', hooks: 'useRef, useEffect', Comp: TP3 },
  { path: '/tp4', titre: 'TP4 — Connexion simulée et devise', hooks: 'useContext, useState', Comp: TP4 },
  { path: '/tp5', titre: 'TP5 — Quiz interactif', hooks: 'useReducer', Comp: TP5 },
  { path: '/tp6', titre: 'TP6 — Catalogue filtrable', hooks: 'useMemo, useCallback', Comp: TP6 },
  { path: '/tp7', titre: 'TP7 — Blog multi-pages', hooks: 'routes, useParams', Comp: TP7, wild: true },
  { path: '/tp8', titre: 'TP8 — Commande en plusieurs étapes', hooks: 'useNavigate, useLocation', Comp: TP8, wild: true },
  { path: '/tp9', titre: 'TP9 — Réservation d\'hôtel', hooks: 'useForm', Comp: TP9 },
  { path: '/biblio', titre: 'Projet — BiblioApp', hooks: 'synthèse de tous les hooks', Comp: BiblioApp, wild: true },
]

function Sommaire() {
  return (
    <div className="page">
      <h1>Série de TP React — DEVOWFS203</h1>
      <ul className="sommaire">
        {PAGES.map((p) => (
          <li key={p.path}>
            <Link to={p.path}>{p.titre}</Link> <small>({p.hooks})</small>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function App() {
  return (
    <>
      <nav className="topbar">
        <Link to="/">← Sommaire des TP</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Sommaire />} />
        {PAGES.map(({ path, Comp, wild }) => (
          <Route key={path} path={wild ? path + '/*' : path} element={<Comp />} />
        ))}
        <Route path="*" element={<div className="page"><h2>Page introuvable</h2></div>} />
      </Routes>
    </>
  )
}
