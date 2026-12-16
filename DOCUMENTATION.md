# Documentation du portfolio Tetris

> Les passages marqués **À COMPLÉTER** doivent être écrits par moi, l'étudiant.

## 1. Présentation du projet

Ce projet est un portfolio personnel réalisé en première année d'informatique (B1). Il reprend les couleurs et les formes du jeu Tetris, tout en gardant l'aspect d'un site professionnel.

Le site a été créé avec l'aide d'une IA, **Claude Code** (modèle Claude Opus 5.5), à partir des prompts présentés dans la partie 2.

### Technologies

| Technologie | Son rôle dans le projet |
|---|---|
| Go | Le serveur : il envoie les pages et enregistre les messages du formulaire |
| HTML | Le contenu de la page |
| CSS | Les couleurs, la mise en page et les animations |
| JavaScript | Les interactions : menu, carrousel, filtres, formulaire, thème, compteur |

Aucun framework ni aucune bibliothèque externe n'est utilisé.

### Les fichiers

| Fichier | Son rôle |
|---|---|
| `main.go` | Le serveur : il envoie le site en version légère et enregistre les messages |
| `go.mod` | Le fichier de base d'un projet Go |
| `static/index.html` | La page |
| `static/style.css` | Le design |
| `static/script.js` | Les interactions |
| `static/cv.html` et `static/cv.pdf` | La page du CV et le PDF |
| `.gitignore` | Empêche d'envoyer les réponses du formulaire sur GitHub |
| `réponsemail.txt` | Les messages reçus, créé au premier message |

### Lancer le site

```powershell
go run main.go
```

Ouvrir ensuite http://localhost:8080. Pour arrêter le serveur : `Ctrl + C`.

Le serveur envoie toujours la version optimisée. Les fichiers de `static` restent lisibles et indentés.

### Les fonctionnalités

- Cinq sections : Accueil, À propos, Compétences, Projets, Contact.
- Un arrière-plan animé avec de petites pièces Tetris.
- Un carrousel de projets avec quatre filtres.
- Un mode sombre et un mode clair. Le choix est gardé dans `localStorage`.
- Un formulaire vérifié pendant la saisie, puis une seconde fois par le serveur.
- Un compteur « Mes visites », gardé dans `localStorage`.
- Des sections qui apparaissent progressivement.
- Un affichage adapté au téléphone.
- Une page « Mon CV » qui affiche le PDF.

---

## 2. Les prompts utilisés

Les prompts sont recopiés tels qu'ils ont été envoyés, fautes comprises.

### Prompt 1 : créer la base du site

```text
Je suis étudiant en première année d'informatique (B1) et je dois créer un portfolio personnel pour un projet scolaire.
Je suis débutant, donc je veux un site très simple à réaliser et à comprendre.
MON THÈME : TETRIS
Je veux un portfolio inspiré du jeu Tetris, mais qui ressemble à un vrai site professionnel.
DESIGN :

* Fond noir légèrement bleuté.
* Couleurs violet, bleu et blanc.
* Police moderne et facile à lire.
* Petits blocs Tetris décoratifs.
* Boutons violets.
* Cartes modernes pour présenter les informations.
* Site bien organisé et agréable à regarder.

STRUCTURE :

* Accueil
* À propos
* Compétences
* Projets
* Contact

TECHNOLOGIES :

* Go pour le serveur.
* HTML pour la page.
* CSS pour le design.
* JavaScript pour les interactions.

Utilise uniquement des outils simples, sans framework ni bibliothèque compliquée.
Commence par créer les fichiers du projet et le design général.
```

- **Rôle :** donner le contexte (qui je suis, mon niveau), le thème, la structure et les technologies.
- **Résultat :** un serveur Go, une page avec les cinq sections, le design sombre et violet, un menu pour téléphone, et une grille Tetris décorative sur l'accueil.

### Prompt 2 : ajouter l'arrière-plan animé

```text
Ajoute un arrière-plan animé à mon portfolio.

Je veux de petits blocs colorés inspirés de Tetris qui tombent doucement du haut vers le bas de l'écran.

Utilise les couleurs violet, bleu et cyan.

Les blocs doivent être en arrière-plan et ne jamais gêner la lecture.

Je ne veux pas de plateau de jeu Tetris au milieu de mon site.

Fais cette animation le plus simplement possible avec CSS et JavaScript si nécessaire.

Ne modifie pas le reste du site.
```

