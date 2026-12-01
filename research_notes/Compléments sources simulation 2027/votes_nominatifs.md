# Votes nominatifs des candidats 2027 sur les textes de crise (Assemblée, Sénat, Parlement européen)

Méthode : les votes individuels ont été extraits **directement des données officielles**, pas déduits des votes de groupe :
- Assemblée nationale : fichiers open data officiels des scrutins (XIVe, XVe, XVIe législatures), via https://data.assemblee-nationale.fr/ (Scrutins_XIV.json.zip, Scrutins_XV.json.zip, 16/Scrutins.json.zip), avec les identifiants d'acteurs du référentiel AMO30 : Le Pen = PA720614, Mélenchon = PA2150, Philippe = PA345619, Attal = PA722190, Roussel = PA720692, Dupont-Aignan = PA1206. Pages de consultation : `https://www.assemblee-nationale.fr/dyn/{législature}/scrutins/{numéro}` (XVe/XVIe), `https://www2.assemblee-nationale.fr/scrutins/detail/(legislature)/14/(num)/{numéro}` (XIVe).
- Sénat : pages officielles « analyse des scrutins » sur senat.fr (`https://www.senat.fr/scrutin-public/{session}/scr{session}-{n}.html`). Le nom de Retailleau a été repéré dans la liste nominative de chaque scrutin.
- Parlement européen : HowTheyVote.eu (données issues des procès-verbaux nominatifs du PE), API `https://howtheyvote.eu/api/votes/{id}/members.csv`.

Conventions : « non listé » = le député ne figure dans aucune liste (pour, contre, abstention ou non-votant) du scrutin, donc il n'a pas participé. Sur HowTheyVote, DID_NOT_VOTE signifie absent ou n'ayant pas voté.

## Q1. Sénat : Bruno Retailleau

### Takeaway
Selon les listes nominatives de senat.fr, Bruno Retailleau, président du groupe LR, figure dans la colonne **Pour** de chacun des 23 scrutins vérifiés : état d'urgence 2015-2017, renseignement 2015, SILT 2017, séparatisme 2021, Covid 2020, pass sanitaire, pass vaccinal, déclaration Ukraine de 2024 et pouvoir d'achat 2022. Sur les textes sanitaires de 2021-2022, son groupe était pourtant divisé (19 à 26 « contre » chez LR).

