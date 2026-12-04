# Registre des audits
## 2 décembre 2026 — état de reprise
Le README indique 18 224 variantes dans 184 fichiers et des corrections ciblées, mais précise que les traductions et résumés sont largement automatiques et non exhaustivement validés. Ces chiffres sont déclarés par le README, non recomptés ici.
Le rapport AUDIT-GLOSSAIRE-2026-12-02.md référencé par le README n'a pas pu être récupéré à la racine (404). Rechercher son emplacement et l'historique avant de conclure à son absence.
Anciens audits et révisions : inventaire et rapprochement à effectuer. Aucun résultat individuel n'est certifié par ce registre initial.
## Format de suivi
Pour chaque lot : périmètre, commit source, méthode, nombre total, nombre contrôlé, corrigé, ambigu, bloqué, preuves et tests. Distinguer entrées lexicales et occurrences bibliques. Conserver un registre détaillé par entrée. Ne compter comme vérifiées que les entrées effectivement contrôlées.

## Récupération des preuves historiques
Rapport retrouvé sur main : [docs/AUDIT-GLOSSAIRE-2026-12-02.md](docs/AUDIT-GLOSSAIRE-2026-12-02.md). Sources : [docs/SOURCES.md](docs/SOURCES.md). Le 404 précédent était dû au chemin erroné. 40 commits récents consultés ; branches main et audit-glossaire-2026-12-02 identifiées. Commits examinés : 61774fa (corrections ciblées), 8ae972e (faux sens et contexte), a4272f1 (G1–G2800), 97e2620 (six alignements). Le rapport indique 2902 variantes grecques et 39 identifiants corrigés pour G1–G2800 ; 18092 résumés automatiques, 100 éditoriaux IA et 32 comparés à la source au premier relevé. Ces données historiques ne sont pas un recomptage. Sources.md indique 417671 segments et 14035 identifiants utilisés dans l'export historique. La liste des 17 anciennes corrections hébraïques reste non recoupée. Les rapports et commits ne constituent pas une validation indépendante. Anomalie rédactionnelle repérée dans le rapport : G2049 « dévastater » ; vérifier aussi la donnée active avant correction. Prochaine étape : inventaire réel des fichiers et registre par variante.

## Inventaire actif — 2 décembre 2026
Manifeste hors ligne : 448 ressources, 184 fichiers français et 184 fichiers sources. G2049 corrigé dans les deux gloses françaises et le rapport, cache renouvelé (shell v23, data v10). Contrôle structurel direct du lot G20 : 101 variantes, 100 identifiants, 0 anomalies selon les critères testés. Générateur scripts/build_audit_inventory.py ajouté ; exécution intégrale sur checkout local encore à faire, aucun CSV exhaustif produit à ce stade. Prochain point : exécuter le générateur et conserver les résultats, puis reprendre la revue lexicale. Publication et test navigateur non vérifiés.


## Mise à jour de la reprise — 2 décembre 2026

Le contrôle a maintenant couvert structurellement 18 224 variantes françaises et comparé 5 709 variantes grecques G1–G5624 à leurs sources. Les plages grecques G1–G2800 et G2801–G5624 ont reçu des corrections ciblées de faux sens. Le contrôle structurel de cinq livres porte sur 4 773 versets et 110 719 tokens. Quatorze réalignements Strong sont appliqués au rendu dans l’application. Les commits `bbaa162` (application) et `f47bebd` (rapport) sont publiés par GitHub Pages avec succès.

Ces résultats ne certifient pas la revue individuelle de chaque variante. La révision linguistique des entrées hébraïques, l’examen de la concordance entière et les cas ambigus identifiés dans le rapport principal restent ouverts. Le générateur d’inventaire existe, mais son CSV exhaustif n’a pas encore été généré.

