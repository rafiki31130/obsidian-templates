const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");

// Exécute buildGtdReview (partie calcul de gtd-review.js) sur des pages Dataview simulées.
const script = fs.readFileSync(path.join(__dirname, "..", "scripts", "gtd-review.js"), "utf8");
const calculationEnd = script.indexOf("\n// Seuil d'alerte :");
assert.ok(calculationEnd > 0, "fin de la fonction de calcul introuvable");
const buildGtdReview = Function(`${script.slice(0, calculationEnd)}; return buildGtdReview;`)();

const page = (name, props) => ({ file: { path: `pages/${name}.md`, name, tags: [] }, parent: `[[${name}]]`, ...props });
const resolve = target => `pages/${target}.md`;
const vault = (stepStatus, predecessorStatus) => [
  page("Projet", { type: "GTD-Projet", gtd_statut_projet: "2.actif", gtd_domaine: "[[Domaine]]" }),
  page("Domaine", { type: "GTD-Domaine" }),
  page("Accès API", { type: "GTD-Etape", gtd_projet: "[[Projet]]", gtd_statut_etape: predecessorStatus }),
  page("Prise en charge", { type: "GTD-Etape", gtd_projet: "[[Projet]]", gtd_statut_etape: stepStatus, gtd_predecesseurs: ["[[Accès API]]"] }),
];
const ids = (pages, name) => buildGtdReview(pages, resolve).issues.filter(i => i.page.file.name === name).map(i => i.id);
const today = () => new Date(2026, 11, 1, 18, 30);
const dueIssues = pages => buildGtdReview(pages, resolve, today()).issues.filter(i => i.id === "echeance_depassee");
const duePage = (type, extra = {}) => page("Échéance", {
  type, gtd_statut_projet: "2.actif", gtd_statut_etape: "2.a_demarrer", gtd_echeance: "2026-11-28", ...extra,
});

test("une échéance passée est signalée une fois sur les projets, monolithes et étapes ouverts", () => {
  for (const type of ["GTD-Projet", "GTD-ProjetMonolithe", "GTD-Etape"]) {
    const p = duePage(type);
    const issues = dueIssues([p]);
    assert.equal(issues.length, 1, type);
    assert.equal(issues[0].page, p);
    assert.equal(issues[0].category, "echeances");
    assert.equal(issues[0].title, "Échéances dépassées");
    assert.equal(issues[0].detail, "2026-11-28 · 3 jour(s) de retard.");
  }
});

test("les échéances dépassées restent visibles sur les projets en attente ou en pause", () => {
  for (const type of ["GTD-Projet", "GTD-ProjetMonolithe"]) {
    for (const status of ["1.en_attente", "3.en_pause"]) {
      const p = duePage(type, { gtd_statut_projet: status });
      const issues = buildGtdReview([p], resolve, today()).issues;
      assert.deepEqual(issues.map(i => i.id), ["echeance_depassee"], `${type} ${status}`);
    }
  }
});

test("une date Dataview DateTime est lue par toISODate sans conversion de fuseau", () => {
  const dateTime = {
    toISODate: () => "2026-11-28",
    toString: () => "2026-11-28T00:00:00.000+01:00",
  };
  const issues = dueIssues([duePage("GTD-Etape", { gtd_echeance: dateTime })]);
  assert.equal(issues.length, 1);
  assert.equal(issues[0].detail, "2026-11-28 · 3 jour(s) de retard.");
});

for (const [label, date] of [["aujourd'hui", "2026-12-01"], ["future", "2026-12-02"]]) {
  test(`une échéance ${label} n'est pas signalée`, () => {
    for (const type of ["GTD-Projet", "GTD-ProjetMonolithe", "GTD-Etape"]) {
      for (const value of [date, { toISODate: () => date }]) {
        assert.deepEqual(dueIssues([duePage(type, { gtd_echeance: value })]), []);
      }
    }
  });
}

test("les projets et monolithes transférés, terminés ou abandonnés ne sont pas signalés", () => {
  for (const type of ["GTD-Projet", "GTD-ProjetMonolithe"]) {
    for (const status of ["7.transfere", "8.termine", "9.abandonne"]) {
      assert.deepEqual(dueIssues([duePage(type, { gtd_statut_projet: status, gtd_statut_etape: "3.en_cours" })]), []);
    }
  }
});

