
var canMakeSubsequence = function(s, t) {
    let n = s.length;

    if (n > t.length) {
        return false;
    }

    let dp0 = 0;
    let dp1 = 0;

    for (let ch of t) {
        let old0 = dp0;
        let old1 = dp1;

        // Match without replacement
        if (dp0 < n && ch === s[dp0]) {
            dp0++;
        }

        // Match with at most one replacement
        let next1 = old1;

        // Match current character directly
        if (old1 < n && ch === s[old1]) {
            next1 = Math.max(next1, old1 + 1);
        }

        // Replace one character with any lowercase letter
        next1 = Math.max(next1, old0 + 1);

        dp1 = Math.min(n, next1);
    }

    return dp1 === n;
};