## Reprise grecque G28–G32 — 2 décembre 2026
Contrôle structurel direct : G28 103 variantes, G29 103, G30 104, G31 111, G32 3 ; total 424 variantes / 403 identifiants, aucune anomalie selon les critères testés. Balayage ciblé des gloses suspectes, non relecture exhaustive. G3011 (charge publique, serviteur/ministre), G3157 (Matthan), G3158 G/H (Matthat) corrigés dans gloses, résumés et définitions françaises d'après les fichiers lex-G30 et lex-G31 ; quatre variantes. Cache shell v24/data v11. Le clone local a échoué (DNS github.com), inventaire intégral non exécuté. Reprendre par les lots suivants du manifeste, puis revenir aux définitions détaillées des lots parcourus. Déploiement navigateur non vérifié.

## Lots G33–G37
502 variantes / 497 identifiants comparés structurellement, aucune anomalie selon les critères testés. Balayage ciblé des gloses : G3473, G3723, G3758 corrigés après comparaison aux sources anglaises. Relecture exhaustive non effectuée. Données corrigées relues après push. Une autre révision du cache v26/v13 et une liste de corrections supplémentaires sont apparues dans main ; préserver ces changements et rapprocher leur rapport avant de poursuivre. Cache actualisé à partir de cette version. Prochain lot G38, après rapprochement des travaux concurrents. Déploiement non vérifié.

## Rapprochement de l’overlay hébreu
377 identifiants : 351 corrections ciblées, 24 à vérifier, 2 corrections de définition sans statut (H5053, H6477). Avant intervention, 375 définitions identiques au résumé et 26 gloses >60 caractères. H2224, H2287, H2490 : explications développées à partir des sources, gloses raccourcies ; 372 définitions identiques restantes selon ce critère. Les deux entrées partielles ne sont pas assimilées à des validations. Priorité suivante : définitions longues de l’overlay et inventaire intégral ; ne pas doubler les comptages des passes grecques. Cache renouvelé, navigateur non testé.

## Revue approfondie H2217–H2498
22 entrées de l’overlay réécrites après comparaison directe des définitions source H22–H24 : H2217 H2223 H2248 H2250 H2283 H2305 H2308 H2314 H2330 H2342 H2347 H2351 H2405 H2435 H2440 H2441 H2455 H2457 H2470 H2475 H2492 H2498. H2223/H2498 restent incertains, H2475 ajouté aux cas à vérifier. Après modification : 350 définitions identiques au résumé, 22 gloses >60 caractères, 25 cas à vérifier. Cache renouvelé. Prochaine plage H2500 et suivantes ; contexte de chaque occurrence, validation indépendante et navigateur non vérifiés.

## Revue approfondie H2513–H2782
29 entrées de l’overlay réécrites après comparaison directe des définitions source H25–H27 : H2513 H2521 H2541 H2559 H2560 H2596 H2626 H2630 H2644 H2648 H2654 H2671 H2680 H2684 H2685 H2686 H2708 H2710 H2723 H2727 H2737 H2738 H2742 H2749 H2754 H2757 H2762 H2779 H2782. Statuts incertains conservés. Après modification : 321 définitions identiques au résumé, 20 gloses >60 caractères, 25 cas à vérifier. Cache renouvelé. Prochaine plage H2800 et suivantes. Les champs gloss_expanded_fr historiques sont conservés ; cohérence du rendu et contexte de chaque occurrence restent à vérifier, ainsi que validation indépendante et navigateur.

## Revue approfondie H2803–H3053
29 entrées de l’overlay réécrites après comparaison directe des définitions source H28–H30 : H2803 H2808 H2835 H2841 H2852 H2863 H2871 H2872 H2885 H2920 H2921 H2926 H2941 H2942 H2948 H2950 H2954 H2961 H2962 H2973 H2986 H3021 H3028 H3032 H3033 H3046 H3049 H3052 H3053. Gloses étendues synchronisées pour ce lot. H2872/H2961 ajoutés aux cas à vérifier. Après modification : 292 définitions identiques au résumé, 18 gloses >60 caractères, 27 cas à vérifier. Cache renouvelé. Prochaine plage H3100 et suivantes. Les références bibliques illustratives ne constituent pas une revue des occurrences ; validation indépendante et navigateur non vérifiés.