- **Rôle :** ajouter une animation et préciser ce que je ne voulais pas (un plateau de jeu).
- **Résultat :** 24 pièces tombent derrière le contenu. La grille de l'accueil, créée au prompt 1, a été retirée.

### Prompt 3 : améliorer À propos et Compétences

```text
Améliore maintenant les sections À propos et Compétences de mon portfolio.

À PROPOS :
Ajoute un espace pour présenter qui je suis, mes études et mes objectifs.

COMPÉTENCES :
Présente mes compétences informatiques dans de petites blocs.
un bloc pour mes compétences html une autre en go

Je veux un design propre avec des icônes simples et les couleurs de mon thème Tetris.

Utilise des textes temporaires que je pourrai remplacer.

Ne complique pas le code et conserve le design existant.
```

- **Rôle :** détailler le contenu de deux sections et demander des textes temporaires.
- **Résultat :** trois cartes dans À propos, deux blocs (HTML et Go) dans Compétences, avec des icônes. Les textes à remplacer sont entre `[crochets]`.

### Prompt 4 : créer la section Projets et le carrousel

```text
Crée une section Projets avec plusieurs blocs.
Chaque bloc doit contenir :

* Un titre.
* Une courte description.
* La technologie utilisée.

utilise ces répo github pour remplir cette section:

* https://github.com/Neildjb/Projet_Red
* https://github.com/Neildjb/Projet-DataDex
* https://github.com/Neildjb/Push-Swap

Ajoute un carrousel très simple avec un bouton précédent et un bouton suivant pour faire défiler les projets.
Utilise JavaScript simple.
Conserve le design violet et noir de mon portfolio.
```

- **Rôle :** donner de vraies sources (mes dépôts GitHub) et décrire le carrousel.
- **Résultat :** trois projets décrits à partir des dépôts, avec un lien vers GitHub et un carrousel qui revient au début après le dernier projet.

### Prompt 5 : mode clair et apparition des sections

```text
Ajoute deux fonctionnalités à mon portfolio :

1. Un bouton pour passer du mode sombre au mode clair.
2. Des animations simples pour faire apparaître progressivement les sections quand on descend dans la page.

Le mode sombre doit garder mon thème Tetris violet et noir.
Le mode clair doit avoir un fond clair et des textes foncés.
Utilise CSS et JavaScript simples.
Ne modifie pas les autres fonctionnalités.
```

- **Rôle :** ajouter deux fonctionnalités en protégeant ce qui existait déjà.
- **Résultat :** un bouton ☀ / ☾ dont le choix est gardé en mémoire, et des sections qui apparaissent en fondu.

### Prompt 6 : filtres, formulaire et compteur

```text
Ajoute les fonctionnalités suivantes à mon portfolio :

1. Un filtrage des projets avec quatre catégories : Tous, HTML/CSS, JavaScript et Go.
2. Un formulaire de contact avec nom, adresse e-mail et message.
3. Une vérification des champs du formulaire pendant que je les remplis.
4. Un compteur de visites

Affiche des messages simples si les informations du formulaire sont incorrectes.
Utilise du JavaScript facile à comprendre.
Conserve les fonctionnalités déjà présentes.
```

- **Rôle :** demander quatre fonctionnalités dans une liste numérotée.
- **Résultat :** les quatre filtres, le formulaire relié au serveur Go, les messages d'erreur pendant la saisie et un compteur, d'abord enregistré sur le serveur.

---

## 3. Les résultats obtenus

### Conditions des tests

Les tests ont été faits le 15/12/2026 par l'IA, sur une copie du site, dans deux navigateurs : celui intégré à l'application Claude, puis Microsoft Edge 159 (lancé sans fenêtre). Les résultats sont identiques. Les deux utilisent le même moteur, Chromium. Les clics ont été lancés par un script de test.

**Le format téléphone a été simulé** (écran de 375 × 812). Le site n'a pas été essayé sur un vrai téléphone.

### Tests de la page

