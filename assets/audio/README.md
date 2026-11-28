# Immersion sonore — mode d'emploi

Le système est **facultatif** : aucun son n'est joué avant que le visiteur ait cliqué sur « Activer l'immersion sonore » (ou sur l'icône haut-parleur du bandeau). Le choix est mémorisé dans `localStorage` (`db-sound-choice` = `on` / `off`, `db-sound-volume` = 0 à 1).

## Ajouter un son
1. Déposer le fichier ici, dans `/assets/audio/` (mp3 recommandé, ogg en plus si possible ; court, < 200 Ko, normalisé).
2. Dans `sounds.json`, renseigner l'événement : `"fichiers": ["academie-ouverture.mp3"]`.
   Plusieurs formats : `["x.ogg", "x.mp3"]` (le premier lisible par le navigateur est choisi).
3. Aucun changement de code. Tant que `fichiers` est vide, l'événement est silencieux ; un fichier absent ne bloque jamais le site.

## Brancher un son sur une action
- **Dans un article** : `<button data-sound="transformation-ssj">…</button>` (n'importe quel élément cliquable).
- **Dans un script** : `window.dbSound && dbSound.play('quiz-juste')` ou `document.dispatchEvent(new CustomEvent('db-sound',{detail:'quiz-faux'}))`.
- **Sur un élément existant sans toucher à son code** : ajouter une ligne dans `declencheurs` de `sounds.json` (sélecteur CSS, événement `click`/`submit`, son ; `condition` = sélecteur que l'élément doit vérifier ; `apresNavigation: true` si le clic quitte la page : le son est alors joué à l'arrivée).

## Règles du gestionnaire (`/assets/audio-manager.js`)
- Fichiers chargés à la demande, au premier usage seulement.
- Un seul son à la fois (un nouveau son coupe le précédent) ; même son ignoré s'il se répète trop vite.
- Son coupé quand l'onglet passe en arrière-plan.
- Fichier absent / illisible / lecture refusée : silence, jamais d'erreur visible.

## Tester sans fichiers
Ouvrir le site avec `?sondebug=1` (une fois) : les événements sans fichier jouent un petit bip distinct et s'affichent dans la console. `?sondebug=0` pour désactiver.

## Sons actuels = sons de test
Les 12 fichiers présents (`.ogg` + `.mp3`) sont des **sons de test synthétisés**, originaux et libres de droits, générés par `tools/generer-sons-test.py` (numpy/scipy/ffmpeg). Ils servent à valider l'infrastructure ; aucun n'est tiré de Dragon Ball, de la Toei ou d'un jeu. Pour les remplacer : déposer le nouveau fichier avec le même nom (ou changer le nom dans `sounds.json`). Les sons de l'anime et des jeux sont protégés : ne pas les déposer ici.