## Revue approfondie H3148–H3390
25 entrées de l’overlay réécrites après comparaison des définitions source H31–H33 : H3148 H3162 H3173 H3191 H3202 H3221 H3255 H3276 H3280 H3282 H3284 H3295 H3302 H3306 H3307 H3319 H3345 H3351 H3352 H3353 H3358 H3363 H3367 H3384 H3390. Gloses étendues synchronisées. H3284/H3307 ajoutés aux cas à vérifier. Restent 267 définitions identiques au résumé, 15 gloses >60 caractères, 29 cas à vérifier. Cache renouvelé. Reprise H3400. Validation indépendante, occurrences et navigateur non vérifiés.

## Revue approfondie H3411–H3797
43 entrées réécrites après comparaison directe des sources H34–H37, gloses étendues synchronisées. H3415 H3491 H3594 H3670 H3676 ajoutés aux cas à vérifier. Restent 224 définitions identiques au résumé, 14 gloses >60 caractères, 34 cas à vérifier. Cache renouvelé. Reprise H3800 ; validation indépendante, occurrences et navigateur non vérifiés.

## Achèvement de la révision rédactionnelle de l’overlay hébreu
224 dernières définitions réécrites en trois lots (56 H3804–H4349, 80 H4414–H5595, 88 H5608–H8548 et H6522), comparées aux gloses anglaises source. Total cumulé 375 définitions initialement répétitives traitées. Relecture du JSON distant : {"total":377,"repeat":0,"long":0,"uncertain":40}. Gloses étendues synchronisées ; cache renouvelé. Les 2 corrections partielles H5053/H6477 restent distinctes. Ce résultat concerne uniquement l’overlay de 377 identifiants, pas l’ensemble du lexique. Validation philologique indépendante, vérification de toutes les occurrences, inventaire intégral et test navigateur restent ouverts. Les définitions sont des adaptations éditoriales, non des traductions intégrales.

## Ambiguïtés — lot 1
H2223 H2475 H2872 H2941 H2961 revus à partir des entrées https://biblehub.com/hebrew/{numéro}.htm (BDB disponible sauf H2941, concordances). Quatre statuts contextuels clôturés, H2223 reste incertain quant à l’espèce. 36 entrées à vérifier restantes, dont H2223 documentée. Cache renouvelé ; navigateur non testé. Statut contextuel ne signifie pas validation indépendante ni contrôle des alignements internes.

## Ambiguïtés — lot 2
H2498 H2742 H2871 H3049 H3173 comparés aux pages BDB/Strong BibleHub effectivement consultées. Quatre statuts contextuels clôturés, H3049 reste discuté. Cumul : 10 étudiées, 8 clarifiées, 2 incertitudes documentées, 30 non étudiées dans cette phase. Cache actualisé ; alignements, validation indépendante et navigateur non vérifiés.

## Ambiguïtés — dernier lot de 30
30 entrées révisées, 29 pages lexicales BibleHub accessibles, H3594 source externe inaccessible (révision provisoire). 16 statuts clôturés dans ce lot ; cumul 24 clarifiées, 16 encore signalées dont H3594 à compléter. Les autres incertitudes sont documentées, sans validation indépendante. Cache actualisé ; alignements et navigateur non testés. Les titres automatiques de BibleHub ne sont pas retenus lorsqu’ils contredisent les données lexicales.

## Phase 3 — contrôle structurel H1–H1999
1999 entrées françaises effectives (overlay inclus) lues via GitHub : zéro définition vide, zéro définition identique au résumé, zéro glose >60 caractères, zéro occurrence des quatre expressions aberrantes recherchées. Script inventaire adapté à l’overlay et aux deux nouveaux tests ; exécution globale non effectuée. Aucun changement de données applicatives. Reprise H2000 ; contrôle sémantique et sources non effectués dans ce lot.

