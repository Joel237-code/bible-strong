# Suite de l’audit automatisé à partir de `e16f0ae`

L’audit existant a été rejoué en 25 lots sur les 18 224 variantes et les 31 170 versets. La comparaison des clés Strong et des indices de variante avec la sortie de référence distingue 1 025 signalements initialement présents qui ont disparu, 992 qui persistent et deux nouveaux. Ces nombres portent sur les fiches distinctes. Le signal automatique sert à organiser le travail.

| Compteur | Avant | Après |
| --- | ---: | ---: |
| Variantes automatiquement contrôlées | 18 224 | 18 224 |
| Variantes qui déclenchent un signal | 2 017 | 994 |
| Variantes examinées sémantiquement avec preuve active | 1 915 | 2 102 |
| Variantes avec modification française documentée et active | 1 880 | 4 361 |
| Variantes intégralement vérifiées | 4 | 11 |
| Associations contextuellement vérifiées dans le registre intégral | 12 | 25 |
| Associations stockées | 422 864 | 422 865 |
| Associations affichées | 422 859 | 422 865 |
| Écarts entre données et affichage | 27 | 0 |
| Statut ambigu actif | 91 | 119 |
| Statut bloqué actif | 3 | 1 |

2 487 variantes ont changé de définition dans l’application depuis le commit de départ, et 185 de glose et de résumé. Les nombres du registre actif tiennent compte des chevauchements, des états écrasés par une rédaction plus récente et des anciens registres toujours applicables.

## Français et revue sémantique

Les 122 gloses à début anglais ont toutes été relues pour leur sens, leur contexte et le français, à partir de H1425. Le BDB et les formes massorétiques citées ont fourni les preuves. Les quatre sous-lots donnent 96 fiches corrigées et 26 ambiguïtés explicites, notamment quand un gentilé reste difficile à identifier ou que le sens dépend d’une lecture. Le signal de début anglais passe à zéro. [H1425–H3762](mission-calques-002.json) · [H3779–H6558](mission-calques-004.json) · [H6625–H8621](mission-calques-006.json) · [Complément de neuf fiches](mission-calques-007.json)

Les quatre registres rédactionnels couvrent 2 301 fiches grecques distinctes. Ils corrigent des fragments clairement identifiés par comparaison au TBESG, dont des renvois, des citations, des noms d’auteurs et les indications « au passif », « génitif » ou « indéclinable ». Les statuts existants sont conservés. Le compteur sémantique exclut ces seules retouches formelles. [Renvois et références](mission-calques-003-formel.json) · [Citations](mission-calques-005-formel.json) · [Grammaire](mission-calques-008-grammaire.json) · [Renvois complémentaires](mission-calques-009-renvois.json)

54 notices grecques de G1 à G97 ont aussi reçu une rédaction sémantique et une preuve de contexte lexical. 51 ont été corrigées et trois restent ambiguës. La fiche de la particule γέ a été refaite à partir de ses emplois et n’a pas reçu de vérification intégrale. [Premier sous-lot grec](mission-grec-001-097.json) · [Second sous-lot grec](mission-grec-001-097-suite.json) · [G1065](mission-particules-001.json)

## Alignements, ambiguïtés et contrôle théologique

Les 27 écarts historiques ont été examinés. Les corrections ont été transférées dans les données bibliques, avec un recoupement des règles anciennes. La concordance et l’application tirent désormais leurs associations du même stockage. La passe a corrigé 18 versets, retiré 33 associations segmentaires et en a ajouté 34. Le texte Segond et les paires indexées ont été contrôlés. Les 25 associations du registre intégral constituent un compteur distinct. [Preuves des alignements](ALIGNEMENTS-RENDU.md)

Les trois blocages ont été repris. Le TIPNR explique les deux identifiants relatifs aux pères anonymes de Barnabé et de Lazare. Ces fiches sont corrigées en tant que notices éditoriales et aucune occurrence biblique n’a été créée. G7192 reste bloquée faute de témoin donnant εμμωνείμ. Quatre ambiguïtés antérieures ont reçu un complément documentaire. G9042 est identifié comme une entrée numérique sur la base des sources lexicales. Trois autres conservent une réserve, avec preuve affinée. Dix variantes sensibles ont été revues, dont πίστις et les termes d’expiation. [Identifiants TIPNR](IDENTIFIANTS-TIPNR.md) · [Ambiguïtés et G7192](AMBIGUITES-002.md) · [Termes sensibles](MISSION-THEOLOGIE-003.md)

Sept fiches supplémentaires ont un contrôle complet documenté dans le périmètre défini au registre, dont les gentilés des recensements de Nombres 26 et l’unique emploi néotestamentaire recensé de ἀγωγή. Il reste 18 213 variantes à clôturer sur tous les axes et 16 122 sans preuve sémantique active. La revue des signalements subsistants reprend à H1493 dans le lot 15. Pour les alignements, le tri par segment se poursuit à partir des cas de ponctuation et des références à recouper. [Registre du compteur intégral](verification-integrale.json) · [Synthèse détaillée](corpus-synthese.json)
