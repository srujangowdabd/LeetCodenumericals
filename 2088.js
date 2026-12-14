var countPyramids = function(grid) {
    let m = grid.length;
    let n = grid[0].length;

    function count(grid) {
        let dp = new Array(n).fill(0);
        let ans = 0;

        for (let r = m - 1; r >= 0; r--) {
            let curr = new Array(n).fill(0);

            for (let c = 0; c < n; c++) {
                if (grid[r][c] === 1) {
                    curr[c] = 1;

                    if (c > 0 && c < n - 1) {
                        curr[c] += Math.min(
                            dp[c - 1],
                            dp[c],
                            dp[c + 1]
                        );
                    }

                    ans += curr[c] - 1;
                }
            }

            dp = curr;
        }

        return ans;
    }

    let downward = count(grid);
    let upward = count(grid.slice().reverse());

    return downward + upward;
};
