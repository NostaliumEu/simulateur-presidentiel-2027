# Prompt pour Claude Design

À copier tel quel. Joindre si possible des captures des écrans actuels (accueil, dossiers, Parlement, bilan final) et le fichier `css/style.css`.

---

Je développe un jeu web gratuit et public : un **simulateur présidentiel français 2027-2032**. Le joueur est le président élu en mai 2027. Pendant 10 semestres, il signe des mesures tirées des programmes réels des candidats, présentées **sans étiquette** (ni nom, ni parti). À la fin, on lui révèle de quels candidats ses choix se rapprochent, avec toutes les sources. Le jeu doit être **strictement neutre** politiquement et inspirer confiance : c'est un outil de compréhension, pas un jeu d'arcade.

Une partie dure 20 à 30 minutes. Le public : grand public adulte, curieux de politique, pas forcément expert. Beaucoup de texte à lire : la lisibilité prime.

## Direction artistique
« Bureau présidentiel » : papier crème, chemises cartonnées avec onglets, tampons (« ADOPTÉ », « REJETÉ », « CENSURÉ »), notes manuscrites des conseillers, tricolore discret. Sobre et élégant, pas kitsch, pas de dorures ni de pastiche de l'Élysée. Aucun logo ni emblème officiel de la République (le site ne doit pas pouvoir être pris pour un site gouvernemental). Ton sérieux mais pas austère.

## Contraintes techniques (impératives)
- Site statique HTML/CSS/JavaScript, **sans framework** ni étape de compilation. Le HTML est généré par du JavaScript avec des classes CSS existantes : je veux de préférence **un nouveau fichier CSS** qui reprend ces classes, plus les éventuelles modifications de structure HTML indiquées clairement.
- **Aucune ressource externe** : pas de Google Fonts, pas de CDN, pas d'images chargées d'ailleurs (le site ne collecte aucune donnée et n'envoie rien à des tiers). Polices système, ou polices libres fournies en fichiers à héberger soi-même (préciser la licence). Illustrations en SVG inline ou CSS.
- Accessible : contrastes WCAG AA, taille de texte confortable, navigation au clavier, ne pas transmettre une information par la couleur seule.
- Responsive : utilisable sur mobile (≥ 360 px de large).

## Contraintes de neutralité (impératives)
- Les couleurs des groupes parlementaires (LFI, GDR, Écologistes, Socialistes, LIOT, Bloc central, Droite républicaine, RN-UDR, non-inscrits, mouvement présidentiel) doivent rester reconnaissables mais **aucun bord ne doit paraître favorisé** : même saturation, même traitement visuel.
- Les cartes de mesures doivent toutes avoir exactement la même apparence, quel que soit leur contenu : rien ne doit trahir leur origine politique.
- Vert et rouge réservés aux résultats (adopté / rejeté, amélioration / dégradation d'un indicateur), jamais aux bords politiques.

## Écrans à concevoir (par ordre d'importance)
1. **Bureau du semestre** (80 % du temps de jeu) : en-tête avec le semestre (« 2e semestre 2027 — semestre 1 sur 10 ») ; colonne « Notes des conseillers » (post-it ou feuillets, avec l'émetteur et parfois des liens de sources) ; colonne « Tableau de bord » avec 7 indicateurs, chacun formé d'**une phrase claire + le vrai chiffre** + une flèche de tendance (ex. « Environ 1 actif sur 12 cherche un emploi » / « chômage 8,2 % ») ; petit hémicycle ; puis 2 à 5 **dossiers** (chemises à onglet thématique) contenant chacun 1 à 7 **cartes de mesures**. Une carte : titre, idée, « objectif affiché par ses défenseurs », badge de niveau de preuve (solide / disputée / extrapolation), lien « sources et détails ». États : normal, survolé, sélectionné, désactivé (plus de signatures disponibles). Sous chaque dossier : « Écarter » / « Reporter ». Compteur de signatures (2 max par semestre) et bouton « Transmettre au Parlement ».
2. **Hémicycle** : aujourd'hui une simple barre horizontale ; je voudrais un demi-cercle de 577 sièges colorés par groupe, avec le seuil de majorité (289), la mention des groupes alliés, et une légende. Doit aussi exister en version compacte pour le tableau de bord.
3. **Vote au Parlement** : le projet de loi (titre, idée), le tableau des votes groupe par groupe (pour / contre / abstention, nombre de sièges), un tampon de résultat, et selon le cas des choix : renoncer, négocier, 49.3 (bouton à risque), dissoudre.
4. **Crise** (choc carburants, mobilisation sociale) : encart d'alerte avec un court récit, puis 4 à 5 options de réponse sous forme de cartes ; ensuite un écran de conséquence.
5. **Bilan final** : tableau « Sans aucune mesure / Effet du programme / Effet des imprévus / Effet de la gestion des crises / Résultat » pour 6 indicateurs ; deux petites courbes (dette, chômage) ; la liste des mesures avec « s'est comportée plutôt comme le prévoyaient ses défenseurs / ses critiques » ; puis le **moment fort, la révélation** : « Vos choix se rapprochent à 80 % de ceux de [candidat] » et un classement des 14 candidats avec barres de pourcentage, « 5 choix sur 18 » et la mention « profil peu documenté » quand il le faut ; puis les mesures choisies avec leurs étiquettes révélées.
6. **Accueil** : titre, présentation en deux paragraphes, encart d'avertissement (« Cette simulation ne prédit pas l'avenir… »), deux réglages (monde réaliste / calme ; révélations en fin de partie / immédiates), bouton « Prendre ses fonctions ».
7. **Fenêtre modale** « sources et détails » / « Comment ça marche » : texte long, tableaux de chiffres, listes de sources avec leur sensibilité (ex. « centre-libéral », « proche du PS »).

## Classes CSS existantes à reprendre
`.btn` (variantes `.rouge`, `.discret`), `.lien`, `.dossier` (attribut `data-onglet` = texte de l'onglet), `.options`, `.option` (`.choisie`), `.objectif`, `.meta`, `.preuve` (`.solide`, `.disputée`, `.extrapolation`), `.tableau-bord`, `.indic`, `.chiffre`, `.tendance` (`.mieux`, `.pire`), `.note` (+ `.de`), `.tampon` (`.vert`, `.rouge`, `.bleu`), `.hemicycle`, `.legende`, `.encart` (`.alerte`), `.sources`, `.reglages`, `.candidat`, `.barre-pct`, `.graph`, `.revelation`, `.mesure-bilan`, `.modale` + `.feuille`, `.colonnes`, `.chapo`, `.petit`, `.pos-p` / `.pos-c` / `.pos-a` (vote pour / contre / abstention).

## Livrables attendus
1. Maquettes des écrans 1, 2, 3 et 5 (desktop et mobile pour l'écran 1).
2. Un fichier `style.css` complet, avec les couleurs et tailles en variables CSS.
3. Le SVG de l'hémicycle (ou la méthode pour le générer en JavaScript à partir du nombre de sièges par groupe).
4. Une courte note expliquant les choix (palette, typographie, hiérarchie).
