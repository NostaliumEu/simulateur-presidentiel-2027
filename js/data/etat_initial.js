// Situation de départ (mai 2027). Sources : reports/Base sourcée…, section « Le président de mai 2027 hérite… ».
window.ETAT_INITIAL = {
  croissance: 0.8,      // % en 2027 (BdF 0,9 ; Commission 0,6) -> bdf_sept2026, senat_plf2027
  croissanceSpontanee: 0.9, // hypothèse de jeu : rythme sans nouvelle mesure, aligné sur la prévision BdF 2027
  chomage: 8.2,         // % BIT, T3 2026 -> insee_chomage
  inflation: 1.9,       // % prévu en 2027 -> bdf_sept2026
  deficit: 5.4,         // % du PIB en 2027 selon OFCE et Commission -> francebudget
  dette: 120.7,         // % du PIB mi-2027 (119,3 fin 2026 ; 121,7 à 122,1 fin 2027) -> commission_france
  pib: 3050,            // Md€ courants, ordre de grandeur 2027
  interets: 91.2,       // Md€ en 2027 -> dp_budget2027
  spread: 146,          // pb, 25/11/2026 -> macropole_spread
  bund: 3.3,            // % taux allemand 10 ans, environ
  // Convergence du taux moyen de la dette vers le taux de marché : calibrée pour retrouver
  // un déficit d'environ 5,7 % en 2028 à politique inchangée (francebudget).
  convergenceTaux: 1 / 24,
  sources: ["bdf_sept2026", "senat_plf2027", "insee_chomage", "francebudget", "commission_france", "dp_budget2027", "macropole_spread"]
};

// Assemblée au 26/11/2026 (an_effectifs). Les 3 sièges vacants et les 11 non-inscrits sont regroupés.
window.GROUPES = [
  { id: "LFI", nom: "La France insoumise", court: "LFI", sieges: 70, couleur: "#b4405a" },
  { id: "GDR", nom: "Gauche démocrate et républicaine", court: "GDR", sieges: 17, couleur: "#c0392b" },
  { id: "ECO", nom: "Écologiste et social", court: "Écolo", sieges: 39, couleur: "#3f8f4f" },
  { id: "SOC", nom: "Socialistes et apparentés", court: "Soc.", sieges: 67, couleur: "#d6698a" },
  { id: "LIOT", nom: "Libertés, indépendants, outre-mer et territoires", court: "LIOT", sieges: 24, couleur: "#c9a227" },
  { id: "CENTRE", nom: "Bloc central (EPR, Démocrates, Horizons)", court: "Centre", sieges: 162, couleur: "#e0a030" },
  { id: "LR", nom: "Droite républicaine", court: "DR", sieges: 46, couleur: "#3b6fb6" },
  { id: "RN", nom: "Rassemblement national et UDR", court: "RN-UDR", sieges: 138, couleur: "#1f3b70" },
  { id: "NI", nom: "Non-inscrits et sièges vacants", court: "NI", sieges: 14, couleur: "#999999" }
];
window.MAJORITE = 289;

// Groupes sociaux suivis (satisfaction 0-100, départ 50).
window.GROUPES_SOCIAUX = [
  { id: "salaries", nom: "Salariés du privé" },
  { id: "fonctionnaires", nom: "Fonctionnaires" },
  { id: "retraites", nom: "Retraités" },
  { id: "jeunes", nom: "Jeunes" },
  { id: "patrons", nom: "Chefs d'entreprise" },
  { id: "agriculteurs", nom: "Agriculteurs" },
  { id: "modestes", nom: "Ménages modestes" },
  { id: "forces_ordre", nom: "Forces de l'ordre" }
];

// Multiplicateurs budgétaires [bas, haut] (reports/Base…, Paramètres de jeu).
window.MULTIPLICATEURS = {
  invest: [0.8, 1.5],
  transferts: [0.5, 1.0],
  depense: [0.5, 1.0], // fonctionnement public : assimilé aux transferts faute de paramètre dédié
  impots_menages: [0.4, 0.9],
  impots_entreprises: [0.2, 0.6]
};

window.SEMESTRES = ["2e semestre 2027", "1er semestre 2028", "2e semestre 2028", "1er semestre 2029", "2e semestre 2029",
  "1er semestre 2030", "2e semestre 2030", "1er semestre 2031", "2e semestre 2031", "1er semestre 2032"];
