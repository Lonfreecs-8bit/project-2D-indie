# Rapport

23 décembre 2026. Tout est sur la branche `claude/adoring-franklin-pbwoy1`. `main` et le jeu en ligne n'ont pas bougé.

## Ce qui marche

Le jeu se joue du titre au générique : prologue, cinq soirs, quatre fins. **Les décors et les personnages neufs sont provisoires**, peints par code. Les énigmes du prototype n'ont pas changé.

Pour le lancer : `python3 -m http.server`, puis http://localhost:8000. Tes anciennes parties s'ouvrent dans la première audience.

Un robot a joué dans Chromium. C'est une simulation, pas un joueur. Le temps du jeu était accéléré quatre fois, sauf pour la ligne « vitesse réelle ».

| Essai | Résultat |
|---|---|
| Clavier, du titre au générique | Fini, fin « Le bac » |
| Manette simulée | Fini, fin « Prendre » |
| Tactile, téléphone couché | Fini, fin « Conforme » |
| Tactile, téléphone debout | Fini, fin « Sans interprète » |
| Réseau coupé après l'écran titre | Fini |
| 50 fermetures brutales pendant une partie | 0 progression perdue |
| Clavier à vitesse réelle | Fini en 13 minutes, sans lire et en passant les films |
| Erreurs dans la console | 0 dans chaque essai |
| `npm test` | 49 sur 49 |

![Titre](captures/1-titre.png)
![Quai](captures/2-soir-1-quai.png)
![Audience](captures/3-premiere-audience.png)
![Procès-verbal](captures/4-proces-verbal.png)
![Traduire](captures/5-traduire.png)
![Fin](captures/6-le-quai.png)

## À trancher

Rayan m'a délégué les choix de [a-trancher.md](a-trancher.md). Il en reste deux pour lui : jouer le soir 1, et dire oui à la mise en ligne.

**La durée est le vrai problème.** Tu visais 3 heures. Mon calcul donne environ 45 minutes au plus court, et je suppose autour d'une heure pour un vrai joueur. Rien n'est mesuré.

## Images à générer en premier

Tout est prêt à coller dans `docs/gemini/soir-1.html`, une page avec un bouton « Copier » par image, dans cet ordre :

1. Place de la mairie
2. Bureau du maire
3. Chambre de Maud
4. Loge du pont
5. Quai devant la loge
6. Loisel, Suzanne, Basile

## Pas vérifié

- Un vrai iPad, Safari et une vraie manette.
- Les musiques et les effets à l'oreille : je ne les ai pas entendus.
- De vrais joueurs sur la nouvelle version : compréhension, émotion, durée.
- La fluidité sur un vieil appareil.
- La voix de la créature : elle n'en a pas, elle parle par sa lumière.
- La place du titre dans les registres de marques.

## Tâches finies

- **Écriture :** s2, s3, s4, s6, s7.
- **Direction artistique :** inspirations et charte (s13), écran titre (s15), logo et icône (s16). La charte attend ton avis.
- **Moteur :** b1, b2, b3, b4, s17, s18, s19, s20, s21, s22, s23, s24, s25, s26, s27.
- **Soir 1 :** b18, b22, b23, b24, b25, b26, b27, b28. Pas finies : tes dessins (b5 à b9, b13 à b17, b19 à b21), les sons et musiques de lieu (b11, b29), ta relecture et ton essai (b10, b12).
- **Soirs 2 à 5 :** jouables, mais aucune tâche à cocher avant leurs dessins et ton avis.

## Prochaine étape

De mon côté : les prompts d'images du soir 2. Du tien : jouer du titre à la fin du soir 1 sur ton iPad.
