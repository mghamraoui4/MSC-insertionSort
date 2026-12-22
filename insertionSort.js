/**
 * Tri par insertion (ordre croissant, en place).
 * @param {number[]} arr
 * @returns {number[]} le même tableau, trié
 */
function insertionSort(arr) {
  for (let i = 1; i < arr.length; i++) {
    const current = arr[i]; // élément à insérer
    let j = i - 1;          // dernier indice de la partie triée

    // Décale vers la droite les éléments plus grands que current
    while (j >= 0 && arr[j] > current) {
      arr[j + 1] = arr[j];
      j--;
    }

    arr[j + 1] = current;   // insertion à la bonne place
  }
  return arr;
}

// Tests
console.log(insertionSort([5, 2, 4, 6, 1, 3])); // [1, 2, 3, 4, 5, 6]
console.log(insertionSort([3, -1, 3, 0]));      // [-1, 0, 3, 3]
console.log(insertionSort([7]));                // [7]
console.log(insertionSort([]));                 // []
