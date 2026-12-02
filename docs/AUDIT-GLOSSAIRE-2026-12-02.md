# Rapport de contrôle du glossaire Strong

**Date :** 2 décembre 2026  
**Dépôt contrôlé :** `Joel237-code/bible-strong`  
**Révision de départ :** `5ddfd4de`

## Portée et résultat général

Les 184 fichiers français ont été parcourus : **18 224 variantes**. Toutes possédaient une glose, une définition et un résumé français. Le premier relevé automatique comptait 18 092 résumés extraits des gloses, 100 résumés éditoriaux assistés par IA d’après les définitions anglaises et 32 résumés éditoriaux comparés à la source anglaise; aucun n’a été validé par un comité scientifique. Depuis ce relevé, les corrections décrites plus bas ont ajouté des résumés éditoriaux ciblés. Ces contrôles ne démontrent pas que chaque sens français est philologiquement juste.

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


## Passe complémentaire — traductions françaises à faux sens

Un balayage complémentaire des définitions et gloses a fait ressortir les erreurs suivantes, comparées au lexique anglais source. Elles ont été corrigées dans cette révision :

| Strong | Erreur repérée | Correction |
| --- | --- | --- |
| G1247, G1248 | fragments automatiques incohérents (« pour ministre », « C'est pas vrai ») | définitions françaises concises de service / ministère |
| G1844 | insertion de « Bonjour » à la place d’une abréviation grammaticale | définition française contrôlée : faire prêter serment / adjurer |
| G2147 | résidu anglais « meet » dans la glose | « rencontrer » |
| G2218 | faux sens « empiècement/échelles » | « joug ; balance » |
| G2303 | faux sens « C'est un problème de taille » | définition de soufre / soufre brûlant |
| G2306 | répétition impropre dans la définition de « sulfureux » | définition française reformulée |
| G2369 | « censeur » pour l’anglais *censer* | « encensoir ; autel de l’encens »; nuance d’Hébreux 9:4 conservée |
| G2418 | « au ministre » pour un verbe de service rituel | accomplir des rites / servir dans un ministère sacerdotal |
| G3000, G3008 | « au ministre » pour deux verbes distincts | servir / rendre un culte (G3000); servir / exercer un ministère (G3008) |
| G3013 | « échelle » pour l’écaille de poisson | « écaille » |
| G3031 | « censeur » pour un encensoir | « encensoir » |
| H6425 | « un solde » | « balance ; poids » |
| H7130 | « correctement » | « intérieur ; milieu ; entrailles » |
| H7193 | « échelle » pour l’écaille de poisson | « écaille ; cuirasse » |
| H7827 | « échelle » dans une entrée d’ingrédient aromatique | « coquille aromatique ; onycha » |

Ces entrées ont été comparées à leur source lexicale et réécrites brièvement pour éviter de conserver des paragraphes déformés par la traduction automatique. Les définitions anglaises sources restent visibles à côté. Cette passe est un contrôle ciblé; elle n’équivaut pas à une révision exhaustive de toutes les définitions.


## Audit systématique des variantes grecques G1–G2800

La plage contient **2 902 variantes** correspondant à **2 799 identifiants Strong**. Les fichiers sources et français ont été comparés : aucune entrée française ne manque et le nombre/l’ordre des variantes concorde. La vérification a confirmé et corrigé les faux sens suivants dans les gloses ou résumés :

- **G91** : « faire du tort ; léser »
- **G233** : « saler »
- **G242** : « bondir ; jaillir »
- **G313** : « engendrer de nouveau ; régénérer »
- **G328** : « ceindre ; se ceindre »
- **G388** : « crucifier de nouveau »
- **G393** : « se lever ; paraître »
- **G542** : « fixer les yeux sur ; regarder attentivement »
- **G554** : « ôter ; se dépouiller de »
- **G586** : « prélever ou verser la dîme »
- **G606** : « être mis de côté ; être réservé »
- **G700** : « plaire »
- **G718** : « fiancer ; promettre en mariage »
- **G1001** : « sonder ; prendre des mesures de profondeur »
- **G1018** : « arbitrer ; décider »
- **G1089** : « goûter ; faire goûter »
- **G1165** : « exposer publiquement ; déshonorer »
- **G1562** : « dévêtir ; dépouiller »
- **G1710** : « faire commerce de ; trafiquer de »
- **G1827** : « convaincre de faute ; confondre »
- **G1993** : « faire taire »
- **G2028** : « nommer ; appeler par un nom »
- **G2049** : « dévastater ; ravager »
- **G2220** : « faire lever ; faire fermenter »
- **G2323** : « servir ; soigner ; guérir »
- **G2334** : « observer ; éprouver »
- **G2373** : « être irrité ; être en colère »
- **G2416** : « piller un temple ; commettre un sacrilège »
- **G2508** : « émonder ; tailler »
- **G2524** : « faire descendre ; laisser descendre »
- **G2551** : « médire ; insulter ; maltraiter »
- **G2585** : « faire commerce de ; trafiquer de »
- **G2642** : « lapider »
- **G2647** : « détruire ; loger/séjourner »
- **G2683** : « couvrir de son ombre ; ombrager »
- **G2694** : « traîner ; entraîner »
- **G2715** : « exercer l’autorité sur ; dominer »
- **G2722** : « retenir ; tenir fermement »
- **G2743** : « marquer au fer »

Cette passe compare toutes les gloses de la plage à leur entrée source et applique les corrections de sens manifestes relevées par l’audit. Elle ne constitue pas une relecture humaine exhaustive de chaque définition détaillée ni de chaque emploi biblique.
