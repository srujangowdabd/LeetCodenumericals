
/**
 * @param {number} n
 * @param {number[][]} restrictions
 * @param {number[][]} requests
 * @return {boolean[]}
 */
var friendRequests = function(n, restrictions, requests) {

    const parent = new Array(n);
    const size = new Array(n).fill(1);

    // Initialize DSU
    for (let i = 0; i < n; i++) {
        parent[i] = i;
    }

    // Find with path compression
    function find(x) {
        if (parent[x] !== x) {
            parent[x] = find(parent[x]);
        }
        return parent[x];
    }

    // Union by size
    function union(a, b) {
        let rootA = find(a);
        let rootB = find(b);

        if (rootA === rootB) {
            return;
        }

        if (size[rootA] < size[rootB]) {
            [rootA, rootB] = [rootB, rootA];
        }

        parent[rootB] = rootA;
        size[rootA] += size[rootB];
    }

    const result = [];

    // Process each friend request
    for (const [u, v] of requests) {

        const rootU = find(u);
        const rootV = find(v);

        // Already in the same group
        if (rootU === rootV) {
            result.push(true);
            continue;
        }

        let allowed = true;

        // Check all restrictions
        for (const [x, y] of restrictions) {

            const rootX = find(x);
            const rootY = find(y);

            // Would merging these groups violate a restriction?
            if (
                (rootX === rootU && rootY === rootV) ||
                (rootX === rootV && rootY === rootU)
            ) {
                allowed = false;
                break;
            }
        }

        // Accept or reject request
        if (allowed) {
            union(rootU, rootV);
            result.push(true);
        } else {
            result.push(false);
        }
    }

    return result;
};
