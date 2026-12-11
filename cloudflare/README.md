# Assistant biblique — configuration
Le panneau est intégré à GitHub Pages mais ne génère pas de réponses tant que le Worker n’est pas déployé.
1. Créer une clé dans Google AI Studio et sélectionner un modèle Gemini actuellement disponible dans le quota gratuit.
2. Déployer worker.js en tant que Cloudflare Worker (module JavaScript).
3. Configurer GEMINI_API_KEY comme secret, GEMINI_MODEL comme variable (identifiant sans préfixe models/), ALLOWED_ORIGIN=https://joel237-code.github.io.
4. Ajouter un binding de limitation de débit AI_LIMITER (par exemple 5 requêtes par minute par IP). Le Worker refuse les appels si ce binding manque.
5. Dans Bible App, ouvrir un mot, onglet Assistant IA, Connexion, saisir l’URL HTTPS du Worker.
Ne jamais publier la clé. CORS n’est pas une authentification : avant d’ouvrir un service public, prévoir une protection anti-abus et un plafond de quota global chez le fournisseur; ne pas activer de facturation si l’objectif est zéro euro. Les questions et le contexte sont transmis au fournisseur; les notes personnelles ne sont pas envoyées.