## Inventaire global exécuté avec succès
Actions run 46988067377, job 143847170660, artifact 15662043097. 184 fichiers source + 184 français, 18224 variantes de chaque côté, 18224 lignes. Anomalies : definition_equals_summary 1641, known_bad_phrase 62 (candidats à examiner, pas nécessairement erreurs), source_lemma 1. Aucun autre indicateur structurel déclenché. 448 assets, aucun fichier lexical absent du manifeste. Les catégories peuvent se chevaucher. Priorité : extraire les candidats, vérifier les expressions et le lemme puis traiter les définitions répétitives. Aucune certification sémantique ou philologique. Artefact conservé 30 jours.

## Phase 3 — anomalies prioritaires, lot 1
Run 46988435563 a extrait les candidats. Neuf variantes corrigées : G28 G340 G406 G559 G689 G742 G751 G892 G958. Adaptations éditoriales d’après gloses sources et références, non traductions intégrales. Cache v38/v25. 53 candidats expressions restent à examiner, plus G2199 variante 1 (lemme absent, ne pas inventer). Nouveau comptage global et navigateur non vérifiés.

## Expressions aberrantes — lot final
Réécritures des 53 variantes restantes ciblées d’après les définitions sources du run 46988435563. Deux appels interrompus par la limite d’outils, reprise des shards suivants ; contrôle global postérieur nécessaire pour confirmer zéro candidat. G2199 lemme absent non modifié. Cache renouvelé. Adaptations éditoriales non intégrales, alignements et navigateur non vérifiés.

## G2199H et file de révision
G2199H : définition française corrigée pour distinguer l’épouse de Zébédée ; lemme source vide conservé et documenté, anomalie structurelle attendue. Cache renouvelé. Script exporte repetitive.json avec sources et indices, affiche les 40 premiers candidats dans les logs ; workflow conserve tous CSV/JSON. Nouveau run pas encore visible à la première interrogation. Aucune révision exhaustive des définitions répétitives effectuée dans ce lot.

## Définitions répétitives — lot 1
Run 46989380522 confirme zéro known_bad_phrase, 1640 répétitions, une lacune source G2199H documentée. 40 variantes G6102–G6203 développées à partir de gloses sources très courtes, 38 dans G61 et 2 dans G62. G6109 ambigu (fine), à confirmer par lemme/contexte. Explications éditoriales non validées par lexique complémentaire ni occurrences. 1600 restantes attendues, à confirmer au prochain run. Cache renouvelé ; navigateur non testé.

## Lot de 500 — point intermédiaire
29 variantes G6206–G6297 révisées sur gloses sources, dont erreurs balbuzard, agnelle, étendues salines, impossible à mâcher. 29/500 du lot demandé, 69/1640 cumul, 1571 restantes estimées. Reprise G6300. Contexte et lexiques complémentaires non vérifiés ; cache renouvelé.

## Lot 001 — 500 entrées examinées
29 précédemment développées + 471 G6305–G7369 examinées sur gloses sources (471/471 définition source identique à glose). 208 corrections françaises appliquées en un commit 7d6229245c73451e6f5956e825fc867513ce3eba ; 263 sans modification dans ce passage. File audit/review-batch-001.json. Les 471 restent à documenter avec des lexiques complémentaires ; répétitions conservées volontairement pour ne pas simuler un enrichissement. Cache renouvelé. Déploiement et audit post-commit non confirmés. Reprise après G7369 pour le prochain lot de tri, et retour sur ces 471 pour validation approfondie.

## Lot 002 — G7370–G8471
500 gloses examinées, 500 définitions sources identiques aux gloses. 265 corrections françaises appliquées (af583b698e3c1ea76e8a360685fedb07fe1412d2), 235 sans modification. File audit/review-batch-002.json. Répétitions conservées, validation contextuelle et lexiques complémentaires nécessaires, notamment termes ambigus et identifications zoologiques. Cache renouvelé ; audit et déploiement post-commit non confirmés. Reprise après G8471. Total des deux lots : 1000 examinées, 473 corrections de gloses et 29 développements.

