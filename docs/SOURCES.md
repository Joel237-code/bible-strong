> **État de l’application au 2 décembre 2026 :** les fichiers français actifs sont `docs/data/lex-fr-G*.json` et `docs/data/lex-fr-H*.json` (18 224 variantes, 184 fichiers). La plupart des résumés sont des extractions automatiques marquées non révisées. Le contrôle structurel ne vaut pas validation philologique. Pour les corrections ciblées et leurs limites, voir [le rapport d’audit](AUDIT-GLOSSAIRE-2026-12-02.md). Les statistiques et chemins `processed/` ci-dessous décrivent l’export de référence contrôlé le 9 novembre 2026.

# Base de données — Étude biblique Strong

État au 9 novembre 2026. Application web et PWA construites et publiées sur GitHub Pages ; Bible, lexiques et concordance disponibles hors ligne.

## Résultats contrôlés
- 66 livres, 1 189 chapitres, 31 170 lignes de versets dans l’export source (ce compte dépend de sa versification).
- 417 671 segments balisés, dont 8 419 sans texte français et 5 006 associés à plusieurs Strong.
- 14 035 identifiants Strong distincts utilisés dans le texte.
- 10 847 clés grecques étendues dans TBESG et 8 674 clés hébraïques dans Open Scriptures.
- Aucune référence dupliquée, aucune erreur XML, aucun Strong utilisé sans clé de lexique correspondante.
- Cinq références sans Strong : Neh.7.68, Luke.17.36, Acts.8.37, Acts.15.34, Acts.24.7.
- Vérification structurelle seulement : ne prouve ni l’exactitude de chaque association, ni l’exhaustivité linguistique.

## Fichiers
`processed/bible.json` : texte et segments, identifiants normalisés sans zéros initiaux.
`processed/concordance.json` : liste de versets par numéro Strong (pas le nombre de répétitions du mot).
`processed/lexicon-greek.json` : entrées anglaises TBESG ; les distinctions étendues restent groupées sous leur clé, sans fusion arbitraire.
`processed/lexicon-hebrew.json` : entrées anglaises Strong Open Scriptures.
`processed/lexicon-fr-sample.json` : 9 résumés français pilotes, non exhaustifs, assistés par IA, sans révision indépendante.
`processed/audit.json` : mesures et empreintes des sources.

## Vérification sur Galates 6:6
Le segment « part » est lié à G2841. « fasse » n’est pas balisé séparément par le fournisseur ; aucune modification de cet alignement n’a été faite.
G2841 apparaît dans 8 versets : Romains 12:13 ; 15:27 ; Galates 6:6 ; Philippiens 4:15 ; 1 Timothée 5:22 ; Hébreux 2:14 ; 1 Pierre 4:13 ; 2 Jean 1:11.

## Sources, licences et corrections du choix initial
1. Segond 1910 : domaine public. Export avec versification d’origine provenant de https://concordance.bible/Sg1910/download/ .
Attribution obligatoire : Numéros Strong affectés en 2026 par “Concordances et Traductions de la Bible” (concordance.bible).
Le fournisseur signale une fiabilisation en cours, des correspondances multiples et des variantes de texte. Les mots non traduits sont conservés comme segments vides.
2. Grec : STEP Bible, https://www.STEPBible.org ; dépôt https://github.com/STEPBible/STEPBible-Data . TBESG sous CC BY 4.0 : https://creativecommons.org/licenses/by/4.0/ . Conserver le crédit et signaler les adaptations. L’en-tête original est conservé dans raw/TBESG.txt. Le README courant autorise les miroirs tenus à jour et liés à l’original ; l’en-tête recommande de renvoyer vers la source centrale.
3. Hébreu : James Strong, édition numérique Open Scriptures (2010), corrections/translittérations David Troidl, source numérique David Instone-Brewer. https://github.com/openscriptures/strongs . Fichier marqué CC-BY-SA ; la page générale https://openscriptures.org/about/ précise CC BY-SA 3.0 : https://creativecommons.org/licenses/by-sa/3.0/ . Les adaptations de ce lexique restent sous cette licence. La conversion JSON préserve tous les champs du fichier original.
4. IMPORTANT : les définitions de TBESH ne sont PAS incluses. L’en-tête propre à TBESH demande une autorisation d’Online Bible malgré la présentation générale CC BY du dépôt. La proposition initiale d’utiliser ces définitions a donc été corrigée.

## Modifications effectuées
Conversion TSV/XML en JSON ; normalisation H0430 → H430 ; index de références ; conversion du dictionnaire JS en JSON ; 9 résumés français pilotes. Le texte français biblique n’a pas été retraduit. Les descriptions anglaises restent identifiées comme telles. Les identifiants de variantes grecques sont conservés.

