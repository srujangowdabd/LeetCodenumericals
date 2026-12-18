
class Solution {
public:

    struct Line {
        long long m, b;

        long long get(long long x) {
            return m * x + b;
        }
    };

    // Check whether the middle line is unnecessary
    bool bad(Line a, Line b, Line c) {
        return (__int128)(b.b - a.b) * (b.m - c.m)
             >= (__int128)(c.b - b.b) * (a.m - b.m);
    }

    long long minimumCost(vector<int>& nums,
                          vector<int>& cost, int k) {

        int n = nums.size();

        vector<long long> prefixNum(n + 1, 0);
        vector<long long> prefixCost(n + 1, 0);

        // Step 1: Calculate prefix sums
        for (int i = 1; i <= n; i++) {
            prefixNum[i] = prefixNum[i - 1] + nums[i - 1];
            prefixCost[i] = prefixCost[i - 1] + cost[i - 1];
        }

        const long long INF = LLONG_MAX / 4;

        // Step 2: DP initialization
        vector<long long> prev(n + 1, INF);
        vector<long long> curr(n + 1, INF);

        prev[0] = 0;

        long long ans = INF;

        // Step 3: Try different numbers of subarrays
        for (int j = 1; j <= n; j++) {

            fill(curr.begin(), curr.end(), INF);

            deque<Line> hull;

            for (int i = j; i <= n; i++) {

                int p = i - 1;

                // Step 4: Insert a new line
                if (prev[p] != INF) {

                    Line line = {
                        -prefixCost[p],
                        prev[p]
                    };

                    while (hull.size() >= 2 &&
                           bad(hull[hull.size() - 2],
                               hull.back(), line)) {
                        hull.pop_back();
                    }

                    hull.push_back(line);
                }

                // Step 5: Query the minimum
                long long x = prefixNum[i] + 1LL * k * j;

                while (hull.size() >= 2 &&
                       hull[1].get(x) <= hull[0].get(x)) {
                    hull.pop_front();
                }

                if (!hull.empty()) {

                    curr[i] = x * prefixCost[i]
                            + hull.front().get(x);
                }
            }

            // Step 6: Update answer
            ans = min(ans, curr[n]);

            prev.swap(curr);
        }

        return ans;
    }
};
