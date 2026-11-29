---
type: SRC-ArticlePresse
tags:
  - source
aliases:
DB_SRC_createurs:
DB_SRC_date:
DB_SRC_editeur:
DB_SRC_contenant:
DB_SRC_identifiant:
DB_SRC_url:
DB_SRC_langue:
DB_SRC_support:
DB_SRC_etendue:
DB_SRC_statut: 1.a_consulter
DB_SRC_debut:
DB_SRC_fin:
DB_SRC_note:
# Sous pages/ : renseigner topic OU parent ; ni l’un ni l’autre => à trier. Hors pages/, aucun des deux n’est requis.
# relations est facultatif et ne satisfait pas ce minimum ; les champs GTD ne sont pas requis ici.
topic: []
---

%%
Une fiche = une source unique (pivot). Titre du fichier = titre de l'œuvre.

type (famille SRC, typologie inspirée de Zotero) :
  écrit      : SRC-Livre · SRC-Chapitre · SRC-Article · SRC-ArticlePresse · SRC-These · SRC-Rapport · SRC-Norme · SRC-Document
  web        : SRC-SiteWeb · SRC-Billet · SRC-Forum
  audiovisuel: SRC-Film · SRC-Serie · SRC-Documentaire · SRC-Emission · SRC-Video · SRC-Podcast · SRC-Audio
  vivant     : SRC-Formation · SRC-Cours · SRC-Conference · SRC-Entretien
  SRC-Autre      : SRC-Logiciel · SRC-OeuvreArt · SRC-Autre
DB_SRC_createurs  : liens [[Personne]], quel que soit le rôle (auteur, formateur, réalisateur, intervenant, invité…)
DB_SRC_date       : parution / diffusion / tenue de la session (YYYY-MM-DD, ou YYYY)
DB_SRC_editeur    : éditeur, organisme de formation, studio, chaîne, plateforme
DB_SRC_contenant  : ce qui contient la source (revue, ouvrage collectif, série, cursus, site parent)
DB_SRC_identifiant: ISBN, DOI, ISSN, référence de session…
DB_SRC_support    : papier · ebook · audio · vidéo · en-ligne · présentiel
DB_SRC_etendue    : pages, durée, nombre de jours
DB_SRC_statut     : 1.a_consulter · 2.en_cours · 8.termine · 9.abandonne · 3.reference
DB_SRC_debut/fin  : période de consultation (lecture, visionnage, suivi)
DB_SRC_note       : 1 à 7 (échelle Kepano : 7 exceptionnel … 1 à fuir)
topic             : liste commune de liens vers les Topics pertinents, sans sujet artificiel ; sous pages/, topic OU parent suffit ; hors pages/, les deux sont facultatifs
Notes dérivées (pensées, concepts, synthèses) : parent facultatif vers "[[<cette fiche>]]" pour exprimer la filiation ; relations facultatives pour les liens transversaux. Aucun rattachement GTD requis.
Références : [[r_templates/properties/type/Topic|Type Topic]] · [[r_templates/resources/bases_properties/Commun/topic|Propriété topic]].
%%

## Résumé


## Notes de lecture


## Notes dérivées

![[Relations.base]]

## Notes

