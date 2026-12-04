# Traduction française des définitions Strong

## Inventaire de départ

| Corpus | Fragments bilingues | Identifiants Strong | Variantes | Traduites dans cette branche | Restantes |
| --- | ---: | ---: | ---: | ---: | ---: |
| Grec | 97 | 9 362 | 9 550 | 84 | 9 466 |
| Hébreu et araméen | 87 | 8 674 | 8 674 | 122 | 8 552 |
| Total | 184 | 18 036 | 18 224 | 206 | 18 018 |

Les inventaires [grec](inventaire-G.tsv) et [hébreu et araméen](inventaire-H.tsv) recensent chaque variante par fragment, identifiant Strong et position (index à partir de zéro). Ils proviennent de la comparaison des fichiers anglais `docs/data/lex-*.json` et français `docs/data/lex-fr-*.json` de la branche créée depuis `main`. Les clés et suites de variantes concordent dans les 184 paires. Chaque variante anglaise a une définition non vide. Les fragments G57, G58 et G59 sont absents des deux séries. Les audits antérieurs distinguent les contrôles structurels, les corrections de gloses et les adaptations éditoriales. Voir [l’audit du glossaire](../../docs/AUDIT-GLOSSAIRE-2026-12-02.md) et [la revue des fiches prioritaires](../MISSION-AUDIT.md).

## Lots enregistrés

| Couverture (toutes les variantes de chaque identifiant) | Variantes | Commit |
| --- | ---: | --- |
| G1–G17 | 19 | [`89fab44`](https://github.com/Joel237-code/bible-strong/commit/89fab4434d205a1d676ee695725d84796f4017d5) |
| H1–H21 | 21 | [`89551b2`](https://github.com/Joel237-code/bible-strong/commit/89551b25abda555a640577c9b25029d1453d4ebc) |
| G18–G29 | 12 | [`f9d3f58`](https://github.com/Joel237-code/bible-strong/commit/f9d3f58a419425cfb5152965ef953b77d4f56ebc) |
| H22–H40 | 19 | [`2e33fda`](https://github.com/Joel237-code/bible-strong/commit/2e33fda75397706f6ca8b3dd9ffec95852700b20) |
| G30–G43 | 17 | [`ae4330f`](https://github.com/Joel237-code/bible-strong/commit/ae4330f1249c572d12e0b57f9d4a8b2f5ce6785d) |
| H41–H56 | 16 | [`85bed67`](https://github.com/Joel237-code/bible-strong/commit/85bed67e22510727652d33c35718ab7c8c9b9fd2) |
| H6435 | 1 | [`25eabbb`](https://github.com/Joel237-code/bible-strong/commit/25eabbbfec85419d9b3f9fdea4877cb1193eaa25) |
| G44–G54 | 11 | [`5a09cd6`](https://github.com/Joel237-code/bible-strong/commit/5a09cd6794c146a6b0dba3f4b665bfdd65be5637) |
| H57–H76 | 20 | [`2343b1f`](https://github.com/Joel237-code/bible-strong/commit/2343b1f15927b9c007a7fdb460df9617e91f2f89) |
| G55–G66 | 12 | [`b327170`](https://github.com/Joel237-code/bible-strong/commit/b327170ec63a9179bbb029b8896283e6b39f8c18) |
| H77–H99 | 23 | [`fd1c2a7`](https://github.com/Joel237-code/bible-strong/commit/fd1c2a70207904c10a895c14138a07839d4ef059) |
| G67–G77 | 13 | [`c4fe69f`](https://github.com/Joel237-code/bible-strong/commit/c4fe69fd30c10c32141bbfe74fecc4938cc84894) |
| H100–H121 | 22 | [`e25d3d1`](https://github.com/Joel237-code/bible-strong/commit/e25d3d14fb87747ada1c4f093c08ce499b4d9587) |

Avancement : **206 / 18 224 variantes (1,13 %)**. Dernier lot terminé : H100–H121. Reprise dans l’ordre des inventaires à G78 et H122. H6435 a déjà été traitée à part. Une variante est comptée lorsque son texte a été traduit directement depuis `definition`, relu face à l’anglais et enregistré dans `definition_fr`. Les traductions historiques, y compris les résultats de `revision-fr-569`, ne comptent pas dans l’avancement. TranslateGemma n’a pas été utilisé.

## Contrôles effectués

- Lecture en parallèle de l’anglais et du français pour les lots ci-dessus, avec vérification rédactionnelle des subdivisions, des renvois et du registre lexicographique.
- Contrôle automatisé de l’identifiant de variante, de la séquence des caractères grecs et hébreux, des numéros Strong, des références bibliques reconnues, des marqueurs † et * et des sauts de ligne. Les références bibliographiques et les références bibliques hors motif ont été conservées à la lecture.
- Analyse JSON avant et après remplacement, comparaison avec le résultat attendu limité à `definition_fr` et relecture intégrale des fragments depuis GitHub après enregistrement.
- Les sources sont STEPBible TBESG (CC BY 4.0) pour le grec et James Strong / Open Scriptures (CC BY-SA 3.0) pour l’hébreu et l’araméen. Les textes français de ces lots sont des traductions adaptées de ces sources. Voir [les attributions](../../docs/SOURCES.md).

L’application affiche ses crédits à partir des métadonnées historiques. La modification exclusive de `definition_fr` laisse donc subsister des libellés historiques qui peuvent être discordants pour les entrées retraduites, notamment G1 et H2. La traduction de l’ensemble du corpus, la relecture indépendante et le test de l’affichage restent à faire. Les anomalies de l’anglais sont consignées [séparément](anomalies-source.md).