| Élément vérifié | Ordinateur (1280 × 800) | Format téléphone (375 × 812) |
|---|---|---|
| Rien ne dépasse de la largeur de l'écran | Réussi | Réussi |
| Les boutons sont accessibles au clic | Réussi | Réussi |
| Les liens du menu mènent à une section | Réussi | Réussi |
| Le menu téléphone s'ouvre et se ferme | Non concerné | Réussi |
| Le carrousel avance, recule et fait une boucle | Réussi | Réussi |
| Les filtres affichent les bons projets | Réussi | Réussi |
| Le mode clair et le mode sombre | Réussi | Réussi |
| Les erreurs du formulaire pendant la saisie | Réussi | Réussi |
| L'envoi du formulaire au serveur Go | Réussi | Réussi |
| L'apparition des sections | Réussi | Réussi |

Nombre de projets par filtre : Tous 4, HTML/CSS 2, JavaScript 1, Go 4.

### Tests de la page CV

Ces tests ont été faits dans le navigateur intégré, après le prompt 15.

| Élément vérifié | Résultat |
|---|---|
| Le bouton « Voir mon CV » ouvre la page | Réussi |
| Le PDF s'affiche dans la page sur ordinateur | Réussi |
| Le PDF s'affiche en format téléphone simulé | Réussi |

Certains vrais téléphones n'affichent pas les PDF dans une page. Le bouton « Ouvrir le PDF » sert dans ce cas.

### Tests du compteur

| Action | Compteur affiché |
|---|---|
| Première visite | 1 |
| Page rechargée | 1 |
| Nouvelle visite (simulée en vidant `sessionStorage`) | 2 |

### Tests du serveur Go

| Envoi | Réponse du serveur |
|---|---|
| Nom d'une lettre | Refusé (code 400) |
| E-mail sans `@` | Refusé (code 400) |
| Message de 5 caractères | Refusé (code 400) |
| Formulaire correct | Accepté (code 200) et écrit dans `réponsemail.txt` |
| Ouvrir `réponsemail.txt` depuis le navigateur | Impossible (code 404) |
| Serveur arrêté | La page affiche une erreur et garde le texte saisi |

Un test automatique (`go test`) vérifiait aussi les règles du formulaire. Il réussissait avant que ses fichiers soient retirés au prompt 21. Les trois liens GitHub répondent (code 200).

### Fluidité des animations

| Situation | Ordinateur | Format téléphone simulé |
|---|---|---|
| Arrière-plan animé | 239 images par seconde | 240 images par seconde |
| Défilement de la page | 240 images par seconde | 240 images par seconde |

Ces mesures viennent de mon ordinateur. Un vrai téléphone peut donner un résultat différent.

Si le visiteur a désactivé les animations dans ses réglages, les pièces disparaissent et les sections s'affichent directement. Ce cas a été vérifié avec Microsoft Edge.

### Version optimisée

Deux techniques rendent le site plus léger :

1. **La minification** enlève les commentaires et les espaces inutiles. La fonction `minify` de `main.go` le fait au moment d'envoyer la page. Les fichiers d'origine ne sont pas modifiés.
2. **La compression gzip** réduit la taille des fichiers pendant l'envoi. Le navigateur les décompresse tout seul.

| Fichier | Taille d'origine | Taille envoyée (version optimisée) |
|---|---|---|
| `index.html` | 8 639 octets | 2 280 octets |
| `style.css` | 9 376 octets | 1 942 octets |
| `script.js` | 7 657 octets | 1 903 octets |
| `cv.html` | 1 057 octets | 473 octets |
| **Total** | **26 729 octets** | **6 598 octets (75 % de moins)** |

Le fichier `cv.pdf` (206 244 octets) est envoyé tel quel. Il se charge seulement sur la page du CV.

Le site ne contient aucune image : la compression d'images n'était donc pas nécessaire. Les icônes sont dessinées en SVG et les pièces Tetris en CSS.

### Comparaison avec la consigne

| Consigne | État |
|---|---|
| Page HTML avec les sections demandées | Fait |
| CSS avec un thème moderne | Fait |
| Génération uniquement par prompts | Le code a été généré par prompts |
| Formulaire de contact fonctionnel | Fait |
| Carrousel de projets en JavaScript | Fait |
| Mode sombre / clair | Fait |
| Animation d'entrée des éléments | Fait |
| Filtrage des projets par catégorie | Fait |
| Validation du formulaire en temps réel | Fait |
| Compteur de visites (`localStorage`) | Fait |
| Responsive design | Fait, testé en format téléphone simulé |
| Minification | Fait |
| Compression des images | Sans objet : aucune image |
| Tests sur différents navigateurs | **Partiel** : deux navigateurs testés, mais ils utilisent le même moteur (Chromium). Firefox et Safari restent à tester. |
| Documentation de la création | Fait, sauf mes parties **À COMPLÉTER** |
| CV gamifié | **Non** : créé au prompt 12, puis remplacé par le PDF au prompt 15 |
| Chaque prompt documenté | Fait, 37 prompts |

