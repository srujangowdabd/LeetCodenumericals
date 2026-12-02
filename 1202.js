
var smallestStringWithSwaps = function(s, pairs) {
    let n = s.length;
    let parent = Array.from({ length: n }, (_, i) => i);

    // Find the parent of a node
    function find(x) {
        if (parent[x] !== x) {
            parent[x] = find(parent[x]);
        }
        return parent[x];
    }

    // Join two groups
    function union(a, b) {
        let pa = find(a);
        let pb = find(b);

        if (pa !== pb) {
            parent[pa] = pb;
        }
    }

    // Connect all swappable indices
    for (let [a, b] of pairs) {
        union(a, b);
    }

    // Group characters by their connected components
    let groups = new Map();

    for (let i = 0; i < n; i++) {
        let root = find(i);

        if (!groups.has(root)) {
            groups.set(root, []);
        }

        groups.get(root).push(s[i]);
    }

    // Sort characters in each group
    for (let chars of groups.values()) {
        chars.sort().reverse();
    }

    // Build the smallest string
    let result = [];

    for (let i = 0; i < n; i++) {
        let root = find(i);
        result.push(groups.get(root).pop());
    }

    return result.join("");
};
