# Conception détaillée du simulateur (à lire avant de coder)

Ce fichier complète CLAUDE.md. Il rassemble toutes les décisions prises avec l'utilisateur et la conception prévue pour le prototype.

## 1. Décisions de l'utilisateur (à respecter)

### Neutralité et transparence
- Même méthode pour tous les candidats, pas mêmes résultats. On n'invente jamais d'effet positif à une mesure (ex. interdire le mariage homosexuel : aucun effet bénéfique documenté).
- Pendant la partie, les mesures sont décrites en langage neutre. Pas de slogans de parti (« priorité nationale », « règle verte », « choc des savoirs ») : ils trahissent l'origine. Le slogan d'origine est montré seulement à la révélation.
- Chaque mesure affiche l'idée et l'objectif affiché par ses défenseurs, jamais ses effets. Les conséquences arrivent ensuite dans les bilans, expliquées avec leurs sources.
- Tout est sourcé, rien n'est caché. Les paramètres du modèle sont consultables (page « Comment ça marche »).
- Mention sur le site : « Cette simulation ne prédit pas l'avenir. Elle estime ce que pourrait donner l'application d'un programme, à partir d'études et de précédents historiques. Un quinquennat peut aussi être marqué par des événements imprévisibles. Le jeu en propose parfois pour mettre à l'épreuve vos choix, mais il ne peut pas savoir s'ils se produiront, ni lesquels. » Plus : construite par Claude (IA d'Anthropic) avec consigne explicite de neutralité ; une IA n'est pas sans biais, d'où les garde-fous ci-dessous. Le ton ne doit pas être fataliste.
- Le parcours des candidats est montré de façon factuelle (partis et dates, positions passées et actuelles), sans pénalité ni jugement sur les changements de camp.
- Aucune donnée collectée, aucune statistique de joueurs publiée (loi de 1977 sur les sondages).
- L'utilisateur travaille seul : pas de contact avec les équipes de campagne, mais un bouton « Signaler une erreur » sur chaque mesure (ticket GitHub ou e-mail).

### Déroulé
- Partie libre d'abord, sans étiquettes. Le mode « Tester un programme » (100 % des mesures d'un candidat, selon son calendrier) n'est débloqué qu'après une première partie libre.
- Révélation finale : « vos choix se rapprochent à X % de… », calculée sur les CHOIX de mesures de programme (pas sur les résultats). Pourcentage sur les seuls choix comparables, base affichée (« 18 choix sur 25 »). Mesures [non confirmé] à poids réduit ; candidats mal documentés signalés.
- Crises : leurs options viennent des positions réelles des candidats à l'époque (Covid, attentats, Gilets jaunes, Ukraine, émeutes, carburants 2026…). Après le choix, on révèle « option proche de X », avec le type de source : [ACTE] (au pouvoir), [DÉCLARATION], [VOTE], [PARTI] (position du parti à l'époque, seulement s'il en était membre). Ordre de priorité : position personnelle > position du parti s'il en était membre > aucune position trouvée (jamais inventée). Réglage au lancement : révélations « immédiates » ou « en fin de partie » (défaut pour la 1re partie : fin de partie). Les crises ne comptent PAS dans le rapprochement final.
- Monde « calme » (aucun imprévu majeur, effet pur du programme) ou « réaliste » (chocs tirés au hasard).
- Bilan final en 3 parts : effet du programme (= partie rejouée en monde calme) / effet des imprévus / effet de la gestion des crises par le joueur.
- Simulations répétées : rejouer automatiquement un programme 100 fois et afficher des probabilités (« dans 70 % des cas, le déficit passe sous 4 % »).
- Écran de comparaison de plusieurs programmes sur les mêmes indicateurs.
- Option « Demander une note à Bercy » : avant de signer, voir les estimations contradictoires des instituts, contre une ressource limitée (désactivable en mode expert).

### Choix faits au questionnaire (1/12/2026)
- Visuel « bureau présidentiel ». Indicateurs : phrase claire + vrai chiffre à côté. Législatives de juin 2027 jouées. Partie de 20-30 min, 10 tours (un par semestre, S2 2027 à S1 2032).
- Hébergement sur le VPS de l'utilisateur (Nginx ou Caddy, site statique) ; dépôt GitHub public avec code, données et rapports.

