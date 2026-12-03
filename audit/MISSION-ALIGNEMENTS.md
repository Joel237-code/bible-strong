## Passe des alignements

Le contrôle structurel de la base publiée à `c7290d8` a couvert 66 livres, 31 170 versets, 417 662 segments balisés et 422 861 associations de segments à un numéro Strong. Les 14 035 identifiants utilisés ont une clé lexicale. La concaténation des segments reproduit le texte de chaque verset. La concordance brute contient exactement les mêmes paires verset–Strong, sans doublons de référence sous un même identifiant. Le lexique de départ totalise 18 224 variantes.

Le relevé distingue 8 418 segments balisés sans texte, 2 069 segments balisés contenant uniquement de la ponctuation (dont 443 dans le Nouveau Testament) et 5 009 segments multiliens. Ces ensembles demandent une vérification par occurrence. Un signe de ponctuation peut traduire la fonction d’un mot de liaison, et un segment vide peut représenter un mot grec ou hébreu laissé implicite dans la traduction. Supprimer ces annotations en bloc fausserait la concordance.

Un rapprochement par référence et par lemme de MorphGNT/SBLGNT couvre 7 927 versets et 132 420 liens grecs. Pour 118 604 liens, un lemme du verset est compatible avec l’identifiant Strong. Pour les 13 816 autres, le rapprochement exact après normalisation échoue. Le tri est indicatif, notamment pour les homographes, les formes irrégulières, les graphies alternatives, la versification et les différences d’édition. Un lemme présent dans un verset ne prouve pas l’alignement du segment français. Les 2 555 formes dont le lemme MorphGNT ne correspond à aucun lemme exact de la base contribuent aussi à cet écart. [MorphGNT/SBLGNT, révision aaed91e](https://github.com/morphgnt/sblgnt/tree/aaed91e57c8e4a8dc9a2383e129ca5e75fe6393d)

### Corrections ayant une source directe

| Référence | Association actuelle | Correction intégrée | Justification |
| --- | --- | --- | --- |
| Matthieu 16.13 | « à » → G846 | « ses » → G846 | L’article et le substantif sont au pluriel accusatif dans τοὺς μαθητὰς αὐτοῦ. Le génitif αὐτοῦ correspond au possessif « ses ». |
| Matthieu 16.13 | « : » → G3004, « dit-on » sans lien et G444 vide | « dit » → G3004, « on » → G444 | Dans l’interrogation, λέγουσιν se rend par « dit » et son sujet οἱ ἄνθρωποι par « on ». Le λέγων introduisant la parole reste implicite et peut conserver G3004 sur un segment vide après les disciples. |
| Matthieu 18.33 | virgule → G2532, « j’ » → G1473 | « j’ » → G2532 et G1473, virgule non cliquable | La crase κἀγώ combine καί et ἐγώ. Son « aussi » idiomatique est implicite dans le second membre français. Le premier « aussi » correspond au καί distinct du premier membre. |
| Matthieu 21.24 | seconde virgule → G2504 | « je » suivant cette virgule → G2504 | La seconde crase κἀγώ est le sujet de ἐρῶ. Le premier « aussi », qui rend la première crase, conserve son G2504. |
| Marc 4.10 | virgule et « ceux » → G846, deux l’ non balisés | « ceux » → G3588, les deux l’ → G846, virgule non cliquable | οἱ, article substantivant, correspond à « ceux ». Les deux αὐτόν correspondent à « l’ » dans « l’entouraient » et « l’interrogèrent ». |
| 1 Thessaloniciens 2.6 | « vient » → G1537 dans les données, puis « des autres » → G1537 au rendu | « des hommes » → G1537 et « des autres » → G575 | La première préposition est ἐξ devant ἀνθρώπων. La seconde est ἀπ’ devant ἄλλων. Les deux « des » sont désormais des segments distincts. |

Les graphies et lemmes ont été contrôlés dans les fichiers Matthieu, Marc et 1 Thessaloniciens du même corpus. Marc 5.40 a été laissé en attente de vérification de l’édition de référence de la Segond, car G345 peut représenter le participe ἀνακείμενον d’une lecture plus longue que le SBLGNT. Jean 1.26 a été laissé en attente pour la même raison, car les mots de la fin de phrase française comportant « vient après moi » figurent dans certaines éditions grecques. Marc 5.40 et Jean 1.26 montrent pourquoi l’écart automatique ne peut déclencher de correction.

### Corrections historiques au rendu

`docs/app.js` applique encore des ajustements propres à 14 versets après le chargement des données. La concordance et les statistiques de rendus lisent les fichiers bruts. La structure brute est cohérente, mais les ajustements appliqués par l’interface échappent à ces index. Toute migration vers les données doit reproduire les corrections historiques, préserver le texte des versets et recalculer la concordance et les fréquences. Cette anomalie est distincte du relevé de nouveaux candidats.

### Point de reprise

Traiter les candidats par livre en commençant par les 443 segments du Nouveau Testament balisés sur ponctuation. Contrôler les cas de versification et les lectures caractéristiques de la Segond avant toute suppression de lien. Pour l’Ancien Testament, confronter les formes aux données massorétiques et au balisage morphologique, avec les correspondances de versification nécessaires.

### Résultats après intégration

Cinq versets ont été corrigés dans les données bibliques. Le delta comprend huit associations segment–Strong retirées et dix ajoutées (dont le report de G3004 sur un segment vide pour le participe introduisant le discours en Matthieu 16.13). Le texte Segond est rigoureusement identique avant et après correction. La concordance gagne la paire Marc 4.10–G3588. Sept identifiants voient leurs rendus recalculés (G444, G846, G1537, G2504, G2532, G3004 et G3588). Au second passage, les cinq fichiers JSON ont les mêmes empreintes SHA-256. Le contrôle structurel exhaustif du delta maintient l’égalité entre la concordance et les paires verset–Strong, pour 422 863 liens et 417 663 segments balisés dans le texte brut corrigé.