test("les étapes terminées ou abandonnées ne sont pas signalées", () => {
  for (const status of ["8.terminee", "9.abandonnee"]) {
    assert.deepEqual(dueIssues([duePage("GTD-Etape", { gtd_statut_etape: status })]), []);
  }
});

test("le monolithe reste ouvert tant que son statut projet n'est pas clos", () => {
  for (const status of ["8.terminee", "9.abandonnee"]) {
    assert.equal(dueIssues([duePage("GTD-ProjetMonolithe", { gtd_statut_etape: status })]).length, 1);
  }
});

test("les archives par dossier ou par tag ne sont pas signalées", () => {
  for (const type of ["GTD-Projet", "GTD-ProjetMonolithe", "GTD-Etape"]) {
    for (const file of [
      { path: "pages/4. Archives/Échéance.md", name: "Échéance", tags: [] },
      { path: "pages/Échéance.md", name: "Échéance", tags: ["#archived"] },
      { path: "pages/Échéance.md", name: "Échéance", tags: ["archived"] },
    ]) {
      assert.deepEqual(dueIssues([duePage(type, { file })]), []);
    }
  }
});

test("les exclusions techniques existantes restent appliquées aux échéances", () => {
  for (const prefix of ["r_templates", "r_wiki", "r_knowledge_base_pro", ".trash", "journals"]) {
    assert.deepEqual(dueIssues([duePage("GTD-Projet", {
      file: { path: `${prefix}/Échéance.md`, name: "Échéance", tags: [] },
    })]), []);
  }
});

test("les échéances vides ou invalides sont ignorées sans créer d'autre anomalie de date", () => {
  for (const value of [undefined, null, "", " ", "invalide", "2026-02-30", "2026-11-28T00:00:00Z", { toISODate: () => null }]) {
    assert.deepEqual(dueIssues([duePage("GTD-Etape", { gtd_echeance: value })]), []);
  }
});

test("les objectifs, routines, Topics et Deadlines ne reçoivent pas cette anomalie", () => {
  for (const type of ["GTD-Objectif", "GTD-Routine", "Topic", "Deadline"]) {
    assert.deepEqual(dueIssues([duePage(type)]), []);
  }
});

test("aujourd'hui est le jour local même près de minuit", () => {
  for (const hour of [0, 23]) {
    const localNow = new Date(2026, 11, 1, hour, 59);
    const pages = [
      duePage("GTD-Etape", { gtd_echeance: "2026-12-01" }),
      page("Hier", { type: "GTD-Etape", gtd_statut_etape: "2.a_demarrer", gtd_echeance: "2026-11-30" }),
    ];
    const issues = buildGtdReview(pages, resolve, localNow).issues.filter(i => i.id === "echeance_depassee");
    assert.equal(issues.length, 1);
    assert.equal(issues[0].page.file.name, "Hier");
    assert.equal(issues[0].detail, "2026-11-30 · 1 jour(s) de retard.");
  }
});

test("le retard compte les jours calendaires aux changements d'heure", () => {
  for (const [month, due] of [[2, "2026-03-29"], [9, "2026-10-25"]]) {
    const day = month === 2 ? 30 : 26;
    const p = duePage("GTD-Etape", { gtd_echeance: due });
    const issues = buildGtdReview([p], resolve, new Date(2026, month, day, 0, 1)).issues.filter(i => i.id === "echeance_depassee");
    assert.equal(issues.length, 1);
    assert.equal(issues[0].detail, `${due} · 1 jour(s) de retard.`);
  }
});

test("le calcul des échéances reste en lecture seule", () => {
  const p = duePage("GTD-Etape");
  Object.freeze(p.file.tags);
  Object.freeze(p.file);
  Object.freeze(p);
  const before = JSON.stringify(p);
  assert.equal(dueIssues(Object.freeze([p])).length, 1);
  assert.equal(JSON.stringify(p), before);
});

test("un prédécesseur non fait n'est pas signalé en lui-même", () => {
  assert.deepEqual(ids(vault("1.en_attente", "1.en_attente"), "Prise en charge"), []);
});

test("une étape à démarrer ou engagée avant ses prédécesseurs reste signalée", () => {
  for (const status of ["2.a_demarrer", "3.en_cours", "7.validation"]) {
    assert.deepEqual(ids(vault(status, "1.en_attente"), "Prise en charge"), ["etape_prete_avant_predecesseurs"], status);
  }
});

