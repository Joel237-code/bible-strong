# Revue des fiches prioritaires et contrôle global

Base de travail et dernier commit distant avant la reprise : `c7290d85daad5378ad5093a6333f51a0f08f6575` sur `main`.

## Résultats

| Contrôle | Résultat |
| --- | ---: |
| Variantes contrôlées automatiquement | 18 224 |
| Définitions françaises révisées | 207 |
| Sens brefs modifiés | 196 |
| Résumés modifiés | 198 |
| Translittérations corrigées | 32 |
| Variantes distinctes modifiées dans le lexique | 239 |
| Versets dont les associations Strong ont été corrigées | 5 |
| Associations segment–Strong retirées / ajoutées | 8 / 10 |
| Variantes déclarées intégralement vérifiées | 0 |

Les corrections françaises sont des rédactions éditoriales fondées sur les preuves consignées. La comparaison automatique des champs, des translittérations et des index a couvert l’ensemble de la base. La lecture contextuelle a couvert les dix fiches bloquées, les 72 ambiguïtés grecques des quatre registres, 83 entrées hébraïques 20 variantes sensibles et 48 anomalies rédactionnelles grecques supplémentaires et deux ambiguïtés grecques historiques hors registre. Une revue individuelle des 18 224 entrées et de chaque occurrence reste ouverte.

### Dix fiches initialement bloquées

| Fiche | Décision | Preuve principale |
| --- | --- | --- |
| G6565 | Corrigé | La forme figure dans les indications sur les dépôts de 1 Chroniques 26.15 et 26.17. Swete donne ἐσεφείν. |
| G6996, G9066 | Ambigu | L’ABP donne les deux formes dans Jérémie 48.34. L’expression peut être descriptive ou toponymique. Swete donne une lecture différente en Jérémie 31.34. |
| G7192 | Bloqué | Le BDB et les lectures de 1 Règnes 21.3 et 4 Règnes 6.8 éclairent l’expression. L’apparat Brooke–McLean signale des graphies voisines. Un témoin donnant εμμωνείμ reste à établir. |
| G8217 | Ambigu | Μαασφάρ est attesté comme nom dans la liste de Néhémie 7.7. Le rattachement de la fiche TBESG à ce passage reste probable. |
| G8261 | Corrigé | La pièce d’étoffe est attestée en 2 Rois 8.15. Swete donne χαββά. |
| G8262 | Corrigé | L’ABP donne μαχήλ et Swete μαχείρ dans le passage sur la nourriture de la maison de Hiram. |
| G8396 | Corrigé | L’infinitif νικοποιείν se lit en Esdras 3.8 de l’ABP. Le lexique byzantin signale la variante transmise par Georges le Syncelle et la rattache à Esdras B. |
| G9825 | Corrigé | Une lecture de Néhémie 7.24 dénombre la famille d’Asen. Le texte massorétique et Swete omettent cette mention. |
| G9832 | Corrigé | Le toponyme est attesté en Josué 15.46. Swete lit Γέμνα et le BDB propose un rapprochement avec Yabné ou Yabnéel. |

