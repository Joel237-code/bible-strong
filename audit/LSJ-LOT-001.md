# Révision du premier lot de 500 candidats LSJ

Le lot correspond aux 500 premiers candidats uniques du rapprochement LSJ de l’audit GitHub Actions 47005684228, dans l’ordre numérique des identifiants Strong et des variantes, de G6305 à G7716. Le fichier `audit/review-batch-001.json` appartient à l’ancien tri des gloses et contient 471 lignes. L’archive du rapprochement fournit la liste utilisée ici. Son SHA-256 est `dd9f20d96586c9313dfd2502b86f0ce9aa5cb1dc5b988941b54fd03a814ea385`. [Exécution de l’audit](https://github.com/Joel237-code/bible-strong/actions/runs/47005684228) · [Archive d’inventaire](https://github.com/Joel237-code/bible-strong/actions/runs/47005684228/artifacts/15671404516)

| Résultat | Variantes |
| --- | ---: |
| Fiches déjà enrichies et conservées à l’identique | 61 |
| Fiches enrichies ou corrigées | 433 |
| Fiches annotées avec le statut ambigu | 6 |
| Nouvelles fiches au statut vérifié au sens du protocole complet | 0 |

Commit de départ `bb58c3728fa7c1ae4c4ce96aa1b0968f1539ba6c`. Production de l’audit au commit `710ea57e9996650b20b8e35256fda1bbd53fe790`. Le [registre par variante](lsj-lot-001-registre.json) contient les valeurs françaises avant et après correction, les lemmes et transcriptions TBESG, les identifiants et fichiers des articles LSJ, les renvois complémentaires consultés, les justifications et les statuts. Le contrôleur indiqué est Codex. Les passes ont été effectuées par le même assistant.

## Contrôles linguistiques, philologiques et théologiques

1. **Identification et alignement.** Rapprochement par numéro Strong et index de variante, puis comparaison du lemme et de la glose avec le lexique source TBESG. Aucun des 500 identifiants ne figure dans la concordance Segond active. Le registre contient des pistes grecques et les formes fléchies issues du corpus Rahlfs numérisé pour 390 fiches sur 439, dont trois correspondances au plus par fiche. La recherche ignore les diacritiques et les formes conservent leurs graphies d’origine. Les 49 autres fiches peuvent relever d’une autre graphie, d’une autre édition ou d’une attestation hors Septante. Les correspondances ne constituent pas une validation des segments français. [Corpus Rahlfs consulté](https://github.com/eliranwong/LXX-Rahlfs-1935/tree/a1b5ff1c739f93cdd18dbab4c9e3fc6b1043141c)
2. **Sens bref et français.** Révision des gloses, des résumés et des définitions à partir des 439 articles candidats et de leurs renvois lorsqu’ils étaient nécessaires. Les gloses restent limitées à 60 caractères. Pour ζιβύνη G7603, le renvoi à σιβύνη et les contextes d’Ésaïe 2.4 et de Jérémie 6.23 conduisent à « lance, pique ». En Jérémie 36.22 selon Rahlfs, ἀπετηγάνισεν G6501 avec ἐν πυρί conduit à « rôtir au feu ». Le sens des textes comiques cité par le LSJ est indiqué séparément. [LSJ à la révision de l’audit](https://github.com/PerseusDL/lexica/tree/1c34cdf756c63cf37db61bd366d733431dbd7aa0/CTS_XML_TEI/perseus/pdllex/grc/lsj)
3. **Approfondissement et transcription.** Distinction des sens selon la voix, la construction, le référent et le corpus. Les transcriptions TBESG ont été conservées et consignées pour permettre leur contrôle. Par exemple, le SBLGNT atteste διαπαρατριβαί G6856 au nominatif pluriel en 1 Timothée 6.5 et écrit δι’ ὅλου en deux mots en Jean 19.23 pour la locution relevée sous G6935. Les analyses morphologiques issues des corpus ont valeur de piste pour les occurrences qui n’ont pas fait l’objet d’une lecture en contexte. [MorphGNT SBLGNT](https://github.com/morphgnt/sblgnt/tree/aaed91e57c8e4a8dc9a2383e129ca5e75fe6393d)
4. **Revue critique.** Les termes d’offrande, d’expiation et de rançon décrivent les usages attestés. Les fiches laissent au passage le soin d’établir la fonction du rite ou la portée doctrinale. Le titre de commandant en Josué et le titre d’autorité G7592 illustrent la distinction entre identification du personnage et définition du titre. G7592 signale que le lemme cité par le LSJ n’apparaît pas dans la leçon de Rahlfs à Ésaïe 9.5. Le statut « corrigé » porte sur la rédaction lexicale. La revue de chaque occurrence, de la transcription et des variantes textuelles ainsi que la revue humaine indépendante restent ouvertes.

## Ambiguïtés maintenues dans les fiches

| Strong | Point à résoudre |
| --- | --- |
| G6599 | TBESG donne un datif singulier. Le LSJ donne le nominatif et un sens d’obstination. L’occurrence exacte reste à établir. |
| G6669 | Le LSJ donne des plantes sous cette graphie. TBESG indique une pierre. Le référent biblique reste à établir. |
| G6688 | Rahlfs confirme la présence de βούβαλον dans une liste d’animaux en Deutéronome 14.5. L’identification zoologique reste incertaine. |
| G6812 | Le sens de l’inscription citée par le LSJ diverge de la glose TBESG. Il faut établir le passage visé. |
| G7581 | Lévitique 21.20 atteste l’adjectif. L’affection précise que désigne le mot reste incertaine. |
| G7624 | Rahlfs donne ηδω en Job 36.30, annoté comme nom. Le LSJ renvoie à un verbe et la glose TBESG reste sans appui dans les éléments réunis. |

## Intégration et tests

Les 439 variantes sont enregistrées dans les 15 fichiers français G63 à G77. L’affichage identifie la source des définitions éditoriales et signale les sens à confirmer. Les données sources, le texte Segond et les alignements du dépôt sont conservés. Les versions du service worker sont `logos-shell-fr-v47` et `logos-data-fr-v34`. Les fichiers français modifiés figurent parmi les ressources préchargées. Le téléchargement complet de l’application conserve le mécanisme de cache existant.

L’inventaire a parcouru 18 224 variantes et 448 ressources hors ligne. Il a relevé 1 066 égalités entre définition et résumé, contre 1 505 au commit de départ, et la lacune de lemme déjà documentée pour G2199H. Tous les chemins du manifeste existent. Les contrôles JavaScript et `git diff --check` ont réussi. Chromium a affiché G7603, G6669 et G6305 en ligne. Les 448 ressources ont ensuite été téléchargées et les trois fiches ont été rouvertes après rechargement hors ligne, sans exception JavaScript.

## Sources et licences

Les textes français de ce lot sont des adaptations éditoriales de STEPBible TBESG (CC BY 4.0) et du *Greek–English Lexicon* de Liddell, Scott et Jones, édition 1940, dans la version numérique Perseus (CC BY-SA 4.0). Le registre attribue les extraits au LSJ et donne la révision exacte. Le corpus numérisé d’Eliran Wong a servi au repérage de formes et de références. Il est distribué sous CC BY-NC-SA 4.0 et son texte intégral ne fait pas partie du dépôt. [Sources du projet](../docs/SOURCES.md)