### Fiabilité
- Tester le modèle sur le passé : 2007-2012, 2012-2017, 2017-2022 (Covid et attentats traités comme chocs extérieurs), voire 2022-2026. Publier l'écart modèle/réalité, même peu flatteur.
- Afficher un niveau de preuve par mesure : solide / disputée / extrapolation.
- Test de symétrie : jouer « tout LFI », « tout RN », « tout Renaissance », « tout LR »… et vérifier que les écarts sont justifiés par les sources.
- Test à l'aveugle du vocabulaire (des testeurs devinent-ils le parti ?). Faire jouer des proches d'opinions différentes avant publication.

## 2. Conception technique prévue pour le prototype

### Fichiers
Site statique sans module ES (pour fonctionner aussi en ouvrant le fichier directement) :
- `index.html`, `css/style.css`
- `js/data/etat_initial.js`, `js/data/candidats.js`, `js/data/mesures.js`, `js/data/crises.js` : données pures, chaque entrée avec ses sources (titre + URL + sensibilité).
- `js/engine.js` : état, tirages, dynamique macro, Assemblée, social. `js/ui.js` : écrans.
- Générateur pseudo-aléatoire avec graine (partie rejouable, monde calme rejoué à l'identique pour le bilan en 3 parts).

### Fourchettes et neutralité du tirage
Chaque effet est un triplet `[lecture des défenseurs, central, lecture des critiques]`. Pour chaque mesure, un tirage u ∈ [0,1] place la partie entre les deux lectures. À la fin : « la mesure s'est comportée plutôt comme le prévoyaient ses défenseurs / ses critiques ».

### Format d'une mesure (prévu)
`id, theme, famille (mesures exclusives : une seule par famille, ex. age_retraite), titre neutre, idee, objectif {texte, citation, auteur}, slogan (révélé à la fin), candidats [{id, statut vérifié/non confirmé, source}], budget {delai en semestres, md:[d,c,h]}` (Md€/an, + = recette), `effets {croissance, chomage, inflation, spread, retraites, emissions, ue, libertes}` en triplets, `groupes {salaries, fonctionnaires, retraites, jeunes, patrons, agriculteurs, modestes, forces_ordre}` (variation de satisfaction), `votes {LFI, GDR, ECO, SOC, LIOT, CENTRE, LR, RN_UDR}` (pour/contre/abst), `budgetaire` (49.3 illimité), `constitution {risque, texte}`, `consequences` (textes expliqués et sourcés pour les bilans), `preuve`, `sources`.

### Situation de départ (sources dans reports/)
- Croissance 2027 ~0,8 % ; chômage 8,2 % ; inflation 1,9 % ; déficit 5,3-5,4 % ; dette 119,3 % fin 2026 (~122 % fin 2027) ; intérêts 91 Md€ en 2027 ; spread 146 pb ; PIB ~3 000 Md€.
- Assemblée (nov. 2026) : RN 121 + UDR 17, EPR 90 + Dém 37 + Horizons 35 (centre 162), DR 46, LFI 70, SOC 67, ECO 39, GDR 17, LIOT 24, NI 11, vacants 3. Majorité 289.
- Retraites : réforme 2023 suspendue jusqu'au 1/01/2028 (62 ans 9 mois) → décision obligatoire au 1er tour. COR 2026 : solde -0,2 % du PIB en 2030, -0,9 % en 2045.
- Ormuz : fermé le 28/02/2026, trêve 7-8/04, protocole 17/06, fin du cessez-le-feu 8/07 ; gazole ~2,41 €/L en sept. 2026.
- UE : cadre financier 2028-2034 voté à l'unanimité (veto possible) ; ETS2 en 2028 ; procédure pour déficit excessif ouverte.

### Dynamique macro (règles de départ, à calibrer)
- Multiplicateurs (rapport « Base sourcée », section Paramètres) : investissement 0,8-1,5 ; transferts 0,5-1 ; impôts ménages 0,4-0,9 ; impôts entreprises 0,2-0,6. +0,3 à +0,5 tant que la croissance < 0,5 %.
- Okun ~0,45 ; 100 000 emplois ≈ 0,33 pt de chômage.
- Dette : variation = déficit − dette × croissance nominale. Taux apparent qui converge lentement (maturité ~8 ans) vers OAT = Bund (~3 %) + spread.
- Spread : 1 pt de PIB de dérive non financée = +50 à +100 pb ; censure +5 à +15 ; dissolution +30 à +50 ; conflit UE de 0 à +200 pb selon la gravité ; sortie de l'euro annoncée > +300 pb. +100 pb ≈ 3-4 Md€ la 1re année, ~30 Md€/an à terme.
- Pétrole : +10 $/baril = -0,1 à -0,2 pt de PIB, +0,3 à +0,6 pt d'inflation. Bouclier type 2022 : inflation énergie divisée par 2, coût net 10-30 Md€/an.
- Chocs (rapport « Crises passées ») : attentat ≈ -0,1 pt de PIB sur un trimestre, tourisme francilien -0,9 à -1,6 Md€, popularité +7 à +22 pts pendant 2-3 mois ; Covid -7,9 % en 2020 ; grèves -0,1 pt sur un trimestre.

### Assemblée et institutions
- Tour 0 (mai-juin 2027) : le joueur choisit 3 engagements ; ils déterminent les législatives (groupes proches de ces engagements perdent des sièges au profit du mouvement présidentiel ; ils deviennent alliés potentiels). Coalition possible : un allié passe de « contre » à « abst » et de « abst » à « pour ».
- Vote : adopté si pour > contre (suffrages exprimés). Si rejet : renoncer / négocier (effets × 0,6, coûte du capital politique, un groupe passe à l'abstention) / 49.3 (illimité pour les textes budgétaires, une fois par session sinon) → motion de censure (quasi certaine si les groupes opposés ≥ 289 sièges). Censure → mesure perdue, popularité et spread touchés, dissolution possible (1 fois par an au plus).
- Conseil constitutionnel : tirage selon le risque de la mesure (ex. taxe Zucman 50-70 % sans plafonnement), censure totale ou partielle expliquée.
- Référendum (art. 11) : prévu plus tard (RN, Retailleau, LFI le proposent).

### Social
- Groupes : salariés, fonctionnaires, retraités, jeunes, chefs d'entreprise, agriculteurs, ménages modestes, forces de l'ordre (satisfaction 0-100).
- Satisfaction < 25 → mobilisation. Options : écouter et céder (coût budgétaire) / dialoguer sans céder / ignorer / réprimer (libertés −, risque d'escalade). Répression répétée → options autoritaires (état d'urgence, article 16, report d'élection) et fin de partie « dérive autoritaire ».
- Trois profils historiques : hors syndicats (Gilets jaunes, concessions 10-17 Md€), blocage sectoriel (agriculteurs 2024), syndical encadré (retraites 2023 : 10-15 journées, pas de retrait si le gouvernement tient).

### Catalogue du prototype (≈ 20 mesures, chiffres dans reports/Base…, section Paramètres)
Retraite à 60 ans (Mélenchon) ; retour à 62 ans ; réforme 60-62 ans selon la carrière + capitalisation (Le Pen) ; 65 ans et 45 annuités (Philippe) ; décote 63-65 ans + capitalisation partielle (Retailleau) ; changement de système avec part de capitalisation (Attal) ; SMIC 1 600 € net en 2 ans (Glucksmann) ; SMIC 1 700 € net (Mélenchon) ; taxe Zucman 2 % ; prélèvement unique 5 % > 100 M€ (Glucksmann) ; rétablissement de l'ISF (Roussel, Mélenchon) ; TVA 5,5 % énergie (Le Pen) ; baisse massive des cotisations (Lisnard) ; non-remplacement de 400 000 départs (Retailleau) / 250 000 postes en moins (Philippe) ; −50 Md€ d'impôts de production financés par −50 Md€ d'aides (Philippe) ; sortie du nucléaire (Mélenchon, Tondelier) ; 6 à 14 EPR (la plupart) ; moratoire éolien-solaire subventionné (RN) ; relance de la recherche d'hydrocarbures (Le Pen) ; priorité nationale au logement social (Le Pen) ; titres de séjour divisés par deux (Philippe) ; abrogation de la loi immigration 2024 (Glucksmann) ; peines planchers + 30 000 places (Philippe) ; 200 Md€ d'investissement écologique (Glucksmann) ; fin des 35 h (Philippe, Retailleau) ; 32 h (gauche, statut à vérifier) ; enseignants +20 % (Philippe) ; 500 000 recrutements publics (Roussel).

### Crises du prototype (options et candidats dans reports/Crises… et reports/Compléments…)
Choc carburants (meilleure couverture : 11 candidats sur 13) ; pandémie ; attentat ; émeutes urbaines ; mobilisation sociale ; négociation du budget européen 2028-2034.
