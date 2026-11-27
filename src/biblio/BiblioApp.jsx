import { Routes, Route, NavLink, Link, Outlet, useLocation } from 'react-router-dom'
import { LibraryProvider } from './context/LibraryContext'
import { ThemeProvider, useTheme } from './context/ThemeContext'
import Dashboard from './pages/Dashboard'
import Catalogue from './pages/Catalogue'
import AjoutLivre from './pages/AjoutLivre'
import FicheLivre from './pages/FicheLivre'
import Preter from './pages/Preter'

function Layout() {
  const { theme, basculer } = useTheme()
  const { state } = useLocation() // message flash transmis via navigate(..., { state })
  return (
    <div className={`biblio ${theme}`}>
      <div className="inner">
        <nav className="nav">
          <NavLink to="/biblio" end>Tableau de bord</NavLink>
          <NavLink to="/biblio/livres" end>Catalogue</NavLink>
          <NavLink to="/biblio/livres/nouveau">Ajouter un livre</NavLink>
          <button onClick={basculer} style={{ marginLeft: 'auto' }}>Thème : {theme}</button>
        </nav>
        {state?.flash && <div className="flash">{state.flash}</div>}
        <Outlet />
      </div>
    </div>
  )
}

const NotFound = () => <><h1>404</h1><p>Page introuvable. <Link to="/biblio">Retour à l'accueil</Link></p></>

export default function BiblioApp() {
  return (
    <ThemeProvider>
      <LibraryProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="livres" element={<Catalogue />} />
            <Route path="livres/nouveau" element={<AjoutLivre />} />
            <Route path="livres/:id" element={<FicheLivre />} />
            <Route path="livres/:id/preter" element={<Preter />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </LibraryProvider>
    </ThemeProvider>
  )
}
