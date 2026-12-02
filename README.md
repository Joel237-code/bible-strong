# Logos — Bible Strong

Annexe d’étude biblique et PWA hors ligne : texte Louis Segond 1910, mots Strong cliquables, lexiques grec et hébreu, recherche et concordance.

## Publication

Les modifications de `main` sont publiées par GitHub Actions sur GitHub Pages. Adresse : https://joel237-code.github.io/bible-strong/

Après une mise à jour, ouvrir l’application avec une connexion internet. Pour actualiser toutes les données hors ligne d’un appareil, relancer **Télécharger pour lire hors ligne**.

## Données et limites

Le lexique français comprend 18 224 variantes réparties dans 184 fichiers. Les traductions et résumés courts proviennent en grande partie d’un traitement automatique ; ils ne constituent pas une validation linguistique ou théologique exhaustive. Les contrôles structurels ne prouvent pas l’exactitude de chaque traduction ou de chaque lien Strong.

Les corrections ciblées et les contrôles réalisés le 2 décembre 2026 sont décrits dans [le rapport d’audit du glossaire](docs/AUDIT-GLOSSAIRE-2026-12-02.md). Les sources et licences figurent dans [SOURCES.md](docs/SOURCES.md). Ne pas appliquer une licence globale incompatible aux données.

## Développement

Modifier les fichiers sous `docs/`. Pour servir l’application localement : `python3 -m http.server 8000 --directory docs`. Lors d’une modification des fichiers hors ligne, mettre à jour les caches du service worker.