## Lots 003 et 004 — première passe achevée
G8474–G9639 : 500 examinées, 251 corrections. G9641–G9841 : 100 examinées, 50 corrections. 600 sources courtes identiques à leur définition. 301 corrections appliquées sur main (10ea967f809d0a4dea2dcc88a20dfd8cbb7c0701), cache renouvelé. Inventaires audit/review-batch-003.json et audit/review-batch-004.json. Cumul initial 1640 examinées : 69 développements éditoriaux, 774 corrections de gloses, 797 sans modification. Les 1571 sources courtes restent à documenter, sans validation contextuelle, transcription ou théologie exhaustive. Audit et déploiement post-commit à confirmer.

## Premier lot LSJ — 3 décembre 2026

Les 439 fiches restantes parmi les 500 premiers candidats LSJ de l’audit 47005684228 ont reçu une rédaction. Le lot compte 433 corrections éditoriales, 6 ambiguïtés explicites et 61 fiches antérieures conservées. Les preuves, anciennes et nouvelles valeurs, contrôles et limites figurent dans [le rapport du lot](audit/LSJ-LOT-001.md) et [le registre par variante](audit/lsj-lot-001-registre.json).

## Suite du lexique grec — état intermédiaire

Le périmètre de 1 066 variantes a été réparti en trois lots de 500, 500 et 66. Les preuves candidates sont indexées. Le premier passage a corrigé 34 fiches et annoté 5 ambiguïtés. Il reste 1 027 définitions identiques à leur résumé. [Rapport et registres de la reprise](audit/LEXIQUE-SUITE.md)

## Suite du lexique grec, reprise à partir de `23c9f25`

Les trois registres existants ont été actualisés par sous-lots. Sur les 1 027 fiches en attente, 557 ont reçu une correction éditoriale et 10 ont reçu une rédaction signalant une ambiguïté. Les 460 autres restent à vérifier. [Décompte et preuves](audit/LEXIQUE-SUITE.md#reprise-à-partir-de-23c9f25)

## Suite du lexique grec, reprise à partir de `ce66d26`

Les 460 fiches restantes ont été examinées et documentées dans les trois registres. Les données françaises intègrent 399 corrections et 51 rédactions qui signalent une ambiguïté. Dix fiches restent bloquées faute de preuve suffisante et conservent leur définition active. Le cache a été renouvelé et Chromium a contrôlé la consultation avec et sans réseau en local. [Décompte, sources et blocages](audit/LEXIQUE-SUITE.md#reprise-des-460-fiches-à-partir-de-ce66d26)

## Revue des fiches prioritaires et contrôle global

À partir de `c7290d8`, 207 définitions ont été révisées, 32 translittérations corrigées et les alignements de cinq versets rectifiés. Les 18 224 variantes ont été contrôlées automatiquement. Les preuves et le périmètre de la revue individuelle sont documentés séparément. [Rapport et registres de mission](audit/MISSION-AUDIT.md)

## Suite à partir de `987394f`

Le lot a révisé 267 définitions, corrigé cinq translittérations grecques et rectifié les associations Strong de 26 versets. La file des gloses à accolade initiale a été traitée. G7192 conserve un blocage textuel documenté. [Résultats et point de reprise](audit/MISSION-SUITE-987394F.md)

## Vérification intégrale et corrections à partir de `41f9710`

Quatre variantes clôturées sur le lemme, la transcription, les champs français, les associations présentes et le contexte philologique et théologique. Trois notices françaises ont été révisées. Trois associations ont été rectifiées dans les Actes et dans Luc et le texte Segond est conservé. Les autres contrôles structurels et révisions précédents ne sont pas inclus dans le compteur intégral. [Registre et preuves](audit/verification-integrale.json)

## Suite depuis `e16f0ae`

2 487 définitions modifiées, 18 versets corrigés et 27 écarts historiques entre stockage et affichage résorbés. Onze variantes sont intégralement vérifiées dans le périmètre documenté. [Audit, preuves et compteurs](audit/AUDIT-SUITE-E16F0AE.md)
