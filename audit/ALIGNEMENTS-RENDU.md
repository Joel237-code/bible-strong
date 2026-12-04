# Alignements Strong et affichage de la Segond

Base de départ `e16f0ae`. L’audit y relevait 27 différences d’association entre les données stockées et les liens affichés. L’application ajustait 14 versets après le chargement. En 1 Thessaloniciens 2.6, les données étaient déjà corrigées et cette règle était sans effet. Les 13 autres versets ont été recoupés et les corrections ont été inscrites dans les données bibliques. L’application affiche désormais directement les mêmes données que celles employées pour la concordance et les rendus français.

## Revue des règles historiques

| Référence | Correction dans les données | Source et justification |
| --- | --- | --- |
| 2 Chroniques 7.8 | H1419 et H3966 sur « grande ». H935 reste sur « environs » | גָּדוֹל מְאֹד qualifie la multitude. מִלְבוֹא חֲמָת désigne la provenance, rendue « depuis les environs de Hamath ». La règle historique associait à tort le verbe בוא de ce dernier groupe à « venue ». |
| Jérémie 10.22 | H2009 sur « Voici », H6963 avec H8052 sur « rumeur », H935 sur « se fait entendre », H776 avec H6828 sur « du septentrion » | בָאָה est au féminin et se rapporte à שְׁמוּעָה. Le groupe מֵאֶרֶץ צָפוֹן indique la provenance du tumulte. « vient » appartient à la reformulation de la Segond. |
| Ésaïe 41.10 | H589 sur les deux « je », H5826 sur « viens à ton secours », H637 sur deux segments vides | אֲנִי est le sujet. Le verbe עזר correspond au secours. Les deux occurrences de אַף, particule d’insistance, demeurent implicites en français. |
| Ésaïe 41.14 | H589 sur « Je » et H5826 sur « viens à ton secours » | אֲנִי עֲזַרְתִּיךְ fournit le sujet et le verbe de la proposition. |
| Ecclésiaste 2.24 | H7200 sur « faire jouir » et « vu », H3588 sur « que », H1571 sur « aussi », H1931 avec H2090 sur « cela » | וְהֶרְאָה (« faire voir ») et רָאִיתִי (« j’ai vu ») ont le même lemme. Dans גַּם זֹה רָאִיתִי … כִּי … הִיא, la Segond reprend la chose constatée par un seul « cela ». |
| Juges 16.5, 16.6 et 16.15 | H4100 sur « d’où » | בַּמֶּה est l’interrogatif du groupe sur la force de Samson. Le verbe français « vient » explicite la question. |
| Ecclésiaste 7.10 | H4100 sur « D’où » et H1961 sur « vient » | מֶה הָיָה commence la question rendue « D’où vient que… ». |
| Genèse 42.14 | H413 sur « vous » dans « je viens de vous le dire ». La seconde occurrence de H559 passe sur un segment vide | אֲלֵכֶם désigne les destinataires. Le participe לֵאמֹר introduit les paroles et reste implicite dans la Segond. |
| Zacharie 13.6 | H996 sur « aux » dans « aux mains ». H3027 reste sur « mains » | Le groupe בֵּין יָדֶיךָ situe les blessures, littéralement « entre tes mains ». |
| Romains 2.29 | G1537 sur « des » dans « des hommes ». Le second G1537 reste sur « de » dans « de Dieu » | ἐξ ἀνθρώπων et ἐκ τοῦ θεοῦ emploient deux formes de la même préposition. |
| Galates 6.1 | G4301 sur « vient à être surpris ». Le premier G2532 passe sur un segment vide | Dans ἐὰν καὶ προλημφθῇ, la nuance du premier καί est implicite. Le second καί demeure rendu par « aussi » à la fin du verset. |
| 1 Thessaloniciens 2.6 | Données contrôlées et conservées | G1537 et G575 sont déjà séparés dans « des hommes » et « des autres », conformément à ἐξ ἀνθρώπων et ἀπ’ ἄλλων. |

Les formes hébraïques ont été contrôlées dans le Westminster Leningrad Codex avec balisage morphologique d’Open Scriptures. Les formes grecques ont été contrôlées dans MorphGNT/SBLGNT. [Open Scriptures Hebrew Bible, révision db6c5c9](https://github.com/openscriptures/morphhb/tree/db6c5c9b46b8f39346f10915ddb1a70dcd429901/wlc) · [MorphGNT/SBLGNT, révision aaed91e](https://github.com/morphgnt/sblgnt/tree/aaed91e57c8e4a8dc9a2383e129ca5e75fe6393d)

## Particule γε

En Actes 17.27 le premier γε appartient à εἰ ἄρα γε. G1065 passe de « efforçassent » à un segment vide, à côté du lien G1487. La nuance de la particule est implicite dans la tournure française de la recherche. La seconde combinaison καί γε reste associée à G2534 sur « bien qu’ ». En 2 Corinthiens 5.3, Éphésiens 3.2 et 4.21 et Colossiens 1.23 le numéro composite G1489 couvre « si du moins », rendu complet de εἴ γε. [MorphGNT/SBLGNT](https://github.com/morphgnt/sblgnt/tree/aaed91e57c8e4a8dc9a2383e129ca5e75fe6393d)

## Contrôles

Le comparatif des données contre `e16f0ae` confirme 18 versets modifiés, 33 associations segment–Strong retirées et 34 ajoutées. Le texte Segond est rigoureusement identique dans tous les cas. La concordance gagne la paire Zacharie 13.6–H996 et le fichier de rendus change pour 17 identifiants. Le rejeu du script a reproduit les empreintes des 13 livres changés, de la concordance et du fichier de rendus.

L’audit local a parcouru 31 170 versets et 422 865 associations. Les compteurs de stockage et de rendu concordent. Les paires verset–Strong concordent intégralement avec l’index, sans référence dupliquée. Les contrôles de syntaxe JavaScript et de diff ont réussi. L’audit automatique de la morphologie au niveau du verset aide à trier les occurrences, dont le contrôle contextuel individuel reste distinct.
