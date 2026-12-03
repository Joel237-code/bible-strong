# Suite de la révision lexicale grecque

Inventaire de départ au commit `ad9c8bfbd422b499e069068a48519b3be8199488`. Les 1 066 variantes dont la définition effective était identique au résumé ont été réparties dans l’ordre numérique des identifiants Strong.

| Lot | Périmètre | Corrigé | Ambigu | À vérifier |
| --- | ---: | ---: | ---: | ---: |
| [1](lexique-suite-001.json) | 500 | 34 | 5 | 461 |
| [2](lexique-suite-002.json) | 500 | 0 | 0 | 500 |
| [3](lexique-suite-003.json) | 66 | 0 | 0 | 66 |
| Total | 1 066 | 34 | 5 | 1 027 |

Aucune nouvelle fiche au statut « vérifié ». Les 39 interventions portent sur les formes et contextes cités dans le registre. Elles ne constituent pas une revue humaine indépendante ni une vérification exhaustive des transcriptions et de toutes les occurrences.

## Sources et rapprochements

- Les candidats LSJ proviennent de l’audit 47005684228. Il reste dans le périmètre initial 744 candidats uniques, 49 rapprochements multiples et 273 fiches sans candidat. Le statut du rapprochement indique la forme du résultat et ne préjuge pas de la valeur de l’identification. [Audit LSJ](https://github.com/Joel237-code/bible-strong/actions/runs/47005684228)
- Les trois registres identifient les lemmes TBESG et contiennent, pour 850 fiches, jusqu’à trois pistes dans l’édition numérisée de la Septante de Rahlfs par Eliran Wong, avec forme, morphologie et index de mot. Le rapprochement ignore les diacritiques et privilégie l’accentuation identique. Un identifiant de lexique figure dans les pistes où il est disponible. La concordance Segond active ne contient aucun des 1 066 identifiants. [Édition et données morphologiques](https://github.com/eliranwong/LXX-Rahlfs-1935/tree/a1b5ff1c739f93cdd18dbab4c9e3fc6b1043141c)

## Révision effectuée

Pour les fiches traitées, le registre associe la forme retenue, l’ancienne et la nouvelle rédaction, les références et le statut. Les gloses et définitions ont été rédigées en français après lecture de l’attestation citée. Les usages lexicaux ont été distingués de leur portée dans le passage. Les transcriptions TBESG ont été conservées.

G6368 désigne une pièce du métier des tisserands dans la comparaison de 2 Règnes 21.19. La construction nominale et le renvoi du LSJ permettent de distinguer cet emploi de l’adverbe homographe. G6666 désigne le lieu de Bézek dans Juges 1.4. La glose « éclair » a cédé la place au nom de lieu. En G6645, le rapprochement des adjectifs d’Ézéchiel 3.5 conduit à une glose sur l’intelligibilité de la parole.

G6517, G6633, G6668, G6707 et G6717 exposent un référent, une traduction ou une identification encore discutés. Les distinctions touchant l’interprétation du rite, de la prophétie ou de la plainte sont formulées en fonction du passage.

## Intégration

La comparaison avec le commit de départ porte sur toutes les variantes françaises. Le delta attendu comprend exactement les 39 variantes révisées. Les 500 fiches du premier lot LSJ sont préservées. Les caches passent à `logos-shell-fr-v48` et `logos-data-fr-v35`. L’inventaire structurel compte 18 224 variantes, 448 ressources hors ligne et 1 027 définitions encore identiques à leur résumé. La lacune source de lemme déjà documentée subsiste en G2199H.

Chromium a affiché G6368, G6517 et G6305, puis les a rouvertes après le téléchargement des 448 ressources et la coupure du réseau. Les contrôles JavaScript et de diff ont réussi.

## Reprise à partir de `23c9f25`

Les trois registres existants ont servi de file de révision. Le périmètre et les rapprochements déjà consignés ont été conservés. Les lignes ci-dessous comptent uniquement les interventions postérieures à ce commit.

| Lot | À reprendre au départ | Corrigé | Ambigu | Reste à vérifier |
| --- | ---: | ---: | ---: | ---: |
| 1 | 461 | 324 | 9 | 128 |
| 2 | 500 | 182 | 0 | 318 |
| 3 | 66 | 51 | 1 | 14 |
| Total | 1 027 | 557 | 10 | 460 |

Les 518 rédactions fondées sur les articles LSJ citent l’article retenu et, lorsqu’il a permis d’établir le sens, son renvoi. Les 49 rédactions fondées sur Rahlfs identifient la forme et le passage relus, le numéro du lexique complémentaire et, quand il est pertinent, le rapprochement LSJ. Les 567 lignes modifiées documentent chacune l’ancienne et la nouvelle valeur, le lemme et la transcription TBESG et la raison du choix. Les sources conservent leurs licences telles qu’indiquées dans [SOURCES.md](../docs/SOURCES.md).

En G9118, le LSJ donne une nuit sans lune. En G8900, le contexte de Lévitique 1.16 donne le jabot de l’oiseau. En G9811, Rahlfs atteste ὦμον, « épaule », en Genèse 21.14. Son accentuation et sa construction appuient l’identification nominale dans ce passage. La fiche de ὠμός, « cru », reste ambiguë. Les fiches G7185, G7587, G7785, G7804, G8047, G8191, G8250, G8501, G8519 et G9811 signalent les identifications ou emplois encore incertains.

Le statut « corrigé » porte sur la rédaction et la preuve citée. Une occurrence donnée en exemple ne valide pas toutes les autres. Pour les fiches traitées à partir du LSJ, les références bibliques citées par le lexique demeurent distinctes des contextes grecs directement recoupés. Les données sources, l’alignement Segond, les transcriptions TBESG et les corrections antérieures ont été préservés. Aucune entrée n’est ajoutée au statut « vérifié ». Une validation complète demanderait le contrôle de chaque occurrence pertinente, de la transcription et des variantes, ainsi qu’une revue indépendante.

Les caches sont passés à `logos-shell-fr-v49` et `logos-data-fr-v36`. Le contrôle du delta confirme 567 changements dans les variantes françaises et 25 fichiers préchargés concernés. Les 448 chemins du manifeste sont valides.

Chromium a affiché G9118, G9811 et G6305, puis les a rouvertes après le téléchargement des 448 ressources et la coupure du réseau. Les contrôles JavaScript et de diff ont réussi.

## Reprise des 460 fiches à partir de `ce66d26`

Les trois registres existants ont servi de file de révision. Chaque ligne reprise consigne l’identification retenue ou le motif du blocage, les preuves consultées et, lorsque la définition change, les valeurs avant et après correction.

| Lot | Examinées | Corrigé | Ambigu avec rédaction | Bloqué |
| --- | ---: | ---: | ---: | ---: |
| 1 | 128 | 90 | 31 | 7 |
| 2 | 318 | 300 | 17 | 1 |
| 3 | 14 | 9 | 3 | 2 |
| Total | 460 | 399 | 51 | 10 |

Les 450 fiches réécrites comportent un sens bref en français et une définition développée. Les 51 fiches ambiguës explicitent une difficulté de référent, de graphie, d’identification ou de traduction. La distinction entre sens lexical et interprétation du passage est conservée. Le statut « corrigé » porte sur la rédaction et la preuve citée. Le statut « vérifié » n’a été attribué à aucune nouvelle fiche. Les transcriptions TBESG et toutes les corrections antérieures sont conservées. Les contextes cités sont ceux qui ont servi à la décision éditoriale.

Le LSJ, son réseau de renvois et la Septante de Rahlfs ont fourni les preuves principales. Lorsque la forme TBESG ne correspondait pas au texte de Rahlfs, la comparaison a porté sur les formes fléchies, les graphies voisines ou les éditions complémentaires. G7604 documente la variante ζιου en 3 Règnes 6.1c. G9833 cite l’apparat de Brooke et McLean pour la graphie du nom de Jéthro. G6780 distingue les attestations du toponyme Dabir et l’emploi lié à l’espace intérieur du sanctuaire. [LSJ](https://github.com/PerseusDL/lexica/tree/1c34cdf756c63cf37db61bd366d733431dbd7aa0/CTS_XML_TEI/perseus/pdllex/grc/lsj) · [Rahlfs](https://github.com/eliranwong/LXX-Rahlfs-1935/tree/a1b5ff1c739f93cdd18dbab4c9e3fc6b1043141c) · [Swete](https://github.com/eliranwong/LXX-Swete-1930/tree/26bad3eb42bba98471d154c954e36a6f30a0279d)

Les dix fiches bloquées conservent leur texte actif. Les pistes écartées et les preuves encore nécessaires figurent dans les registres. Il reste sept cas dans le lot 1 (G6565, G6996, G7192, G8217, G8261, G8262, G8396), un dans le lot 2 (G9066) et deux dans le lot 3 (G9825, G9832).

La comparaison avec le commit de départ confirme exactement 450 variantes modifiées dans 34 fichiers français préchargés. Les 448 chemins du manifeste sont valides et 260 références d’article ont été contrôlées dans le XML du LSJ. Les caches passent à `logos-shell-fr-v50` et `logos-data-fr-v37`. Chromium a affiché en local G9635, G6780 et la fiche antérieure G6305, puis les a rouvertes après le téléchargement des 448 ressources et la coupure du réseau. Les contrôles de syntaxe JavaScript et de diff ont réussi.
