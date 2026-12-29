import java.util.Arrays;

class Solution {
    public int maxProfit(int n, int[][] edges, int[] score) {
        // prereq[v] = bitmask of all nodes u that must come before v
        int[] prereq = new int[n];
        for (int[] e : edges) {
            int u = e[0];
            int v = e[1];
            prereq[v] |= (1 << u);
        }

        int fullMask = 1 << n;
        int[] dp = new int[fullMask];
        Arrays.fill(dp, -1);
        dp[0] = 0;

        for (int mask = 0; mask < fullMask; mask++) {
            if (dp[mask] == -1) continue;

            int pos = Integer.bitCount(mask) + 1;
            for (int v = 0; v < n; v++) {
                if ((mask & (1 << v)) != 0) continue; // already placed
                if ((mask & prereq[v]) != prereq[v]) continue; // prerequisites not met

                int nextMask = mask | (1 << v);
                int candidate = dp[mask] + score[v] * pos;
                if (candidate > dp[nextMask]) {
                    dp[nextMask] = candidate;
                }
            }
        }

        return dp[fullMask - 1];
    }
}
