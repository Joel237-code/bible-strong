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
- **G2049** : « dévaster ; ravager »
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


## Audit systématique des variantes grecques G2801–G5624

Les fichiers français et les entrées sources ont été comparés sur **2 807 variantes grecques correspondant à 2 724 identifiants Strong** : aucun identifiant français manquant ou orphelin et l’ordre des variantes concorde. Treize entrées ont été corrigées dans l’application après comparaison au lemme et à la définition source :

| Strong | Correction appliquée |
| --- | --- |
| G2802 | Cauda (île au large de la Crète) |
| G2946 | lieu où l’on se roule ; bourbier |
| G2947 | rouler ; se rouler ou se débattre au sol |
| G3089 | délier/libérer ; défaire/détruire/annuler selon le contexte |
| G3158 | Matthat (variantes G et H) |
| G3160 | Mattatha |
| G3481 | Nathan |
| G3670 | reconnaître/confesser, et autres emplois selon le contexte |
| G3959 | Patara |
| G4481 | Rephan ; identification du nom signalée comme variable |
| G4527G | Sala ; la variante H « Shelah » reste distincte |
| G4613 | Simon (variantes lexicales) |
| G5547 | Christ/Messie est défini comme titre « oint », pas comme simple partie du nom de Jésus |

Ces corrections réécrivent les définitions de ces entrées en français concis lorsque l’ancienne traduction était contaminée par des fragments sans rapport. Elles ne valident pas individuellement chaque emploi biblique cité par les longues définitions historiques.

## Contrôle structurel de transcriptions et réalignements ciblés

Le contrôle des livres d’Exode, Proverbes, Jérémie, Zacharie et Job a parcouru **4 773 versets et 110 719 tokens** : le texte visible de chaque verset correspond à la concaténation exacte de ses tokens. Les 372 tokens sans texte Strong attendu sont des éléments de traduction ou de ponctuation, pas des entrées de lexique manquantes.

Les liens à forte certitude suivants ont été corrigés : 2 Chroniques 7:8 (H1419 sur « grande », H935 sur « venue »); Jérémie 10:22 (H935 sur « vient », H776 rattaché à « du » dans « du septentrion »); Ésaïe 41:10 (retrait de H637 « aussi/en effet » de « viens » et « Je »); Ésaïe 41:14 (H589 « je » replacé sur « Je »); Ecclésiaste 2:24 (retrait de H1931 de « vient »); Juges 16:5, 6, 15 et Ecclésiaste 7:10 (H4100 « quoi/pourquoi » replacé sur « d’où »); Genèse 42:14 (H559 retiré de « viens », conservé sur « dit »); 1 Thessaloniciens 2:6 et Romains 2:29 (G1537 « de/du » replacé sur « des » devant « hommes »); Galates 6:1 (G2532 retiré de « vient »); Zacharie 13:6 (H996 ajouté à « aux » dans « aux mains »).

**Cas laissés ouverts faute de preuve suffisante :** Proverbes 4:23, H4929 reste sans mot français lié car la formulation Segond « les sources de la vie » est une paraphrase dont le mot précis correspondant n’est pas établi; Job 6:17, le lien entre H2527 et « feux » demeure à vérifier contre la source interlinéaire; Job 5:5, la correspondance de H6782 avec « hommes altérés » n’est pas assez sûre pour déplacer le Strong. Exode 22:23 conserve « viennent » sans Strong pour ne pas lui attribuer le sens « crier » de H6817.

## Portée réelle de la revue

L’audit structurel du lexique porte sur les 18 224 variantes et la comparaison détaillée des gloses françaises aux sources couvre les plages grecques G1–G5624. Les corrections ci-dessus sont les erreurs manifestes retenues par les audits et contrôles spécialisés. **Cela ne signifie pas que 18 224 variantes ont toutes reçu une validation théologique humaine intégrale** : une revue exhaustive de chaque définition et de chaque occurrence biblique reste à poursuivre, en particulier dans les définitions longues encore marquées par des résidus de traduction automatique.


**Implémentation des réalignements :** l’application applique ces corrections de Strong au rendu des tokens des versets concernés. Les fichiers de texte biblique source ne sont pas réécrits; le clic ouvre le Strong corrigé et le téléchargement hors ligne récupère le nouveau `app.js` via le cache renouvelé.

**Contrôle technique final :** le JavaScript de l’application passe l’analyse syntaxique; les 14 scénarios de réalignement implémentés ont été vérifiés sur des cas de contrôle isolés.


## Revue hébraïque H1–H8674 — premier lot

