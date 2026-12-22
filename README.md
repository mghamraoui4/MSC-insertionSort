# Tri par insertion en JavaScript

Point de contrôle : *Algorithmes de tri et de recherche*  
Module : Introduction aux algorithmes et aux concepts de base (Partie 1)

## Objectif

Implémenter le tri par insertion. L'algorithme fonctionne comme le tri de cartes à jouer en main : chaque nouvelle carte est placée à sa bonne position parmi les cartes déjà triées.

## Principe

Pour chaque indice `i`, de `1` à la fin du tableau :

1. La portion `arr[0..i-1]` est déjà triée.
2. L'élément `arr[i]` est mis de côté.
3. Les éléments plus grands sont décalés d'une case vers la droite.
4. L'élément est inséré à la place libérée.

## Utilisation

Prérequis : [Node.js](https://nodejs.org)

```bash
node insertionSort.js
```

## Exemples

| Entrée               | Sortie               |
| -------------------- | -------------------- |
| `[5, 2, 4, 6, 1, 3]` | `[1, 2, 3, 4, 5, 6]` |
| `[3, -1, 3, 0]`      | `[-1, 0, 3, 3]`      |
| `[7]`                | `[7]`                |
| `[]`                 | `[]`                 |

Le tri se fait en place : le tableau d'origine est modifié.

## Complexité

| Cas                    | Temps |
| ---------------------- | ----- |
| Meilleur (déjà trié)   | O(n)  |
| Moyen                  | O(n²) |
| Pire (ordre inversé)   | O(n²) |

Mémoire supplémentaire : O(1).

---

**Mohamed Ghamraoui**  
GitHub : [@mghamraoui4](https://github.com/mghamraoui4)  
LinkedIn : [mohamed-ghamraoui](https://www.linkedin.com/in/mohamed-ghamraoui/)
