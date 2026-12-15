# Assistant biblique — configuration
Le panneau est intégré à GitHub Pages mais ne génère pas de réponses tant que le Worker n’est pas déployé.
1. Créer une clé dans Google AI Studio et sélectionner un modèle Gemini actuellement disponible dans le quota gratuit.
2. Déployer worker.js en tant que Cloudflare Worker (module JavaScript).
3. Configurer GEMINI_API_KEY comme secret, GEMINI_MODEL comme variable (identifiant sans préfixe models/), ALLOWED_ORIGIN=https://joel237-code.github.io.
4. Ajouter un binding de limitation de débit AI_LIMITER (par exemple 5 requêtes par minute par IP). Le Worker refuse les appels si ce binding manque.
5. Dans Bible App, ouvrir un mot, onglet Assistant IA, Connexion, saisir l’URL HTTPS du Worker.
Ne jamais publier la clé. CORS n’est pas une authentification : avant d’ouvrir un service public, prévoir une protection anti-abus et un plafond de quota global chez le fournisseur; ne pas activer de facturation si l’objectif est zéro euro. Les questions et le contexte sont transmis au fournisseur; les notes personnelles ne sont pas envoyées.

## Agent de recherche
Remplacer le code du Worker par la version actuelle et déployer. Les variables et le binding existants restent inchangés. Le navigateur exécute les recherches dans les données locales, puis transmet les résultats à Gemini. Au maximum trois appels IA par question et huit recherches ; le dernier appel peut encore demander un outil, auquel cas l’application signale une recherche incomplète. Les sources affichées sont les documents supplémentaires récupérés par le navigateur, pas une preuve que chaque affirmation du modèle est exacte. Le service ne consulte pas Internet. La limite IP s’applique à chaque appel HTTP, pas à chaque question.

## Sources scientifiques Oracle
Binding VPC RESEARCH_API et secret RESEARCH_API_KEY. LSJ disponible si ces deux éléments sont configurés. BDB désactivé par défaut : ENABLE_BDB=true uniquement après vérification de la licence exacte et des attributions. Les autres corpus restent désactivés. Les recherches serveur utilisent exclusivement le chemin fixe /lexicon/search et des paramètres bornés. Les extraits LSJ issus de Perseus sont attribués, avec lien vers la révision source et licence CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/). Import XML aplati non intégralement vérifié, extraits limités à 3500 caractères par article. Aucun diagnostic public /research-health dans cette version. Les résultats retournent au navigateur puis à Gemini au tour suivant ; ils ne constituent pas une preuve d’exactitude des analyses. Le quota existant reste applicable.


## Recherche Internet facultative

Le panneau propose une case « Rechercher sur Internet ». Elle est désactivée
par défaut. Lorsqu’elle est cochée, le Worker transmet la question à l’API de
recherche de Wikipédia francophone et à Crossref. Les résultats sont des extraits
et des métadonnées bibliographiques, sans lecture automatique des articles complets.
Les liens sont affichés sous la réponse. Les notes personnelles ne sont pas
envoyées à ces deux services. Gemini reçoit toujours le contexte de la demande.

Déployer la nouvelle version de worker.js dans le Worker existant avant
d’utiliser la case. Les secrets, le modèle et la limitation de débit existants
restent nécessaires. Aucun abonnement de recherche supplémentaire n’est requis
par ce code. Les conditions et limites des services publics peuvent évoluer.

Test local des échanges simulés, avec Node 20 ou plus récent :

    node scripts/test-web-search.mjs

Ce test vérifie le comportement du Worker avec des réponses simulées. Il ne
valide pas les accès réseau ni la configuration Cloudflare en production.
