class Solution {
  public:
    int nodeLevel(vector<vector<int>>& adj, int x) {
        int V = static_cast<int>(adj.size());
        if (x < 0 || x >= V) return -1;
        if (x == 0) return 0;

        vector<bool> visited(V, false);
        queue<pair<int, int>> q;

        visited[0] = true;
        q.push({0, 0});

        while (!q.empty()) {
            auto [node, level] = q.front();
            q.pop();

            for (int nxt : adj[node]) {
                if (nxt == x) {
                    return level + 1;
                }
                if (!visited[nxt]) {
                    visited[nxt] = true;
                    q.push({nxt, level + 1});
                }
            }
        }

        return -1;
    }
};
