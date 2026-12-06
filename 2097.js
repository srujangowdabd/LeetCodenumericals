
var validArrangement = function(pairs) {

    let graph = new Map();
    let degree = new Map();

    // Step 1: Build graph
    for (let [u, v] of pairs) {

        if (!graph.has(u)) {
            graph.set(u, []);
        }

        graph.get(u).push(v);

        degree.set(u, (degree.get(u) || 0) + 1);
        degree.set(v, (degree.get(v) || 0) - 1);
    }

    // Step 2: Find starting node
    let start = pairs[0][0];

    for (let [node, d] of degree) {
        if (d === 1) {
            start = node;
            break;
        }
    }

    // Step 3: Traverse using stack
    let stack = [start];
    let path = [];

    while (stack.length > 0) {

        let node = stack[stack.length - 1];

        if (graph.has(node) && graph.get(node).length > 0) {

            let next = graph.get(node).pop();
            stack.push(next);

        } else {

            path.push(stack.pop());

        }
    }

    // Step 4: Reverse path
    path.reverse();

    // Step 5: Convert nodes into pairs
    let result = [];

    for (let i = 0; i < path.length - 1; i++) {
        result.push([path[i], path[i + 1]]);
    }

    return result;
};
