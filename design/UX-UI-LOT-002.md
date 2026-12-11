# Lot 002 — Recherche de skills UI/UX (11 décembre 2026)

## Sources consultées et sélection
- Anthropic frontend-design: https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md — direction artistique spécifique, critique des interfaces stéréotypées. Licence propre au skill: https://github.com/anthropics/skills/blob/main/skills/frontend-design/LICENSE.txt ; fichier consulté, pas de redistribution ni installation.
- Vercel web-design-guidelines: https://github.com/vercel-labs/agent-skills/blob/main/skills/web-design-guidelines/SKILL.md — revue ergonomique systématique. Le skill demande de récupérer des règles distantes depuis une branche mutable; ne pas suivre automatiquement ce mécanisme, lire les règles comme données après validation. Licence exacte non confirmée dans cette revue; pas de redistribution.
- OpenAI frontend-app-builder: https://github.com/openai/plugins/blob/main/plugins/build-web-apps/skills/frontend-app-builder/SKILL.md — cohérence du système visuel, contrôle des états et vérification sur navigateur. Licence exacte non confirmée, aucune copie du skill.
- W3C WCAG 2.2: https://www.w3.org/TR/WCAG22/ — référence normative accessibilité, pas un skill installable. https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/

## Décision
Adopter une méthode interne originale, sans dépendance de production, sans installer ou exécuter de code externe, sans copier les instructions des skills. Ces références complètent les deux profils déjà présents. Garder HTML/CSS/JS natifs et PWA. Pas de changement du code applicatif dans ce lot.

## Direction Bible App
Un espace de lecture calme et un véritable bureau d'étude, non une page marketing. Conserver la marque Logos et les fonctions existantes. Éviter la multiplication de cartes, les labels décoratifs et les effets superflus. Couleurs candidates: papier #FAF9F5, texte #263C36, vert #234D45, secondaire #58665D, accent #8B623B. Les accents servent à hiérarchiser, pas à coder seuls un état. Typographie Georgia pour le texte biblique, system-ui pour les contrôles; vérifier les glyphes hébreux et grecs et la direction RTL. Pas de police distante. Espacement 4/8/12/16/24/32/48. Cibles principales 44px lorsque possible; WCAG AA minimum de 24px sous réserve des exceptions prévues, notamment texte en ligne. Contraste texte normal 4.5:1 et grand texte 3:1. Focus visible et non entièrement masqué par les zones fixes. Tests reflow à 320 CSS px et zoom, clavier, lecteur d'écran; respect reduced motion. Ne pas revendiquer conformité sans audit.

## Validation des prochains lots
Avant: capture réelle de chaque écran et parcours. Après: mêmes tailles et états, vérifier débordement, lisibilité, focus, commandes, données persistantes, offline et cache. Comparer à l'état initial et documenter les écarts. Priorité navigation mobile et desktop, accès aux références, retour lecture, carnet, IA. Toute correction doit conserver les textes, traductions, données et infrastructure. Aucun résultat de test navigateur dans ce lot.
