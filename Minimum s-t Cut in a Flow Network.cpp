
class Solution {
public:
    vector<vector<int>> minimumCut(vector<vector<int>>& a, int s, int t) {
        int n = a.size();

        vector<vector<int>> residual = a;

        // Edmonds-Karp: Find maximum flow
        while (true) {
            vector<int> parent(n, -1);
            queue<int> q;

            q.push(s);
            parent[s] = s;

            while (!q.empty() && parent[t] == -1) {
                int u = q.front();
                q.pop();

                for (int v = 0; v < n; v++) {
                    if (parent[v] == -1 && residual[u][v] > 0) {
                        parent[v] = u;
                        q.push(v);
                    }
                }
            }

            // No more augmenting path
            if (parent[t] == -1)
                break;

            int flow = INT_MAX;

            // Find minimum capacity in path
            for (int v = t; v != s; v = parent[v]) {
                int u = parent[v];
                flow = min(flow, residual[u][v]);
            }

            // Update residual capacities
            for (int v = t; v != s; v = parent[v]) {
                int u = parent[v];

                residual[u][v] -= flow;
                residual[v][u] += flow;
            }
        }

        // Find vertices reachable from source
        vector<bool> visited(n, false);
        queue<int> q;

        q.push(s);
        visited[s] = true;

        while (!q.empty()) {
            int u = q.front();
            q.pop();

            for (int v = 0; v < n; v++) {
                if (!visited[v] && residual[u][v] > 0) {
                    visited[v] = true;
                    q.push(v);
                }
            }
        }

        // Collect minimum cut edges
        vector<vector<int>> ans;

        for (int u = 0; u < n; u++) {
            for (int v = 0; v < n; v++) {
                if (visited[u] && !visited[v] && a[u][v] > 0) {
                    ans.push_back({u, v});
                }
            }
        }

        return ans;
    }
};
