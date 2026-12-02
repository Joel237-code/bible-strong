# Rapport de contrôle du glossaire Strong

**Date :** 2 décembre 2026  
**Dépôt contrôlé :** `Joel237-code/bible-strong`  
**Révision de départ :** `5ddfd4de`

## Portée et résultat général

Les 184 fichiers français ont été parcourus : **18 224 variantes**. Toutes possédaient un champ de glose et un résumé ; aucun espace initial ou final n’a été trouvé dans les gloses, et aucune glose ne dépassait 60 caractères. En revanche, les 18 224 champs `summary_method` indiquaient une extraction automatique non révisée. Ces contrôles de structure ne démontrent donc pas que chaque sens français est philologiquement juste.

La révision antérieure mentionnait 17 corrections hébraïques, mais ces changements n’étaient pas présents dans la révision de départ et leur liste complète n’a pas pu être recoupée. Les entrées ci-dessous ont été comparées à leurs définitions source disponibles dans le dépôt et corrigées dans l’application. Ce rapport ne prétend pas à une validation spécialisée exhaustive des 18 224 variantes.

## Corrections appliquées

| Strong | Correction visible dans l’application |
| --- | --- |
| H8 | « misérable (concret) ; destruction (abstrait) » |
| H10, H12, H13 | « perdition ; destruction » |
| H79 | « lutter dans la poussière » |
| H100 | « jonc ; roseau » |
| H3601 | « fuseau » |
| H5110 | « hocher la tête ; vaciller ; errer » ; les sens de fuite, lamentation et raillerie restent dans la définition |
| H8105 | « lie de vin » ; définition française réparée |
| G3097 | « mage ; magicien » (la glose anglaise « sage » était un faux ami ici) |
| G4151, variante G | « esprit » ; variante H | « souffle » |
| G9799 | « faire du bruit ; résonner ; frapper à la porte » |
| G6095 | Nom propre « Arni » ; retrait du texte provisoire anglais |
| G6157 | « vénérable ; digne de respect » selon la définition développée |
| G6432 | « établissement d’une colonie » |

**Point à vérifier par un spécialiste :** la glose source courte de G6157 (« genitals ») contredit sa définition développée, qui décrit une personne vénérable ou digne de respect. Le résumé français suit cette définition développée ; le conflit avec la glose source reste explicitement signalé.

## Contrôle des liens Strong

Les corrections ciblées déjà présentes dans le dépôt ont été relues sur Proverbes 4:23, Jérémie 31:36, Zacharie 13:6, Job 5:5 et Job 6:17. Dans Exode 22:23, **« viennent » reste sans Strong** : la Segond reformule ici la proposition, et lier ce mot à H6817 (« crier ») lui attribuerait un sens qui ne lui correspond pas. « À moi » conserve H413 ; « cris » conserve H6818. Cette décision suit la demande de ne pas attribuer un Strong à un mot français ajouté ou reformulé par la traduction.

## Modifications de l’application

Les corrections ont été ajoutées aux fichiers de lexique français concernés. Le cache PWA a été renouvelé et les fragments corrigés sont préchargés après mise à jour ; le téléchargement hors ligne utilise la nouvelle version du cache.

## Limites restantes

- La qualité linguistique et théologique de chaque entrée n’a pas été validée individuellement par un spécialiste.
- Les liens bibliques ont été contrôlés sur les cas signalés, pas sur l’intégralité de la concordance.
- G4151 reste polysémique : « esprit », « souffle » et « vent » doivent être interprétés selon le verset ; la séparation des variantes ne constitue pas encore une sélection automatique du sens par contexte.
- Les autres traductions automatiques ou formulations suspectes repérées lors du balayage doivent encore être revues une par une.
