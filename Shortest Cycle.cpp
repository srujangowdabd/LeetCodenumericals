
class Solution {
public:
    int shortCycle(vector<vector<int>>& adj) {
        int V = adj.size();
        int ans = INT_MAX;

        // Start BFS from every vertex
        for (int src = 0; src < V; src++) {

            vector<int> dist(V, -1);
            vector<int> parent(V, -1);

            queue<int> q;

            q.push(src);
            dist[src] = 0;

            while (!q.empty()) {
                int u = q.front();
                q.pop();

                for (int v : adj[u]) {

                    // If vertex is not visited
                    if (dist[v] == -1) {
                        dist[v] = dist[u] + 1;
                        parent[v] = u;
                        q.push(v);
                    }

                    // If visited and not the parent
                    else if (parent[u] != v) {
                        int cycleLength = dist[u] + dist[v] + 1;
                        ans = min(ans, cycleLength);
                    }
                }
            }
        }

        return (ans == INT_MAX) ? -1 : ans;
    }
};
