// Catalogue du prototype : 20 dossiers, chacun avec une ou plusieurs mesures exclusives.
// Conventions (voir CONCEPTION.md) :
// - Triplets [lecture des défenseurs, central, lecture des critiques].
// - budget : Md€ par an à pleine montée en charge (+ = recette ou économie, - = coût).
// - pib : effet d'offre sur le niveau du PIB en % (l'effet de demande est calculé à part, avec le même
//   multiplicateur pour tous selon le « canal »). emploi : milliers d'emplois (effet direct).
// - inflation : effet ponctuel en points. spread : effet durable en points de base.
// - Les effets non chiffrés dans nos sources valent 0 et sont signalés comme lacune, jamais inventés.
// - votes : position estimée de chaque groupe (p = pour, c = contre, a = abstention) [inférence de jeu].
// - candidats : statut v = vérifié, nc = non confirmé (poids réduit dans le rapprochement).
window.DOSSIERS = [
  {
    id: "retraites", titre: "Âge de départ à la retraite", theme: "Retraites", obligatoire: true,
    contexte: "La réforme de 2023 est suspendue jusqu'au 1er janvier 2028 (âge figé à 62 ans et 9 mois). Vous devez trancher avant cette date. Le COR prévoit un déficit du système de 0,2 % du PIB en 2030 et 0,9 % en 2045 ; les Économistes atterrés contestent cette lecture.",
    contexteSources: ["senat_suspension", "cor_2026", "atterres_cor"],
    options: [
      {
        id: "r60", titre: "Ramener l'âge légal à 60 ans avec 40 années de cotisation, par étapes",
        idee: "Abroger la réforme de 2023, revenir d'abord à 62 ans puis descendre à 60 ans à taux plein pour 40 annuités.",
        objectif: { texte: "Rendre aux salariés des années de retraite en bonne santé et financer le système par de nouvelles cotisations.", citation: "Restaurer « à terme » la retraite « à 60 ans à taux plein pour 40 annuités »", auteur: "L'Avenir en commun, édition 2027" },
        candidats: [{ id: "melenchon", statut: "v" }, { id: "roussel", statut: "nc", note: "déduit du programme 2022" }],
        delai: 6, canal: "transferts",
        budget: [-50, -60, -85], pib: [-0.2, -0.6, -1.2], emploi: [0, 0, 0],
        groupes: { salaries: 14, retraites: 6, fonctionnaires: 10, jeunes: 4, patrons: -14, modestes: 8 },
        votes: { LFI: "p", GDR: "p", ECO: "p", SOC: "a", LIOT: "c", CENTRE: "c", LR: "c", RN: "a" },
        preuve: "disputée",
        lectures: {
          defenseurs: "Le coût s'est rapproché de l'estimation de LFI (environ 50 Md€ par an), en partie couvert par des cotisations.",
          critiques: "Le coût s'est rapproché de la fourchette haute de l'Institut Montaigne et la sortie plus précoce des seniors a réduit l'activité, ce que les chiffrages statiques ignorent."
        },
        sources: ["moneyvox_retraites", "montaigne_r60_2024", "montaigne_r60_2022", "ecomatin_melenchon", "lcp_melenchon"]
      },
      {
        id: "rRN", titre: "Départ entre 60 et 62 ans selon l'âge d'entrée dans la vie active, et étage obligatoire par capitalisation",
        idee: "Abroger la réforme de 2023 au 1er janvier 2028. Ceux qui ont commencé tôt partent plus tôt. Un second étage obligatoire par capitalisation est créé.",
        objectif: { texte: "Permettre aux carrières commencées tôt de partir plus tôt tout en équilibrant le système.", citation: "« Insuffler de l'optimisme » ; recours au référendum en l'absence de majorité", auteur: "Marine Le Pen, 17/11/2026" },
        candidats: [{ id: "lepen", statut: "v" }],
        delai: 6, canal: "transferts",
        budget: [4.7, -10.1, -18.6], pib: [0, -0.2, -0.5], emploi: [0, 0, 0],
        groupes: { salaries: 8, retraites: 4, jeunes: 2, patrons: -6, modestes: 6 },
        votes: { LFI: "c", GDR: "c", ECO: "c", SOC: "c", LIOT: "a", CENTRE: "c", LR: "c", RN: "p" },
        mobilisation: { profil: "syndical", proba: 0.25, groupe: "salaries" },
        preuve: "extrapolation",
        lectures: {
          defenseurs: "Le solde s'est rapproché du chiffrage présenté par le RN (+4,7 Md€).",
          critiques: "Le coût s'est rapproché du coût brut présenté par le RN lui-même (18,6 Md€ en 2032), sans recette en face. Aucun chiffrage indépendant n'existe, et le coût de transition de la capitalisation n'est pas chiffré."
        },
        sources: ["ps_rn_retraites", "euronews_rn_retraites", "cor_capitalisation"]
      },
      {
        id: "r62", titre: "Revenir à l'âge légal de 62 ans",
        idee: "Abroger la réforme de 2023 et revenir à l'âge en vigueur avant elle.",
        objectif: { texte: "Annuler une réforme contestée sans aller jusqu'à 60 ans.", citation: "Option repère : aucun candidat ne la porte comme objectif final (c'est la première étape du programme LFI).", auteur: "" },
        candidats: [],
        delai: 4, canal: "transferts",
        budget: [-8, -12, -15], pib: [0, -0.1, -0.3], emploi: [0, 0, 0],
        groupes: { salaries: 8, retraites: 3, fonctionnaires: 6, patrons: -8, modestes: 5 },
        votes: { LFI: "p", GDR: "p", ECO: "p", SOC: "p", LIOT: "a", CENTRE: "c", LR: "c", RN: "p" },
        preuve: "solide",
        lectures: {
          defenseurs: "Le coût est resté proche du bas de la fourchette (8 Md€ la première année).",
          critiques: "Le coût a rejoint le rendement attendu de la réforme de 2023 à pleine charge (14 à 15 Md€) et l'emploi des seniors a reculé."
        },
        sources: ["moneyvox_retraites", "insee_62"]
      },
      {
        id: "r64", titre: "Laisser la réforme de 2023 reprendre son cours (64 ans)",
        idee: "Ne pas légiférer : à la fin de la suspension, l'âge recommence à monter vers 64 ans.",
        objectif: { texte: "Garder le rendement prévu par la réforme de 2023 sans nouveau texte.", citation: "Option repère : aucun candidat ne défend ce statu quo dans nos sources.", auteur: "" },
        candidats: [], sansVote: true,
        delai: 1, budget: [0, 0, 0], pib: [0, 0, 0], emploi: [0, 0, 0],
        groupes: { salaries: -6, fonctionnaires: -6, patrons: 3 },
        mobilisation: { profil: "syndical", proba: 0.35, groupe: "salaries" },
        preuve: "solide",
        lectures: { defenseurs: "Le système a suivi la trajectoire prévue par la réforme de 2023.", critiques: "Le report d'âge a fait basculer une partie des seniors vers le chômage ou l'arrêt maladie." },
        sources: ["senat_suspension", "insee_62", "ceet_maladie"]
      },
      {
        id: "rSys", titre: "Changer de système et ajouter une part de capitalisation (1 000 € placés à chaque naissance)",
        idee: "Ne pas maintenir un âge unique : refondre le système et créer une épargne retraite placée pour chaque nouveau-né.",
        objectif: { texte: "Construire un système plus juste entre générations, avec une part de capitalisation dès la naissance.", citation: "« Il faut changer de système »", auteur: "Gabriel Attal, 30/05/2026" },
        candidats: [{ id: "attal", statut: "v" }],
        delai: 4, canal: "transferts",
        budget: [0, -1, -3], pib: [0, 0, 0], emploi: [0, 0, 0],
        groupes: { jeunes: 4, salaries: -2, fonctionnaires: -4 },
        votes: { LFI: "c", GDR: "c", ECO: "c", SOC: "c", LIOT: "a", CENTRE: "p", LR: "a", RN: "c" },
        mobilisation: { profil: "syndical", proba: 0.4, groupe: "fonctionnaires" },
        preuve: "extrapolation",
        lectures: { defenseurs: "Le coût est resté limité aux versements à la naissance.", critiques: "Des coûts de transition non chiffrés sont apparus. Le COR souligne qu'une transition vers la capitalisation fait payer deux fois une génération." },
        sources: ["ps_attal_meeting", "cor_capitalisation"]
      },
      {
        id: "rDecote", titre: "Décote entre 63 et 65 ans et capitalisation partielle",
        idee: "Pénaliser les départs entre 63 et 65 ans et introduire une part de capitalisation.",
        objectif: { texte: "Rétablir l'équilibre des comptes et revaloriser le travail.", citation: "La France est « quasiment en faillite » ; « rétablir l'ordre dans les comptes publics »", auteur: "Bruno Retailleau, 12/10/2026" },
        candidats: [{ id: "retailleau", statut: "v" }],
        delai: 6, canal: "transferts",
        budget: [9.6, 6, 3], pib: [0.2, 0.1, 0], emploi: [0, -15, -45],
        groupes: { salaries: -10, fonctionnaires: -8, retraites: -2, patrons: 6, jeunes: -3 },
        votes: { LFI: "c", GDR: "c", ECO: "c", SOC: "c", LIOT: "a", CENTRE: "a", LR: "p", RN: "c" },
        mobilisation: { profil: "syndical", proba: 0.8, groupe: "salaries" },
        preuve: "disputée",
        lectures: { defenseurs: "Le rendement s'est approché du haut de la fourchette (environ 10 Md€ nets).", critiques: "Une partie des seniors maintenus en activité a basculé vers le chômage ou l'arrêt maladie : le rendement net a fondu de 20 à 40 %." },
        sources: ["ps_retailleau", "insee_62", "ceet_maladie", "ipp_61"]
      },
      {
        id: "r65", titre: "Âge de départ à 65 ans et 45 années de cotisation, avec une part de capitalisation",
        idee: "Reculer l'âge légal à 65 ans, allonger la durée de cotisation et ajouter une dose de capitalisation.",
        objectif: { texte: "Rendre le système soutenable sans sortir de l'économie de marché.", citation: "« Nous devons rompre, mais je ne veux pas sortir de l'économie de marché »", auteur: "Édouard Philippe, 18/11/2026" },
        candidats: [{ id: "philippe", statut: "v" }],
        delai: 6, canal: "transferts",
        budget: [9.6, 6, 3], pib: [0.3, 0.1, 0], emploi: [0, -20, -60],
        groupes: { salaries: -14, fonctionnaires: -10, retraites: -2, patrons: 7, jeunes: -4 },
        votes: { LFI: "c", GDR: "c", ECO: "c", SOC: "c", LIOT: "c", CENTRE: "a", LR: "p", RN: "c" },
        mobilisation: { profil: "syndical", proba: 0.9, groupe: "salaries" },
        preuve: "disputée",
        lectures: { defenseurs: "Le rendement s'est approché du haut de la fourchette.", critiques: "Comme après le passage à 62 ans (Insee), l'emploi des seniors a progressé mais leur chômage aussi : le rendement net a été réduit." },
        sources: ["lcp_philippe_retraites", "montaigne_lr65", "insee_62", "ceet_maladie"]
      }
    ]
  },
  {
    id: "smic", titre: "Salaire minimum", theme: "Travail et salaires",
    contexte: "Les chiffrages d'une hausse du SMIC divergent fortement : selon le modèle, la même hausse supprime de 20 000 à 380 000 emplois.",
    contexteSources: ["montaigne_smic1600", "ofce_smic"],
    options: [
      {
        id: "smic1600", titre: "Porter le SMIC à 1 600 € net en deux ans",
        idee: "Hausse progressive du salaire minimum, étalée sur deux ans.",
        objectif: { texte: "Permettre aux salariés au SMIC de mieux vivre de leur travail.", citation: "Un « contrat de rupture »", auteur: "Raphaël Glucksmann" },
        candidats: [{ id: "glucksmann", statut: "v", note: "à relire" }],
        delai: 4, canal: "transferts",
        budget: [-4, -12, -21], pib: [0, 0, 0], emploi: [-20, -150, -380],
        groupes: { modestes: 14, salaries: 8, jeunes: 6, patrons: -14, agriculteurs: -6 },
        votes: { LFI: "p", GDR: "p", ECO: "p", SOC: "p", LIOT: "a", CENTRE: "c", LR: "c", RN: "c" },
        preuve: "disputée",
        lectures: {
          defenseurs: "Comme le prévoient l'OFCE et la Fondation Jean-Jaurès, les destructions d'emplois ont été en partie compensées par des créations ailleurs, pour un coût public limité.",
          critiques: "Les destructions d'emplois se sont rapprochées de l'estimation de l'Institut Montaigne (230 000 à 380 000), avec un tassement de la grille des salaires."
        },
        sources: ["montaigne_smic1600", "ifrap_smic", "jj_smic", "ofce_smic", "bde_espagne", "iab_allemagne"]
      },
      {
        id: "smic1700", titre: "Porter immédiatement le SMIC à 1 700 € net",
        idee: "Hausse immédiate et plus forte du salaire minimum.",
        objectif: { texte: "Relancer la consommation et le pouvoir d'achat des plus modestes.", citation: "« Augmenter immédiatement le Smic à 1700 euros nets »", auteur: "L'Avenir en commun, édition 2027" },
        candidats: [{ id: "melenchon", statut: "v" }],
        delai: 1, canal: "transferts",
        budget: [-5, -17, -30], pib: [0, 0, 0], emploi: [-30, -210, -550],
        groupes: { modestes: 18, salaries: 10, jeunes: 7, patrons: -20, agriculteurs: -10 },
        votes: { LFI: "p", GDR: "p", ECO: "p", SOC: "a", LIOT: "c", CENTRE: "c", LR: "c", RN: "c" },
        preuve: "extrapolation",
        lectures: {
          defenseurs: "Les effets se sont rapprochés des expériences étrangères les plus favorables (Allemagne 2015 : effet quasi nul sur l'emploi cotisé).",
          critiques: "Faute de chiffrage direct, le jeu extrapole celui du SMIC à 1 600 € (×1,3 à 1,5) : les pertes d'emplois ont suivi la borne haute."
        },
        sources: ["ecomatin_melenchon", "lcp_melenchon", "montaigne_smic1600", "ofce_smic", "iab_allemagne", "bde_espagne"]
      },
      {
        id: "smic2200", titre: "Porter le SMIC à 2 200 € net et indexer les salaires sur les prix",
        idee: "Hausse très forte du salaire minimum et échelle mobile des salaires.",
        objectif: { texte: "Que les salaires suivent les prix et qu'aucun salaire ne descende sous ce seuil.", citation: "« Les salaires doivent suivre les prix »", auteur: "Nathalie Arthaud" },
        candidats: [{ id: "arthaud", statut: "v", note: "franceinfo ; absent de la brochure lue" }],
        delai: 2, canal: "transferts",
        budget: [-15, -45, -80], pib: [0, -0.5, -1.5], emploi: [-90, -700, -1700],
        groupes: { modestes: 22, salaries: 12, jeunes: 8, patrons: -30, agriculteurs: -15 },
        votes: { LFI: "a", GDR: "a", ECO: "c", SOC: "c", LIOT: "c", CENTRE: "c", LR: "c", RN: "c" },
        preuve: "extrapolation",
        lectures: {
          defenseurs: "Aucun chiffrage favorable n'existe dans nos sources pour une hausse de cette ampleur.",
          critiques: "Aucun chiffrage direct n'existe : le jeu extrapole linéairement celui du SMIC à 1 600 €, ce qui est très incertain pour une hausse d'environ 50 %."
        },
        sources: ["franceinfo_portraits", "lo_brochure", "montaigne_smic1600", "ofce_smic"]
      }
    ]
  },
  {
    id: "patrimoine", titre: "Imposition des grands patrimoines", theme: "Fiscalité",
    contexte: "Le rendement d'un impôt sur les très grandes fortunes varie de 1 à 10 selon trois hypothèses : la prise en compte de l'impôt sur les sociétés, la valorisation des titres non cotés et l'exil. Sur l'exil, la synthèse du CAE se situe entre les deux camps.",
    contexteSources: ["senat_zucman", "cae_exil"],
    options: [
      {
        id: "zucman", titre: "Impôt plancher de 2 % sur les patrimoines de plus de 100 M€",
        idee: "Les foyers les plus riches (environ 1 800) paient au minimum 2 % de leur patrimoine chaque année, impôts déjà versés compris.",
        objectif: { texte: "Faire contribuer les très grandes fortunes, qui paient proportionnellement moins d'impôts que les autres.", citation: "Les 1 % les plus riches « paient proportionnellement à leurs revenus moins d'impôts que tout le reste des Français »", auteur: "Marine Tondelier, août 2026" },
        candidats: [{ id: "melenchon", statut: "nc", note: "soutenue par LFI à l'Assemblée, absente des sources de programme 2027" }, { id: "tondelier", statut: "nc", note: "taxation des 1 % les plus riches, sans précision du dispositif" }],
        delai: 2, canal: "impots_menages",
        budget: [20, 9, 2], pib: [0, -0.02, -0.05], emploi: [0, 0, 0],
        groupes: { modestes: 6, salaries: 3, patrons: -12 },
        votes: { LFI: "p", GDR: "p", ECO: "p", SOC: "p", LIOT: "a", CENTRE: "c", LR: "c", RN: "c" },
        budgetaire: true,
        constitution: { risque: 0.6, texte: "Le Conseil constitutionnel n'a validé un taux de 1,8 % qu'avec un plafonnement (décision 2012-662 DC)." },
        preuve: "disputée",
        lectures: {
          defenseurs: "Le rendement s'est approché de l'estimation de Gabriel Zucman (15 à 25 Md€) ; l'exil est resté marginal, comme l'indique le CAE.",
          critiques: "Le rendement s'est approché de celui du rapporteur du Sénat (2 à 3 Md€) une fois l'impôt sur les sociétés déduit et l'optimisation prise en compte."
        },
        sources: ["senat_zucman", "ie_zucman", "geerolf_zucman", "tse_zucman", "cae_exil", "lcp_zucman_rejet", "reporterre_2027"]
      },
      {
        id: "isf", titre: "Rétablir l'impôt de solidarité sur la fortune (ISF)",
        idee: "Recréer l'impôt sur la fortune supprimé en 2018 (remplacé par l'IFI).",
        objectif: { texte: "Rétablir une contribution des patrimoines élevés.", citation: "« Un projet de rupture » pour « vivre, avec un travail qui paie correctement »", auteur: "Fabien Roussel, 6/09/2026" },
        candidats: [{ id: "roussel", statut: "v" }, { id: "melenchon", statut: "v", note: "« ISF climatique »" }],
        delai: 2, canal: "impots_menages",
        budget: [4, 2.5, 1.5], pib: [0, -0.02, -0.05], emploi: [0, 0, 0],
        groupes: { modestes: 4, patrons: -8 },
        votes: { LFI: "p", GDR: "p", ECO: "p", SOC: "p", LIOT: "a", CENTRE: "c", LR: "c", RN: "a" },
        budgetaire: true,
        preuve: "solide",
        lectures: {
          defenseurs: "Les départs sont restés faibles : après 2018, les retours d'assujettis avaient même dépassé les départs.",
          critiques: "De 90 à 900 foyers supplémentaires sont partis (CAE), réduisant le rendement net."
        },
        sources: ["cae_exil", "fs_isf", "franceinfo_portraits", "lcp_melenchon"]
      },
      {
        id: "cepic", titre: "Prélèvement exceptionnel unique de 5 % sur les patrimoines de plus de 100 M€",
        idee: "Une contribution prélevée une seule fois sur les plus grandes fortunes.",
        objectif: { texte: "Financer la transition écologique par une contribution exceptionnelle des plus grandes fortunes.", citation: "« Je veux que la France devienne le modèle dans le monde en matière de transition écologique »", auteur: "Raphaël Glucksmann" },
        candidats: [{ id: "glucksmann", statut: "v" }],
        delai: 1, ponctuel: true, canal: "impots_menages",
        budget: [50, 30, 10], pib: [0, -0.03, -0.08], emploi: [0, 0, 0],
        groupes: { modestes: 5, patrons: -14 },
        votes: { LFI: "p", GDR: "p", ECO: "p", SOC: "p", LIOT: "a", CENTRE: "c", LR: "c", RN: "c" },
        budgetaire: true,
        constitution: { risque: 0.6, texte: "Mêmes risques que l'impôt plancher : la jurisprudence 2012-662 DC exige un plafonnement." },
        preuve: "extrapolation",
        lectures: {
          defenseurs: "Le prélèvement a rapporté près des 50 Md€ annoncés.",
          critiques: "Aucun chiffrage indépendant : par analogie avec l'impôt plancher, le rendement a été fortement réduit par l'optimisation et quelques départs."
        },
        sources: ["ps_glucksmann_200", "ps_glucksmann_fisc", "senat_zucman", "cae_exil"]
      }
    ]
  },
  {
    id: "tva_energie", titre: "TVA sur l'énergie", theme: "Pouvoir d'achat",
    contexte: "Le gazole a battu un record à environ 2,41 €/L en septembre 2026.",
    contexteSources: ["euronews_diesel"],
    options: [{
      id: "tva55", titre: "Baisser la TVA de 20 % à 5,5 % sur les carburants, l'électricité et le gaz",
      idee: "Réduire durablement la taxe sur toutes les énergies du quotidien.",
      objectif: { texte: "Rendre du pouvoir d'achat aux ménages face à la flambée des prix de l'énergie.", citation: "« Les Français d'abord »", auteur: "Marine Le Pen" },
      candidats: [{ id: "lepen", statut: "v" }, { id: "roussel", statut: "v", note: "déclaration du 16/09/2026 sur les carburants" }],
      delai: 1, canal: "impots_menages",
      budget: [-10, -14, -17], inflation: [-1.0, -0.8, -0.5], pib: [0, 0, 0], emploi: [0, 0, 0],
      groupes: { modestes: 10, retraites: 6, agriculteurs: 6, salaries: 5 },
      votes: { LFI: "a", GDR: "p", ECO: "c", SOC: "a", LIOT: "a", CENTRE: "c", LR: "a", RN: "p" },
      budgetaire: true, ueConflit: 1,
      preuve: "disputée",
      lectures: {
        defenseurs: "La baisse a été presque entièrement répercutée sur les prix, pour un coût proche de l'estimation de l'Institut Montaigne (10 à 11 Md€).",
        critiques: "La baisse a été moins répercutée sur les carburants et a coûté près des 16,8 Md€ estimés par Bercy ; la Fondation Jean-Jaurès la juge « coûteuse et inefficace ». L'accord de l'UE est requis pour l'électricité et le gaz."
      },
      sources: ["ps_tva_bercy", "montaigne_tva", "jj_tva", "franceinfo_carburants"]
    }]
  },
  {
    id: "cotisations", titre: "Cotisations sociales et salaire net", theme: "Travail et salaires",
    contexte: "Plusieurs candidats veulent augmenter le salaire net en baissant les cotisations, avec des ampleurs et des financements très différents.",
    contexteSources: ["europe1_lisnard"],
    options: [{
      id: "cotis120", titre: "Baisser les cotisations de 120 Md€, financées par un plan d'économies d'environ 200 Md€",
      idee: "Jusqu'à +400 € net par mois pour les salariés, et un plan d'économies massif (80 Md€ dès la première année).",
      objectif: { texte: "Que le travail paie davantage que l'inactivité et réduire le poids de la dépense publique.", citation: "« L'État est drogué à la dépense publique » ; « on dépouille les actifs au profit des inactifs »", auteur: "David Lisnard" },
      slogan: "« Gouvernement commando »",
      candidats: [{ id: "lisnard", statut: "v" }, { id: "attal", statut: "nc", note: "« choc des salaires » par baisse des cotisations, montant non précisé" }, { id: "riner", statut: "nc", note: "hausse du net par baisse des charges, sans chiffrage" }],
      delai: 6, canal: "transferts",
      budget: [40, 10, -20], pib: [0.6, 0.2, 0], emploi: [60, 20, 0],
      groupes: { salaries: 12, patrons: 10, fonctionnaires: -16, retraites: -8, modestes: -10 },
      votes: { LFI: "c", GDR: "c", ECO: "c", SOC: "c", LIOT: "a", CENTRE: "a", LR: "p", RN: "a" },
      budgetaire: true,
      mobilisation: { profil: "syndical", proba: 0.5, groupe: "fonctionnaires" },
      preuve: "extrapolation",
      lectures: {
        defenseurs: "Les économies ont atteint 80 % de l'annonce : la baisse des cotisations a été financée et au-delà.",
        critiques: "Comme dans les précédents, les économies n'ont atteint qu'environ la moitié de l'annonce : la baisse des cotisations a creusé le déficit."
      },
      sources: ["europe1_lisnard", "ps_lisnard", "gazette_lisnard", "fs_cice", "paris_match_riner"]
    }]
  },
  {
    id: "impots_production", titre: "Impôts de production", theme: "Entreprises",
    contexte: "Les baisses d'impôts de production n'ont pas d'effet avéré sur l'investissement à ce stade (France Stratégie 2024).",
    contexteSources: ["fs_impots_prod"],
    options: [{
      id: "prod50", titre: "Supprimer 50 Md€ d'impôts de production, financés par 50 Md€ d'aides aux entreprises en moins",
      idee: "Échanger des impôts contre des subventions : les entreprises paient moins d'impôts mais reçoivent moins d'aides.",
      objectif: { texte: "Rendre les entreprises plus compétitives sans creuser le déficit.", citation: "« Massif et sérieux »", auteur: "Édouard Philippe, 18/11/2026" },
      candidats: [{ id: "philippe", statut: "v" }, { id: "retailleau", statut: "nc", note: "propose aussi la suppression des impôts de production, financée autrement" }],
      delai: 4, canal: "impots_entreprises",
      budget: [0, 0, 0], pib: [0.2, 0.05, 0], emploi: [40, 15, 0],
      groupes: { patrons: 8, agriculteurs: -3 },
      votes: { LFI: "c", GDR: "c", ECO: "c", SOC: "c", LIOT: "a", CENTRE: "p", LR: "p", RN: "a" },
      budgetaire: true,
      preuve: "disputée",
      lectures: {
        defenseurs: "Des emplois ont été créés, dans le haut de la fourchette estimée pour la CVAE (40 000).",
        critiques: "Comme l'observe France Stratégie, aucun effet net n'a été constaté : les gagnants de la baisse d'impôts ne sont pas les perdants de la baisse d'aides."
      },
      sources: ["ps_philippe", "fs_impots_prod", "fs_cice", "bdf_cice"]
    }]
  },
  {
    id: "effectifs_publics", titre: "Nombre d'agents publics", theme: "État et services publics",
    contexte: "Pour comparer les options de façon égale, le jeu applique à toutes le même coût moyen par poste, tiré du chiffrage Retailleau (400 000 postes ≈ 25 Md€, soit environ 62 500 € par poste).",
    contexteSources: ["ps_retailleau"],
    options: [
      {
        id: "fp-400", titre: "Ne pas remplacer 400 000 départs d'agents publics",
        idee: "Réduire les effectifs publics par des départs non remplacés au cours du mandat.",
        objectif: { texte: "Rétablir l'équilibre des comptes publics.", citation: "« Rétablir l'ordre dans les comptes publics »", auteur: "Bruno Retailleau" },
        candidats: [{ id: "retailleau", statut: "v" }],
        delai: 8, canal: "depense",
        budget: [20, 17, 12.5], pib: [0, 0, 0], emploi: [0, 0, 0],
        groupes: { fonctionnaires: -22, modestes: -6, patrons: 6, forces_ordre: -4 },
        votes: { LFI: "c", GDR: "c", ECO: "c", SOC: "c", LIOT: "c", CENTRE: "a", LR: "p", RN: "c" },
        budgetaire: true,
        mobilisation: { profil: "syndical", proba: 0.6, groupe: "fonctionnaires" },
        preuve: "disputée",
        lectures: { defenseurs: "Les économies ont atteint 80 % de l'annonce.", critiques: "Les économies n'ont atteint que la moitié de l'annonce (recours à des contractuels, sous-traitance)." },
        sources: ["ps_retailleau", "lcp_retailleau"]
      },
      {
        id: "fp-250", titre: "Supprimer 250 000 postes publics",
        idee: "Réduire les effectifs de la fonction publique au cours du mandat.",
        objectif: { texte: "Réduire le déficit à 2 à 2,5 % et réformer l'État.", citation: "« Massif et sérieux »", auteur: "Édouard Philippe, 18/11/2026" },
        candidats: [{ id: "philippe", statut: "v" }],
        delai: 8, canal: "depense",
        budget: [12.5, 10.6, 7.8], pib: [0, 0, 0], emploi: [0, 0, 0],
        groupes: { fonctionnaires: -16, modestes: -4, patrons: 5, forces_ordre: -3 },
        votes: { LFI: "c", GDR: "c", ECO: "c", SOC: "c", LIOT: "c", CENTRE: "p", LR: "p", RN: "c" },
        budgetaire: true,
        mobilisation: { profil: "syndical", proba: 0.5, groupe: "fonctionnaires" },
        preuve: "extrapolation",
        lectures: { defenseurs: "Les économies ont atteint 80 % de l'annonce.", critiques: "Les économies n'ont atteint que la moitié de l'annonce." },
        sources: ["ps_philippe", "ps_retailleau"]
      },
      {
        id: "fp-100", titre: "Supprimer 100 000 postes de fonctionnaires d'État",
        idee: "Réduire les effectifs de l'État, en visant le retour à zéro déficit en 2037.",
        objectif: { texte: "Revenir à l'équilibre budgétaire et instaurer une règle d'or.", citation: "« Je vous promets de l'action et l'espoir »", auteur: "Gabriel Attal" },
        candidats: [{ id: "attal", statut: "v" }],
        delai: 8, canal: "depense",
        budget: [5, 4.2, 3.1], pib: [0, 0, 0], emploi: [0, 0, 0],
        groupes: { fonctionnaires: -8, patrons: 3 },
        votes: { LFI: "c", GDR: "c", ECO: "c", SOC: "c", LIOT: "a", CENTRE: "p", LR: "p", RN: "a" },
        budgetaire: true,
        preuve: "extrapolation",
        lectures: { defenseurs: "Les économies ont atteint 80 % de l'annonce.", critiques: "Les économies n'ont atteint que la moitié de l'annonce." },
        sources: ["acteurs_attal", "ps_attal_fonct"]
      },
      {
        id: "fp+500", titre: "Recruter 500 000 agents dans les services publics",
        idee: "Embaucher massivement dans les hôpitaux, l'école et les services publics.",
        objectif: { texte: "Reconstruire les services publics.", citation: "« Un projet de rupture »", auteur: "Fabien Roussel, 6/09/2026" },
        candidats: [{ id: "roussel", statut: "v" }],
        delai: 8, canal: "depense",
        budget: [-25, -31, -37], pib: [0, 0, 0], emploi: [500, 450, 350],
        groupes: { fonctionnaires: 20, modestes: 8, jeunes: 5, patrons: -8 },
        votes: { LFI: "p", GDR: "p", ECO: "p", SOC: "a", LIOT: "c", CENTRE: "c", LR: "c", RN: "c" },
        budgetaire: true,
        preuve: "extrapolation",
        lectures: { defenseurs: "Les recrutements ont été pourvus et ont créé autant d'emplois.", critiques: "Une partie des postes n'a pas été pourvue faute de candidats ou a remplacé des emplois existants ; le coût a dépassé le coût moyen." },
        sources: ["franceinfo_portraits", "ps_retailleau"]
      }
    ]
  },
  {
    id: "temps_travail", titre: "Durée légale du travail", theme: "Travail et salaires",
    contexte: "Les 35 heures auraient créé 320 000 à 350 000 emplois selon la DARES et l'OFCE ; l'Institut Montaigne attribue plutôt ces créations aux allègements de charges.",
    contexteSources: ["insee_35h", "ofce_35h"],
    options: [
      {
        id: "fin35", titre: "Supprimer les 35 heures comme référence légale",
        idee: "La durée du travail est fixée par accord dans chaque entreprise ou branche ; l'État allonge le temps de travail de ses agents.",
        objectif: { texte: "Augmenter le volume de travail et la production.", citation: "« Revaloriser le travail » ; « sortir du carcan des 35 heures » (Teddy Riner)", auteur: "Bruno Retailleau ; Teddy Riner" },
        candidats: [{ id: "philippe", statut: "v" }, { id: "retailleau", statut: "v" }, { id: "riner", statut: "v", note: "une seule phrase" }],
        delai: 4, canal: "depense",
        budget: [13, 8, 4], pib: [1.0, 0.3, 0], emploi: [0, 0, 0],
        groupes: { salaries: -10, fonctionnaires: -14, patrons: 10, jeunes: -3 },
        votes: { LFI: "c", GDR: "c", ECO: "c", SOC: "c", LIOT: "c", CENTRE: "a", LR: "p", RN: "c" },
        mobilisation: { profil: "syndical", proba: 0.55, groupe: "salaries" },
        preuve: "extrapolation",
        lectures: {
          defenseurs: "La production a augmenté, dans le sens de l'iFRAP qui estime à 80 Md€ la valeur ajoutée perdue par la faiblesse du temps de travail.",
          critiques: "Aucun gain mesurable, conformément à l'OFCE qui juge que les 35 heures n'ont pas « plombé » l'économie. Aucun chiffrage indépendant de 2026 n'existe."
        },
        sources: ["ps_philippe", "ps_retailleau_travail", "ifrap_35h", "ofce_35h", "ps_35h_darmanin", "montaigne_35h_fp", "lcp_riner"]
      },
      {
        id: "32h", titre: "Passer à la semaine de 32 heures",
        idee: "Réduire la durée légale du travail à 32 heures, en commençant par les métiers pénibles.",
        objectif: { texte: "Partager le travail, créer des emplois et améliorer la santé au travail.", citation: "Aucune citation 2027 sourcée.", auteur: "" },
        candidats: [{ id: "roussel", statut: "nc", note: "programme 2022" }, { id: "tondelier", statut: "nc", note: "métiers pénibles, iFRAP seulement" }],
        delai: 6, canal: "depense",
        budget: [-4.8, -6.2, -7.4], pib: [0, -0.4, -1.2], emploi: [320, 100, 0],
        groupes: { salaries: 12, fonctionnaires: 10, jeunes: 6, patrons: -18 },
        votes: { LFI: "p", GDR: "p", ECO: "p", SOC: "a", LIOT: "c", CENTRE: "c", LR: "c", RN: "c" },
        preuve: "extrapolation",
        lectures: {
          defenseurs: "Des emplois ont été créés, comme lors du passage aux 35 heures (320 000 selon l'OFCE).",
          critiques: "Le coût du travail privé (36 à 57 Md€ selon l'Institut Montaigne) a réduit les marges de 2,5 à 4 points et l'activité. Nos sources ne donnent aucun chiffre de PIB : la perte est une extrapolation."
        },
        sources: ["montaigne_32h", "ofce_35h", "insee_35h"]
      }
    ]
  },
  {
    id: "nucleaire", titre: "Avenir du nucléaire", theme: "Énergie",
    contexte: "Aucune décision nucléaire prise en 2027 ne fait baisser les prix avant 2032. Le premier nouveau réacteur (Penly) n'est pas attendu avant 2038. La PPE3 prévoit déjà 6 réacteurs, plus 8 en option.",
    contexteSources: ["vp_epr", "ps_ppe3"],
    options: [
      {
        id: "epr", titre: "Construire 6 à 14 nouveaux réacteurs",
        idee: "Confirmer et étendre le programme de nouveaux réacteurs EPR2.",
        objectif: { texte: "Garantir une électricité bas carbone et pilotable à long terme.", citation: "14 réacteurs dans le programme du 18/11/2026", auteur: "Édouard Philippe" },
        candidats: [{ id: "philippe", statut: "v" }, { id: "lepen", statut: "v", note: "le nucléaire est le cœur de la ligne énergétique du RN" }, { id: "roussel", statut: "nc", note: "programme 2022" }],
        delai: 2, canal: "invest",
        budget: [0, -1, -3], pib: [0, 0, 0], emploi: [0, 0, 0],
        groupes: {},
        votes: { LFI: "c", GDR: "p", ECO: "c", SOC: "a", LIOT: "p", CENTRE: "p", LR: "p", RN: "p" },
        preuve: "solide",
        lectures: {
          defenseurs: "Le programme a avancé selon le devis d'EDF (72,8 Md€₂₀₂₀).",
          critiques: "Comme le craint la Cour des comptes, le devis a dérivé vers 100 Md€ (Flamanville 3 : 23,7 Md€ contre 3,3 prévus). L'effet est surtout porté par EDF, hors budget de l'État."
        },
        sources: ["edf_epr2", "vp_epr", "ps_ppe3", "rte_futurs", "euronews_philippe"]
      },
      {
        id: "sortie_nuc", titre: "Organiser une sortie progressive du nucléaire",
        idee: "Ne pas construire de nouveaux réacteurs et remplacer progressivement le parc par des renouvelables.",
        objectif: { texte: "Atteindre 100 % d'énergies renouvelables et réduire les risques liés au nucléaire.", citation: "100 % d'énergies renouvelables « au plus tard en 2060 »", auteur: "L'Avenir en commun, édition 2027" },
        candidats: [{ id: "melenchon", statut: "v", note: "sans date" }, { id: "tondelier", statut: "nc", note: "sortie sur 20 ans, pas de source 2027" }],
        delai: 2, canal: "invest",
        budget: [0, 0, 0], pib: [0, 0, 0], emploi: [0, 0, 0],
        groupes: {},
        votes: { LFI: "p", GDR: "c", ECO: "p", SOC: "c", LIOT: "c", CENTRE: "c", LR: "c", RN: "c" },
        preuve: "disputée",
        lectures: {
          defenseurs: "Pendant le mandat, aucun surcoût visible. négaWatt juge une sortie possible en 2045 grâce à la sobriété.",
          critiques: "Pendant le mandat, aucun effet visible. À l'horizon 2050, RTE estime le coût du système sans nouveau nucléaire supérieur de 5 à 15 Md€ par an, et l'OFCE et le CIRED doutent de l'équilibre sans importations."
        },
        sources: ["rte_futurs", "ifrap_rte", "reporterre_rte", "negawatt", "ofce_mix", "lcp_melenchon"]
      }
    ]
  },
  {
    id: "renouvelables", titre: "Soutien public à l'éolien et au solaire", theme: "Énergie",
    contexte: "Les tarifs de soutien aux nouvelles installations éoliennes et solaires sont financés par l'État.",
    contexteSources: ["amendement_cf662"],
    options: [{
      id: "moratoire_enr", titre: "Suspendre le soutien public aux nouvelles installations éoliennes et solaires",
      idee: "Moratoire sur l'éolien et le photovoltaïque subventionnés, au profit du nucléaire.",
      objectif: { texte: "Réduire la dépense publique et privilégier une électricité pilotable.", citation: "Amendement II-CF662 ; présenté avec la TVA à 5,5 % et le nucléaire comme un tout", auteur: "Groupe RN" },
      candidats: [{ id: "lepen", statut: "v" }],
      delai: 2, budget: [0, 0, 0], pib: [0, 0, 0], emploi: [0, 0, 0],
      groupes: { agriculteurs: 2 },
      votes: { LFI: "c", GDR: "c", ECO: "c", SOC: "c", LIOT: "c", CENTRE: "c", LR: "a", RN: "p" },
      budgetaire: true,
      preuve: "extrapolation",
      lectures: { defenseurs: "Nos sources ne chiffrent pas l'économie de soutien public : le jeu n'en applique aucune (lacune).", critiques: "Nos sources ne chiffrent pas l'effet sur les émissions ni sur la sécurité d'approvisionnement : le jeu n'en applique aucun (lacune)." },
      sources: ["amendement_cf662"]
    }]
  },
  {
    id: "hydrocarbures", titre: "Recherche de pétrole et de gaz en France", theme: "Énergie",
    contexte: "La loi Hulot de 2017 interdit la recherche de nouveaux gisements d'hydrocarbures.",
    contexteSources: ["entrevue_petrole"],
    options: [{
      id: "hydrocarbures", titre: "Abroger la loi Hulot pour relancer la recherche de pétrole et de gaz (sans fracturation hydraulique)",
      idee: "Autoriser à nouveau l'exploration de gisements, la fracturation restant interdite.",
      objectif: { texte: "Réduire la dépendance aux importations d'énergie.", citation: "Annonce d'Orléans, 25/10/2026", auteur: "Marine Le Pen" },
      candidats: [{ id: "lepen", statut: "v" }],
      delai: 2, budget: [0, 0, 0], pib: [0, 0, 0], emploi: [0, 0, 0],
      groupes: {},
      votes: { LFI: "c", GDR: "c", ECO: "c", SOC: "c", LIOT: "c", CENTRE: "c", LR: "a", RN: "p" },
      preuve: "extrapolation",
      lectures: { defenseurs: "Une exploration n'aboutit pas à une production pendant le mandat : aucun effet visible avant 2032.", critiques: "Aucun effet sur les prix ni sur les émissions pendant le mandat ; nos sources ne chiffrent pas le potentiel." },
      sources: ["entrevue_petrole"]
    }]
  },
  {
    id: "invest_ecolo", titre: "Investissement dans la transition écologique", theme: "Énergie",
    contexte: "L'ETS2 européen remettra un prix du carbone sur les carburants et le chauffage en 2028, en plein mandat.",
    contexteSources: ["icap_ets2"],
    options: [{
      id: "invest200", titre: "Investir 200 Md€ dans la transition écologique sur le mandat",
      idee: "Rénovation, transports, leasing social pour 1 million de voitures électriques, chèque énergie.",
      objectif: { texte: "Faire de la France un modèle de transition écologique.", citation: "« Je veux que la France devienne le modèle dans le monde en matière de transition écologique »", auteur: "Raphaël Glucksmann, 9/11/2026" },
      candidats: [{ id: "glucksmann", statut: "v" }],
      delai: 4, canal: "invest",
      budget: [-30, -40, -45], pib: [0, 0, 0], emploi: [0, 0, 0],
      groupes: { modestes: 6, jeunes: 6, salaries: 3, patrons: 2 },
      votes: { LFI: "p", GDR: "p", ECO: "p", SOC: "p", LIOT: "a", CENTRE: "c", LR: "c", RN: "c" },
      budgetaire: true,
      preuve: "disputée",
      lectures: {
        defenseurs: "L'effet d'entraînement s'est rapproché du haut de la fourchette des multiplicateurs d'investissement (1,5).",
        critiques: "L'effet d'entraînement est resté au bas de la fourchette (0,8) et la dépense a creusé le déficit, faisant monter le spread."
      },
      sources: ["ps_glucksmann_200", "lcp_glucksmann"]
    }]
  },
  {
    id: "immigration", titre: "Politique migratoire", theme: "Immigration",
    contexte: "La contribution budgétaire nette des immigrés est proche de zéro selon les estimations académiques (CEPII, CAE, OCDE) ; l'Observatoire de l'immigration et de la démographie (OID) avance un coût d'environ 40 Md€ par an, méthode contestée par la Fondation Jean-Jaurès. Le paramètre décisif est le taux d'emploi.",
    contexteSources: ["cepii_immig", "cae_immig", "ocde_immig", "jj_immig"],
    options: [
      {
        id: "titres_div2", titre: "Diviser par deux le nombre de titres de séjour délivrés",
        idee: "Réduire fortement les admissions au séjour.",
        objectif: { texte: "Maîtriser l'immigration et réduire son coût pour les finances publiques.", citation: "Programme du 18/11/2026", auteur: "Édouard Philippe" },
        candidats: [{ id: "philippe", statut: "v" }],
        delai: 4, canal: "transferts",
        budget: [10, 2, -3], pib: [0, -0.1, -0.3], emploi: [0, 0, 0],
        groupes: { forces_ordre: 6, patrons: -4, agriculteurs: -3 },
        votes: { LFI: "c", GDR: "c", ECO: "c", SOC: "c", LIOT: "a", CENTRE: "a", LR: "p", RN: "p" },
        constitution: { risque: 0.3, texte: "En 2024, le Conseil constitutionnel a censuré environ 35 articles sur 86 de la loi immigration." },
        preuve: "disputée",
        lectures: {
          defenseurs: "L'économie budgétaire a suivi la lecture de l'OID.",
          critiques: "Conformément aux estimations académiques, l'effet budgétaire est resté proche de zéro et des tensions sont apparues dans le BTP, l'aide à domicile et la restauration."
        },
        sources: ["ps_philippe", "cepii_immig", "cae_immig", "ocde_immig", "jj_immig", "ps_loi_immig", "ocde_danemark"]
      },
      {
        id: "abrog2024", titre: "Abroger la loi immigration de 2024",
        idee: "Revenir sur les dispositions restrictives de la loi du 26 janvier 2024.",
        objectif: { texte: "Rétablir des droits jugés remis en cause par cette loi.", citation: "Programme fiscalité-immigration", auteur: "Raphaël Glucksmann" },
        candidats: [{ id: "glucksmann", statut: "v" }],
        delai: 2, budget: [0, 0, 0], pib: [0, 0, 0], emploi: [0, 0, 0],
        groupes: { forces_ordre: -4 },
        votes: { LFI: "p", GDR: "p", ECO: "p", SOC: "p", LIOT: "a", CENTRE: "c", LR: "c", RN: "c" },
        preuve: "solide",
        lectures: { defenseurs: "Aucun effet budgétaire mesurable, conformément aux estimations académiques.", critiques: "Nos sources ne chiffrent pas d'effet de cette abrogation : le jeu n'en applique aucun." },
        sources: ["ps_glucksmann_fisc", "vp_loi_immig", "cepii_immig"]
      },
      {
        id: "expulsions", titre: "Expulser les étrangers après un an de chômage et ceux qui vivent uniquement d'aides",
        idee: "Retirer le droit au séjour aux étrangers durablement sans emploi et aux détenus étrangers.",
        objectif: { texte: "Réduire le coût de l'immigration pour les finances publiques.", citation: "« Tout étranger qui pèse sur les finances publiques doit être expulsé »", auteur: "Éric Zemmour, 17/09/2026" },
        slogan: "« Remigration »",
        candidats: [{ id: "zemmour", statut: "v" }],
        delai: 4, canal: "transferts",
        budget: [8, 1, -3], pib: [0, -0.15, -0.4], emploi: [0, 0, 0],
        groupes: { forces_ordre: 4, patrons: -5 },
        votes: { LFI: "c", GDR: "c", ECO: "c", SOC: "c", LIOT: "c", CENTRE: "c", LR: "a", RN: "a" },
        constitution: { risque: 0.7, texte: "Une remise en cause générale du droit au séjour exposerait à une censure sans révision de la Constitution." },
        preuve: "extrapolation",
        lectures: {
          defenseurs: "L'économie budgétaire a suivi la lecture de l'OID.",
          critiques: "Les estimations académiques ne trouvent pas de gain budgétaire net ; des secteurs dépendants de cette main-d'œuvre ont été désorganisés."
        },
        sources: ["ps_zemmour", "cepii_immig", "ocde_immig", "jj_immig"]
      }
    ]
  },
  {
    id: "logement_social", titre: "Accès au logement social", theme: "Immigration",
    contexte: "L'attribution des logements sociaux ne dépend pas aujourd'hui de la nationalité.",
    contexteSources: ["euronews_lepen"],
    options: [{
      id: "priorite_logement", titre: "Réserver en priorité les logements sociaux aux ressortissants français",
      idee: "Introduire un critère de nationalité dans l'attribution des logements sociaux.",
      objectif: { texte: "Faire passer les nationaux en premier pour l'accès au logement.", citation: "« Les Français d'abord »", auteur: "Marine Le Pen, 14/09/2026" },
      slogan: "« Priorité nationale »",
      candidats: [{ id: "lepen", statut: "v" }],
      delai: 2, budget: [0, 0, 0], pib: [0, 0, 0], emploi: [0, 0, 0],
      groupes: {},
      votes: { LFI: "c", GDR: "c", ECO: "c", SOC: "c", LIOT: "c", CENTRE: "c", LR: "a", RN: "p" },
      constitution: { risque: 0.75, texte: "Selon un résumé de son rapport d'activité (non confirmé en source primaire), le Conseil constitutionnel jugerait une préférence nationale systématique contraire à la Constitution." },
      preuve: "disputée",
      lectures: { defenseurs: "Nos sources ne chiffrent pas d'effet sur l'accès au logement : le jeu n'en applique aucun.", critiques: "Le risque principal est juridique : censure probable sans révision de la Constitution." },
      sources: ["euronews_lepen", "ps_loi_immig"]
    }]
  },
  {
    id: "justice", titre: "Peines et prisons", theme: "Sécurité et justice",
    contexte: "La France compte 90 937 détenus pour environ 63 500 places (1/10/2026).",
    contexteSources: ["cdj_prisons"],
    options: [{
      id: "planchers", titre: "Rétablir des peines planchers et construire 30 000 places de prison",
      idee: "Fixer des peines minimales pour certains délits et récidives, et augmenter le parc pénitentiaire.",
      objectif: { texte: "Rendre les sanctions plus certaines et désengorger les prisons.", citation: "Programme du 18/11/2026", auteur: "Édouard Philippe" },
      candidats: [{ id: "philippe", statut: "v" }],
      delai: 6, canal: "invest",
      budget: [-1.5, -2, -2.5], pib: [0, 0, 0], emploi: [0, 0, 0],
      groupes: { forces_ordre: 10, jeunes: -3 },
      votes: { LFI: "c", GDR: "c", ECO: "c", SOC: "c", LIOT: "a", CENTRE: "p", LR: "p", RN: "p" },
      preuve: "disputée",
      lectures: {
        defenseurs: "Les peines prononcées ont été plus prévisibles et le parc a été agrandi (270 000 € par place construite).",
        critiques: "Sous les précédentes peines planchers, les juges dérogeaient dans environ 61 % des cas et l'effet sur la récidive n'a pas été démontré ; le nombre de détenus a augmenté (38 000 € par an et par détenu)."
      },
      sources: ["ps_philippe", "cdj_prisons"]
    }]
  },
  {
    id: "chomage", titre: "Assurance chômage et aides sociales", theme: "Travail et salaires",
    contexte: "Depuis le 1/09/2026, l'indemnisation après une rupture conventionnelle est plafonnée à 15 mois avant 55 ans.",
    contexteSources: ["ps_retailleau_travail"],
    options: [
      {
        id: "aides70", titre: "Économiser 30 Md€ sur le chômage et les aides, plafonnées à 70 % du SMIC",
        idee: "Plafonner le cumul des aides sociales et réduire les dépenses d'indemnisation.",
        objectif: { texte: "Inciter à la reprise d'activité.", citation: "« Revaloriser le travail »", auteur: "Bruno Retailleau" },
        candidats: [{ id: "retailleau", statut: "v" }],
        delai: 4, canal: "transferts",
        budget: [24, 20, 15], pib: [0.1, 0.05, 0], emploi: [40, 10, 0],
        groupes: { modestes: -16, jeunes: -6, patrons: 6 },
        votes: { LFI: "c", GDR: "c", ECO: "c", SOC: "c", LIOT: "c", CENTRE: "a", LR: "p", RN: "c" },
        budgetaire: true,
        mobilisation: { profil: "hors_syndicats", proba: 0.35, groupe: "modestes" },
        preuve: "extrapolation",
        lectures: { defenseurs: "Les économies ont atteint 80 % de l'annonce et une partie des allocataires a repris un emploi.", critiques: "Les économies n'ont atteint que la moitié de l'annonce ; nos sources ne mesurent pas d'effet sur la reprise d'emploi." },
        sources: ["ps_retailleau_travail", "ps_retailleau"]
      },
      {
        id: "chomage12", titre: "Limiter l'indemnisation chômage à 12 mois avant 50 ans, et 3 jours de carence pour tous",
        idee: "Raccourcir la durée maximale d'indemnisation et généraliser les jours de carence en cas d'arrêt maladie.",
        objectif: { texte: "Encourager un retour plus rapide à l'emploi.", citation: "Programme du 18/11/2026", auteur: "Édouard Philippe" },
        candidats: [{ id: "philippe", statut: "v" }],
        delai: 4, budget: [0, 0, 0], pib: [0, 0, 0], emploi: [0, 0, 0],
        groupes: { salaries: -6, jeunes: -4, fonctionnaires: -6, patrons: 4 },
        votes: { LFI: "c", GDR: "c", ECO: "c", SOC: "c", LIOT: "a", CENTRE: "p", LR: "p", RN: "c" },
        preuve: "extrapolation",
        lectures: { defenseurs: "Nos sources ne chiffrent pas cette mesure : le jeu n'applique ni économie ni effet sur l'emploi (lacune).", critiques: "Nos sources ne chiffrent pas cette mesure : le jeu n'applique aucun effet (lacune)." },
        sources: ["lcp_philippe_chomage", "ps_philippe"]
      }
    ]
  },
  {
    id: "europe", titre: "Relation avec l'Union européenne", theme: "Europe",
    contexte: "Une procédure pour déficit excessif est ouverte contre la France. Les traités ne prévoient aucune exclusion d'un État : une désobéissance ciblée déclenche infraction, astreinte, retenue de fonds et hausse du spread. La sanction la plus probable est la retenue de fonds de la PAC (environ 9 Md€ par an).",
    contexteSources: ["eurlex_infraction", "euronews_pologne", "bce_tpi", "delors_rn"],
    options: [
      {
        id: "ue_desob", titre: "Suspendre l'application de certaines règles européennes et renégocier, avec un plan de rupture en cas d'échec",
        idee: "Décider unilatéralement de ne plus appliquer certaines règles (budgétaires, concurrence) sans quitter l'UE ni l'euro.",
        objectif: { texte: "Retrouver des marges pour mener le programme.", citation: "Moratoire sur certaines règles de l'UE ; plan A de renégociation, plan B de rupture", auteur: "Jean-Luc Mélenchon" },
        candidats: [{ id: "melenchon", statut: "v" }],
        sansVote: true, delai: 1,
        budget: [0, 0, 0], spread: [40, 110, 200], pib: [0, 0, 0], emploi: [0, 0, 0],
        ue: { sanction: [0, -5, -9], delai: 3 },
        groupes: { agriculteurs: -4 },
        preuve: "disputée",
        lectures: {
          defenseurs: "Une coalition de pays a obtenu des reculs (comme le report de l'ETS2) et la réaction des marchés est restée contenue.",
          critiques: "Les marchés ont réagi vite (barème +80 à +200 pb pour une désobéissance aux traités) et des fonds européens ont été retenus."
        },
        sources: ["mel2027_ue", "eurlex_infraction", "euronews_pologne", "bce_tpi"]
      },
      {
        id: "ue_primaute", titre: "Rester dans l'UE mais ne pas appliquer certaines règles, avec un référendum sur la primauté du droit national en matière migratoire",
        idee: "Affirmer la primauté du droit français dans certains domaines sans sortir de l'Union.",
        objectif: { texte: "Reprendre le contrôle des décisions migratoires.", citation: "« Rester en Europe, ignorer certaines règles » (titre de presse résumant la doctrine)", auteur: "Rassemblement national (Jordan Bardella)" },
        candidats: [{ id: "lepen", statut: "v" }, { id: "retailleau", statut: "nc", note: "primauté du droit national dans certains domaines (iFRAP)" }, { id: "lisnard", statut: "nc", note: "idem (iFRAP)" }],
        sansVote: true, delai: 1,
        budget: [0, 0, 0], spread: [40, 110, 200], pib: [0, 0, 0], emploi: [0, 0, 0],
        ue: { sanction: [0, -5, -9], delai: 3 },
        groupes: { forces_ordre: 4, agriculteurs: -4 },
        preuve: "disputée",
        lectures: {
          defenseurs: "Les partenaires ont négocié plutôt que sanctionné, et le marché a peu réagi.",
          critiques: "Le juge français applique la primauté du droit européen (art. 88-1) : il a fallu une révision constitutionnelle contestée, et le spread a monté selon le barème de la désobéissance."
        },
        sources: ["brussels_signal", "delors_rn", "eurlex_infraction", "bce_tpi"]
      },
      {
        id: "ue_referendum", titre: "Renégocier les traités puis soumettre à référendum un nouveau traité ou la sortie de l'UE",
        idee: "Ouvrir une renégociation et laisser trancher les électeurs, sortie comprise.",
        objectif: { texte: "Rendre aux Français la maîtrise de leurs règles.", citation: "« Les règles de l'UE sont devenues une prison pour la France »", auteur: "Nicolas Dupont-Aignan" },
        candidats: [{ id: "dupont_aignan", statut: "v" }],
        sansVote: true, delai: 1,
        budget: [0, 0, 0], spread: [60, 150, 300], pib: [0, -0.3, -0.8], emploi: [0, 0, 0],
        ue: { sanction: [0, -2, -5], delai: 3 },
        groupes: { agriculteurs: -5, patrons: -8 },
        preuve: "disputée",
        lectures: {
          defenseurs: "La perspective d'un référendum a servi de levier de négociation sans choc majeur.",
          critiques: "L'incertitude sur une sortie a fait bondir le spread (l'annonce d'une sortie de l'euro dépasse +300 pb) ; pour le Royaume-Uni, l'OBR estime la perte de long terme à 4 % du PIB."
        },
        sources: ["dlf_communique", "sudradio_dlf", "obr_brexit", "montaigne_euro"]
      }
    ]
  },
  {
    id: "reforme_fiscale", titre: "Architecture de la fiscalité", theme: "Fiscalité",
    contexte: "La France compte de nombreux impôts et niches fiscales.",
    contexteSources: ["moneyvox_villepin"],
    options: [{
      id: "bigbang", titre: "Ramener le système à 9 grands impôts et fondre les cotisations dans une CSG à taux unique",
      idee: "Supprimer les niches, créer une CSG unique absorbant plus de 200 Md€ de cotisations, et un impôt successoral unique renforcé.",
      objectif: { texte: "Rendre l'impôt plus simple et plus juste, à rendement constant.", citation: "Une « nouvelle abolition des privilèges est essentielle »", auteur: "Dominique de Villepin" },
      slogan: "« Big bang fiscal »",
      candidats: [{ id: "villepin", statut: "v" }],
      delai: 4, budget: [0, 0, 0], pib: [0, 0, 0], emploi: [0, 0, 0],
      groupes: { retraites: -4, salaries: 2 },
      votes: { LFI: "a", GDR: "c", ECO: "a", SOC: "a", LIOT: "a", CENTRE: "a", LR: "c", RN: "c" },
      budgetaire: true,
      preuve: "extrapolation",
      lectures: { defenseurs: "Réforme conçue à rendement constant : le jeu n'applique aucun effet budgétaire.", critiques: "Nos sources ne chiffrent pas les transferts entre catégories de contribuables : le jeu n'en applique aucun (lacune)." },
      sources: ["lcp_villepin", "moneyvox_villepin"]
    }]
  }
];