### Ce qui n'a pas été testé

- Un vrai téléphone.
- Firefox et Safari.
- Le site en ligne : il fonctionne seulement sur mon ordinateur.
- L'ouverture de la messagerie avec le lien e-mail.

---

## 4. Les difficultés rencontrées

Ces difficultés viennent des échanges réels du projet.

| Difficulté | Solution |
|---|---|
| Le prompt 1 demandait des blocs décoratifs. L'IA a créé une grille Tetris sur l'accueil, que je ne voulais pas. | Le prompt 2 a précisé « pas de plateau de jeu ». |
| Les pièces qui tombent passaient derrière le texte et se voyaient trop. | Leur opacité est passée de 0.3 à 0.2. |
| Le dépôt Push-Swap n'a pas de README. | La description a été écrite à partir du code. |
| Aucun des trois dépôts GitHub n'utilise JavaScript : ce filtre aurait été vide. | Le projet « Portfolio Tetris » a été ajouté à la liste. |
| Sur un très petit écran, le compteur du carrousel passait à la ligne. | Une règle CSS le garde sur une seule ligne. |
| Les messages du formulaire n'arrivent pas par e-mail. | Ils sont enregistrés dans un fichier, plus simple à mettre en place. |
| Le prompt 6 ne disait pas où enregistrer les visites. L'IA a choisi le serveur. | J'ai posé la question, puis choisi `localStorage`. |
| La consigne complète n'a été donnée qu'au prompt 12. Il manquait alors le CV gamifié, la minification et le test sur un autre navigateur. | Ces éléments ont été ajoutés ensuite. |
| Le premier essai dans Edge s'est fermé avant la fin et n'a donné aucun résultat. | Le test a été relancé en laissant plus de temps. |
| Les fichiers minifiés du dossier `static-min` n'étaient pas indentés, donc difficiles à lire. | Ce dossier a été supprimé. Le serveur minifie maintenant les pages au moment de les envoyer. |

**À COMPLÉTER :** mes propres difficultés (par exemple : comprendre une partie du code, installer Go, écrire un prompt).

- ...
- ...

---

## 5. Ce que j'ai appris

### Ce que les échanges montrent

Ces remarques décrivent ce qui s'est passé. Elles ne disent pas ce que j'ai personnellement retenu.

- **Donner le contexte compte.** Le prompt 1 indiquait « débutant » et « sans framework » : le site n'utilise aucune bibliothèque.
- **Dire ce qu'on ne veut pas aide.** « Je ne veux pas de plateau de jeu » a corrigé un mauvais choix.
- **Un détail oublié laisse l'IA décider.** Le prompt 6 ne précisait pas comment compter les visites.
- **Donner des sources évite les textes inventés.** Les descriptions des projets viennent des dépôts GitHub.
- **Avancer par étapes fonctionne.** Chaque prompt ajoutait une partie, vérifiée avant la suivante.
- **Il faut vérifier les choix de l'IA.** Le prompt 10 a montré que le compteur ne marchait pas comme je le pensais.
- **Donner toute la consigne dès le début fait gagner du temps.** Plusieurs éléments manquaient, car la liste complète est arrivée à la fin.

### Mes apprentissages personnels

**À COMPLÉTER**, avec mes mots. Les questions servent de guide :

1. Quelle partie du code est-ce que je sais expliquer sans aide ?
   - ...
2. Qu'est-ce que je ne comprends pas encore ?
   - ...
3. Qu'est-ce que j'ai appris en Go, HTML, CSS ou JavaScript ?
   - ...
4. Quel prompt a le mieux marché, et pourquoi ?
   - ...
5. Quel prompt est-ce que j'écrirais autrement aujourd'hui ?
   - ...
6. Quels sont, pour moi, les avantages et les limites de l'IA ?
   - ...

---

## 6. Avant de rendre le projet

- [ ] Ouvrir le site dans Firefox et noter le résultat ici.
- [ ] Relire les descriptions des projets.
- [ ] Compléter les parties **À COMPLÉTER** de ce document.
- [ ] Essayer le site sur un vrai téléphone, si possible.
