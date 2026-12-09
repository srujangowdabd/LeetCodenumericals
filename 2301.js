
var matchReplacement = function(s, sub, mappings) {
    let map = new Map();

    // Store allowed character replacements
    for (let [oldChar, newChar] of mappings) {
        if (!map.has(oldChar)) {
            map.set(oldChar, new Set());
        }

        map.get(oldChar).add(newChar);
    }

    let n = s.length;
    let m = sub.length;

    // Check every possible substring
    for (let i = 0; i <= n - m; i++) {
        let matched = true;

        for (let j = 0; j < m; j++) {
            let original = sub[j];
            let target = s[i + j];

            // Characters are already equal
            if (original === target) {
                continue;
            }

            // Check whether replacement is allowed
            if (!map.has(original) ||
                !map.get(original).has(target)) {
                matched = false;
                break;
            }
        }

        if (matched) {
            return true;
        }
    }

    return false;
};
