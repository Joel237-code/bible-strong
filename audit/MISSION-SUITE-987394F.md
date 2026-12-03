# Suite de la révision lexicale et des alignements

Point de départ `987394f` sur `main`.

| Contrôle | Résultat du lot |
| --- | ---: |
| Variantes comparées avant et après | 18 224 |
| Définitions françaises révisées | 267 |
| Sens brefs modifiés | 264 |
| Résumés modifiés | 264 |
| Translittérations grecques corrigées | 5 |
| Variantes distinctes modifiées dans le lexique | 272 |
| Versets dont les associations Strong ont été corrigées | 26 |
| Associations segment–Strong retirées / ajoutées | 33 / 34 |
| Variantes déclarées intégralement vérifiées | 0 |

## Lexique

- Les 151 fiches hébraïques ou araméennes restantes avec une accolade initiale ont été relues à partir du BDB et des occurrences massorétiques citées. Trois gardent un statut « ambigu » (H427, H1585, H1868). H2110 avait été traitée dans le lot précédent. Le nombre de gloses effectives avec une accolade initiale est désormais de zéro. [Registre H2–H2192](mission-hebreu-accolades-001.json) · [Registre H4468–H8624](mission-hebreu-accolades-002.json)
- Les 92 définitions grecques restantes de quatre mots au plus sans statut au début de la passe ont reçu une rédaction. Le registre distingue 84 corrections et huit fiches dont une incertitude sur le sens, le référent ou l’attestation reste explicite. Les entrées G7819 et G9983 s’appuient sur le LSJ. Leur attestation biblique reste ouverte. [Registre](mission-definitions-francais-002.json)
- Neuf termes sensibles ont été revus, dont YHWH, Shéol, λόγος et θεός. Les définitions distinguent les sens, les contextes d’emploi et les traditions de lecture ou de traduction. La relation entre le nom écrit et la restitution « Yahvé » est précisée. Pour θεός, Jean 3.2 donne un exemple qui éclaire la présence et l’absence d’article. [Notes de la passe](MISSION-THEOLOGIE-002.md) · [Registre](mission-theologie-termes-sensibles.json)
- Quatorze variantes du Nouveau Testament ont été rédigées à partir des passages attestés ou des difficultés de la notice source. Les annotations TAGNT attribuent G2976G au Lazare de la parabole (Luc 16.20) et G2976H à Lazare de Béthanie (Jean 11.1). Les deux variantes relatives aux pères de Barnabé et de Lazare restent bloquées faute de passage probant. Les identifications de la fille d’Hérodias et de l’épouse de Caïphe gardent une réserve. [Registre](mission-variantes-nouveau-testament.json) · [STEPBible TAGNT](https://github.com/STEPBible/STEPBible-Data/tree/5de0a47f35f0fc13dfe1430d104e5db8a4285f9c/Translators%20Amalgamated%20OT%2BNT) · [Josèphe, Antiquités judaïques 18.136](https://greekdoc.com/DOCUMENTS/josephus/ant-18.html)
- Le rapprochement de G7192 avec H492 est désormais documenté dans la définition grâce au TFLSJ. Le témoin donnant εμμωνείμ reste inconnu. La fiche conserve le statut « bloqué ». [Registre du lot 1](lexique-suite-001.json) · [TFLSJ extra](https://github.com/STEPBible/STEPBible-Data/blob/5de0a47f35f0fc13dfe1430d104e5db8a4285f9c/Lexicons/TFLSJ%20extra%20-%20Translators%20Formatted%20full%20LSJ%20Bible%20lexicon%20-%20STEPBible.org%20CC%20BY.txt#L1237)
- Cinq translittérations grecques ont été corrigées. Le contrôle complémentaire de la romanisation hébraïque et araméenne couvre 8 674 entrées et documente les cinq cas examinés manuellement. [Rapport](MISSION-TRANSLITTERATIONS-002.md) · [Registre](mission-translitterations-002.json)

## Alignements et reprise

Le texte Segond et les paires verset–Strong de la concordance ont été conservés. Le script de correction est idempotent sur les données du lot. Les 422 864 associations du texte brut et la concordance ont fait l’objet d’un contrôle structurel. Le déplacement de verset en Jean 1.26–27 est documenté. La lecture plus longue de Marc 5.40 explique le maintien de G345 sur un segment vide après suppression de son lien sur la ponctuation. [Preuves des 26 corrections](MISSION-ALIGNEMENTS-002.md)

Le cache passe à `logos-shell-fr-v55` et `logos-data-fr-v42`. Les fichiers publiés sont inscrits au manifeste des 448 ressources hors ligne.

La revue contextuelle intégrale des variantes et des occurrences reste à poursuivre. La prochaine file comprend les gloses mêlant français et anglais, les définitions de plus de quatre mots qui restent sans passe individuelle, les incertitudes consignées et la ponctuation pour laquelle l’alignement reste à établir. La comparaison de la concordance et le succès des tests fonctionnels attestent la cohérence technique. La preuve philologique figure séparément dans les registres.