### Cited Findings
- **État d'urgence, 1re prorogation post-13 novembre 2015** : scrutin n°64, 20 nov. 2015. Retailleau **POUR**. Résultat : 336 pour, 0 contre, 12 abstentions. Groupe LR : 144 pour [PARTI]. — [senat.fr scr2015-64](https://www.senat.fr/scrutin-public/2015/scr2015-64.html)
- **Prorogation de février 2016** : scrutin n°144, séance du 9 févr. 2016. Retailleau **POUR**. Résultat : 315 pour, 28 contre, 2 abstentions. — [senat.fr scr2015-144](https://www.senat.fr/scrutin-public/2015/scr2015-144.html)
- **Prorogation de mai 2016** : scrutin n°214, 10 mai 2016. Retailleau **POUR**. Résultat : 309 pour, 30 contre. — [senat.fr scr2015-214](https://www.senat.fr/scrutin-public/2015/scr2015-214.html)
- **Prorogation de juillet 2016 (après Nice)** :
  - scrutin n°442, 20 juil. 2016 (1re lecture). Retailleau **POUR**. Résultat : 309 pour, 26 contre. — [senat.fr scr2015-442](https://www.senat.fr/scrutin-public/2015/scr2015-442.html)
  - scrutin n°443, 21 juil. 2016 (CMP). Retailleau **POUR**. Résultat : 315 pour, 26 contre. — [senat.fr scr2015-443](https://www.senat.fr/scrutin-public/2015/scr2015-443.html)
- **Prorogation de décembre 2016** : scrutin n°76, 15 déc. 2016. Retailleau **POUR**. Résultat : 306 pour, 28 contre. — [senat.fr scr2016-76](https://www.senat.fr/scrutin-public/2016/scr2016-76.html)
- **Prorogation de juillet 2017** (en complément) : scrutin n°104, 4 juil. 2017. Retailleau **POUR**. Résultat : 312 pour, 22 contre. — [senat.fr scr2016-104](https://www.senat.fr/scrutin-public/2016/scr2016-104.html)
- **Loi renseignement 2015** : scrutin n°200, ensemble du projet de loi. Retailleau **POUR**. Résultat : 252 pour, 67 contre, 26 abstentions. Groupe LR : 127 pour, 9 contre, 7 abstentions [PARTI]. La date diffère selon la page : l'index indique « 4 juin 2015 », la page du scrutin « séance du 9 juin 2015 ». — [senat.fr scr2014-200](https://www.senat.fr/scrutin-public/2014/scr2014-200.html)
- **Loi SILT 2017** :
  - scrutin n°123, 18 juil. 2017 (1re lecture). Retailleau **POUR**. Résultat : 229 pour, 106 contre. — [senat.fr scr2016-123](https://www.senat.fr/scrutin-public/2016/scr2016-123.html)
  - scrutin n°1, 18 oct. 2017 (texte de CMP). Retailleau **POUR**. Résultat : 244 pour, 22 contre, 73 abstentions. — [senat.fr scr2017-1](https://www.senat.fr/scrutin-public/2017/scr2017-1.html)
- **Loi séparatisme** : scrutin n°112, 12 avr. 2021 (1re lecture). Retailleau **POUR**. Résultat : 208 pour, 109 contre, 27 abstentions. — [senat.fr scr2020-112](https://www.senat.fr/scrutin-public/2020/scr2020-112.html)
- **Loi d'urgence Covid-19 (état d'urgence sanitaire)** : scrutin n°95, 19 mars 2020. Retailleau **POUR**. Résultat : 252 pour, 2 contre, 90 abstentions (PS et CRCE). Je n'ai pas trouvé de scrutin public au Sénat sur le texte de CMP du 22 mars 2020. — [senat.fr scr2019-95](https://www.senat.fr/scrutin-public/2019/scr2019-95.html) ; [Public Sénat](https://www.publicsenat.fr/actualites/non-classe/mesures-d-urgences-covid-19-une-large-approbation-des-abstentions-et-un-vote)
  - Loi organique d'urgence : scrutin n°96, 19 mars 2020. Retailleau **POUR**. Résultat : 238 pour, 2 contre. — [senat.fr scr2019-96](https://www.senat.fr/scrutin-public/2019/scr2019-96.html)
  - Prorogation de l'état d'urgence sanitaire, mai 2020 : scrutin n°103 (5 mai) **POUR**, 240 pour, 25 contre, 80 abstentions ; scrutin n°104 (9 mai, CMP) **POUR**, 252 pour, 87 contre. — [scr2019-103](https://www.senat.fr/scrutin-public/2019/scr2019-103.html) ; [scr2019-104](https://www.senat.fr/scrutin-public/2019/scr2019-104.html)
  - Lois de finances rectificatives (PLFR) 2020 : n°97 (20 mars 2020) **POUR**, 327 pour, 0 contre ; n°98 (22 avr.) **POUR** ; n°99 (23 avr., CMP) **POUR**. — [scr2019-97](https://www.senat.fr/scrutin-public/2019/scr2019-97.html) ; [scr2019-98](https://www.senat.fr/scrutin-public/2019/scr2019-98.html) ; [scr2019-99](https://www.senat.fr/scrutin-public/2019/scr2019-99.html)
- **Pass sanitaire, juillet 2021** :
  - scrutin n°169, 24 juil. 2021 (1re lecture). Retailleau **POUR**. Résultat : 199 pour, 123 contre. Groupe LR : 111 pour, 22 contre, 13 abstentions [PARTI]. — [senat.fr scr2020-169](https://www.senat.fr/scrutin-public/2020/scr2020-169.html)
  - scrutin n°170, 25 juil. 2021 (CMP, vote final au Sénat). Retailleau **POUR**. Résultat : 195 pour, 129 contre. Groupe LR : 107 pour, 26 contre, 12 abstentions [PARTI]. — [senat.fr scr2020-170](https://www.senat.fr/scrutin-public/2020/scr2020-170.html)
- **Pass vaccinal, janvier 2022** :
  - scrutin n°74, 12 janv. 2022. Retailleau **POUR**. Résultat : 249 pour, 63 contre. Groupe LR : 106 pour, 19 contre, 19 abstentions [PARTI]. — [senat.fr scr2021-74](https://www.senat.fr/scrutin-public/2021/scr2021-74.html)
  - scrutin n°78, 15 janv. 2022 (nouvelle lecture). Retailleau **POUR**. Résultat : 187 pour, 66 contre, 88 abstentions. Groupe LR : 103 pour, 20 contre, 21 abstentions [PARTI]. — [senat.fr scr2021-78](https://www.senat.fr/scrutin-public/2021/scr2021-78.html)
- **Déclaration du Gouvernement sur l'accord de sécurité France-Ukraine (art. 50-1)** : scrutin n°155, 13 mars 2024. Retailleau **POUR**. Résultat : 293 pour, 22 contre, 11 abstentions. Groupe LR : 105 pour, 6 contre, 4 abstentions, 17 non-votants [PARTI]. — [senat.fr scr2023-155](https://www.senat.fr/scrutin-public/2023/scr2023-155.html)
- **Loi pouvoir d'achat, août 2022** :
  - scrutin n°152, 3 août 2022 (CMP). Retailleau **POUR**. Résultat : 245 pour, 27 contre, 72 abstentions. — [senat.fr scr2021-152](https://www.senat.fr/scrutin-public/2021/scr2021-152.html)
  - PLFR 2022, scrutin n°153, 4 août 2022 (CMP). Retailleau **POUR**. Résultat : 233 pour, 97 contre. — [senat.fr scr2021-153](https://www.senat.fr/scrutin-public/2021/scr2021-153.html)

### Inferences
- Au Sénat, le vote nominatif est souvent exprimé par délégation de groupe, le président de groupe ou un délégué votant pour les membres. Les listes officielles l'inscrivent bien à son nom, mais on ne peut pas savoir s'il a appuyé lui-même sur le bouton.
- Sur les textes sanitaires de 2021-2022, la position de Retailleau (pour) rejoint la majorité de son groupe, pas sa minorité dissidente.

### Gaps
- Je n'ai pas identifié de scrutin public sénatorial sur l'ensemble de la loi pouvoir d'achat en 1re lecture (fin juillet 2022). Seul le texte de CMP (n°152) a été retrouvé.
- Il n'y a pas de scrutin public Sénat sur la CMP du 22 mars 2020. Le texte a peut-être été adopté sans scrutin public : non vérifié.
- Je n'ai pas cherché la CMP de la loi renseignement (fin juin 2015).

## Q2. Assemblée nationale : Le Pen, Mélenchon, Philippe, Attal, Roussel, Dupont-Aignan

### Takeaway
Mandats selon AMO30 :
- Mélenchon : député de juin 2017 à juin 2022 seulement.
- Philippe : député jusqu'au 15 juin 2017.
- Attal : député de juin 2017 au 16 nov. 2018, puis de nouveau depuis juillet 2024. En 2020-2022, il était membre du gouvernement.
- Roussel et Dupont-Aignan : députés jusqu'au 9 juin 2024.

Votes clés : Covid de mars 2020 (Le Pen et Dupont-Aignan pour, Mélenchon et Roussel contre) ; pass sanitaire et pass vaccinal (Le Pen, Dupont-Aignan et Mélenchon contre) ; pouvoir d'achat 2022 (Le Pen pour, Roussel contre).

### Cited Findings
Mandats d'après le référentiel AMO30 (data.assemblee-nationale.fr) :
- Dupont-Aignan : 2002 → 9 juin 2024.
- Mélenchon : 18 juin 2017 → 21 juin 2022.
- Philippe : législatures XIII et XIV, fin le 15 juin 2017.
- Le Pen : depuis 2017, toujours en mandat.
- Roussel : 2017 → 9 juin 2024.
- Attal : 2017 → 16 nov. 2018 ; XVIe : 19 juin → 22 juil. 2022 (alors ministre, il ne siégeait pas) ; depuis 7 juil. 2024.

Source : [Open data AN, acteurs](https://data.assemblee-nationale.fr/static/openData/repository/17/amo/tous_acteurs_mandats_organes_xi_legislature/AMO30_tous_acteurs_tous_mandats_tous_organes_historique.json.zip)

**État d'urgence sanitaire, mars 2020 (XVe)**
- Scrutin n°2734, 21 mars 2020 (1re lecture) : 510 pour, 37 contre, 28 abstentions.
  - Le Pen **POUR** ; Dupont-Aignan **POUR** ; Mélenchon **CONTRE** ; Roussel **CONTRE** ; Attal : membre du gouvernement.
  - Source : [AN 15/2734](https://www.assemblee-nationale.fr/dyn/15/scrutins/2734)
- Scrutin n°2736, 22 mars 2020 (texte de CMP, vote final) : 506 pour, 38 contre, 28 abstentions.
  - Le Pen **POUR** ; Dupont-Aignan **POUR** ; Mélenchon **CONTRE** ; Roussel **CONTRE**.
  - Source : [AN 15/2736](https://www.assemblee-nationale.fr/dyn/15/scrutins/2736)
- Loi organique : scrutin n°2735, mêmes positions individuelles. — [AN 15/2735](https://www.assemblee-nationale.fr/dyn/15/scrutins/2735)
- Prorogation de mai 2020 :
  - n°2740 (8 mai) : Le Pen, Mélenchon, Roussel et Dupont-Aignan **CONTRE**. — [AN 15/2740](https://www.assemblee-nationale.fr/dyn/15/scrutins/2740)
  - n°2741 (9 mai, CMP) : Le Pen, Mélenchon et Roussel **CONTRE** ; Dupont-Aignan non listé. — [AN 15/2741](https://www.assemblee-nationale.fr/dyn/15/scrutins/2741)

**Lois de finances rectificatives (PLFR) Covid 2020**
- PLFR 1, n°2733, 19 mars 2020 : 572 pour, 0 contre. Le Pen, Mélenchon, Roussel et Dupont-Aignan **POUR**. — [AN 15/2733](https://www.assemblee-nationale.fr/dyn/15/scrutins/2733)
- PLFR 2, n°2737, 17 avr. 2020 : 528 pour, 30 contre, 16 abstentions. Le Pen **POUR** ; Mélenchon **CONTRE** ; Roussel **CONTRE** ; Dupont-Aignan non listé. — [AN 15/2737](https://www.assemblee-nationale.fr/dyn/15/scrutins/2737)
- PLFR 2, CMP, n°2738, 23 avr. 2020 : 527 pour, 30 contre. Le Pen **POUR** ; Dupont-Aignan **POUR** ; Mélenchon **CONTRE** ; Roussel **CONTRE**. — [AN 15/2738](https://www.assemblee-nationale.fr/dyn/15/scrutins/2738)
- PLFR 3, CMP, n°2817, 23 juil. 2020 (scrutin ordinaire, 64 pour, 4 contre) : Mélenchon **CONTRE** ; Roussel **CONTRE** ; Le Pen et Dupont-Aignan non listés. — [AN 15/2817](https://www.assemblee-nationale.fr/dyn/15/scrutins/2817)

**Pass sanitaire, juillet 2021**
- Scrutin n°3943, 22 juil. 2021 (1re lecture) : 117 pour, 86 contre. Le Pen, Mélenchon et Dupont-Aignan **CONTRE** ; Roussel non listé. — [AN 15/3943](https://www.assemblee-nationale.fr/dyn/15/scrutins/3943)
- Scrutin n°3949, 25 juil. 2021 (texte de CMP, vote final) : 156 pour, 60 contre, 14 abstentions. Le Pen, Mélenchon et Dupont-Aignan **CONTRE** ; Roussel **non listé (n'a pas pris part au vote)**. — [AN 15/3949](https://www.assemblee-nationale.fr/dyn/15/scrutins/3949) ; total confirmé par [LCP](https://lcp.fr/actualites/le-projet-de-loi-relatif-a-la-crise-sanitaire-definitivement-adopte-par-le-parlement)

**Pass vaccinal, janvier 2022**
- Scrutin n°4279, 5 janv. 2022 (1re lecture) : 214 pour, 93 contre, 27 abstentions. Le Pen, Mélenchon et Dupont-Aignan **CONTRE** ; Roussel non listé. — [AN 15/4279](https://www.assemblee-nationale.fr/dyn/15/scrutins/4279)
- Scrutin n°4317, 14 janv. 2022 (nouvelle lecture) : Le Pen et Dupont-Aignan **CONTRE** ; Mélenchon et Roussel non listés. — [AN 15/4317](https://www.assemblee-nationale.fr/dyn/15/scrutins/4317)
- Scrutin n°4321, 16 janv. 2022 (lecture définitive) : 215 pour, 58 contre, 7 abstentions. Le Pen et Dupont-Aignan **CONTRE** ; Mélenchon et Roussel **non listés**. — [AN 15/4321](https://www.assemblee-nationale.fr/dyn/15/scrutins/4321)
- Vigilance sanitaire, lecture définitive, n°4114, 5 nov. 2021 : Le Pen, Mélenchon et Dupont-Aignan **CONTRE**. — [AN 15/4114](https://www.assemblee-nationale.fr/dyn/15/scrutins/4114)

**Loi pouvoir d'achat, été 2022 (XVIe)**
- Mélenchon n'était plus député. Attal était ministre délégué aux Comptes publics, son mandat de député n'étant pas exercé.
- Scrutin n°81, 21 juil. 2022 (1re lecture, scrutin solennel) : 341 pour, 116 contre, 21 abstentions. Le Pen **POUR** ; Roussel **CONTRE** (par délégation) ; Dupont-Aignan non listé. — [AN 16/81](https://www.assemblee-nationale.fr/dyn/16/scrutins/81)
- Scrutin n°186, 3 août 2022 (CMP) : 395 pour, 112 contre, 36 abstentions. Le Pen **POUR** (par délégation) ; Dupont-Aignan **POUR** (par délégation) ; Roussel **CONTRE** (par délégation). — [AN 16/186](https://www.assemblee-nationale.fr/dyn/16/scrutins/186)
- PLFR 2022 (contenant notamment le bouclier tarifaire et la revalorisation du point d'indice) :
  - n°180, 26 juil. 2022 : 293 pour, 146 contre. Roussel **CONTRE** (par délégation) ; Le Pen et Dupont-Aignan non listés. — [AN 16/180](https://www.assemblee-nationale.fr/dyn/16/scrutins/180)
  - n°191, 4 août 2022 (CMP) : 292 pour, 120 contre, 98 abstentions. Le Pen **ABSTENTION** (par délégation) ; Dupont-Aignan **ABSTENTION** (par délégation) ; Roussel non listé. — [AN 16/191](https://www.assemblee-nationale.fr/dyn/16/scrutins/191)

**État d'urgence 2015-2016 et déchéance de nationalité (XIVe)** : Le Pen, Mélenchon, Roussel et Attal n'étaient pas députés.
- Scrutin n°1191, 19 nov. 2015 : 551 pour, 6 contre, 1 abstention. Philippe **POUR** ; Dupont-Aignan **POUR**. — [AN 14/1191](https://www2.assemblee-nationale.fr/scrutins/detail/(legislature)/14/(num)/1191)
- Scrutin n°1238, 16 févr. 2016 (prorogation) : 212 pour, 31 contre. Philippe **POUR** ; Dupont-Aignan **POUR**. — [AN 14/1238](https://www2.assemblee-nationale.fr/scrutins/detail/(legislature)/14/(num)/1238)
- Scrutin n°1272, 19 mai 2016 (scrutin ordinaire, 46 pour, 20 contre) : Philippe et Dupont-Aignan non listés. — [AN 14/1272](https://www2.assemblee-nationale.fr/scrutins/detail/(legislature)/14/(num)/1272)
- Scrutin n°1326, 19 juil. 2016 (1re lecture, scrutin solennel) : 489 pour, 26 contre. Philippe **POUR** ; Dupont-Aignan non listé. — [AN 14/1326](https://www2.assemblee-nationale.fr/scrutins/detail/(legislature)/14/(num)/1326)
- Scrutin n°1327, 21 juil. 2016 (CMP, 87 pour, 5 contre) : Dupont-Aignan **POUR** ; Philippe non listé. — [AN 14/1327](https://www2.assemblee-nationale.fr/scrutins/detail/(legislature)/14/(num)/1327)
- **Projet de loi constitutionnelle de protection de la Nation (déchéance), vote solennel du 10 févr. 2016** : scrutin n°1237, 317 pour, 199 contre, 51 abstentions. Philippe **CONTRE** ; Dupont-Aignan **POUR**. — [AN 14/1237](https://www2.assemblee-nationale.fr/scrutins/detail/(legislature)/14/(num)/1237)
  - Article 2 (déchéance), scrutin n°1231 du 9 févr. 2016 : Philippe non listé. Sur l'amendement de suppression de l'article 2, scrutin n°1226 (rejeté), Philippe a voté **POUR** la suppression. — [AN 14/1226](https://www2.assemblee-nationale.fr/scrutins/detail/(legislature)/14/(num)/1226)
- Loi renseignement, scrutin n°1109, 5 mai 2015 : 438 pour, 86 contre, 42 abstentions. Philippe **CONTRE** ; Dupont-Aignan **CONTRE**. — [AN 14/1109](https://www2.assemblee-nationale.fr/scrutins/detail/(legislature)/14/(num)/1109)

**Autres textes utiles (XVe et XVIe)**
- SILT, scrutin n°138, 3 oct. 2017 : 415 pour, 127 contre, 19 abstentions. Attal **POUR** ; Le Pen **CONTRE** ; Mélenchon **CONTRE** ; Roussel **CONTRE** ; Dupont-Aignan **ABSTENTION**. — [AN 15/138](https://www.assemblee-nationale.fr/dyn/15/scrutins/138)
- Séparatisme, scrutin n°3421, 16 févr. 2021 : 347 pour, 151 contre, 65 abstentions. Le Pen **ABSTENTION** (par délégation) ; Roussel **ABSTENTION** (par délégation) ; Mélenchon **CONTRE** ; Dupont-Aignan **CONTRE** (par délégation). — [AN 15/3421](https://www.assemblee-nationale.fr/dyn/15/scrutins/3421)
- Déclaration Ukraine (art. 50-1), scrutin n°3461, 12 mars 2024 : 372 pour, 99 contre, 101 abstentions. Le Pen **ABSTENTION** ; Roussel **CONTRE** ; Dupont-Aignan **CONTRE**. Attal était Premier ministre ; Mélenchon n'était pas député. — [AN 16/3461](https://www.assemblee-nationale.fr/dyn/16/scrutins/3461)

### Inferences
- Les scrutins des 21 et 22 mars 2020 se sont tenus en effectif réduit, sous le régime des délégations de vote du confinement. Les positions nominatives figurent bien dans les fichiers officiels, mais le flag « par délégation » n'apparaît pas toujours dans les données XVe.
- Pour Philippe, le « contre » à la révision constitutionnelle et à la loi renseignement est un vote individuel minoritaire au sein du groupe LR, à signaler comme tel dans le jeu.

### Gaps
- Les « mises au point » (corrections de vote après scrutin) n'ont pas été vérifiées systématiquement : le champ était vide dans les échantillons contrôlés.
- Je n'ai pas trouvé de scrutin public AN sur la prorogation de décembre 2016, ni sur la lecture définitive de la loi renseignement (juin 2015).
- Les pages HTML AN n'ont pas été ouvertes une à une : les votes proviennent du jeu open data officiel. Les URL suivent le format standard de l'AN.

## Q3. Parlement européen : Glucksmann et Bardella

### Takeaway
- Glucksmann vote pour toutes les résolutions de soutien à l'Ukraine vérifiées et contre les textes clés du Pacte migration et asile.
- Bardella a voté pour la résolution du 1er mars 2022. Il était absent sur le statut de candidat de juin 2022, puis s'est abstenu ou a voté contre la plupart des résolutions et instruments Ukraine ultérieurs. Il a voté contre le Pacte, sauf sur Eurodac (pour).
- Sur Mercosur (2025-2026), les deux ont voté pour la saisine de la CJUE.

### Cited Findings
Format : date, intitulé (référence), résultat global, puis G = Glucksmann, B = Bardella.

**Ukraine et Russie**
- 1er mars 2022, agression russe contre l'Ukraine (B9-0123/2022) : 637 pour, 13 contre, 26 abstentions. G **POUR** ; B **POUR**. — [HTV 140111](https://howtheyvote.eu/votes/140111)
- 23 juin 2022, statut de candidat Ukraine/Moldavie/Géorgie (RC-B9-0331/2022) : 529 pour, 45 contre, 14 abstentions. G **POUR** ; B **N'A PAS VOTÉ**. — [HTV 146551](https://howtheyvote.eu/votes/146551) ; [OEIL](https://oeil.europarl.europa.eu/oeil/en/document-summary?id=1708909)
- 7 avr. 2022, conclusions du Conseil européen et sanctions contre la Russie (RC-B9-0197/2022) : 513 pour, 22 contre, 19 abstentions. G et B **N'ONT PAS VOTÉ**. — [HTV 141893](https://howtheyvote.eu/votes/141893)
- 16 févr. 2022, assistance macro-financière (AMF) à l'Ukraine (C9-0028/2022) : G **POUR** ; B **CONTRE**. — [HTV 139916](https://howtheyvote.eu/votes/139916)
- 7 juil. 2022, AMF exceptionnelle (C9-0221/2022) : G **POUR** ; B **ABSTENTION**. — [HTV 147047](https://howtheyvote.eu/votes/147047)
- 23 nov. 2022, Russie « État soutenant le terrorisme » (RC-B9-0482/2022) : 494 pour, 58 contre, 44 abstentions. G **POUR** ; B **CONTRE**. — [HTV 150459](https://howtheyvote.eu/votes/150459)
- 16 févr. 2023, un an d'invasion (RC-B9-0126/2023) : G **POUR** ; B **N'A PAS VOTÉ**. — [HTV 153081](https://howtheyvote.eu/votes/153081)
- 27 févr. 2024, Facilité pour l'Ukraine (A9-0286/2023) : 536 pour, 40 contre, 39 abstentions. G **POUR** ; B **ABSTENTION**. — [HTV 164536](https://howtheyvote.eu/votes/164536)
- 29 févr. 2024, soutien après deux ans de guerre (RC-B9-0143/2024) : G **POUR** ; B **ABSTENTION**. — [HTV 165965](https://howtheyvote.eu/votes/165965)
- 17 juil. 2024, soutien continu à l'Ukraine (B10-0007/2024) : 495 pour, 137 contre, 47 abstentions. G **POUR** ; B **CONTRE**. — [HTV 169362](https://howtheyvote.eu/votes/169362)
- 19 sept. 2024, soutien financier et militaire (RC-B10-0028/2024) : G **POUR** ; B **N'A PAS VOTÉ**. — [HTV 169676](https://howtheyvote.eu/votes/169676)
- 28 nov. 2024 (RC-B10-0191/2024) : G **POUR** ; B **CONTRE**. — [HTV 170917](https://howtheyvote.eu/votes/170917)
- 12 mars 2025 (RC-B10-0156/2025) : G **POUR** ; B **ABSTENTION**. — [HTV 172663](https://howtheyvote.eu/votes/172663)
- 11 févr. 2026, prêt de soutien à l'Ukraine 2026-2027 (C10-0005/2026) : G **POUR** ; B **CONTRE**. — [HTV 184699](https://howtheyvote.eu/votes/184699)
- 11 févr. 2026, modification de la Facilité pour l'Ukraine (C10-0006/2026) : G **POUR** ; B **CONTRE**. — [HTV 184700](https://howtheyvote.eu/votes/184700)

**Pacte migration et asile, 10 avril 2024** (votes finaux sur les accords provisoires)
- Gestion de l'asile et de la migration (A9-0152/2023) : 322 pour, 266 contre. G **CONTRE** ; B **CONTRE**. — [HTV 167531](https://howtheyvote.eu/votes/167531)
- Procédure commune d'asile (A8-0171/2018) : 301 pour, 269 contre. G **CONTRE** ; B **CONTRE**. — [HTV 167632](https://howtheyvote.eu/votes/167632)
- Filtrage aux frontières (A9-0149/2023) : G **CONTRE** ; B **CONTRE**. — [HTV 166904](https://howtheyvote.eu/votes/166904)
- Crise et force majeure (A9-0127/2023) : G **CONTRE** ; B **CONTRE**. — [HTV 166979](https://howtheyvote.eu/votes/166979)
- Procédure de retour à la frontière (A9-0164/2024) : G **CONTRE** ; B **CONTRE**. — [HTV 166936](https://howtheyvote.eu/votes/166936)
- Eurodac (A8-0212/2017) : 404 pour, 202 contre. G **CONTRE** ; B **POUR**. — [HTV 166929](https://howtheyvote.eu/votes/166929)
- Qualification (A8-0245/2017) : G **POUR** ; B **CONTRE**. — [HTV 167357](https://howtheyvote.eu/votes/167357)
- Accueil (A8-0186/2017) : G **POUR** ; B **CONTRE**. — [HTV 167007](https://howtheyvote.eu/votes/167007)

**Mercosur**
- 16 déc. 2025, clause de sauvegarde bilatérale agricole (A10-0254/2025, proposition de la Commission) : 431 pour, 161 contre, 70 abstentions. G **ABSTENTION** ; B **CONTRE**. — [HTV 182460](https://howtheyvote.eu/votes/182460)
- 21 janv. 2026, demande d'avis de la CJUE sur l'accord UE-Mercosur (B10-0060/2026) : adoptée par 334 pour, 324 contre, 11 abstentions. G **POUR** ; B **POUR**. — [HTV 183884](https://howtheyvote.eu/votes/183884)
- 21 janv. 2026, seconde proposition de saisine de la CJUE (B10-0061/2026) : rejetée par 225 pour, 402 contre. G **N'A PAS VOTÉ** ; B **POUR**. — [HTV 183885](https://howtheyvote.eu/votes/183885)
- 22 janv. 2026, motion de censure contre la Commission (B10-0063/2026) : rejetée par 165 pour, 390 contre. G **CONTRE** ; B **POUR**. Le lien de cette motion avec le Mercosur n'a pas été vérifié dans le texte de la motion. — [HTV 183538](https://howtheyvote.eu/votes/183538)
- 10 févr. 2026, clause de sauvegarde, accord provisoire (A10-0254/2025) : 483 pour, 102 contre, 67 abstentions. G **ABSTENTION** ; B **CONTRE**. — [HTV 184191](https://howtheyvote.eu/votes/184191)

### Inferences
- L'abstention ou l'opposition de Bardella vise les instruments financiers et les résolutions de la période 2024-2025. Il a soutenu la résolution initiale de condamnation du 1er mars 2022. Une présentation neutre doit distinguer ces deux phases.
- Sur le Pacte, Glucksmann et Bardella votent tous deux contre les règlements centraux, pour des raisons opposées (droits des demandeurs d'asile pour l'un, caractère jugé insuffisant pour l'autre). Les motivations ne sont pas sourcées ici.

### Gaps
- Les données HowTheyVote n'ont pas été recoupées une par une avec les PV nominatifs PDF du PE (europarl.europa.eu, « Résultats des votes par appel nominal »).
- Je n'ai pas trouvé de vote final de consentement du PE sur l'accord UE-Mercosur lui-même dans HowTheyVote à la date de consultation.
- Le contenu exact des deux propositions de saisine de la CJUE (B10-0060 et B10-0061) et leurs auteurs n'ont pas été vérifiés.