## Reproduction
Python 3, bibliothèque standard : `python import_sources.py` puis `python build_data.py` puis `python prepare_package.py`.
Les sources en ligne peuvent changer. Les empreintes permettent de distinguer les versions ; cet import ne fige pas un commit Git amont.

## Travail restant
Relecture humaine progressive des définitions, noms propres et nuances contextuelles. Les traductions automatiques et résumés ne constituent pas une édition scientifique révisée.



## Ajout des définitions françaises — 4 novembre 2026

Traduction automatique des champs anglais `gloss` et `definition` de chaque variante, par Argos Translate EN-FR 1.9 avec CTranslate2 (calcul int8, beam 2). Les définitions anglaises ne sont pas modifiées. Les segments grecs/hébreux, les numéros Strong et les références détectées sont conservés. Traduction non révisée : les termes techniques, abréviations, noms propres et nuances théologiques peuvent comporter des erreurs. Ce n’est pas une traduction officielle de STEPBible ou d’Open Scriptures.

Les traductions des entrées grecques sont sous CC BY 4.0, avec attribution à STEPBible ; les traductions des entrées hébraïques sont des adaptations sous CC BY-SA 3.0, avec attribution à James Strong / Open Scriptures, David Troidl et David Instone-Brewer. Les fichiers `data/lex-fr-*.json` sont directement accessibles et réutilisables selon la licence de leur source. Les fichiers `data/metadata-*.json` identifient le moteur et l’empreinte du modèle. Les neuf résumés français pilotes sont conservés séparément et ne doivent pas être confondus avec les définitions complètes traduites.

Moteur : https://github.com/argosopentech/argos-translate ; index officiel des modèles : https://github.com/argosopentech/argospm-index .
## Révision française — 9 novembre 2026

Retraduction ciblée des passages explicitement conservés en anglais avec Helsinki-NLP/opus-mt-tc-big-en-fr (CC BY 4.0) : https://huggingface.co/Helsinki-NLP/opus-mt-tc-big-en-fr . Les mots grecs et hébreux, numéros Strong et références bibliques sont protégés pendant le traitement.

Les gloses ont été nettoyées et limitées à 60 caractères ; leur forme développée est conservée dans `gloss_expanded_fr`. Chaque variante possède un `summary_fr`. Les mots fréquents ou théologiquement sensibles ont reçu un résumé éditorial assisté par IA et vérifié avec la source anglaise ; les autres sont des extraits automatiques signalés comme tels. Rapport : `data/french-revision-report.json`. Scripts : `scripts/clean_french_v2.py` et `scripts/retranslate_fallbacks.py`.


## Définitions grecques enrichies d’après le LSJ — 3 décembre 2026

Les adaptations françaises portant la référence Perseus s’appuient sur STEPBible TBESG (CC BY 4.0) et sur le *Greek–English Lexicon* de Liddell, Scott et Jones, édition 1940, version numérique Perseus Digital Library. Les adaptations du LSJ sont sous [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Les références de l’édition numérique et les statuts sont consignés individuellement dans [le registre du premier lot](https://github.com/Joel237-code/bible-strong/blob/main/audit/lsj-lot-001-registre.json). [Source LSJ](https://github.com/PerseusDL/lexica/tree/1c34cdf756c63cf37db61bd366d733431dbd7aa0/CTS_XML_TEI/perseus/pdllex/grc/lsj)

## Comparaison avec le lexique LXX-Rahlfs-1935

Les fiches portant la référence Eliran Wong citent le lexique associé à sa numérisation de la Septante de Rahlfs (CC BY-NC-SA 4.0). Les définitions françaises sont des rédactions éditoriales et la fiche affiche sa source et, lorsqu’il a été utilisé, le renvoi LSJ. [Corpus et lexique consultés](https://github.com/eliranwong/LXX-Rahlfs-1935/tree/a1b5ff1c739f93cdd18dbab4c9e3fc6b1043141c)

## Sources de la révision philologique ciblée

Les fiches citant l’interlinéaire ABP utilisent ses références et ses formes pour identifier le passage. La rédaction française est propre au projet. Les fiches qui citent le BDB s’appuient sur l’édition numérisée d’Open Scriptures et, selon les références du registre, sur le texte massorétique annoté d’Open Scriptures Hebrew Bible. [ABP](https://biblehub.com/interlinear/apostolic/) · [BDB](https://github.com/openscriptures/HebrewLexicon/blob/21c9add13bc727d3a951361778e97e3ff7afd1ce/BrownDriverBriggs.xml) · [Texte massorétique annoté](https://github.com/openscriptures/morphhb/tree/db6c5c9b46b8f39346f10915ddb1a70dcd429901/wlc) · [Rapport de révision](https://github.com/Joel237-code/bible-strong/blob/main/audit/MISSION-AUDIT.md)
