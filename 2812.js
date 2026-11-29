
/**
 * @param {number[][]} grid
 * @return {number}
 */
var maximumSafenessFactor = function(grid) {
    const n = grid.length;

    const dist = Array.from(
        { length: n },
        () => Array(n).fill(-1)
    );

    const queue = [];
    let head = 0;

    const directions = [
        [0, 1],
        [0, -1],
        [1, 0],
        [-1, 0]
    ];

    // Step 1: Multi-source BFS from all thieves
    for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
            if (grid[r][c] === 1) {
                dist[r][c] = 0;
                queue.push([r, c]);
            }
        }
    }

    while (head < queue.length) {
        const [r, c] = queue[head++];

        for (const [dr, dc] of directions) {
            const nr = r + dr;
            const nc = c + dc;

            if (
                nr >= 0 && nr < n &&
                nc >= 0 && nc < n &&
                dist[nr][nc] === -1
            ) {
                dist[nr][nc] = dist[r][c] + 1;
                queue.push([nr, nc]);
            }
        }
    }

    // Step 2: Check whether a safe path exists
    function canReach(safeness) {
        if (dist[0][0] < safeness) {
            return false;
        }

        const visited = Array.from(
            { length: n },
            () => Array(n).fill(false)
        );

        const q = [[0, 0]];
        let front = 0;

        visited[0][0] = true;

        while (front < q.length) {
            const [r, c] = q[front++];

            if (r === n - 1 && c === n - 1) {
                return true;
            }

            for (const [dr, dc] of directions) {
                const nr = r + dr;
                const nc = c + dc;

                if (
                    nr >= 0 && nr < n &&
                    nc >= 0 && nc < n &&
                    !visited[nr][nc] &&
                    dist[nr][nc] >= safeness
                ) {
                    visited[nr][nc] = true;
                    q.push([nr, nc]);
                }
            }
        }

        return false;
    }

    // Step 3: Binary search for maximum safeness
    let low = 0;
    let high = 2 * (n - 1);
    let answer = 0;

    while (low <= high) {
        const mid = Math.floor((low + high) / 2);

        if (canReach(mid)) {
            answer = mid;
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }

    return answer;
};
