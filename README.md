# Portfolio — EPHEC Tech

Site statique sur une seule page, thème anthracite et turquoise. Aucun framework, aucune dépendance à installer.

## Ouvrir dans Visual Studio Code

1. Extraire le ZIP dans un dossier `portfolio`.
2. Dans VS Code : **File > Open Folder** et sélectionner ce dossier.
3. Ouvrir `index.html` dans un navigateur (ou utiliser l'extension facultative Live Server).

## Publier depuis VS Code

Installer Git si nécessaire : https://git-scm.com/downloads

### Méthode graphique

1. Ouvrir Source Control (Ctrl+Shift+G) puis Initialize Repository si proposé.
2. Sélectionner les fichiers, saisir `Premier portfolio` comme message et valider Commit.
3. Cliquer sur Publish Branch ou Publish to GitHub. Se connecter à GitHub si demandé et choisir un dépôt public nommé `portfolio`.
4. Sur GitHub, ouvrir le dépôt, puis Settings > Pages. Source : Deploy from a branch. Branche : main (ou la branche publiée). Dossier : / (root). Cliquer sur Save.

### Méthode terminal (alternative)

Créer d'abord un dépôt public vide `portfolio` sur GitHub, sans README ni licence. Dans le terminal VS Code ouvert dans le dossier du site :

```sh
git init
git add .
git commit -m "Premier portfolio"
git branch -M main
git remote add origin https://github.com/TON-PSEUDO/portfolio.git
git push -u origin main
```

Remplacer `TON-PSEUDO` par le nom d'utilisateur GitHub. Si Git demande l'identité de commit, configurer son nom et une adresse e-mail de commit (GitHub propose une adresse noreply dans ses paramètres). Se connecter à GitHub si demandé.

Activer ensuite GitHub Pages comme ci-dessus. L'adresse habituelle est `https://TON-PSEUDO.github.io/portfolio/`.

Pour modifier le site : enregistrer les fichiers, puis Commit et Push dans Source Control, ou `git add .`, `git commit -m "Mise à jour"`, `git push`.

## Avant publication

- Vérifier l'accord des personnes photographiées et l'autorisation de diffuser les images d'entreprise. Le tableau Recyclo a été anonymisé ; ne pas publier l'original.
- Vérifier l'adresse de contact et privilégier une adresse dédiée à la publication. Le numéro de téléphone n'est pas inclus.
- Mini-HVAC 4.0 et JEF ne sont pas inclus ; la climatisation CODESYS, projet distinct du CV, est conservée. L'expérience Data Engineer n'est pas incluse.
- Vérifier le texte du SWOT. Les neuf images de la version précédente ont été conservées.

## Vérifications avant la remise EPHEC

- Confirmer les dates des visites (une par année de cursus), compléter le CV en ligne et la JEF, et vérifier les attentes concernant le Printemps des Sciences.
- Faire confirmer que HOPE est reconnu comme salon technique.
- PIX : vérifier les 80 niveaux validés et soumettre la progression à la campagne NPRWTB797 selon la session.
- Valider le paragraphe Bilan et perspectives ajouté au SWOT.
