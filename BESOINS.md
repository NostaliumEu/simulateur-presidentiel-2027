# Ce dont j'aurai besoin, et quand

## Design (Claude Design) — utile, pas urgent
Le prototype a déjà un habillage « bureau présidentiel » de base (papier crème, chemises cartonnées, tampons, notes jaunes des conseillers). Le meilleur moment pour Claude Design, c'est **maintenant que le jeu est jouable** : il pourra travailler sur de vrais écrans.
À lui demander, par ordre d'importance :
1. L'écran des dossiers (cartes de mesures) et le tableau de bord : c'est là que le joueur passe 80 % du temps.
2. L'hémicycle : aujourd'hui une simple barre, idéalement un demi-cercle de sièges.
3. L'écran final (bilan en 3 parts + révélation) : moment fort, à soigner.
4. Une version mobile lisible.
Contraintes à lui transmettre : site statique HTML/CSS sans framework ; aucune police ni image chargée depuis un service externe (pas de données envoyées à des tiers) ; couleurs des groupes politiques neutres (aucun bord ne doit paraître favorisé) ; tricolore discret.
Livrable idéal : un fichier CSS et des maquettes, que j'intègre ensuite.

## VPS — seulement au moment de la mise en ligne
Pas avant que le prototype soit calibré et relu. À ce moment-là :
- Accès **par clé SSH** (pas de mot de passe dans la conversation) : tu ajoutes ma clé publique ou tu me dis quel utilisateur utiliser.
- Le nom de domaine prévu, et si Nginx ou Caddy est déjà installé.
- Le site est 100 % statique : il suffit de copier les fichiers et de servir le dossier en HTTPS. Aucune base de données, aucun cookie, aucun outil de statistiques.

## Dépôt GitHub public — fait (1/12/2026)
https://github.com/NostaliumEu/simulateur-presidentiel-2027 ; le bouton « Signaler une erreur » ouvre un ticket sur ce dépôt.

## VPS — infos reçues
Même serveur que NostaQuiz ; plan de mise en ligne dans `VPS.md` (fichier local, hors du dépôt). Mise en ligne repoussée après le design, le calibrage et la relecture.

## Avant toute diffusion publique (pas technique, mais indispensable)
- Faire relire les paramètres par deux économistes de sensibilités opposées.
- Faire jouer des proches d'opinions différentes, et un test à l'aveugle : devinent-ils le parti derrière chaque mesure ?
