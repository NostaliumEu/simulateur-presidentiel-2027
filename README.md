# Simulateur présidentiel 2027

Jeu web gratuit : vous êtes élu président en mai 2027 et gouvernez jusqu'en 2032. Les mesures proposées viennent des programmes réels des candidats, présentées **sans étiquette**. Les conséquences arrivent ensuite, expliquées et sourcées. À la fin, le jeu révèle de quels candidats vos choix se rapprochent.

> Cette simulation ne prédit pas l'avenir. Elle estime ce que pourrait donner l'application d'un programme, à partir d'études et de précédents historiques. Elle a été construite par Claude (IA d'Anthropic) avec une consigne explicite de neutralité : même méthode pour tous les candidats, pas les mêmes résultats.

**État : prototype.** Les paramètres économiques sont des inférences de jeu à calibrer et à faire relire par des économistes de sensibilités opposées.

## Jouer en local
Site statique, sans dépendance. Depuis le dossier du projet :

```
python -m http.server 8427
```

puis ouvrir http://localhost:8427.

## Contenu
- `index.html`, `css/`, `js/engine.js` (moteur), `js/ui.js` (écrans).
- `js/data/` : données séparées du code. Mesures avec fourchettes d'effets (lecture des défenseurs / centrale / lecture des critiques), candidats, crises, situation de départ et sources.
- `reports/` et `research_notes/` : la recherche sourcée d'où viennent tous les chiffres (état au 26/11/2026).
- `CONCEPTION.md` : règles du jeu et décisions de conception.

## Signaler une erreur
Ouvrez un ticket (onglet *Issues*) en indiquant l'identifiant de la mesure et, si possible, une source. Les corrections de sources sont les plus utiles.

## Données personnelles
Le site ne collecte aucune donnée, ne pose aucun cookie et ne charge aucune ressource externe. Aucune statistique sur les choix des joueurs n'est publiée.
