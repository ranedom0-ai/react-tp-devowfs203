import { Routes, Route, NavLink, Link, Outlet, useParams } from 'react-router-dom'
import { ARTICLES, AUTEURS } from '../../data/blog'

const B = '/tp7'
const parDate = [...ARTICLES].sort((a, b) => b.date.localeCompare(a.date))

function ArticleItem({ a }) {
  const auteur = AUTEURS.find((x) => x.id === a.auteurId)
  return (
    <li>
      <Link to={`${B}/articles/${a.slug}`}>{a.titre}</Link> — {auteur?.nom}, {a.date}
    </li>
  )
}

function Tags({ tags }) {
  return <>{tags.map((t) => <Link key={t} to={`${B}/tags/${t}`} style={{ marginRight: 8 }}>#{t}</Link>)}</>
}

function Layout() {
  return (
    <div className="page">
      <h1>TP7 — Blog</h1>
      <nav className="nav">
        <NavLink to={B} end>Accueil</NavLink>
        <NavLink to={`${B}/articles`}>Articles</NavLink>
        {AUTEURS.map((a) => <NavLink key={a.id} to={`${B}/auteurs/${a.id}`}>{a.nom}</NavLink>)}
      </nav>
      <Outlet />
    </div>
  )
}

const Accueil = () => (
  <>
    <h2>Derniers articles</h2>
    <ul>{parDate.slice(0, 3).map((a) => <ArticleItem key={a.slug} a={a} />)}</ul>
  </>
)

const ListeArticles = () => (
  <>
    <h2>Tous les articles</h2>
    <ul>{parDate.map((a) => <ArticleItem key={a.slug} a={a} />)}</ul>
  </>
)

function Article() {
  const { slug } = useParams()
  const article = ARTICLES.find((a) => a.slug === slug)
  if (!article) return <p className="err">Article introuvable : « {slug} ».</p>
  const auteur = AUTEURS.find((x) => x.id === article.auteurId)
  return (
    <article>
      <h2>{article.titre}</h2>
      <p>Par <Link to={`${B}/auteurs/${auteur.id}`}>{auteur.nom}</Link> le {article.date}</p>
      <p>{article.contenu}</p>
      <p>Tags : <Tags tags={article.tags} /></p>
    </article>
  )
}

function Auteur() {
  const { id } = useParams() 
  const auteur = AUTEURS.find((a) => String(a.id) === id)
  if (!auteur) return <p className="err">Auteur introuvable.</p>
  const articles = ARTICLES.filter((a) => a.auteurId === auteur.id)
  return (
    <>
      <h2>{auteur.nom}</h2>
      <p>{auteur.bio}</p>
      <h3>Ses articles</h3>
      <ul>{articles.map((a) => <ArticleItem key={a.slug} a={a} />)}</ul>
    </>
  )
}

function Tag() {
  const { tag } = useParams()
  const articles = ARTICLES.filter((a) => a.tags.includes(tag))
  return (
    <>
      <h2>Articles taggés #{tag}</h2>
      {articles.length ? <ul>{articles.map((a) => <ArticleItem key={a.slug} a={a} />)}</ul> : <p>Aucun article pour ce tag.</p>}
    </>
  )
}

const PageIntrouvable = () => <p className="err">404 — Page introuvable. <Link to={B}>Retour à l'accueil</Link></p>

export default function TP7() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Accueil />} />
        <Route path="articles" element={<ListeArticles />} />
        <Route path="articles/:slug" element={<Article />} />
        <Route path="auteurs/:id" element={<Auteur />} />
        <Route path="tags/:tag" element={<Tag />} />
        <Route path="*" element={<PageIntrouvable />} />
      </Route>
    </Routes>
  )
}