test("un prédécesseur fait lève la dépendance", () => {
  assert.deepEqual(ids(vault("3.en_cours", "8.terminee"), "Prise en charge"), []);
});

test("un prédécesseur introuvable reste signalé", () => {
  const pages = vault("1.en_attente", "1.en_attente");
  pages[3].gtd_predecesseurs = ["[[Inexistante]]"];
  assert.deepEqual(ids(pages, "Prise en charge"), ["predecesseur_introuvable"]);
});

for (const status of ["1.en_attente", "2.a_demarrer"]) {
  test(`le statut d’étape ${status} est reconnu`, () => {
    assert.equal(ids(vault(status, "8.terminee"), "Prise en charge").includes("statut_invalide"), false);
  });
}

test("le statut projet En attente conserve sa portée", () => {
  const pages = vault("2.a_demarrer", "1.en_attente");
  pages[0].gtd_statut_projet = "1.en_attente";
  assert.deepEqual(ids(pages, "Projet"), []);
  assert.deepEqual(ids(pages, "Prise en charge"), ["etape_prete_avant_predecesseurs"]);
});

test("l'ancienne délégation projet 4.delegation_agent est un statut inconnu", () => {
  for (const type of ["GTD-Projet", "GTD-ProjetMonolithe"]) {
    const p = page("Ancienne délégation", {
      type, gtd_statut_projet: "4.delegation_agent", gtd_statut_etape: "5.delegation_agent",
    });
    const invalid = buildGtdReview([p], resolve).issues.filter(i => i.id === "statut_invalide");
    assert.deepEqual(invalid.map(i => i.detail), ["gtd_statut_projet : 4.delegation_agent"], type);
  }
});

test("5.delegation_agent n'est plus un statut projet : statut inconnu, sans engagement ni Sprint ni charge", () => {
  for (const type of ["GTD-Projet", "GTD-ProjetMonolithe"]) {
    const p = page("Délégué", {
      type, gtd_statut_projet: "5.delegation_agent", gtd_statut_etape: "5.delegation_agent",
    });
    const e = page("Étape partagée", {
      type: "GTD-Etape", gtd_projet: ["[[Délégué]]"], gtd_statut_etape: "5.delegation_agent",
    });
    const pages = type === "GTD-Projet" ? [p, e] : [p];
    const review = buildGtdReview(pages, resolve);
    const invalid = review.issues.filter(i => i.id === "statut_invalide");
    assert.deepEqual(invalid.map(i => i.detail), ["gtd_statut_projet : 5.delegation_agent"], type);
    assert.deepEqual(review.activeProjects, [], type);
    assert.deepEqual(review.sprint, [], type);
    // L'étape en charge compte toujours (règle inchangée) ; seul le projet ne compte plus.
    assert.equal(review.charge, type === "GTD-Projet" ? 1 : 0, type);
    if (type === "GTD-Projet") assert.equal(review.issues.some(i => i.id === "etape_sans_parent_actif" && i.page === e), true);
  }
});

test("un monolithe actif délégué par son statut d'étape reste engagé, au Sprint et dans la charge", () => {
  const p = page("Monolithe délégué", {
    type: "GTD-ProjetMonolithe", gtd_statut_projet: "2.actif", gtd_statut_etape: "5.delegation_agent",
  });
  const review = buildGtdReview([p], resolve);
  assert.deepEqual(review.activeProjects, [p]);
  assert.deepEqual(review.sprint, [p]);
  assert.equal(review.charge, 1);
  assert.equal(review.issues.some(i => i.id === "statut_invalide" || i.id === "etape_sans_parent_actif"), false);
});

test("4.bloque est connu et ouvert, sans engagement projet ni charge ni Sprint", () => {
  for (const type of ["GTD-Projet", "GTD-ProjetMonolithe"]) {
    const p = page("Bloqué", {
      type, gtd_statut_projet: "4.bloque", gtd_statut_etape: "4.bloquee", gtd_echeance: "2026-11-28",
    });
    const review = buildGtdReview([p], resolve, today());
    assert.equal(review.issues.some(i => i.id === "statut_invalide"), false, type);
    assert.deepEqual(review.activeProjects, [], type);
    assert.deepEqual(review.sprint, [], type);
    assert.equal(review.charge, 0, type);
    assert.equal(review.issues.some(i => i.id === "echeance_depassee"), true, type);
    if (type === "GTD-Projet") assert.equal(review.issues.some(i => i.id === "projet_sans_etape"), true);
  }
});
