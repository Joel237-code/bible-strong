# Traduction française des définitions Strong

## Inventaire de départ

| Corpus | Fragments bilingues | Identifiants Strong | Variantes | Traduites dans cette branche | Restantes |
| --- | ---: | ---: | ---: | ---: | ---: |
| Grec | 97 | 9 362 | 9 550 | 31 | 9 519 |
| Hébreu et araméen | 87 | 8 674 | 8 674 | 40 | 8 634 |
| Total | 184 | 18 036 | 18 224 | 71 | 18 153 |

Les inventaires [grec](inventaire-G.tsv) et [hébreu et araméen](inventaire-H.tsv) recensent chaque variante par fragment, identifiant Strong et position (index à partir de zéro). Ils proviennent de la comparaison des fichiers anglais `docs/data/lex-*.json` et français `docs/data/lex-fr-*.json` de la branche créée depuis `main`. Les clés et suites de variantes concordent dans les 184 paires. Chaque variante anglaise a une définition non vide. Les fragments G57, G58 et G59 sont absents des deux séries. Les audits antérieurs distinguent les contrôles structurels, les corrections de gloses et les adaptations éditoriales. Voir [l’audit du glossaire](../../docs/AUDIT-GLOSSAIRE-2026-12-02.md) et [la revue des fiches prioritaires](../MISSION-AUDIT.md).

## Lots enregistrés

| Couverture (toutes les variantes de chaque identifiant) | Variantes | Commit |
| --- | ---: | --- |
| G1–G17 | 19 | [`89fab44`](https://github.com/Joel237-code/bible-strong/commit/89fab4434d205a1d676ee695725d84796f4017d5) |
| H1–H21 | 21 | [`89551b2`](https://github.com/Joel237-code/bible-strong/commit/89551b25abda555a640577c9b25029d1453d4ebc) |
| G18–G29 | 12 | [`f9d3f58`](https://github.com/Joel237-code/bible-strong/commit/f9d3f58a419425cfb5152965ef953b77d4f56ebc) |
| H22–H40 | 19 | [`2e33fda`](https://github.com/Joel237-code/bible-strong/commit/2e33fda75397706f6ca8b3dd9ffec95852700b20) |

Prochaines entrées dans l’ordre des inventaires : G30 et H41. Une variante est comptée lorsque son texte a été traduit directement depuis `definition`, relu face à l’anglais et enregistré dans `definition_fr`. Les traductions historiques, y compris les résultats de `revision-fr-569`, ne comptent pas dans l’avancement. TranslateGemma n’a pas été utilisé.

## Contrôles effectués

- Lecture en parallèle de l’anglais et du français pour les lots ci-dessus, avec vérification rédactionnelle des subdivisions, des renvois et du registre lexicographique.
- Contrôle automatisé de l’identifiant de variante, de la séquence des caractères grecs et hébreux, des numéros Strong, des références bibliques reconnues, des marqueurs † et * et des sauts de ligne. Les références bibliographiques et les références bibliques hors motif ont été conservées à la lecture.
- Analyse JSON avant et après remplacement, comparaison avec le résultat attendu limité à `definition_fr` et relecture intégrale des deux fragments depuis GitHub après enregistrement.
- Les sources sont STEPBible TBESG (CC BY 4.0) pour le grec et James Strong / Open Scriptures (CC BY-SA 3.0) pour l’hébreu et l’araméen. Les textes français de ces lots sont des traductions adaptées de ces sources. Voir [les attributions](../../docs/SOURCES.md).

L’application affiche ses crédits à partir des métadonnées historiques. La modification exclusive de `definition_fr` laisse donc subsister des libellés historiques qui peuvent être discordants pour les entrées retraduites, notamment G1 et H2. La traduction de l’ensemble du corpus, la relecture indépendante et le test de l’affichage restent à faire. Les anomalies de l’anglais sont consignées [séparément](anomalies-source.md).
