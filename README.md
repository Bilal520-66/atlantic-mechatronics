# Site Atlantic Mechatronics

Site vitrine statique (GitHub Pages), en français et en anglais (bouton FR / EN, le choix est gardé d'une page à l'autre).

## Pages
- `index.html` : accueil. Robot 3D qui dessine la signature, bandeau technologies, cinq pôles, méthode en quatre temps, équipes terrain, contrat de réparation, chiffres, secteurs, références (à compléter), contact, conclusion.
- `care.html`, `link.html`, `lab.html`, `renew.html`, `robotics.html` : une page par pôle (illustration animée, interventions, livrable, secteurs, contact, pôle précédent / suivant). Le contrat de réparation complet est sur `lab.html#contrat`, la carte d'approvisionnement sur `renew.html`.
- `mentions-legales.html` : mentions légales et confidentialité, à compléter.

## À compléter (marqué « À COMPLÉTER » ou entre crochets sur le site)
- Coordonnées : `[email@…]` et `[Ville], Maroc` dans le bloc contact de `index.html`
- Références clients (3 emplacements dans `index.html`, section `#references`)
- Mentions légales : raison sociale, RC, ICE, IF, contact, n° CNDP
- Le formulaire n'envoie pas encore les messages (aucun service d'envoi branché)

## Technique
- `assets/site.css` et `assets/site.js` sont partagés par toutes les pages ; `assets/logo.png` est le logo.
- three.js 0.149.0 (jsDelivr) sur l'accueil seulement, GSAP 3.12.5 + ScrollTrigger (cdnjs) partout.
- Sans WebGL ou sans JavaScript, une version simplifiée s'affiche (signature animée en CSS, textes lisibles).
- Respecte `prefers-reduced-motion`.
