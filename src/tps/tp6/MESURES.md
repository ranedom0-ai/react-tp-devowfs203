# Mesures TP6 (à compléter avec vos résultats — console.time dans la console du navigateur)

| Action                               | Sans useMemo | Avec useMemo |
|--------------------------------------|--------------|--------------|
| Changer la catégorie                 | ___ ms       | ___ ms       |
| Basculer le mode compact             | ___ ms (recalcul) | pas de recalcul |

| Action                          | Lignes re-rendues sans useCallback | avec useCallback |
|---------------------------------|------------------------------------|------------------|
| Cliquer sur un favori           | 200 (toutes)                       | 1                |

Comparaison React.memo : sans useCallback, `onToggleFavori` est recréée à chaque rendu,
donc la prop change et React.memo ne sert à rien. Avec useCallback la référence est stable.
