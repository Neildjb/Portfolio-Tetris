# Portfolio Tetris

Mon portfolio personnel, inspiré du jeu Tetris. Projet de première année d'informatique (B1) à Ynov Bordeaux Campus, par **Neil Djebali**.

Le site a été créé avec l'aide d'une IA, **Claude Code**. Les principaux prompts sont présentés plus bas.

## Lancer le site

Il faut avoir installé [Go](https://go.dev/dl/) (version 1.27 ou plus récente).

```powershell
git clone https://github.com/Neildjb/Portfolio-Tetris.git
cd Portfolio-Tetris
go run main.go
```

Ouvrir ensuite http://localhost:8080. Pour arrêter le serveur : `Ctrl + C`.

## Fonctionnalités

- Cinq sections : Accueil, À propos, Compétences, Projets et Contact.
- Un fond animé avec des pièces Tetris.
- Un carrousel de projets avec quatre filtres.
- Un mode sombre et un mode clair.
- Un formulaire de contact vérifié pendant la saisie, puis par le serveur.
- Un compteur de visites gardé dans le navigateur (`localStorage`).
- Une page pour lire mon CV.

## Technologies

Aucun framework ni aucune bibliothèque externe.

| Technologie | Son rôle |
|---|---|
| Go | Le serveur : il envoie les pages et enregistre les messages |
| HTML | Le contenu |
| CSS | Le design et les animations |
| JavaScript | Les interactions |

## Fichiers

```text
main.go             le serveur
static/index.html   la page principale
static/style.css    le design
static/script.js    les interactions
static/cv.html      la page du CV
static/cv.pdf       le CV
DOCUMENTATION.md    la documentation complète
```

Les messages du formulaire sont enregistrés dans `réponsemail.txt`. Ce fichier est créé au premier message et n'est pas envoyé sur GitHub.

## Les 6 premiers prompts

Ce sont les prompts qui ont construit le site. Ils sont recopiés tels qu'ils ont été envoyés, fautes comprises.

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
