// Moteur de simulation : fonctions pures, sans affichage.
// Tout le hasard dépend de la graine de partie : une même partie rejouée donne les mêmes résultats.
(function () {
  "use strict";

  // ---------- Hasard reproductible ----------
  function hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function tirage(graine, cle) { return mulberry32(hash(graine + "|" + cle))(); }
  // Place u ∈ [0,1] entre lecture des défenseurs (0), centrale (0,5) et lecture des critiques (1).
  function tri(t, u) {
    if (!t) return 0;
    return u < 0.5 ? t[0] + (t[1] - t[0]) * u * 2 : t[1] + (t[2] - t[1]) * (u - 0.5) * 2;
  }
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }

  // ---------- Index des mesures ----------
  const MESURES = {};
  window.DOSSIERS.forEach(d => d.options.forEach(o => { o.dossier = d.id; MESURES[o.id] = o; }));

  // Lecture du tirage, pour le bilan.
  function lecture(u) {
    if (u < 0.35) return "defenseurs";
    if (u > 0.65) return "critiques";
    return "entre";
  }

  // ---------- Simulation macroéconomique d'un quinquennat ----------
  // timeline : liste d'événements { k (semestre 0-9), type, ... } décidés par le joueur ou tirés.
  function simuler(timeline, graine, nbSemestres) {
    const E = window.ETAT_INITIAL;
    const N = nbSemestres == null ? 10 : nbSemestres;
    const sensDeficit = tri([50, 75, 100], tirage(graine, "spread-deficit")); // pb par point de PIB
    let pib = E.pib, dette = E.dette, spread = E.spread, niveauPrec = 0, croissancePrec = E.croissance;
    let taux = E.interets / (E.dette / 100 * E.pib) * 100; // taux apparent de la dette, en %
    const primaire = E.deficit - taux * E.dette / 100;
    const etats = [];
    const sats = {}; window.GROUPES_SOCIAUX.forEach(g => { sats[g.id] = 0; });
    let paliersSpread = 0, popEvt = 0, libertes = 100;

    const mesuresTl = timeline.filter(e => e.type === "mesure");
    const retraits = {}; timeline.filter(e => e.type === "retrait").forEach(e => { retraits[e.id] = e.k; });

    for (let k = 0; k < N; k++) {
      let niveau = 0, budget = 0, emploi = 0, inflation = E.inflation, spreadMesures = 0;
      const details = [];

      // Effets des mesures adoptées
      mesuresTl.forEach(ev => {
        if (ev.k > k) return;
        const m = MESURES[ev.id]; const u = tirage(graine, "m:" + ev.id); const f = ev.f == null ? 1 : ev.f;
        const retire = retraits[ev.id] != null && k >= retraits[ev.id];
        const frac = retire ? 0 : clamp((k - ev.k + 1) / (m.delai || 1), 0, 1);
        let b = 0;
        if (m.ponctuel) { b = (k - ev.k < 2 && !retire) ? tri(m.budget, u) * f : 0; }
        else b = tri(m.budget, u) * f * frac;
        if (m.ue && k >= ev.k + m.ue.delai) b += tri(m.ue.sanction, u) * f;
        let demande = 0;
        if (m.canal && b !== 0) {
          const M = window.MULTIPLICATEURS[m.canal];
          // La lecture des défenseurs d'une dépense est un multiplicateur élevé ; celle des défenseurs d'une économie, un multiplicateur faible.
          const trip = b < 0 ? [M[1], (M[0] + M[1]) / 2, M[0]] : [M[0], (M[0] + M[1]) / 2, M[1]];
          const mult = tri(trip, u) + (croissancePrec < 0.5 ? 0.4 : 0);
          demande = -mult * b / pib * 100;
        }
        const offre = tri(m.pib, u) * f * frac;
        const emp = tri(m.emploi, u) * f * frac;
        let infl = 0;
        if (m.inflation && k - ev.k < 2 && !retire) infl = tri(m.inflation, u) * f;
        const spr = m.spread ? tri(m.spread, u) * f : 0;
        niveau += demande + offre; budget += b; emploi += emp; inflation += infl; spreadMesures += spr;
        details.push({ id: ev.id, u, budget: b, niveau: demande + offre, emploi: emp, inflation: infl, spread: spr });
      });

      // Événements ponctuels
      timeline.forEach(ev => {
        if (ev.type === "crise" && ev.id === "carburants") {
          const C = window.CRISES.carburants; const o = C.options.find(x => x.id === ev.option) || C.options[C.options.length - 1];
          const u = tirage(graine, "crise:carburants"), u2 = tirage(graine, "crise:carburants:option");
          const d = k - ev.k;
          if (d >= 0 && d < 2) {
            niveau += tri(C.choc.pib, u);
            inflation += tri(C.choc.inflation, u) * o.effets.inflationFacteur;
            const bb = tri(o.effets.budget, u2); budget += bb;
            details.push({ id: "crise:carburants", budget: bb });
          } else if (d === 2) niveau += tri(C.choc.pib, u) / 2;
        }
        if (ev.type === "budget" && k >= ev.k && k < ev.k + (ev.duree || 99)) budget += ev.md;
        if (ev.type === "pibTemp" && k === ev.k) niveau += ev.lvl;
      });

      // Paliers de spread (censure, dissolution…) et événements politiques
      timeline.forEach(ev => { if (ev.k === k && ev.type === "spread") paliersSpread += ev.pb; });

      const croissanceBase = k === 0 ? E.croissance : E.croissanceSpontanee;
      const croissance = croissanceBase + 2 * (niveau - niveauPrec);
      const chomage = Math.max(3, E.chomage - 0.45 * niveau - emploi / 100 * 0.33);
      pib = pib * (1 + (croissance + inflation) / 200);
      const oat = E.bund + spread / 100;
      taux = taux + (oat - taux) * E.convergenceTaux;
      const interetsPib = taux * dette / 100;
      const deficit = primaire + interetsPib - budget / pib * 100 - 0.5 * niveau;
      dette = dette + deficit / 2 - dette * (croissance + inflation) / 200;
      const cible = E.spread + sensDeficit * (deficit - E.deficit) + spreadMesures + paliersSpread;
      spread = Math.max(30, spread + 0.5 * (cible - spread));

      // Satisfaction des groupes sociaux
      Object.keys(sats).forEach(g => { sats[g] *= 0.95; });
      timeline.forEach(ev => {
        if (ev.k !== k) return;
        let g = null;
        if (ev.type === "mesure") { const m = MESURES[ev.id]; g = m.groupes; const f = ev.f == null ? 1 : ev.f; if (g) Object.keys(g).forEach(x => { sats[x] += g[x] * f; }); return; }
        if (ev.type === "retrait") { const m = MESURES[ev.id]; g = m.groupes; if (g) Object.keys(g).forEach(x => { sats[x] -= g[x]; }); return; }
        if (ev.type === "crise" && ev.id === "carburants") {
          const C = window.CRISES.carburants; const o = C.options.find(x => x.id === ev.option);
          Object.entries(C.choc.groupes).forEach(([x, v]) => { sats[x] += v; });
          if (o) Object.entries(o.effets.groupes || {}).forEach(([x, v]) => { sats[x] += v; });
          if (o && o.effets.pop) popEvt += o.effets.pop;
          return;
        }
        if (ev.type === "groupes") Object.entries(ev.g).forEach(([x, v]) => { sats[x] += v; });
        if (ev.type === "pop") popEvt += ev.v;
        if (ev.type === "libertes") libertes += ev.v;
      });
      const satisfaction = {};
      Object.keys(sats).forEach(g => {
        let macro = 0;
        if (g === "modestes" || g === "retraites") macro -= 3 * Math.max(0, inflation - 2);
        if (g === "salaries" || g === "jeunes") macro -= 3 * (chomage - E.chomage);
        satisfaction[g] = clamp(50 + sats[g] + macro, 0, 100);
      });
      const moy = Object.values(satisfaction).reduce((a, b) => a + b, 0) / Object.keys(satisfaction).length;
      popEvt *= 0.8;
      const popularite = clamp(50 + 0.6 * (moy - 50) - 1.2 * k + popEvt, 5, 90);

      etats.push({ k, croissance, chomage, inflation, deficit, dette, spread, pib, taux, interetsPib, niveau, satisfaction, popularite, libertes, details });
      niveauPrec = niveau; croissancePrec = croissance;
    }
    return etats;
  }

  // ---------- Assemblée ----------
  const ORDRE = ["c", "a", "p"];
  function position(m, gid, allies, negocie) {
    if (gid === "PRES") return "p";
    if (gid === "NI") return "a";
    let p = (m.votes && m.votes[gid]) || "a";
    if (negocie && negocie.includes(gid) && p === "c") p = "a";
    if (allies.includes(gid)) p = ORDRE[Math.min(2, ORDRE.indexOf(p) + 1)];
    return p;
  }
  function voter(m, sieges, allies, negocie) {
    const res = { p: 0, c: 0, a: 0, detail: [] };
    Object.keys(sieges).forEach(g => {
      const p = position(m, g, allies, negocie);
      res[p] += sieges[g]; res.detail.push({ g, p, n: sieges[g] });
    });
    res.adopte = res.p > res.c;
    return res;
  }

  // Législatives de juin 2027 : règle de jeu simplifiée (pas une projection électorale).
  // Chaque groupe perd 22 % de ses sièges au profit du mouvement présidentiel, et jusqu'à 28 % de plus
  // s'il partage les engagements du président (ses électeurs proches basculent).
  function legislatives(engagements, graine) {
    const sieges = { PRES: 70 }; const affinites = {};
    window.GROUPES.forEach(g => {
      if (g.id === "NI") { sieges.NI = g.sieges; return; }
      let s = 0, n = 0;
      engagements.forEach(id => { const m = MESURES[id]; if (!m.votes) return; n++; const v = m.votes[g.id]; s += v === "p" ? 1 : v === "c" ? -1 : 0; });
      const a = n ? s / n : 0; affinites[g.id] = a;
      const alea = 1 + (tirage(graine, "leg:" + g.id) - 0.5) * 0.2;
      const perte = Math.round(g.sieges * (0.22 + 0.28 * Math.max(0, a)) * alea);
      sieges[g.id] = g.sieges - perte; sieges.PRES += perte;
    });
    const total = Object.values(sieges).reduce((a, b) => a + b, 0);
    sieges.PRES += 577 - total;
    const allies = Object.keys(affinites).filter(g => affinites[g] >= 0.34);
    return { sieges, allies, affinites };
  }

  // Nouvelle dissolution : le mouvement présidentiel gagne ou perd selon la popularité.
  function dissolution(sieges, popularite) {
    const s = Object.assign({}, sieges);
    const nouveau = clamp(Math.round(s.PRES * (0.5 + popularite / 100)), 30, 400);
    const delta = nouveau - s.PRES;
    const autres = Object.keys(s).filter(g => g !== "PRES" && g !== "NI");
    const totalAutres = autres.reduce((a, g) => a + s[g], 0);
    autres.forEach(g => { s[g] = Math.max(0, s[g] - Math.round(delta * s[g] / totalAutres)); });
    s.PRES = 577 - Object.keys(s).filter(g => g !== "PRES").reduce((a, g) => a + s[g], 0);
    return s;
  }

  // ---------- Rapprochement final (sur les CHOIX de mesures, jamais sur les résultats) ----------
  function rapprochement(choix) {
    const res = {};
    Object.keys(window.CANDIDATS).forEach(c => { res[c] = { id: c, accord: 0, poids: 0, nb: 0, details: [] }; });
    Object.entries(choix).forEach(([did, opt]) => {
      const d = window.DOSSIERS.find(x => x.id === did);
      Object.keys(res).forEach(c => {
        const positions = [];
        d.options.forEach(o => (o.candidats || []).forEach(x => { if (x.id === c) positions.push({ o: o.id, statut: x.statut }); }));
        if (!positions.length) return; // pas de position connue : choix non comparable
        const w = positions.some(p => p.statut === "v") ? 1 : 0.5;
        const ok = positions.some(p => p.o === opt);
        res[c].poids += w; res[c].nb += 1; if (ok) res[c].accord += w;
        res[c].details.push({ dossier: did, ok, positions: positions.map(p => p.o) });
      });
    });
    // Classement : d'abord les candidats comparés sur au moins 3 choix (un accord sur 1 choix ne prouve rien),
    // puis par pourcentage, puis par nombre de choix comparables.
    const rang = r => r.pct == null ? 0 : r.nb >= 3 ? 2 : 1;
    return Object.values(res).map(r => Object.assign(r, { pct: r.poids ? Math.round(100 * r.accord / r.poids) : null }))
      .sort((a, b) => rang(b) - rang(a) || (b.pct || 0) - (a.pct || 0) || b.nb - a.nb);
  }

  window.Moteur = { hash, mulberry32, tirage, tri, clamp, MESURES, lecture, simuler, voter, position, legislatives, dissolution, rapprochement };
})();
