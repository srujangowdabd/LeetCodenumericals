var maxProduct = function(nums) {
    let first = 0;
    let second = 0;

    for (let num of nums) {
        let x = Math.abs(num);

        if (x >= first) {
            second = first;
            first = x;
        } 
        else if (x > second) {
            second = x;
        }
    }

    return 100000 * first * second;
};
