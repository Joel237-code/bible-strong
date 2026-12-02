# Suivi de l’audit Bible Strong — 2 décembre 2026

## Travail effectué

- Les rapports historiques, les sources, les règles de validation et les commits pertinents ont été relus.
- Les variantes grecques G1–G5624 ont été comparées à leurs sources : 2 902 + 2 807 = 5 709 variantes. Corrections ciblées appliquées dans les deux plages.
- Les plages hébraïques H1–H8674 ont été parcourues par quatre passes : 2 200 + 2 200 + 2 200 + 2 074 = 8 674 variantes annoncées. Aucune variante manquante ou désordonnée n’a été signalée par les relecteurs.
- Les corrections lexicales hébraïques ciblées sont appliquées directement ou par l’overlay révisable `docs/data/french-audit-corrections.json` : 377 identifiants. Vingt-quatre cas sont visiblement marqués « À vérifier ».
- Le contrôle structurel des transcriptions d’Exode, Proverbes, Jérémie, Zacharie et Job a couvert 4 773 versets et 110 719 tokens.
- Quatorze réalignements bibliques à forte certitude sont implémentés au rendu. Le JavaScript passe l’analyse syntaxique et les 14 scénarios de correction isolés passent.
- Le rapport principal est à jour : [docs/AUDIT-GLOSSAIRE-2026-12-02.md](docs/AUDIT-GLOSSAIRE-2026-12-02.md). GitHub Pages a publié le commit `487dc77` avec succès.

## Écart de comptage à résoudre

Le total historique annoncé est de 18 224 variantes. La somme des plages comptées pendant ces passes est 14 383 (5 709 grecques + 8 674 hébraïques), soit un écart de 3 841. Il ne faut pas présenter le total 18 224 comme recompté tant que le générateur d’inventaire n’a pas été exécuté et les définitions de « variante » réconciliées.

## À poursuivre

- Exécuter `scripts/build_audit_inventory.py` sur un checkout complet, conserver le CSV/JSON produits et réconcilier les compteurs.
- Revoir les 24 cas « À vérifier », les autres ambiguïtés (dont H2212, H2261, H6945 et H7692) et les 17 corrections hébraïques historiques non encore entièrement recoupées.
- Nettoyer les définitions longues encore contaminées par la traduction automatique; les sources anglaises restent disponibles.
- Contrôler davantage d’occurrences Strong dans la concordance. La vérification de chaque occurrence biblique et une validation théologique indépendante exhaustive ne sont pas terminées.
- Effectuer un contrôle manuel dans le navigateur, notamment pour la mise à jour hors ligne.

## Règle de comptage

Une entrée n’est « vérifiée » que si sa source, son sens lexical, son contexte et sa justification sont documentés. Comparaison structurelle, correction de glose et succès de déploiement ne valent pas validation théologique de chaque emploi.
