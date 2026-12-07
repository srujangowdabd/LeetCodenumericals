
var minimumBuckets = function(hamsters) {
    let n = hamsters.length;
    let arr = hamsters.split('');

    let count = 0;

    for (let i = 0; i < n; i++) {

        if (arr[i] === 'H') {

            // Check if left bucket already exists
            if (i > 0 && arr[i - 1] === 'B') {
                continue;
            }

            // Place bucket on the right if possible
            if (i + 1 < n && arr[i + 1] === '.') {
                arr[i + 1] = 'B';
                count++;
            }

            // Otherwise place bucket on the left
            else if (i > 0 && arr[i - 1] === '.') {
                arr[i - 1] = 'B';
                count++;
            }

            // Impossible to feed this hamster
            else {
                return -1;
            }
        }
    }

    return count;
};
