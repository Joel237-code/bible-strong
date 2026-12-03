# Audit automatisé du corpus

Première exécution à partir de `cbee162`. Le script utilise la bibliothèque standard de Python et écrit trois fichiers dans le répertoire de sortie. `synthese.json` contient les compteurs et les bornes des lots. `variantes.jsonl.gz` contient une ligne par fiche. `associations.csv.gz` localise chaque association par référence, indice de segment et identifiant Strong, avec sa présence dans les données brutes, dans l’interface ou dans les deux. Le workflow GitHub dépose ces fichiers dans l’artefact `corpus-audit`.

## Résultats de la première exécution après corrections

| Mesure | Nombre |
| --- | ---: |
| Variantes contrôlées automatiquement | 18 224 |
| Lots de 750, dont le dernier de 224 | 25 |
| Variantes au contenu français examiné et concordant avec une preuve active enregistrée | 1 915 |
| Variantes au delta français documenté et encore actif | 1 880 |
| Variantes intégralement vérifiées | 4 |
| Nouvelles révisions sémantiques de ce passage | 10 |
| Associations brutes contrôlées automatiquement | 422 864 |
| Associations effectives contrôlées automatiquement | 422 859 |
| Associations vérifiées contextuellement dans le registre intégral | 12 |
| Variantes signalées par le tri automatique | 2 017 |
| Statut ambigu / bloqué dans les données actives | 91 / 3 |

Le compteur sémantique reprend les rédactions enregistrées dont les champs français renseignés correspondent encore aux données actives, et les vérifications intégrales. Les 1 880 corrections sont les variantes avec une différence explicite entre les valeurs françaises avant et après. Les contrôles contextuels isolés des anciens rapports d’alignement restent accessibles dans ces rapports. Leur texte n’est pas assimilé à des preuves segmentaires dans le registre intégral.

## Comparaisons et difficulté

- L’identité de la variante, le lemme et la translittération sont comparés au TBESG ou au dictionnaire Strong d’Open Scriptures. Les 36 écarts de translittération retrouvés ont une correction déjà documentée. Le script contrôle aussi les empreintes des entrées sources et retrouve 1 237 références structurées d’articles dans le XML du LSJ.
- Le contrôle français vérifie les champs présents, les reprises à l’identique, la longueur de la glose, les traces possibles de calque et la concordance avec les rédactions conservées. Les résultats distinguent les fiches sans signalement, celles à trier et celles qui exigent un examen difficile. Un nom propre peut légitimement être identique en français et en anglais.
- Les 31 170 versets sont parcourus. Le contrôle porte sur l’intégrité du texte Segond, les identifiants liés et l’égalité des paires brutes avec la concordance. Les corrections appliquées au rendu sont reproduites par le script. Elles produisent 27 différences segmentaires entre stockage et affichage.
- Pour chaque association affichée, le script cherche un lemme grec compatible dans MorphGNT/SBLGNT ou un numéro Strong hébreu ou araméen compatible dans le texte massorétique annoté. Une présence dans le même verset ne vérifie ni le bon segment français ni le sens local. Le rapprochement à référence identique ne retrouve pas 20 668 liens et laisse 1 683 liens sans référence source appariée. La versification, les variantes d’édition, les homographes et les conventions de segmentation produisent des écarts. Aucun écart ne déclenche une correction automatique.
- Seul le registre intégral permet une clôture. Le script contrôle la définition par empreinte, le lemme, la translittération et les associations actives avant de compter une preuve. La revue philologique et théologique reste une étape distincte.

## Révision individuelle

Dix fiches de la file des gloses commençant par un article anglais ont été reprises avec le BDB et les formes bibliques annotées. Sept ont reçu le statut « corrigé ». H808, H829 et H1395 sont explicitement ambiguës. Ainsi, Ésaïe 16.7 permet deux interprétations de H808, « fondations » et « gâteaux de raisins ». Le texte et les lexiques éclairent ce choix sans le résoudre. Les listes de familles en Nombres 26 corroborent les gentilés collectifs de H1076, H1108 et H1284. [Registre du sous-lot](mission-calques-001.json)

Reprendre la file des **122 gloses** qui déclenchent encore le signal d’un début anglais, en commençant par H1425 dans le lot 15. Pour les associations, commencer par les divergences au rendu et les segments de ponctuation, puis recouper les références selon l’édition. G1065 reste à revoir en contexte. Les trois blocages déjà documentés restent dans la file de recherche.

## Reproduire

Les fichiers sources sont épinglés dans le workflow. L’exécution locale accepte les mêmes fichiers et dépôts déjà téléchargés.

```sh
python3 scripts/audit_corpus.py \
  --tbesg /chemin/tbesg.tsv --hebrew /chemin/StrongHebrewG.xml \
  --morphgnt /chemin/sblgnt --wlc /chemin/morphhb/wlc \
  --lsj /chemin/perseus/CTS_XML_TEI/perseus/pdllex/grc/lsj \
  --batch-size 750 --output /tmp/bible-strong-audit
```

[Workflow et versions sources](../.github/workflows/lexicon-audit.yml) · [Synthèse complète](corpus-synthese.json) · [Vérifications intégrales](verification-integrale.json)
