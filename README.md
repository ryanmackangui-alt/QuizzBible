# Le grand quiz biblique — Matthieu 9 à 15

Quiz statique en français, prêt pour GitHub Pages. Ouvrir `index.html` dans un navigateur pour jouer. Aucun serveur ni dépendance n’est requis.

## Contenu

- 22 questions sur Matthieu 9 à 15, dont 2 questions bonus « Qui suis-je ? ».
- Trois formats : choix multiple, association (paraboles de Matthieu 13) et tableau à compléter (les deux multiplications des pains).
- Sans chronomètre. Les réponses restent modifiables jusqu’à la fin ; le score est indicatif.
- À la fin : le score, le corrigé avec les références bibliques (et la réponse donnée quand elle est fausse), puis un bouton pour rejouer.

## Fichiers

| Fichier | Rôle |
| --- | --- |
| `index.html` | Structure de la page |
| `style.css` | Mise en forme |
| `app.js` | Questions (liste `QUESTIONS` en haut du fichier) et fonctionnement du quiz |
| `questions-lavande.png` | Image de fond de l’accueil |

## Modifier une question

Toutes les questions sont dans la liste `QUESTIONS`, en haut de `app.js`. Pour un QCM, `reponse` est la position de la bonne réponse dans `options` (0 = première option).

Après une modification, augmentez le numéro de version dans `index.html` (`app.js?v=…` ou `style.css?v=…`) pour que les navigateurs chargent la nouvelle version au lieu de l’ancienne gardée en cache.

## Publication sur GitHub Pages

1. Placez les quatre fichiers ci-dessus à la racine du dépôt.
2. Dans **Settings → Pages**, choisissez **Deploy from a branch**, puis `main` et `/ (root)`.
3. GitHub Pages affichera l’adresse publique du quiz après le déploiement.
