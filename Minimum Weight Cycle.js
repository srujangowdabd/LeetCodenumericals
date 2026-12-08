
class Solution {
public:
    int findMinCycle(vector<vector<vector<int>>>& adj) {
        int n = adj.size();
        int ans = INT_MAX;

        for (int u = 0; u < n; u++) {
            for (int i = 0; i < adj[u].size(); i++) {
                int v = adj[u][i][0];
                int w = adj[u][i][1];

                if (u >= v) continue;

                // Find the corresponding reverse edge
                int j = -1;
                for (int k = 0; k < adj[v].size(); k++) {
                    if (adj[v][k][0] == u &&
                        adj[v][k][1] == w) {
                        j = k;
                        break;
                    }
                }

                if (j == -1) continue;

                // Dijkstra after removing this edge
                vector<int> dist(n, INT_MAX);

                priority_queue<
                    pair<int, int>,
                    vector<pair<int, int>>,
                    greater<pair<int, int>>
                > pq;

                dist[u] = 0;
                pq.push({0, u});

                while (!pq.empty()) {
                    auto [d, node] = pq.top();
                    pq.pop();

                    if (d > dist[node]) continue;

                    for (int k = 0; k < adj[node].size(); k++) {
                        int next = adj[node][k][0];
                        int wt = adj[node][k][1];

                        // Skip the selected edge
                        if ((node == u && k == i) ||
                            (node == v && k == j))
                            continue;

                        if (dist[next] > d + wt) {
                            dist[next] = d + wt;
                            pq.push({dist[next], next});
                        }
                    }
                }

                if (dist[v] != INT_MAX) {
                    ans = min(ans, dist[v] + w);
                }
            }
        }

        return ans;
    }
};
