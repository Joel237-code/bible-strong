# Suivi de l’audit Bible Strong — 2 décembre 2026

## Réalisé

- Accès au dépôt `Joel237-code/bible-strong`, branche `main`, confirmé.
- Les anciens rapports, les commits de corrections et les règles de validation ont été relus. Le rapport courant est [docs/AUDIT-GLOSSAIRE-2026-12-02.md](docs/AUDIT-GLOSSAIRE-2026-12-02.md).
- Inventaire structurel existant : 18 224 variantes françaises dans 184 fichiers; les variantes ont un champ de glose, résumé et définition française. Ce constat structurel ne valide pas les traductions.
- Comparaison des sources et du français pour les variantes grecques G1–G5624 : 5 709 variantes sur deux plages; corrections manifestes appliquées à G1–G2800 et G2801–G5624.
- Contrôle structurel des transcriptions d’Exode, Proverbes, Jérémie, Zacharie et Job : 4 773 versets, 110 719 tokens, concaténation texte/tokens conforme.
- Quatorze réalignements Strong ciblés ont été implémentés au rendu de l’application; leurs fichiers sources de texte biblique n’ont pas été modifiés.
- Définitions/glose grecques corrigées dans les lots audités; cache PWA renouvelé. Le commit applicatif `bbaa162` et la mise à jour du rapport `f47bebd` ont passé le workflow GitHub Pages.

## À poursuivre

- Revue linguistique et théologique individuelle des variantes hébraïques/araméennes non encore auditées; aucune validation humaine exhaustive des 18 224 variantes n’est acquise.
- Vérification de chaque occurrence Strong dans toute la concordance : les contrôles d’alignement restent ciblés.
- Reprendre les cas ambigus listés dans le rapport (Proverbes 4:23, Job 5:5 et Job 6:17) avec une source interlinéaire vérifiable.
- Recouper la liste complète des anciennes corrections hébraïques et éliminer les résidus automatiques des définitions longues.
- Le générateur `scripts/build_audit_inventory.py` est présent, mais aucun inventaire CSV exhaustif produit par lui n’est encore conservé dans le dépôt.

## Commits de cette reprise

- `adb1202` — corrections grecques et rapport G2801–G5624.
- `bbaa162` — réalignements Strong au rendu des versets.
- `f47bebd` — résultats de vérification ajoutés au rapport; publication réussie.

## Règle de comptage

Ne marquer « vérifiée » que l’entrée effectivement comparée à la source avec une justification. Une correction ciblée ou une vérification de structure ne vaut pas validation théologique de toutes les occurrences.
