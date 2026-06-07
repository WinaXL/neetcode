/**
 * Pair class to store key-value pairs
 */
// class Pair {
//     /**
//      * @param {number} key The key to be stored in the pair
//      * @param {string} value The value to be stored in the pair
//      */
//     constructor(key, value) {
//         this.key = key;
//         this.value = value;
//     }
// }
class Solution {
    /**
     * Entry point for the Insertion Sort algorithm
     * @param {Pair[]} pairs Array of Pair objects to be sorted
     * @returns {Pair[][]} Array containing the state of the array at each step
     */
    insertionSort(pairs) {
        const n = pairs.length;
        const res = [];

        for (let i = 0; i < n; i++) {
            let j = i - 1;

            while (j >= 0 && pairs[j].key > pairs[j + 1].key) {
                [pairs[j], pairs[j + 1]] = [pairs[j + 1], pairs[j]];
                j -= 1;
            }

            res.push([...pairs]);
        }

        return res;
    }
}
