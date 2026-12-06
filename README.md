# Site Atlantic Mechatronics

Page d’accueil (`index.html`) : un bras robotisé en 3D dessine en temps réel la signature de la marque (la vague devient un signal et se termine sur la pastille corail), et le titre « De l’urgence à la maîtrise » apparaît en synchronisation avec le tracé.

## Ouvrir le site
- Ouvrir `index.html` dans un vrai navigateur (Chrome, Safari, Edge, Firefox) avec une connexion internet : three.js et GSAP sont chargés depuis un CDN.
- Les aperçus de fichiers (application Fichiers du téléphone, aperçu d’e-mail) n’exécutent pas JavaScript : le robot 3D n’y apparaît pas. Une version simplifiée s’affiche à la place (signature animée en CSS, titre et contenus).

## Contenu
- FR / EN (bouton en haut à droite)
- Cinq pôles : Care, Link, Lab, Renew, Robotics, chacun avec sa page (`care.html`, `link.html`, `lab.html`, `renew.html`, `robotics.html`)
- Accueil : les cinq pôles en postes de travail autour du robot, et en cartes plus bas, qui mènent aux pages
- Dessins au trait animés (pôles, secteurs) et chiffres clés animés
- Contrat de réparation en 4 étapes, chiffres clés, secteurs, formulaire de contact
- Coordonnées à compléter : `[email@…]` et `[Ville], Maroc`
- Le formulaire n’envoie pas encore les messages (aucun service d’envoi branché)

## Technique
- Six fichiers HTML autonomes, logo intégré
- three.js 0.149.0 (jsDelivr), GSAP 3.12.5 + ScrollTrigger (cdnjs)
- Respecte `prefers-reduced-motion`
