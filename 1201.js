
var nthUglyNumber = function(n, a, b, c) {
    // Find GCD
    function gcd(x, y) {
        while (y !== 0) {
            let temp = y;
            y = x % y;
            x = temp;
        }
        return x;
    }

    // Find LCM
    function lcm(x, y) {
        return (x / gcd(x, y)) * y;
    }

    // LCM of pairs
    let ab = lcm(a, b);
    let ac = lcm(a, c);
    let bc = lcm(b, c);

    // LCM of all three
    let abc = lcm(ab, c);

    // Count ugly numbers <= x
    function count(x) {
        return Math.floor(x / a)
             + Math.floor(x / b)
             + Math.floor(x / c)
             - Math.floor(x / ab)
             - Math.floor(x / ac)
             - Math.floor(x / bc)
             + Math.floor(x / abc);
    }

    // Binary Search
    let low = 1;
    let high = 2 * Math.pow(10, 9);

    while (low < high) {
        let mid = Math.floor((low + high) / 2);

        if (count(mid) >= n) {
            high = mid;
        } else {
            low = mid + 1;
        }
    }

    return low;
};