Quatre passes de comparaison source/français couvrent les plages H1–H2200 (2 200 variantes), H2201–H4400 (2 200), H4401–H6600 (2 200) et H6601–H8674 (2 074). Les relecteurs signalent pour chacune des plages l’absence d’identifiant/variante manquant et l’ordre concordant. Ces nombres par intervalle viennent des passes; **ils ne se réconcilient pas encore avec le total historique de 18 224 variantes** annoncé dans le relevé global. La génération et le rapprochement d’un inventaire unique restent nécessaires avant d’annoncer un total vérifié.

Corrections hébraïques appliquées dans les données de l’application : **H103, H162, H253 (définition), H431, H718, H905, H962, H1163, H1253, H1481, H1669, H1727, H1729, H1887, H1888, H1889, H2009 (définition), H2168, H2201, H2229, H2230, H2231, H3597, H3891 et H4281**. Les changements remplacent notamment « C’est pas vrai » par des interjections adéquates, corrigent des faux amis et réparent les calques « pin », « gousser », « semènes », « luge-hameçon » et « porte de pique-nique ».

### Erreurs détectées qui restent à corriger

- La plage H2201–H4400 contient 156 entrées où « correctement » traduit le marqueur étymologique anglais *properly* au lieu du sens lexical; 91 entrées de H4401–H6600 et 53 de H6601–H8674 présentent le même défaut. Ce sont des anomalies confirmées, pas des corrections déjà appliquées.
- D’autres faux sens manifestes ont été relevés dans H4401–H6600 et H6601–H8674, notamment H4548, H4730, H4806, H4941, H5081, H5222, H5429, H5512, H5551, H6237, H6471, H6666, H6942, H7626, H7721, H8240 et H8279. Leur application attend un lot de corrections cohérent.
- À examiner avant traduction définitive : H2212 (filtrer/extraire/clarifier), H2261 (nom de plante), H5303 (Nephilim/tyran), H5619, H5961, H6522, H6945 (interprétation discutée), H7692 (terme poétique débattu) et H7736.

La comparaison des champs et de l’ordre des variantes n’est pas une validation de chaque définition longue ni de chaque emploi biblique. La revue des occurrences concordancielles reste ciblée.


## Corrections hébraïques de résidus automatiques

Une passe sur les sources a repéré **300 gloses hébraïques** où l’adverbe lexicographique anglais *properly* a été rendu à tort par « correctement » : H2201–H4400 (156), H4401–H6600 (91) et H6601–H8674 (53). L’application remplace ces gloses/résumés par des sens français issus de la source, ou affiche « À vérifier » pour les **24** cas que les relecteurs ont jugés ambigus. Les 47 résumés français commençant par une accolade ont aussi été nettoyés ou signalés. D’autres faux amis manifestes (dont « un peg », « apiculture », « Péché » comme nom propre Sin, « une mer » pour la mesure séa, et « Levant » pour « montée ») sont corrigés ou harmonisés dans le même lot.

Les corrections révisables sont rassemblées dans `docs/data/french-audit-corrections.json` et appliquées par `app.js` au rendu du glossaire. Le lot comprend **377 identifiants Strong**; il ne réécrit pas les fichiers de langue source. Les sources anglaises restent affichées dans l’application. Le cache PWA a été renouvelé pour précharger les corrections. Les entrées marquées « À vérifier » restent des questions ouvertes, pas des traductions validées.

Les 26 candidats repérés par l’heuristique des mots composés ne sont pas tous des erreurs : noms propres et termes normaux ont été écartés. Les corrections de forme sûres incluent Chelkath-Tsurim (H2521), Chatsi-ham-Menachtite (H2680), « réticent » (H3986) et « bélier de siège » (H4239); H2261 (meadow-saffron) reste à vérifier botaniquement.

## Limites de la validation hébraïque

Les plages H1–H8674 ont été parcourues pour l’appariement structurel et les anomalies manifestes, mais les définitions longues et chaque occurrence biblique n’ont pas reçu une validation spécialiste indépendante. La quantité cumulée annoncée par les lots hébreux ne concorde pas encore avec le total historique de 18 224 variantes; le rapport ne traite donc pas ce total comme recompté. Les interprétations discutées (notamment H6945, H7496 et H7692) restent signalées au lieu d’être imposées.

## Achèvement de la révision rédactionnelle de l’overlay hébreu
224 dernières définitions réécrites en trois lots (56 H3804–H4349, 80 H4414–H5595, 88 H5608–H8548 et H6522), comparées aux gloses anglaises source. Total cumulé 375 définitions initialement répétitives traitées. Relecture du JSON distant : {"total":377,"repeat":0,"long":0,"uncertain":40}. Gloses étendues synchronisées ; cache renouvelé. Les 2 corrections partielles H5053/H6477 restent distinctes. Ce résultat concerne uniquement l’overlay de 377 identifiants, pas l’ensemble du lexique. Validation philologique indépendante, vérification de toutes les occurrences, inventaire intégral et test navigateur restent ouverts. Les définitions sont des adaptations éditoriales, non des traductions intégrales.
