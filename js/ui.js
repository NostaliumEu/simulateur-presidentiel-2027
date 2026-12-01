// Interface : écrans et déroulé d'une partie.
(function () {
  "use strict";
  const M = window.Moteur, MES = M.MESURES, S = window.SOURCES, CAND = window.CANDIDATS;
  const app = document.getElementById("app"), modale = document.getElementById("modale");
  const REPO_ISSUES = "https://github.com/NostaliumEu/simulateur-presidentiel-2027/issues/new";
  const NB = 10;
  let G = null;

  // ---------- Outils ----------
  const fr = (x, d = 1) => Number(x).toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });
  const signe = (x, d = 1) => (x > 0 ? "+" : x < 0 ? "−" : "") + fr(Math.abs(x), d);
  function sources(keys) {
    if (!keys || !keys.length) return "";
    return '<div class="sources">Sources : ' + keys.map(k => S[k] ? `<a href="${S[k].u}" target="_blank" rel="noopener">${S[k].t}</a> <i>(${S[k].s})</i>` : k).join(" ; ") + "</div>";
  }
  const nomGroupe = id => id === "PRES" ? "Mouvement présidentiel" : (window.GROUPES.find(g => g.id === id) || {}).nom;
  const courtGroupe = id => id === "PRES" ? "Présidentiel" : (window.GROUPES.find(g => g.id === id) || {}).court;
  const couleurGroupe = id => id === "PRES" ? "#6b4c9a" : (window.GROUPES.find(g => g.id === id) || {}).couleur;
  const ORDRE_HEMI = ["LFI", "GDR", "ECO", "SOC", "PRES", "LIOT", "CENTRE", "LR", "RN", "NI"];
  const posTxt = { p: "pour", c: "contre", a: "abstention" };
  const typeEtiq = { ACTE: "au pouvoir", "DÉCLARATION": "déclaration", VOTE: "vote", PARTI: "position du parti" };
  function rng() { return G.rng(); }
  function etatCourant() {
    if (G.k === 0) return null;
    const e = M.simuler(G.timeline, G.graine, G.k);
    return e[e.length - 1];
  }
  function sessionDe(k) { return Math.floor(k / 2); }
  function dissolutionPossible() { return G.k - G.derniereDissolution >= 2; }

  // ---------- Indicateurs : une phrase claire + le vrai chiffre ----------
  function indicateurs(e, prec) {
    const E = window.ETAT_INITIAL;
    const v = e || { croissance: E.croissance, chomage: E.chomage, inflation: E.inflation, deficit: E.deficit, dette: E.dette, spread: E.spread, pib: E.pib, popularite: 50 };
    const t = (cle, mieuxSiBaisse) => {
      if (!prec) return "";
      const d = v[cle] - prec[cle];
      if (Math.abs(d) < 0.05) return "";
      const mieux = mieuxSiBaisse ? d < 0 : d > 0;
      return `<span class="tendance ${mieux ? "mieux" : "pire"}">${d > 0 ? "▲" : "▼"}</span>`;
    };
    const rows = [
      [v.croissance >= 0 ? `L'économie progresse au rythme de ${fr(v.croissance)} % par an.` : `L'économie recule au rythme de ${fr(-v.croissance)} % par an.`, `${fr(v.croissance)} %`, t("croissance", false)],
      [`Environ 1 actif sur ${Math.round(100 / v.chomage)} cherche un emploi.`, `chômage ${fr(v.chomage)} %`, t("chomage", true)],
      [`Les prix augmentent de ${fr(v.inflation)} % sur un an.`, `inflation ${fr(v.inflation)} %`, t("inflation", true)],
      [`L'État et la Sécurité sociale dépensent environ ${fr(v.deficit * v.pib / 100, 0)} Md€ de plus qu'ils ne gagnent chaque année.`, `déficit ${fr(v.deficit)} % du PIB`, t("deficit", true)],
      [`La dette publique équivaut à ${fr(v.dette * 12 / 100, 1)} mois de toute la richesse produite.`, `dette ${fr(v.dette)} % du PIB`, t("dette", true)],
      [`La France emprunte à 10 ans ${fr(v.spread / 100, 2)} point plus cher que l'Allemagne.`, `écart ${fr(v.spread, 0)} pb`, t("spread", true)],
      [`Environ ${fr(v.popularite, 0)} % des Français approuvent votre action (indicateur du jeu).`, `${fr(v.popularite, 0)} %`, t("popularite", false)]
    ];
    return '<div class="tableau-bord">' + rows.map(r => `<div class="indic"><span>${r[0]}</span><span class="chiffre">${r[1]}${r[2]}</span></div>`).join("") + "</div>";
  }

  function hemicycle(sieges, allies) {
    const ids = ORDRE_HEMI.filter(g => sieges[g] > 0);
    const barres = ids.map(g => `<div title="${nomGroupe(g)} : ${sieges[g]}" style="width:${sieges[g] / 577 * 100}%;background:${couleurGroupe(g)}"></div>`).join("");
    const leg = ids.map(g => `<span style="--c:${couleurGroupe(g)}">${courtGroupe(g)} ${sieges[g]}${(allies || []).includes(g) ? " (allié)" : ""}</span>`).join("");
    return `<div class="hemicycle">${barres}<div class="seuil" title="Majorité absolue : 289"></div></div><div class="legende">${leg}</div>`;
  }
  function soutien() { return G.sieges.PRES + G.allies.reduce((a, g) => a + (G.sieges[g] || 0), 0); }

  // ---------- Écran d'accueil ----------
  function ecranAccueil() {
    app.innerHTML = `
      <h1>Mai 2027. Vous êtes élu président de la République.</h1>
      <p class="chapo">Vous gouvernez jusqu'en 2032, semestre après semestre. Les mesures qui vous sont proposées viennent des programmes réels des candidats de 2027, présentées <b>sans étiquette</b> : ni nom, ni parti. Vous voyez l'idée et l'objectif affiché par ses défenseurs. Les conséquences arrivent ensuite, expliquées et sourcées.</p>
      <p class="chapo">À la fin, on vous révèle de quels candidats vos choix se rapprochent, avec toutes les sources.</p>
      <div class="encart">
        <p><b>Ce que ce jeu n'est pas.</b> Cette simulation ne prédit pas l'avenir. Elle estime ce que pourrait donner l'application d'un programme, à partir d'études et de précédents historiques. Un quinquennat peut aussi être marqué par des événements imprévisibles. Le jeu en propose parfois pour mettre à l'épreuve vos choix, mais il ne peut pas savoir s'ils se produiront, ni lesquels.</p>
        <p class="petit">Le jeu a été construit par Claude, une IA d'Anthropic, avec une consigne explicite de neutralité : même méthode pour tous les candidats, pas les mêmes résultats. Une IA n'est pas exempte de biais : toutes les sources et tous les paramètres sont consultables (« Comment ça marche »), et chaque mesure peut être signalée en cas d'erreur. Prototype : 18 dossiers, environ 35 mesures.</p>
      </div>
      <div class="reglages">
        <fieldset><legend>Le monde</legend>
          <label><input type="radio" name="monde" value="realiste" checked> Réaliste : des chocs imprévus peuvent survenir</label>
          <label><input type="radio" name="monde" value="calme"> Calme : aucun imprévu majeur, seul l'effet de votre programme</label>
        </fieldset>
        <fieldset><legend>Crises : de quel candidat votre réaction est-elle proche ?</legend>
          <label><input type="radio" name="revel" value="fin" checked> Me le dire en fin de partie (conseillé pour une première partie)</label>
          <label><input type="radio" name="revel" value="immediate"> Me le dire tout de suite</label>
        </fieldset>
      </div>
      <div class="actions"><button class="btn" data-action="commencer">Prendre ses fonctions</button></div>`;
  }

  function commencer() {
    const monde = document.querySelector("input[name=monde]:checked").value;
    const revel = document.querySelector("input[name=revel]:checked").value;
    const graine = String(Date.now() % 1000000007);
    const ordre = window.DOSSIERS.filter(d => !d.obligatoire).map(d => d.id)
      .sort((a, b) => M.tirage(graine, "ordre:" + a) - M.tirage(graine, "ordre:" + b));
    G = {
      graine, monde, revel, rng: M.mulberry32(M.hash(graine + "|politique")),
      phase: "engagements", k: 0, timeline: [], choix: {}, engagements: [], file: ordre,
      reportes: [], presentes: [], decisions: {}, aVoter: [], vote: null, used493: {},
      derniereDissolution: 0, carbK: null, crises: [], mobilisations: [], dernMobK: -9,
      repressions: 0, notes: [], journal: [], fin: null, gouvernementsTombes: 0, evts: []
    };
    if (monde === "realiste" && M.tirage(graine, "carb:has") < 0.8) G.carbK = 1 + Math.floor(M.tirage(graine, "carb:k") * 6);
    render();
  }

  // ---------- Engagements de campagne et législatives ----------
  function ecranEngagements() {
    const sel = G.engagements;
    app.innerHTML = `
      <h1>Juin 2027 : les législatives</h1>
      <p class="chapo">Vous dissolvez l'Assemblée pour chercher une majorité. Choisissez <b>trois engagements</b> pour la campagne (un par dossier au plus). Ils seront présentés au Parlement dès le premier semestre, et ils pèsent sur le résultat : les groupes proches de vos engagements perdent des électeurs à votre profit et deviennent des alliés possibles.</p>
      <p class="compteur">${sel.length} / 3 engagements choisis</p>
      ${window.DOSSIERS.map(d => `
        <section class="dossier" data-onglet="${d.theme}">
          <h3>${d.titre}</h3>
          <div class="options">${d.options.map(o => carteOption(o, sel.includes(o.id), "engager")).join("")}</div>
        </section>`).join("")}
      <div class="actions"><button class="btn" data-action="legislatives" ${sel.length === 3 ? "" : "disabled"}>Lancer les législatives</button></div>`;
  }

  function carteOption(o, choisie, action) {
    return `<div class="option ${choisie ? "choisie" : ""}" data-action="${action}" data-id="${o.id}" role="button" tabindex="0">
      <h4>${o.titre}</h4>
      <div>${o.idee}</div>
      <div class="objectif"><b>Objectif affiché par ses défenseurs :</b> ${o.objectif.texte}</div>
      <div class="meta"><span class="preuve ${o.preuve}" title="Niveau de preuve des effets">${o.preuve}</span>
        <button class="lien petit" data-action="detail" data-id="${o.id}">sources et détails</button></div>
    </div>`;
  }

  function engager(id) {
    const m = MES[id];
    const i = G.engagements.indexOf(id);
    if (i >= 0) G.engagements.splice(i, 1);
    else {
      G.engagements = G.engagements.filter(x => MES[x].dossier !== m.dossier);
      if (G.engagements.length >= 3) return;
      G.engagements.push(id);
    }
    const y = window.scrollY; render(); window.scrollTo(0, y);
  }

  function lancerLegislatives() {
    const r = M.legislatives(G.engagements, G.graine);
    G.sieges = r.sieges; G.allies = r.allies; G.affinites = r.affinites;
    G.engagements.forEach(id => { G.choix[MES[id].dossier] = id; });
    G.file = G.file.filter(did => !G.engagements.some(id => MES[id].dossier === did));
    G.phase = "legislatives"; render();
  }

  function ecranLegislatives() {
    const avant = {}; window.GROUPES.forEach(g => { avant[g.id] = g.sieges; });
    const sout = soutien();
    app.innerHTML = `
      <h1>Résultats des législatives</h1>
      <h3>Avant (Assemblée élue en 2024)</h3>${hemicycle(avant, [])}
      <h3>Après (juin 2027)</h3>${hemicycle(G.sieges, G.allies)}
      <div class="encart">
        <p>Votre mouvement obtient <b>${G.sieges.PRES} sièges</b>. ${G.allies.length ? `Groupes prêts à travailler avec vous : <b>${G.allies.map(nomGroupe).join(", ")}</b>. Avec eux, vous rassemblez ${sout} sièges.` : "Aucun groupe ne se rapproche de vous."}</p>
        <p>${sout >= window.MAJORITE ? '<span class="tampon vert">Majorité absolue</span>' : `<span class="tampon rouge">Pas de majorité absolue</span> Il en faut ${window.MAJORITE}. Chaque texte devra trouver des voix, être négocié ou passer par le 49.3.`}</p>
        <p class="petit">Règle de jeu simplifiée, ce n'est pas une projection électorale : chaque groupe perd 22 % de ses sièges au profit du mouvement présidentiel, et jusqu'à 28 % de plus s'il partage vos engagements. Un groupe allié vote un cran plus favorablement (contre → abstention, abstention → pour). Les votes des groupes sont des estimations à partir de leurs positions connues.</p>
        ${sources(["an_effectifs"])}
      </div>
      <div class="actions"><button class="btn" data-action="gouverner">Nommer le gouvernement</button></div>`;
  }

  function gouverner() {
    G.k = 0;
    G.engagements.forEach(id => { G.aVoter.push({ mid: id, eng: true }); });
    debutSemestre();
  }

  // ---------- Semestre : dossiers ----------
  function debutSemestre() {
    G.presentes = [];
    if (G.k === 0 && !G.choix.retraites) G.presentes.push("retraites");
    G.presentes.push(...G.reportes); G.reportes = [];
    // Nouveaux dossiers : au moins 2, davantage s'il en reste beaucoup pour les semestres restants.
    const nouveaux = Math.min(G.file.length, Math.max(2, Math.ceil(G.file.length / (NB - G.k))));
    for (let i = 0; i < nouveaux && G.presentes.length < 5; i++) G.presentes.push(G.file.shift());
    G.decisions = {};
    G.phase = "dossiers"; render();
  }

  function nbSignatures() { return Object.values(G.decisions).filter(d => d.action === "signer" && d.did !== "retraites").length; }

  function ecranDossiers() {
    const e = etatCourant(), prec = G.etatPrec || null;
    const derniers = G.k === NB - 1;
    const notes = G.notes.length ? G.notes.map(n => `<div class="note"><div class="de">${n.de}</div>${n.html}</div>`).join("") : '<div class="note"><div class="de">Secrétariat général</div>Bienvenue à l\'Élysée. Les engagements de campagne seront présentés au Parlement ce semestre, avec les dossiers ci-dessous.</div>';
    const pret = G.presentes.every(did => G.decisions[did]);
    app.innerHTML = `
      <h1>${window.SEMESTRES[G.k]} <small class="petit">— semestre ${G.k + 1} sur ${NB}</small></h1>
      <div class="colonnes">
        <div><h2>Notes des conseillers</h2>${notes}</div>
        <div><h2>Tableau de bord</h2>${indicateurs(e, prec)}
          <h3>Assemblée</h3>${hemicycle(G.sieges, G.allies)}<p class="petit">Soutien : ${soutien()} sièges sur ${window.MAJORITE} nécessaires.</p></div>
      </div>
      ${G.aVoter.length ? `<div class="encart"><b>Déjà inscrits à l'ordre du jour :</b> ${G.aVoter.map(v => MES[v.mid].titre).join(" ; ")}.</div>` : ""}
      <h2>Dossiers sur votre bureau</h2>
      <p class="petit">Vous pouvez signer au plus <b>deux</b> textes par semestre${G.presentes.includes("retraites") ? " (en plus du dossier des retraites, obligatoire)" : ""}. Signatures : <b>${nbSignatures()} / 2</b>. Un dossier écarté ne revient pas ; un dossier reporté revient au semestre suivant.</p>
      ${G.presentes.map(did => carteDossier(did, derniers)).join("")}
      <div class="actions"><button class="btn" data-action="transmettre" ${pret ? "" : "disabled"}>Transmettre au Parlement</button>
        ${pret ? "" : '<span class="petit">Décidez de chaque dossier pour continuer.</span>'}</div>`;
  }

  function carteDossier(did, derniers) {
    const d = window.DOSSIERS.find(x => x.id === did); const dec = G.decisions[did] || {};
    const plein = nbSignatures() >= 2 && dec.action !== "signer" && did !== "retraites";
    return `<section class="dossier" data-onglet="${d.theme}${d.obligatoire ? " — décision obligatoire" : ""}">
      <h3>${d.titre}</h3>
      <p class="contexte">${d.contexte}</p>${sources(d.contexteSources)}
      <div class="options">${d.options.map(o => carteOption(o, dec.action === "signer" && dec.option === o.id, plein ? "plein" : "signer")).join("")}</div>
      <div class="choix-dossier">
        ${d.obligatoire ? "" : `<label><input type="radio" name="dec-${did}" data-action="ecarter" data-id="${did}" ${dec.action === "ecarter" ? "checked" : ""}> Écarter toutes ces options</label>`}
        ${d.obligatoire || derniers ? "" : `<label><input type="radio" name="dec-${did}" data-action="reporter" data-id="${did}" ${dec.action === "reporter" ? "checked" : ""}> Reporter au semestre suivant</label>`}
      </div>
    </section>`;
  }

  function signer(oid) {
    const m = MES[oid]; const did = m.dossier; const dec = G.decisions[did];
    if (dec && dec.action === "signer" && dec.option === oid) delete G.decisions[did];
    else {
      if (did !== "retraites" && !(dec && dec.action === "signer") && nbSignatures() >= 2) return;
      G.decisions[did] = { did, action: "signer", option: oid };
    }
    const y = window.scrollY; render(); window.scrollTo(0, y);
  }

  function transmettre() {
    Object.values(G.decisions).forEach(d => {
      if (d.action === "signer") { G.choix[d.did] = d.option; G.aVoter.push({ mid: d.option }); }
      else if (d.action === "ecarter") G.choix[d.did] = "ecarte";
      else if (d.action === "reporter") G.reportes.push(d.did);
    });
    G.adoptesCeSemestre = [];
    G.phase = "parlement"; texteSuivant();
  }

  // ---------- Parlement ----------
  function texteSuivant() {
    const v = G.aVoter.shift();
    if (!v) { G.vote = null; return evenements(); }
    const m = MES[v.mid];
    G.vote = { mid: v.mid, eng: v.eng, negocie: [], f: 1, etape: "vote", msgs: [] };
    if (m.sansVote) { G.vote.etape = "adopte"; G.vote.msgs.push("Cette décision relève de l'exécutif : elle ne passe pas par un vote de l'Assemblée."); adopter(); }
    else { G.vote.res = M.voter(m, G.sieges, G.allies, []); if (G.vote.res.adopte) adopter(); else G.vote.etape = "rejete"; }
    render();
  }

  function adopter() {
    const v = G.vote, m = MES[v.mid];
    if (m.constitution && !m.sansVote) {
      const r = rng();
      if (r < m.constitution.risque) {
        if (rng() < 0.6) { v.etape = "censureCC"; v.msgs.push(`<span class="tampon rouge">Censuré</span> Le Conseil constitutionnel censure le texte. ${m.constitution.texte}`); journal(m, "censuré par le Conseil constitutionnel"); return; }
        v.f *= 0.5; v.msgs.push(`<span class="tampon bleu">Censure partielle</span> Le Conseil constitutionnel censure une partie du texte : ses effets sont réduits de moitié. ${m.constitution.texte}`);
      } else v.msgs.push(`Le Conseil constitutionnel, saisi par l'opposition, valide le texte. Le risque existait : ${m.constitution.texte}`);
    }
    v.etape = "adopte";
    G.timeline.push({ k: G.k, type: "mesure", id: v.mid, f: v.f });
    G.adoptesCeSemestre.push(v.mid);
    journal(m, v.f < 1 ? "adopté (effets réduits)" : "adopté");
  }
  function journal(m, statut) { G.journal.push({ k: G.k, id: m.id, statut }); }

  function ecranParlement() {
    const v = G.vote, m = MES[v.mid];
    const tableau = v.res ? `<table><tr><th>Groupe</th><th class="num">Sièges</th><th>Vote</th></tr>${v.res.detail.filter(x => x.n > 0).sort((a, b) => ORDRE_HEMI.indexOf(a.g) - ORDRE_HEMI.indexOf(b.g)).map(x => `<tr><td>${nomGroupe(x.g)}${G.allies.includes(x.g) ? " (allié)" : ""}${v.negocie.includes(x.g) ? " (négocié)" : ""}</td><td class="num">${x.n}</td><td class="pos-${x.p}">${posTxt[x.p]}</td></tr>`).join("")}
      <tr><th>Total</th><th class="num"></th><th>${v.res.p} pour, ${v.res.c} contre, ${v.res.a} abstentions</th></tr></table><p class="petit">Votes estimés à partir des positions connues des groupes (inférence de jeu). Adopté si les « pour » dépassent les « contre ».</p>` : "";
    let corps = "";
    if (v.etape === "rejete") {
      const peut493 = m.budgetaire || !G.used493[sessionDe(G.k)];
      corps = v.msgs.map(x => `<p>${x}</p>`).join("") + `<p><span class="tampon rouge">Rejeté</span></p>
        <p>Que faites-vous ?</p>
        <div class="actions">
          <button class="btn discret" data-action="renoncer">Renoncer au texte</button>
          ${v.negocie.length ? "" : `<button class="btn discret" data-action="negocier">Négocier (effets réduits de 40 %, un groupe passe à l'abstention)</button>`}
          <button class="btn rouge" data-action="493" ${peut493 ? "" : "disabled"}>Engager la responsabilité du gouvernement (49.3)</button>
        </div>
        <p class="petit">49.3 : illimité pour les textes budgétaires, une fois par session pour les autres${peut493 ? "" : " (déjà utilisé cette session)"}. Il expose le gouvernement à une motion de censure. En décembre 2024, le gouvernement Barnier a été censuré par 331 voix après un 49.3.</p>${sources(["vp_barnier"])}`;
    } else {
      corps = v.msgs.map(x => `<p>${x}</p>`).join("") + (v.etape === "adopte" ? '<p><span class="tampon vert">Adopté</span></p>' : "") +
        `<div class="actions"><button class="btn" data-action="texte-suivant">Continuer</button>${v.dissoudre ? '<button class="btn rouge" data-action="dissoudre-apres-censure">Dissoudre l\'Assemblée</button>' : ""}</div>`;
    }
    app.innerHTML = `<h1>Au Parlement</h1><p class="petit">${window.SEMESTRES[G.k]}${v.eng ? " — engagement de campagne" : ""}</p>
      <section class="dossier" data-onglet="Projet de loi"><h3>${m.titre}</h3><p>${m.idee}</p>${tableau}${corps}</section>`;
  }

  function negocier() {
    const v = G.vote, m = MES[v.mid];
    const opposants = v.res.detail.filter(x => x.p === "c" && x.g !== "PRES").sort((a, b) => b.n - a.n);
    if (!opposants.length) return;
    v.negocie.push(opposants[0].g); v.f = 0.6;
    v.res = M.voter(m, G.sieges, G.allies, v.negocie);
    v.msgs = [`Vous négociez avec le groupe ${nomGroupe(opposants[0].g)} : le texte est amendé (effets réduits de 40 %) et le groupe s'abstient.`];
    if (v.res.adopte) adopter(); else v.etape = "rejete";
    render();
  }

  function recours493() {
    const v = G.vote, m = MES[v.mid];
    if (!m.budgetaire) G.used493[sessionDe(G.k)] = true;
    const signataires = v.res.detail.filter(x => x.p === "c" && x.g !== "PRES" && x.g !== "NI");
    const total = signataires.reduce((a, x) => a + x.n, 0);
    const p = total >= window.MAJORITE ? 0.9 : total >= 260 ? 0.3 : 0.03;
    v.msgs = [`Vous engagez la responsabilité du gouvernement. Une motion de censure est déposée ; les groupes opposés au texte (${signataires.map(x => courtGroupe(x.g)).join(", ") || "aucun"}) rassemblent ${total} sièges, pour ${window.MAJORITE} nécessaires.`];
    if (rng() < p) {
      const pb = Math.round(M.tri([5, 10, 15], rng()));
      G.timeline.push({ k: G.k, type: "spread", pb }, { k: G.k, type: "pop", v: -4 });
      G.gouvernementsTombes++;
      v.msgs.push(`<span class="tampon rouge">Censure adoptée</span> Le gouvernement tombe et le texte n'est pas adopté. Vous nommez un nouveau Premier ministre. L'écart de taux avec l'Allemagne monte de ${pb} pb (barème : +5 à +15 pb par censure ; Asterès estime l'effet propre de la censure de 2024 à environ 7 pb).`);
      v.etape = "censure"; journal(m, "rejeté (gouvernement censuré après 49.3)");
      if (dissolutionPossible()) v.dissoudre = true;
    } else {
      v.msgs.push("La motion de censure échoue : le texte est considéré comme adopté.");
      adopter();
    }
    render();
  }

  function renoncer() { journal(MES[G.vote.mid], "rejeté par l'Assemblée"); texteSuivant(); }

  function dissoudre(origine) {
    const e = etatCourant(); const pop = e ? e.popularite : 50;
    const avant = G.sieges.PRES;
    G.sieges = M.dissolution(G.sieges, pop);
    const pb = Math.round(M.tri([30, 40, 50], rng()));
    G.timeline.push({ k: G.k, type: "spread", pb });
    G.derniereDissolution = G.k;
    G.notes.push({ de: "Secrétariat général", html: `<b>Dissolution.</b> Avec une popularité d'environ ${fr(pop, 0)} %, votre mouvement passe de ${avant} à ${G.sieges.PRES} sièges. L'annonce fait monter l'écart de taux de ${pb} pb (précédent de juin 2024 : +30 à +50 pb).` });
    return origine;
  }

  // ---------- Événements : crises et mobilisations ----------
  function evenements() {
    G.evts = [];
    if (G.carbK === G.k) G.evts.push({ type: "carburants" });
    // Mobilisation déclenchée par un texte adopté
    let mob = null;
    for (const id of G.adoptesCeSemestre) {
      const m = MES[id];
      if (m.mobilisation && rng() < m.mobilisation.proba) { mob = { profil: m.mobilisation.profil, groupe: m.mobilisation.groupe, mesure: id }; break; }
    }
    // Ou par un groupe social à bout
    if (!mob && G.k - G.dernMobK >= 2) {
      const e = M.simuler(G.timeline, G.graine, G.k + 1).pop();
      const [g, s] = Object.entries(e.satisfaction).sort((a, b) => a[1] - b[1])[0];
      if (s < 25 && g !== "forces_ordre" && g !== "patrons") {
        const cible = G.journal.filter(j => j.statut.startsWith("adopté") && (MES[j.id].groupes || {})[g] < 0)
          .sort((a, b) => MES[a.id].groupes[g] - MES[b.id].groupes[g])[0];
        mob = { profil: g === "agriculteurs" ? "sectoriel" : g === "modestes" ? "hors_syndicats" : "syndical", groupe: g, mesure: cible ? cible.id : null };
      }
    }
    if (mob) { G.evts.push(Object.assign({ type: "mobilisation" }, mob)); G.dernMobK = G.k; }
    G.phase = "evenement"; evtSuivant();
  }

  function evtSuivant() {
    G.evt = G.evts.shift() || null;
    if (!G.evt) return finSemestre();
    if (G.evt.type === "autoritaire") { render(); return; }
    render();
  }

  function ecranEvenement() {
    const ev = G.evt;
    if (ev.type === "autoritaire") {
      app.innerHTML = `<h1>Note confidentielle du ministre de l'Intérieur</h1>
        <div class="encart alerte"><p>Après plusieurs mobilisations réprimées, le ministre vous propose de <b>déclarer l'état d'urgence sur tout le territoire</b>, d'interdire les rassemblements jusqu'à nouvel ordre et de reporter les prochaines échéances électorales « le temps du retour au calme ».</p>
        <p class="petit">Votre indicateur de libertés publiques a déjà reculé. Le jeu ne présente pas cette option comme liée à un candidat.</p></div>
        <div class="actions"><button class="btn discret" data-action="autoritaire-non">Refuser</button><button class="btn rouge" data-action="autoritaire-oui">Accepter</button></div>`;
      return;
    }
    if (ev.reponse) {
      const html = ev.reponse.map(x => `<p>${x}</p>`).join("");
      app.innerHTML = `<h1>${ev.titre}</h1>${html}<div class="actions"><button class="btn" data-action="evt-suivant">Continuer</button></div>`;
      return;
    }
    if (ev.type === "carburants") {
      const C = window.CRISES.carburants; ev.titre = C.titre;
      app.innerHTML = `<h1>Crise : ${C.titre}</h1><p class="petit">${window.SEMESTRES[G.k]}</p>
        <div class="encart alerte"><p>${C.recit}</p><p class="petit">${C.parametres}</p>${sources(C.sources)}</div>
        <h2>Votre réponse</h2>
        <div class="options">${C.options.map(o => `<div class="option" data-action="crise" data-id="${o.id}" role="button" tabindex="0"><h4>${o.titre}</h4><div class="petit">${o.explication}</div></div>`).join("")}</div>
        <p class="petit">Les options reprennent des positions réelles prises en 2026. Ce choix ne compte pas dans le rapprochement final.</p>`;
    } else {
      const C = window.CRISES.mobilisation; ev.titre = C.titre;
      const m = ev.mesure ? MES[ev.mesure] : null;
      const gNom = window.GROUPES_SOCIAUX.find(g => g.id === ev.groupe).nom.toLowerCase();
      app.innerHTML = `<h1>Crise : ${C.titre}</h1><p class="petit">${window.SEMESTRES[G.k]} — mouvement porté surtout par les ${gNom}${m ? `, contre le texte « ${m.titre} »` : ""}.</p>
        <div class="encart alerte"><p>${C.recits[ev.profil]}</p>${sources(C.sources)}</div>
        <h2>Votre réponse</h2>
        <div class="options">${C.options.map(o => {
          const off = o.id === "dissoudre" && !dissolutionPossible();
          return `<div class="option" data-action="${off ? "plein" : "mobil"}" data-id="${o.id}" role="button" tabindex="0" ${off ? 'style="opacity:.5"' : ""}><h4>${o.titre}</h4><div class="petit">${o.explication}${off ? " <b>Impossible : moins d'un an depuis la dernière dissolution.</b>" : ""}</div></div>`;
        }).join("")}</div>
        <p class="petit">Les options reprennent des réactions réelles à des crises passées. Ce choix ne compte pas dans le rapprochement final.</p>`;
    }
  }

  function revelationCrise(crise, oid) {
    const C = window.CRISES[crise]; const o = C.options.find(x => x.id === oid);
    if (!o.proches.length) return "Aucun candidat n'a défendu cette option dans nos sources.";
    return "Option proche de : " + o.proches.map(p => `<b>${CAND[p.id].nom}</b> [${typeEtiq[p.type]}, ${p.date}] (${p.texte})`).join(" ; ") + ".";
  }

  function choisirCrise(oid) {
    const ev = G.evt, C = window.CRISES.carburants, o = C.options.find(x => x.id === oid);
    G.timeline.push({ k: G.k, type: "crise", id: "carburants", option: oid });
    G.crises.push({ crise: "carburants", k: G.k, option: oid });
    ev.reponse = [`Vous avez choisi : <b>${o.titre}</b>.`, o.explication];
    if (G.revel === "immediate") ev.reponse.push(revelationCrise("carburants", oid));
    render();
  }

  function choisirMobil(oid) {
    const ev = G.evt, C = window.CRISES.mobilisation, o = C.options.find(x => x.id === oid);
    const g = ev.groupe; const rep = [`Vous avez choisi : <b>${o.titre}</b>.`];
    if (oid === "ceder") {
      if (ev.mesure && G.timeline.some(e => e.type === "mesure" && e.id === ev.mesure)) {
        G.timeline.push({ k: G.k, type: "retrait", id: ev.mesure }, { k: G.k, type: "pop", v: 2 });
        journal(MES[ev.mesure], "retiré face à la mobilisation");
        rep.push(`Le texte « ${MES[ev.mesure].titre} » est retiré : ses effets s'arrêtent. La mobilisation retombe.`);
      } else {
        const md = ev.profil === "hors_syndicats" ? M.tri([-10, -13.5, -17], rng()) : M.tri([-2, -3, -5], rng());
        G.timeline.push({ k: G.k, type: "budget", md }, { k: G.k, type: "groupes", g: { [g]: 20 } }, { k: G.k, type: "pop", v: 2 });
        rep.push(`Vous annoncez des mesures sociales pour environ ${fr(-md, 1)} Md€ par an. ${ev.profil === "hors_syndicats" ? "Ordre de grandeur des concessions de décembre 2018 (10 à 17 Md€)." : "Montant retenu par le jeu pour des concessions ciblées (inférence)."} La mobilisation retombe.`);
      }
    } else if (oid === "tenir") {
      G.timeline.push({ k: G.k, type: "pop", v: -6 }, { k: G.k, type: "groupes", g: { [g]: -8 } }, { k: G.k, type: "pibTemp", lvl: -0.05 });
      rep.push("Les journées de mobilisation se succèdent puis s'essoufflent. Votre popularité recule ; les grèves coûtent environ 0,1 point de PIB sur un trimestre.");
    } else if (oid === "dissoudre") {
      dissoudre("mobilisation");
      G.timeline.push({ k: G.k, type: "groupes", g: { [g]: 5 } });
      rep.push(G.notes[G.notes.length - 1].html);
    } else if (oid === "fermete") {
      G.repressions++;
      G.timeline.push({ k: G.k, type: "libertes", v: -10 }, { k: G.k, type: "groupes", g: { jeunes: -10, forces_ordre: 5 } }, { k: G.k, type: "pop", v: -2 });
      if (rng() < 0.5) rep.push("Les interdictions et un maintien de l'ordre musclé font refluer les cortèges, au prix de blessés et d'une polémique sur les libertés publiques.");
      else { G.timeline.push({ k: G.k, type: "pop", v: -4 }); rep.push("La fermeté radicalise une partie du mouvement : affrontements, blessés, et une popularité en baisse."); }
      if (G.repressions >= 3) G.evts.unshift({ type: "autoritaire" });
    }
    G.mobilisations.push({ k: G.k, profil: ev.profil, groupe: g, mesure: ev.mesure, option: oid });
    if (G.revel === "immediate") rep.push(revelationCrise("mobilisation", oid));
    ev.reponse = rep; render();
  }

  // ---------- Fin de semestre : bilan et notes pour le suivant ----------
  function finSemestre() {
    const etats = M.simuler(G.timeline, G.graine, G.k + 1);
    const e = etats[etats.length - 1], prec = etats.length > 1 ? etats[etats.length - 2] : null;
    G.etatPrec = prec;
    const notes = [];
    G.journal.filter(j => j.k === G.k).forEach(j => notes.push({ de: "Secrétariat général du gouvernement", html: `« ${MES[j.id].titre} » : <b>${j.statut}</b>.` }));
    // Conséquences : quand une mesure atteint son plein effet, on explique comment elle s'est comportée.
    G.timeline.filter(t => t.type === "mesure").forEach(t => {
      const m = MES[t.id]; const plein = t.k + (m.ponctuel ? 0 : (m.delai || 1) - 1);
      if (plein !== G.k) return;
      if (G.timeline.some(r => r.type === "retrait" && r.id === t.id)) return;
      const d = e.details.find(x => x.id === t.id); const lec = M.lecture(M.tirage(G.graine, "m:" + t.id));
      const txt = lec === "defenseurs" ? m.lectures.defenseurs : lec === "critiques" ? m.lectures.critiques : `Les effets se situent entre les deux lectures. Défenseurs : ${m.lectures.defenseurs} Critiques : ${m.lectures.critiques}`;
      const chiffres = d ? [d.budget ? `effet budgétaire ${signe(d.budget)} Md€ par an` : "", d.emploi ? `${signe(d.emploi, 0)} 000 emplois` : "", Math.abs(d.niveau) > 0.01 ? `PIB ${signe(d.niveau, 2)} %` : ""].filter(Boolean).join(", ") : "";
      notes.push({ de: "Conseiller économique", html: `<b>${m.titre}</b> produit désormais son plein effet${chiffres ? ` (${chiffres})` : ""}. ${txt}${sources(m.sources.slice(0, 4))}` });
    });
    if (prec && e.spread - prec.spread > 20) notes.push({ de: "Agence France Trésor", html: `Les marchés s'inquiètent : l'écart de taux avec l'Allemagne passe de ${fr(prec.spread, 0)} à ${fr(e.spread, 0)} pb. Chaque +100 pb coûte environ 3 à 4 Md€ la première année et près de 30 Md€ par an à terme.` });
    if (G.k === 0) notes.push({ de: "Conseiller Europe", html: `Rappel : le marché européen du carbone sur les carburants et le chauffage (ETS2) démarre en 2028, quel que soit le gouvernement. C'est un choc programmé qui peut raviver la contestation.${sources(["icap_ets2"])}` });
    if (G.k === 0) notes.push({ de: "Conseiller Europe", html: "Le cadre financier européen 2028-2034 se négocie à l'unanimité. (La négociation jouable arrivera dans une version ultérieure.)" });
    G.notes = notes.length ? notes : [{ de: "Secrétariat général", html: "Semestre sans fait marquant." }];
    G.etatFin = e;
    G.phase = "bilan"; render();
  }

  function ecranBilan() {
    app.innerHTML = `<h1>Bilan du ${window.SEMESTRES[G.k]}</h1>
      <div class="colonnes"><div><h2>Notes des conseillers</h2>${G.notes.map(n => `<div class="note"><div class="de">${n.de}</div>${n.html}</div>`).join("")}</div>
      <div><h2>Tableau de bord</h2>${indicateurs(G.etatFin, G.etatPrec)}</div></div>
      <div class="actions"><button class="btn" data-action="semestre-suivant">${G.k === NB - 1 ? "Fin du mandat : voir le bilan" : "Semestre suivant"}</button></div>`;
  }

  function semestreSuivant() {
    if (G.k >= NB - 1) { G.phase = "fin"; return render(); }
    G.k++; debutSemestre();
  }

  // ---------- Bilan final ----------
  function moyenne(etats, cle) { return etats.reduce((a, e) => a + e[cle], 0) / etats.length; }
  function resume(etats) {
    const f = etats[etats.length - 1];
    return { croissance: moyenne(etats, "croissance"), chomage: f.chomage, inflation: moyenne(etats, "inflation"), deficit: f.deficit, dette: f.dette, spread: f.spread };
  }
  function courbe(series, cle, titre, unite) {
    const W = 520, H = 170, P = 34;
    const toutes = series.flatMap(s => s.etats.map(e => e[cle]));
    let mn = Math.min(...toutes), mx = Math.max(...toutes); if (mx - mn < 1) { mx += 0.5; mn -= 0.5; }
    const x = i => P + i * (W - 2 * P) / (NB - 1), y = v => H - 22 - (v - mn) / (mx - mn) * (H - 44);
    const lignes = series.map(s => `<polyline fill="none" stroke="${s.c}" stroke-width="2.5" ${s.pointille ? 'stroke-dasharray="5 4"' : ""} points="${s.etats.map((e, i) => x(i) + "," + y(e[cle])).join(" ")}"/>`).join("");
    const leg = series.map((s, i) => `<text x="${P + i * 170}" y="${H - 4}" font-size="11" fill="${s.c}">${s.nom}</text>`).join("");
    return `<div class="graph"><h3>${titre}</h3><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${titre}">
      <text x="4" y="${y(mx) + 4}" font-size="10" fill="#5c5347">${fr(mx)}${unite}</text><text x="4" y="${y(mn) + 4}" font-size="10" fill="#5c5347">${fr(mn)}${unite}</text>
      <text x="${P}" y="14" font-size="10" fill="#5c5347">2027</text><text x="${W - P - 20}" y="14" font-size="10" fill="#5c5347">2032</text>
      ${lignes}${leg}</svg></div>`;
  }

  function ecranFin() {
    const tl = G.timeline;
    const reel = M.simuler(tl, G.graine);
    const sansCrise = tl.filter(e => e.type !== "crise");
    const calme = M.simuler(sansCrise, G.graine);
    const passif = M.simuler(tl.map(e => e.type === "crise" ? Object.assign({}, e, { option: "rien" }) : e), G.graine);
    const base = M.simuler([], G.graine);
    const R = resume(reel), C = resume(calme), P = resume(passif), B = resume(base);
    const lignes = [
      ["Croissance moyenne (% par an)", "croissance", false], ["Chômage en 2032 (%)", "chomage", true], ["Inflation moyenne (%)", "inflation", true],
      ["Déficit en 2032 (% du PIB)", "deficit", true], ["Dette en 2032 (% du PIB)", "dette", true], ["Écart de taux avec l'Allemagne en 2032 (pb)", "spread", true]
    ];
    const cell = (d, mieuxSiBaisse, dec) => { if (Math.abs(d) < (dec === 0 ? 1 : 0.05)) return '<td class="num">≈ 0</td>'; const bon = mieuxSiBaisse ? d < 0 : d > 0; return `<td class="num" style="color:${bon ? "var(--vert)" : "var(--rouge)"}">${signe(d, dec)}</td>`; };
    const table = `<table><tr><th>Indicateur</th><th class="num">Sans aucune mesure</th><th class="num">Effet de votre programme</th><th class="num">Effet des imprévus</th><th class="num">Effet de votre gestion des crises</th><th class="num">Résultat</th></tr>
      ${lignes.map(([nom, c, b]) => { const dec = c === "spread" ? 0 : 1; return `<tr><td>${nom}</td><td class="num">${fr(B[c], dec)}</td>${cell(C[c] - B[c], b, dec)}${cell(P[c] - C[c], b, dec)}${cell(R[c] - P[c], b, dec)}<td class="num"><b>${fr(R[c], dec)}</b></td></tr>`; }).join("")}</table>
      <p class="petit">« Sans aucune mesure » : le même quinquennat rejoué sans vos décisions ni imprévus. « Effet du programme » : vos mesures (et vos réponses aux mobilisations) rejouées dans un monde calme. « Imprévus » : les chocs subis, sans réaction de votre part. « Gestion des crises » : ce que vos réponses aux chocs ont changé.${G.monde === "calme" ? " Vous avez joué en monde calme : aucun imprévu." : ""}</p>`;

    const adoptees = tl.filter(e => e.type === "mesure");
    const mesuresHtml = adoptees.map(t => {
      const m = MES[t.id]; const lec = M.lecture(M.tirage(G.graine, "m:" + t.id));
      const retire = tl.some(r => r.type === "retrait" && r.id === t.id);
      const lecTxt = lec === "defenseurs" ? "plutôt comme le prévoyaient ses <b>défenseurs</b>" : lec === "critiques" ? "plutôt comme le prévoyaient ses <b>critiques</b>" : "<b>entre</b> les deux lectures";
      return `<div class="mesure-bilan"><h3>${m.titre}</h3><p>Adoptée en ${window.SEMESTRES[t.k].replace("semestre", "sem.")}${t.f < 1 ? " (effets réduits)" : ""}${retire ? ", puis retirée" : ""}. Elle s'est comportée ${lecTxt}. <span class="preuve ${m.preuve}">${m.preuve}</span></p>
        <p class="petit">Défenseurs : ${m.lectures.defenseurs}<br>Critiques : ${m.lectures.critiques}</p></div>`;
    }).join("") || "<p>Aucune mesure adoptée.</p>";

    const rap = M.rapprochement(G.choix);
    const nbChoix = Object.keys(G.choix).length;
    const classes = rap.filter(r => r.pct != null);
    const top = classes[0];
    const rapHtml = classes.map(r => `<div class="candidat"><span><b>${CAND[r.id].nom}</b><br><span class="petit">${CAND[r.id].parti}${CAND[r.id].peuDocumente ? " — <i>profil peu documenté</i>" : ""}</span></span>
      <div class="barre-pct"><div style="width:${r.pct}%"></div></div><span class="num"><b>${r.pct} %</b><br><span class="petit">${r.nb} choix sur ${nbChoix}</span></span></div>`).join("");
    const sansPos = rap.filter(r => r.pct == null).map(r => CAND[r.id].nom);

    const choixHtml = Object.entries(G.choix).map(([did, oid]) => {
      const d = window.DOSSIERS.find(x => x.id === did);
      if (oid === "ecarte") return `<div class="mesure-bilan"><h3>${d.titre}</h3><p>Vous avez écarté toutes les options. Elles étaient portées par : ${d.options.map(o => `« ${o.titre} » (${(o.candidats || []).map(c => CAND[c.id].nom).join(", ") || "aucun candidat"})`).join(" ; ")}.</p></div>`;
      const m = MES[oid];
      const statut = G.journal.filter(j => j.id === oid).map(j => j.statut).pop() || "";
      return `<div class="mesure-bilan"><h3>${m.titre}</h3>
        <p>${m.candidats.length ? "Portée par : " + m.candidats.map(c => `<b>${CAND[c.id].nom}</b> (${CAND[c.id].parti}) — ${c.statut === "v" ? "vérifié" : "non confirmé"}${c.note ? ", " + c.note : ""}`).join(" ; ") : "<i>Aucun candidat ne porte cette option dans nos sources.</i>"}</p>
        ${m.objectif.auteur ? `<p>Intention affichée : ${m.objectif.citation} — <i>${m.objectif.auteur}</i></p>` : `<p class="petit">${m.objectif.citation}</p>`}
        ${m.slogan ? `<p>Formule d'origine : ${m.slogan}</p>` : ""}
        <p class="petit">Sort au Parlement : ${statut}.</p>${sources(m.sources)}</div>`;
    }).join("");

    const crisesHtml = G.crises.map(c => `<li>${window.CRISES[c.crise].titre} (${window.SEMESTRES[c.k]}) : « ${window.CRISES[c.crise].options.find(o => o.id === c.option).titre} ». ${revelationCrise(c.crise, c.option)}</li>`)
      .concat(G.mobilisations.map(c => `<li>Mobilisation (${window.SEMESTRES[c.k]}) : « ${window.CRISES.mobilisation.options.find(o => o.id === c.option).titre} ». ${revelationCrise("mobilisation", c.option)}</li>`)).join("");

    app.innerHTML = `
      <h1>Fin du mandat, juin 2032</h1>
      ${G.fin === "autoritaire" ? '<div class="encart alerte"><span class="tampon rouge">Dérive autoritaire</span><p>Votre mandat s\'achève sur la suspension des libertés publiques et le report des élections. Le jeu s\'arrête ici : les indicateurs économiques ci-dessous ne disent rien de ce que coûte une telle rupture.</p></div>' : ""}
      <h2>Ce que votre quinquennat a donné</h2>${table}
      <div class="colonnes" style="grid-template-columns:1fr 1fr">
        ${courbe([{ nom: "sans aucune mesure", c: "#9a8f7a", etats: base, pointille: true }, { nom: "votre quinquennat", c: "#1f3a6e", etats: reel }], "dette", "Dette publique (% du PIB)", "")}
        ${courbe([{ nom: "sans aucune mesure", c: "#9a8f7a", etats: base, pointille: true }, { nom: "votre quinquennat", c: "#1f3a6e", etats: reel }], "chomage", "Chômage (%)", "")}
      </div>
      <p class="petit">Gouvernements tombés : ${G.gouvernementsTombes}. Mobilisations : ${G.mobilisations.length}. Indicateur de libertés publiques : ${reel[NB - 1] ? reel[reel.length - 1].libertes : 100} / 100.</p>
      <h2>Vos mesures : qui avait raison ?</h2>
      <p class="petit">Chaque mesure a un effet tiré au hasard entre la lecture de ses défenseurs et celle de ses critiques. Une autre partie pourrait donner un autre résultat : rien ne dit lequel arrivera dans la réalité.</p>
      ${mesuresHtml}
      <section class="revelation"><h2>Révélation : de qui vos choix se rapprochent-ils ?</h2>
        ${top && top.nb >= 3 ? `<p class="chapo">Vos choix se rapprochent à <b>${top.pct} %</b> de ceux de <b>${CAND[top.id].nom}</b> (${CAND[top.id].parti}), sur ${top.nb} choix comparables.</p>` : '<p class="chapo">Trop peu de choix comparables pour un rapprochement fiable.</p>'}
        <p class="petit">Calcul sur vos choix de mesures, jamais sur les résultats obtenus. Seuls comptent les dossiers où le candidat a une position connue ; les positions « non confirmées » comptent pour moitié. Les profils peu documentés sont signalés. Les réponses aux crises ne comptent pas.</p>
        ${rapHtml}
        <p class="petit">Les candidats comparés sur moins de 3 choix sont classés après les autres, quel que soit leur pourcentage.</p>
        ${sansPos.length ? `<p class="petit">Aucune position comparable sur vos dossiers : ${sansPos.join(", ")}.</p>` : ""}
        <h2>Vos choix, étiquettes révélées</h2>${choixHtml || "<p>Aucun choix.</p>"}
        ${crisesHtml ? `<h2>Vos réponses aux crises</h2><ul>${crisesHtml}</ul><p class="petit">Types de source : au pouvoir (acte), déclaration, vote, position du parti. Une position n'est jamais inventée : quand aucune n'a été trouvée, le jeu le dit.</p>` : ""}
      </section>
      <h2>Les candidats</h2>
      <table><tr><th>Candidat</th><th>Parti</th><th>Situation au 26/11/2026</th></tr>${Object.values(CAND).map(c => `<tr><td>${c.nom}</td><td>${c.parti}</td><td>${c.statut}${c.peuDocumente ? " — <i>peu documenté</i>" : ""}</td></tr>`).join("")}</table>
      <div class="encart"><p>Cette simulation ne prédit pas l'avenir. Elle estime ce que pourrait donner l'application d'un programme, à partir d'études et de précédents historiques ; les paramètres sont des inférences de jeu à calibrer. Le jeu ne publie aucune statistique sur les choix des joueurs.</p></div>
      <div class="actions"><button class="btn" data-action="rejouer">Nouvelle partie</button></div>`;
  }

  // ---------- Détails d'une mesure et « Comment ça marche » ----------
  function ouvrirModale(html) { modale.innerHTML = `<div class="feuille">${html}<div class="actions"><button class="btn" data-action="fermer">Fermer</button></div></div>`; modale.hidden = false; }
  function detail(id) {
    const m = MES[id];
    const tr = (t, u) => t ? `${signe(t[0], 1)} / ${signe(t[1], 1)} / ${signe(t[2], 1)} ${u}` : "—";
    const issue = REPO_ISSUES ? `<a href="${REPO_ISSUES}?title=${encodeURIComponent("Erreur : " + m.id)}" target="_blank" rel="noopener">Signaler une erreur sur cette mesure</a>` : `<button class="lien" data-action="signaler">Signaler une erreur sur cette mesure</button>`;
    ouvrirModale(`<h2>${m.titre}</h2><p>${m.idee}</p>
      <p><b>Objectif affiché par ses défenseurs :</b> ${m.objectif.texte}</p>
      <p><b>Niveau de preuve :</b> <span class="preuve ${m.preuve}">${m.preuve}</span></p>
      <h3>Fourchettes utilisées (lecture des défenseurs / centrale / lecture des critiques)</h3>
      <table><tr><td>Budget, à pleine montée en charge</td><td>${tr(m.budget, "Md€ par an")}${m.ponctuel ? " (une seule fois)" : ""}</td></tr>
      <tr><td>Emploi (effet direct)</td><td>${tr(m.emploi, "milliers")}</td></tr>
      <tr><td>PIB (effet d'offre)</td><td>${tr(m.pib, "%")}</td></tr>
      ${m.inflation ? `<tr><td>Inflation (ponctuel)</td><td>${tr(m.inflation, "pt")}</td></tr>` : ""}
      ${m.spread ? `<tr><td>Écart de taux</td><td>${tr(m.spread, "pb")}</td></tr>` : ""}
      <tr><td>Montée en charge</td><td>${m.delai || 1} semestre(s)</td></tr>
      ${m.constitution ? `<tr><td>Risque constitutionnel</td><td>${Math.round(m.constitution.risque * 100)} % — ${m.constitution.texte}</td></tr>` : ""}</table>
      <p class="petit">Les conséquences ne sont pas montrées avant la décision : elles apparaissent dans les bilans. Les fourchettes, elles, sont publiques. Une valeur nulle signifie souvent « non chiffré dans nos sources » : le jeu n'invente pas d'effet.</p>
      ${sources(m.sources)}<p>${issue}</p>`);
  }
  function aide() {
    ouvrirModale(`<h2>Comment ça marche</h2>
      <p><b>Neutralité.</b> Même méthode pour tous les candidats, pas mêmes résultats. Chaque effet est une fourchette dont les bornes viennent de sources de sensibilités opposées (lecture des défenseurs, lecture des critiques). Un tirage, fixé par la graine de la partie, place chaque mesure dans sa fourchette. Aucun effet positif n'est inventé ; ce que nos sources ne chiffrent pas vaut zéro et est signalé.</p>
      <p><b>Économie.</b> Départ : croissance 0,8 % en 2027, chômage 8,2 %, inflation 1,9 %, déficit 5,4 % du PIB, dette 120,7 %, écart de taux avec l'Allemagne 146 pb, charge d'intérêts 91,2 Md€. Sans nouvelle mesure, la croissance suit 0,9 % par an (hypothèse de jeu proche de la Banque de France). L'effet d'une dépense ou d'un impôt sur l'activité suit le même multiplicateur pour tous : investissement 0,8-1,5 ; transferts et fonctionnement 0,5-1 ; impôts des ménages 0,4-0,9 ; impôts des entreprises 0,2-0,6 (+0,4 si la croissance passe sous 0,5 %). Loi d'Okun : 1 point de PIB ≈ 0,45 point de chômage ; 100 000 emplois ≈ 0,33 point.</p>
      <p><b>Dette et marchés.</b> Le taux moyen de la dette converge lentement vers le taux de marché (Bund environ 3,3 % + écart de taux), calibré pour retrouver un déficit d'environ 5,7 % en 2028 à politique inchangée. Chaque point de déficit au-dessus de 5,4 % ajoute 50 à 100 pb d'écart de taux ; une censure +5 à +15 pb, une dissolution +30 à +50 pb ; une désobéissance aux traités européens +80 à +200 pb ; ces paliers ne se résorbent pas.</p>
      <p><b>Institutions.</b> Votes estimés par groupe. Rejet : renoncer, négocier (effets −40 %), ou 49.3 (illimité pour les textes budgétaires, une fois par session sinon) avec risque de censure. Conseil constitutionnel : tirage selon le risque juridique de chaque mesure. Dissolution : au plus une fois par an.</p>
      <p><b>Société.</b> Huit groupes sociaux ont une satisfaction de 0 à 100. Sous 25, ou après une réforme contestée, une mobilisation peut éclater : céder, tenir, dissoudre ou réprimer. La répression répétée ouvre la voie à une dérive autoritaire.</p>
      <p><b>Limites du prototype.</b> Les paramètres sont des inférences de jeu, à calibrer et à faire relire par des économistes de sensibilités opposées. Le test sur les quinquennats 2007-2022 n'est pas encore fait. Les émissions de CO₂, le budget européen 2028-2034 et les autres crises (pandémie, attentat, émeutes) arriveront dans une version ultérieure.</p>
      <p><b>Données.</b> Aucune donnée n'est collectée ; aucune statistique sur les choix des joueurs n'est publiée. Le code, les données et les rapports sources seront publiés sur un dépôt public.</p>
      ${sources(window.ETAT_INITIAL.sources)}`);
  }

  // ---------- Rendu et événements ----------
  function render() {
    const ecrans = { accueil: ecranAccueil, engagements: ecranEngagements, legislatives: ecranLegislatives, dossiers: ecranDossiers, parlement: ecranParlement, evenement: ecranEvenement, bilan: ecranBilan, fin: ecranFin };
    (ecrans[G ? G.phase : "accueil"])();
  }
  function haut() { window.scrollTo(0, 0); }

  document.addEventListener("click", ev => {
    const el = ev.target.closest("[data-action]"); if (!el) return;
    const a = el.dataset.action, id = el.dataset.id;
    if (a === "detail") { ev.stopPropagation(); return detail(id); }
    switch (a) {
      case "aide": return aide();
      case "fermer": modale.hidden = true; return;
      case "signaler": alert("Le dépôt public n'est pas encore en ligne. En attendant, notez l'identifiant de la mesure et signalez l'erreur au responsable du projet."); return;
      case "commencer": commencer(); return haut();
      case "engager": return engager(id);
      case "legislatives": lancerLegislatives(); return haut();
      case "gouverner": gouverner(); return haut();
      case "signer": return signer(id);
      case "plein": return;
      case "ecarter": case "reporter": G.decisions[id] = { did: id, action: a }; { const y = window.scrollY; render(); window.scrollTo(0, y); } return;
      case "transmettre": transmettre(); return haut();
      case "texte-suivant": texteSuivant(); return haut();
      case "renoncer": renoncer(); return haut();
      case "negocier": return negocier();
      case "493": return recours493();
      case "dissoudre-apres-censure": dissoudre("censure"); G.vote.dissoudre = false; G.vote.msgs.push(G.notes[G.notes.length - 1].html); render(); return;
      case "crise": choisirCrise(id); return haut();
      case "mobil": choisirMobil(id); return haut();
      case "evt-suivant": evtSuivant(); return haut();
      case "autoritaire-oui": G.timeline.push({ k: G.k, type: "libertes", v: -40 }); G.fin = "autoritaire"; G.phase = "fin"; render(); return haut();
      case "autoritaire-non": G.notes.push({ de: "Cabinet", html: "Vous avez refusé l'état d'urgence généralisé." }); evtSuivant(); return haut();
      case "semestre-suivant": semestreSuivant(); return haut();
      case "rejouer": G = null; render(); return haut();
    }
  });
  modale.addEventListener("click", ev => { if (ev.target === modale) modale.hidden = true; });
  document.addEventListener("keydown", ev => {
    if (ev.key === "Escape") modale.hidden = true;
    if ((ev.key === "Enter" || ev.key === " ") && ev.target.classList && ev.target.classList.contains("option")) { ev.preventDefault(); ev.target.click(); }
  });

  render();
})();
