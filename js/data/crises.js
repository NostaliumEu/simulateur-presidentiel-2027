// Crises du prototype. Les options reprennent des positions réelles et datées des candidats
// (reports/Crises passées…, et errata des Compléments). Elles ne comptent PAS dans le rapprochement final.
// Types de source : ACTE (au pouvoir), DÉCLARATION, VOTE, PARTI (position du parti, s'il en était membre).
window.CRISES = {
  carburants: {
    id: "carburants", titre: "Nouvelle flambée des carburants",
    recit: "Le détroit d'Ormuz est de nouveau fermé. Le baril bondit d'environ 30 $ et le gazole repart au-dessus de 2,40 €/L. Comme en 2026, le choc risque de durer plusieurs mois.",
    parametres: "Choc complet de type Ormuz : -0,4 à -0,5 point de croissance ; chaque +10 $ par baril ajoute 0,3 à 0,6 point d'inflation. Un bouclier de type 2022 divise l'effet sur les prix de l'énergie par deux.",
    sources: ["ofce_petrole", "bdf_petrole", "insee_bouclier", "vp_bouclier", "euronews_diesel"],
    choc: { pib: [-0.4, -0.45, -0.5], inflation: [0.9, 1.3, 1.8], groupes: { modestes: -12, agriculteurs: -8, salaries: -5, retraites: -4 } },
    options: [
      {
        id: "taxes", titre: "Baisser fortement les taxes sur les carburants (TVA et/ou accise)",
        effets: { inflationFacteur: 0.5, budget: [-10, -14, -17], groupes: { modestes: 8, agriculteurs: 6, salaries: 4 }, ueConflit: 1 },
        explication: "Coût du même ordre que la TVA à 5,5 % sur l'énergie (10 à 17 Md€ par an). Franceinfo juge une TVA à 5,5 % sur les carburants non conforme au droit européen.",
        proches: [
          { id: "lepen", type: "DÉCLARATION", date: "17/09/2026", texte: "TVA à 5,5 % et annulation des hausses d'accise" },
          { id: "zemmour", type: "DÉCLARATION", date: "mai 2026", texte: "accise réduite d'un tiers, financée par la suppression de l'aide au développement" },
          { id: "roussel", type: "DÉCLARATION", date: "16/09/2026", texte: "TVA et CEE, -45 c/L annoncés" }
        ],
        sources: ["franceinfo_carburants", "ps_tva_bercy", "montaigne_tva"]
      },
      {
        id: "cee", titre: "Suspendre les certificats d'économies d'énergie (CEE), sans toucher à la TVA",
        effets: { inflationFacteur: 0.9, budget: [0, 0, 0], groupes: { modestes: 2, agriculteurs: 2 } },
        explication: "Les CEE sont financés par les fournisseurs et répercutés sur les prix : leur suspension ne coûte rien au budget, mais nos sources n'en chiffrent pas l'effet sur les prix (le jeu retient un effet faible).",
        proches: [
          { id: "retailleau", type: "DÉCLARATION", date: "septembre 2026", texte: "suppression des CEE" },
          { id: "lisnard", type: "DÉCLARATION", date: "6/05/2026", texte: "suppression des CEE" }
        ],
        sources: ["franceinfo_carburants", "franceinfo_lisnard"]
      },
      {
        id: "blocage", titre: "Bloquer les prix et les marges des carburants",
        effets: { inflationFacteur: 0.5, budget: [0, 0, 0], groupes: { modestes: 8, salaries: 4, patrons: -10 } },
        explication: "Le coût est reporté sur les distributeurs et les raffineurs. Nos sources ne documentent pas de précédent récent chiffré : le jeu retient un effet sur les prix comparable à un bouclier, sans autre effet inventé.",
        proches: [
          { id: "melenchon", type: "DÉCLARATION", date: "mi-septembre 2026", texte: "retour à 1,70 €/L" },
          { id: "roussel", type: "DÉCLARATION", date: "avril 2026", texte: "1,60 à 1,70 €/L" }
        ],
        sources: ["franceinfo_carburants"]
      },
      {
        id: "aides", titre: "Aides ciblées sur les ménages modestes et les gros rouleurs, financées par des économies ou une taxe sur les superprofits",
        effets: { inflationFacteur: 1, budget: [-3, -5, -8], groupes: { modestes: 8, agriculteurs: 3 } },
        explication: "Les prix ne baissent pas mais les plus exposés sont compensés. Nos sources ne chiffrent pas ces aides : le coût retenu est une inférence de jeu.",
        proches: [
          { id: "philippe", type: "DÉCLARATION", date: "16/09/2026", texte: "aides doublées, financées par des économies" },
          { id: "attal", type: "DÉCLARATION", date: "août 2026", texte: "plafonnement volontaire par les distributeurs ; baisse générale « ni possible, ni souhaitable »" },
          { id: "glucksmann", type: "DÉCLARATION", date: "avril 2026", texte: "taxe sur les superprofits pétroliers" },
          { id: "tondelier", type: "DÉCLARATION", date: "mai 2026", texte: "taxe sur les superprofits" }
        ],
        sources: ["franceinfo_carburants"]
      },
      {
        id: "rien", titre: "Ne pas intervenir et laisser les prix s'ajuster",
        effets: { inflationFacteur: 1, budget: [0, 0, 0], groupes: {}, pop: -3 },
        explication: "Aucun coût budgétaire ; l'OFCE note que l'État ne gagne rien à la hausse du pétrole (le surplus de TVA est compensé par d'autres effets).",
        proches: [],
        sources: ["ofce_petrole"]
      }
    ]
  },
  mobilisation: {
    id: "mobilisation", titre: "Mobilisation sociale",
    recits: {
      syndical: "Les syndicats appellent à une journée nationale de grève et de manifestations, puis à d'autres. En 2023, la réforme des retraites avait donné lieu à 14 journées, avec un pic à 1,28 million de manifestants selon l'Intérieur.",
      hors_syndicats: "Un mouvement né hors des syndicats bloque des ronds-points et manifeste chaque samedi. Imprévisible et soutenu par une partie de l'opinion, il rappelle les Gilets jaunes de 2018.",
      sectoriel: "Les agriculteurs bloquent des axes routiers et des préfectures. En 2024, un mouvement comparable avait obtenu des concessions en quelques semaines."
    },
    sources: ["europe1_2023", "ps_gj", "an_gj", "infogouv_agri"],
    options: [
      {
        id: "ceder", titre: "Renoncer au texte contesté (ou annoncer des mesures sociales) pour apaiser",
        explication: "Précédent des Gilets jaunes : 10,3 Md€ de mesures dès décembre 2018, 17 Md€ selon le gouvernement en avril 2019.",
        proches: [{ id: "philippe", type: "ACTE", date: "4 au 10/12/2018", texte: "moratoire sur la hausse des taxes puis mesures du 10 décembre, comme Premier ministre (chronologie à recouper)" }],
        sources: ["ps_gj", "an_gj", "wiki_gj"]
      },
      {
        id: "tenir", titre: "Maintenir le cap sans céder et laisser passer la mobilisation",
        explication: "Précédent de 2023 : 14 journées de mobilisation, forte perte de popularité, mais pas de retrait quand le gouvernement survit.",
        proches: [{ id: "attal", type: "ACTE", date: "13/03/2023", texte: "défend la réforme des retraites comme ministre, avant le 49.3" }, { id: "philippe", type: "PARTI", date: "2023", texte: "Horizons : le départ à 64 ans est le « cœur de la réforme »" }],
        sources: ["vp_attal_2023", "europe1_2023", "datan_1240"]
      },
      {
        id: "dissoudre", titre: "Rendre la parole aux électeurs : dissoudre l'Assemblée",
        explication: "Une dissolution fait monter le spread de 30 à 50 pb (précédent de juin 2024). Possible une fois par an au plus.",
        proches: [{ id: "lepen", type: "DÉCLARATION", date: "fin novembre 2018", texte: "soutien aux Gilets jaunes et demande de dissolution (source fragile)" }, { id: "melenchon", type: "DÉCLARATION", date: "fin 2018", texte: "soutien au mouvement et demande de dissolution (source fragile)" }],
        sources: ["wiki_gj"]
      },
      {
        id: "fermete", titre: "Fermeté de l'ordre public : interdictions de manifester, moyens de maintien de l'ordre renforcés",
        explication: "Précédent de la loi « anticasseurs » du 11/04/2019. Bilan officiel des Gilets jaunes : environ 2 500 manifestants et 1 800 membres des forces de l'ordre blessés ; des décomptes non officiels font état d'au moins 14 à 24 éborgnés.",
        proches: [{ id: "philippe", type: "ACTE", date: "11/04/2019", texte: "loi visant à renforcer le maintien de l'ordre, comme Premier ministre (source fragile)" }],
        sources: ["wiki_gj", "ps_gj_ordre", "reporterre_gj"]
      }
    ]
  }
};
