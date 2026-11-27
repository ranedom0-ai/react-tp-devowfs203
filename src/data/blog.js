export const AUTEURS = [
  { id: 1, nom: 'Salma Benani', bio: 'Développeuse front-end, passionnée par React et l\'accessibilité.' },
  { id: 2, nom: 'Youssef Alaoui', bio: 'Ingénieur logiciel, écrit sur JavaScript et les performances web.' },
  { id: 3, nom: 'Imane Tazi', bio: 'Designer UI/UX, convaincue que le code doit rester lisible.' },
]

export const ARTICLES = [
  { slug: 'introduction-a-react', titre: 'Introduction à React', auteurId: 1, date: '2026-09-02', tags: ['react', 'debutant'], contenu: 'React est une bibliothèque pour construire des interfaces à base de composants.' },
  { slug: 'comprendre-usestate', titre: 'Comprendre useState', auteurId: 1, date: '2026-09-10', tags: ['react', 'hooks'], contenu: 'useState permet de garder un état local dans un composant fonctionnel.' },
  { slug: 'useeffect-sans-douleur', titre: 'useEffect sans douleur', auteurId: 2, date: '2026-09-18', tags: ['react', 'hooks'], contenu: 'useEffect synchronise un composant avec le monde extérieur : API, timers, DOM.' },
  { slug: 'javascript-es6', titre: 'Les bases d\'ES6', auteurId: 2, date: '2026-09-25', tags: ['javascript', 'debutant'], contenu: 'Let, const, fonctions fléchées, déstructuration et modules.' },
  { slug: 'optimiser-avec-usememo', titre: 'Optimiser avec useMemo', auteurId: 2, date: '2026-10-03', tags: ['react', 'performance'], contenu: 'useMemo évite de recalculer une valeur coûteuse à chaque rendu.' },
  { slug: 'ux-des-formulaires', titre: 'L\'UX des formulaires', auteurId: 3, date: '2026-10-09', tags: ['design', 'formulaires'], contenu: 'Des messages d\'erreur clairs et un focus bien géré font toute la différence.' },
  { slug: 'react-router-en-pratique', titre: 'React Router en pratique', auteurId: 1, date: '2026-10-15', tags: ['react', 'routing'], contenu: 'Routes, NavLink, useParams : organiser une application en pages.' },
  { slug: 'couleurs-et-contraste', titre: 'Couleurs et contraste', auteurId: 3, date: '2026-10-22', tags: ['design', 'accessibilite'], contenu: 'Un bon contraste rend votre interface lisible pour tout le monde.' },
]
