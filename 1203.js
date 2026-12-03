/**
 * @param {number} n
 * @param {number} m
 * @param {number[]} group
 * @param {number[][]} beforeItems
 * @return {number[]}
 */
var sortItems = function(n, m, group, beforeItems) {
    // 1. Give ungrouped items (-1) their own unique group IDs
    let nextGroupId = m;
    for (let i = 0; i < n; i++) {
        if (group[i] === -1) {
            group[i] = nextGroupId++;
        }
    }

    // Build item graph and group graph
    const itemAdj = Array.from({ length: n }, () => []);
    const itemInDegree = new Array(n).fill(0);

    const groupAdj = Array.from({ length: nextGroupId }, () => []);
    const groupInDegree = new Array(nextGroupId).fill(0);
    const groupEdgeSet = new Set();

    for (let curr = 0; curr < n; curr++) {
        for (const prev of beforeItems[curr]) {
            // Item dependency: prev -> curr
            itemAdj[prev].push(curr);
            itemInDegree[curr]++;

            // Group dependency: group[prev] -> group[curr] if different groups
            const gPrev = group[prev];
            const gCurr = group[curr];
            if (gPrev !== gCurr) {
                const edgeKey = `${gPrev},${gCurr}`;
                if (!groupEdgeSet.has(edgeKey)) {
                    groupEdgeSet.add(edgeKey);
                    groupAdj[gPrev].push(gCurr);
                    groupInDegree[gCurr]++;
                }
            }
        }
    }

    // Helper for Kahn's topological sort
    const topoSort = (numNodes, adj, inDegree) => {
        const queue = [];
        for (let i = 0; i < numNodes; i++) {
            if (inDegree[i] === 0) queue.push(i);
        }

        const order = [];
        let head = 0;
        while (head < queue.length) {
            const u = queue[head++];
            order.push(u);
            for (const v of adj[u]) {
                inDegree[v]--;
                if (inDegree[v] === 0) {
                    queue.push(v);
                }
            }
        }

        return order.length === numNodes ? order : [];
    };

    // 2. Sort items and groups topologically
    const sortedItems = topoSort(n, itemAdj, itemInDegree);
    if (sortedItems.length === 0) return [];

    const sortedGroups = topoSort(nextGroupId, groupAdj, groupInDegree);
    if (sortedGroups.length === 0) return [];

    // 3. Bucket sorted items by their group ID
    const groupToItems = new Map();
    for (const item of sortedItems) {
        const g = group[item];
        if (!groupToItems.has(g)) {
            groupToItems.set(g, []);
        }
        groupToItems.get(g).push(item);
    }

    // 4. Concatenate items following the sorted group order
    const result = [];
    for (const g of sortedGroups) {
        const itemsInGroup = groupToItems.get(g);
        if (itemsInGroup) {
            result.push(...itemsInGroup);
        }
    }

    return result;
};
