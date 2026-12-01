# Simulateur présidentiel 2027

## Concept
Le joueur est le président élu en mai 2027 et gouverne jusqu'en 2032. Il pioche des mesures dans les programmes réels des candidats 2027, présentées SANS étiquette (ni candidat ni bord). À la fin, on révèle le candidat dont ses choix se rapprochent, avec toutes les sources.

## Objectifs
- Montrer ce que les mesures pourraient donner si elles étaient appliquées, de façon claire et sourcée.
- Neutralité stricte : même méthode pour tous les candidats, pas mêmes résultats. Aucune mesure n'a d'effet positif inventé.
- Site public gratuit, aucune donnée collectée, aucune statistique de joueurs publiée (loi de 1977 sur les sondages).
- Mentions : la simulation ne prédit pas l'avenir ; construite par Claude (IA d'Anthropic) avec consigne explicite de neutralité.

## Déroulé d'une partie (20-30 min)
- 10 tours (un par semestre). Législatives jouées en juin 2027 : les premières annonces influencent la majorité obtenue.
- Mesures affichées avec l'idée + l'objectif affiché par leurs défenseurs, jamais leurs effets. Les conséquences arrivent ensuite, expliquées et sourcées dans les bilans.
- Assemblée : vote par groupe, négociation, 49.3, censure, dissolution. Manifestations : écouter / ignorer / réprimer (dérive autoritaire possible).
- Union européenne : vote au Conseil, veto (budget 2028-2034), refus d'appliquer → sanctions lentes, réaction des marchés rapide.
- Chocs imprévus (monde « calme » ou « réaliste »). Options de gestion de crise tirées des positions réelles des candidats, révélées tout de suite ou à la fin (réglage), NON comptées dans le rapprochement.
- Bilan final en 3 parts : effet du programme / effet des imprévus / effet de la gestion des crises.
- Après la 1re partie : mode « Tester un programme » (100 % d'un candidat), simulations répétées, comparaison.

## Direction visuelle
« Bureau présidentiel » : papier crème, dossiers, tampons, notes de conseillers, tricolore discret. Chaque indicateur = une phrase claire + le vrai chiffre à côté.

## Choix techniques
- Site statique HTML/CSS/JavaScript, sans base de données ni compte. Hébergé sur le VPS de l'utilisateur ; code, données et rapports publiés sur un dépôt GitHub public.
- Données séparées du code (fichiers JSON) : mesures, candidats, effets en fourchettes (bas/central/haut), sources, crises.
- Effets tirés au hasard dans les fourchettes (graine de partie), niveau de preuve affiché par mesure.
- Validation : rejouer 2007-2012, 2012-2017, 2017-2022 et publier l'écart modèle/réalité.

## Sources et suite
Rapports dans `reports/`, notes dans `research_notes/`. Toute donnée du jeu cite une source. Conception détaillée et décisions : `CONCEPTION.md`. État d'avancement : `NOTES.md`.
