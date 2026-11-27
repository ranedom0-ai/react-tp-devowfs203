# Série de TP React — DEVOWFS203

Un seul projet Vite qui regroupe les 9 TP et le mini-projet BiblioApp.

## Lancer le projet
```bash
npm install
npm run dev
```
Ouvrir http://localhost:5173 : le sommaire donne accès à chaque TP.

## Organisation
| Dossier | Contenu |
|---|---|
| `src/tps/tp1` … `tp9` | un dossier par TP (le composant principal est `TPn.jsx`) |
| `src/context/` | `AuthContext` et `CurrencyContext` (TP4) |
| `src/reducers/` | `quizReducer.js` (TP5) |
| `src/data/blog.js` | données du blog (TP7) |
| `src/biblio/` | mini-projet BiblioApp (route `/biblio`) |
| `public/` | `musique.wav`, `alarme.wav` (TP3) |

Un seul `<BrowserRouter>` est déclaré dans `src/main.jsx` ; TP7, TP8 et BiblioApp déclarent leurs `<Routes>` à l'intérieur.

## BiblioApp — tableau « hook → fichier → rôle »
| Hook / notion | Fichier | Rôle |
|---|---|---|
| props | `biblio/components/Cards.jsx` | BookCard, StatCard, GenreBadge reçoivent leurs données du parent |
| useState | `pages/Catalogue.jsx` | recherche, filtre genre, filtre disponibilité |
| useReducer | `libraryReducer.js`, `context/LibraryContext.jsx` | AJOUTER_LIVRE, SUPPRIMER_LIVRE, PRETER, RENDRE, CHARGER |
| useContext | `context/LibraryContext.jsx`, `context/ThemeContext.jsx` | livres + dispatch ; thème clair/sombre |
| useEffect | `LibraryContext.jsx`, toutes les pages | chargement/sauvegarde localStorage ; document.title |
| useRef | `pages/AjoutLivre.jsx`, `pages/Catalogue.jsx` | focus du champ Titre ; focus de la recherche |
| useMemo | `pages/Catalogue.jsx`, `pages/Dashboard.jsx` | catalogue filtré ; statistiques ; prêts en retard |
| useCallback | `pages/Catalogue.jsx` | handlePreter / handleSupprimer passés à BookCard (React.memo) |
| routes | `BiblioApp.jsx` | Routes, Route, NavLink, route 404 |
| useParams | `pages/FicheLivre.jsx`, `pages/Preter.jsx` | lire `id` |
| useNavigate | `AjoutLivre`, `Preter`, `FicheLivre`, `Catalogue` | redirections après ajout/prêt/suppression, bouton Retour |
| useLocation | `BiblioApp.jsx` | message flash (`state.flash`) |
| useForm | `pages/AjoutLivre.jsx`, `pages/Preter.jsx` | formulaires + validations |

Données de démonstration : 5 livres dont un prêt en retard (stockés dans localStorage).
