class Solution {
  public:
    bool isTree(int V, vector<vector<int>> &edges) {
        // 1. A tree with V vertices must have exactly V - 1 edges
        if (edges.size() != V - 1) return false;
        
        // Build adjacency list
        vector<vector<int>> adj(V);
        for (auto &edge : edges) {
            adj[edge[0]].push_back(edge[1]);
            adj[edge[1]].push_back(edge[0]);
        }
        
        // 2. Check if all vertices are connected using BFS
        vector<bool> visited(V, false);
        queue<int> q;
        q.push(0);
        visited[0] = true;
        int count = 0;
        
        while (!q.empty()) {
            int u = q.front();
            q.pop();
            count++;
            
            for (int v : adj[u]) {
                if (!visited[v]) {
                    visited[v] = true;
                    q.push(v);
                }
            }
        }
        
        return count == V;
    }
};
