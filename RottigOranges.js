
var orangesRotting = function(grid) {
    let m = grid.length;
    let n = grid[0].length;

    let queue = [];
    let fresh = 0;
    let minutes = 0;

    // Find all rotten oranges and count fresh oranges
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (grid[i][j] === 2) {
                queue.push([i, j]);
            } else if (grid[i][j] === 1) {
                fresh++;
            }
        }
    }

    // Four possible directions
    let directions = [
        [0, 1],
        [0, -1],
        [1, 0],
        [-1, 0]
    ];

    let front = 0;

    // BFS traversal
    while (front < queue.length && fresh > 0) {
        let size = queue.length - front;

        for (let k = 0; k < size; k++) {
            let [row, col] = queue[front++];

            for (let [dr, dc] of directions) {
                let nr = row + dr;
                let nc = col + dc;

                if (
                    nr >= 0 && nr < m &&
                    nc >= 0 && nc < n &&
                    grid[nr][nc] === 1
                ) {
                    grid[nr][nc] = 2;
                    fresh--;

                    queue.push([nr, nc]);
                }
            }
        }

        minutes++;
    }

    return fresh === 0 ? minutes : -1;
};