Sources complémentaires pour ces décisions et leur numérotation. [Interlinéaire ABP](https://biblehub.com/interlinear/apostolic/) · [Index Bruhman](https://bruhman.bible/btb/lexicon/lemma/G6565) · [Swete](https://github.com/nathans/lxx-swete/tree/26bad3eb42bba98471d154c954e36a6f30a0279d/data) · [Lexikon zur byzantinischen Gräzität](https://austriaca.at/0xc1aa5576_0x00075936.pdf#page=1) · [Brooke–McLean](https://tmcdaniel.palmerseminary.edu/Brooke%26McLean/LXX_Brooke%26McLean_2-1.pdf#page=89) · [BDB H2996](https://biblehub.com/bdb/2996.htm) · [BDB H492](https://biblehub.com/hebrew/492.htm)

### Ambiguïtés existantes et preuves

Au départ, les trois lots de suite recensaient respectivement 45, 17 et 4 ambiguïtés. Les 6 du premier lot LSJ portent le total à 72. Sur ces 72, 28 ont été résolues dans le sens ou le contexte lexical examiné. Il reste 44 ambiguïtés antérieures, auxquelles s’ajoutent 3 fiches auparavant bloquées. Les quatre registres comptent donc 47 ambiguïtés grecques et une fiche bloquée. [Premier lot](lsj-lot-001-registre.json) · [Lot 1](lexique-suite-001.json) · [Lot 2](lexique-suite-002.json) · [Lot 3](lexique-suite-003.json)

Les 23 dossiers hébraïques comprennent les 16 fiches signalées dans l’overlay de départ et 7 dossiers signalés dans des rapports précédents. Huit dossiers reçoivent le statut « corrigé » et quinze gardent une ambiguïté explicitée. Au sein des 16 fiches actives de départ, trois passent au statut « corrigé ». Deux fiches historiquement signalées retrouvent un avertissement visible. [Registre hébraïque et références au BDB et au texte massorétique](mission-hebreu.json)

Le contrôle des termes sensibles a ciblé notamment le mot « sauver », l’Hadès, le péché, la repentance et les emplois d’« esprit », « souffle » et « vent ». Les formulations françaises « pour enregistrer » et « le sous-marin » ont été corrigées. Les notices différencient les contextes de délivrance, de guérison et de salut, ainsi que l’Hadès et l’étang de feu dans le récit de l’Apocalypse. [Passe et preuves théologiques](MISSION-THEOLOGIE.md)

## Contrôles techniques et reprise

L’inventaire structurel dénombre 18 224 variantes et 448 ressources hors ligne. Il reste une définition identique à son résumé (G7192) et un lemme absent de la source TBESG (G2199H). Le manifeste existant contient tous les fichiers modifiés. Le cache d’application passe à `logos-shell-fr-v54` et le cache de données à `logos-data-fr-v41`. Chromium a vérifié la recherche par référence et Strong, l’affichage du sens et des sources, la fermeture du glossaire, les notes, les catégories, le surlignage, l’import et l’export, puis la réouverture du passage et des fiches hors ligne à 1280 × 900 et 390 × 844.

Le travail de reprise doit conserver G7192 en attente d’un témoin, traiter les ambiguïtés identifiées dans les registres et reprendre les alignements par livre en commençant par les segments du Nouveau Testament balisés sur ponctuation. La revue française et théologique individuelle des variantes hors du périmètre ciblé reste ouverte. Parmi les indicateurs du tri français figurent les gloses mêlant français et anglais et les entrées hébraïques comportant des marqueurs de formatage. Les 13 816 divergences du rapprochement MorphGNT restent des pistes à examiner par occurrence. [Alignements](MISSION-ALIGNEMENTS.md) · [Translittérations](MISSION-TRANSLITTERATIONS.md) · [Règles de validation](../THEOLOGICAL_RULES.md)

La passe des sens brefs a aussi corrigé les 60 gloses hébraïques contenant un calque de l’anglais « properly ». Huit de ces fiches portent une nouvelle réserve documentée. Le total est de 23 ambiguïtés dans les 83 dossiers hébraïques traités ici. [Passe des sens brefs](MISSION-SENS-BREFS.md) · [Registre du sous-lot](mission-hebreu-sens-brefs.json)

Après le premier commit `8ccadb0`, une nouvelle passe a réécrit cinq définitions qui répétaient leur sens bref sous une autre ponctuation, puis douze gloses grecques mêlant anglais et français. G7192 affiche désormais un avertissement dans l’application. Les décomptes de ce rapport incluent ces révisions. [Passe des définitions](MISSION-DEFINITIONS.md) · [Registre des cinq répétitions](mission-definitions-breves.json) · [Registre des douze gloses grecques](mission-grec-sens-brefs.json)

Après `c0868ee`, 31 autres définitions très courtes ont été relues à partir de leurs contextes grecs et réécrites. Cinq présentent une incertitude sur le référent ou le sens, ce qui porte à 52 le nombre d’ambiguïtés grecques documentées dans l’ensemble des dossiers repris. [Registre du dernier sous-lot](mission-definitions-tres-courtes.json)

Deux ambiguïtés grecques signalées hors des quatre registres ont été résolues. Le contexte de 1 Règnes 20.7 confirme que l’anglais « fine » signifie « très bien » en G6109. En G6157, les deux articles du LSJ et la forme neutre plurielle d’Ézéchiel 23.20 permettent de distinguer le substantif anatomique et l’adjectif. [Registre historique](mission-ambiguities-historiques.json)
