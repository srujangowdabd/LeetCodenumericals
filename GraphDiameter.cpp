
class Solution {
public:
    pair<int, int> bfs(int start, vector<vector<int>>& adj) {
        int n = adj.size();
        vector<int> dist(n, -1);
        queue<int> q;

        q.push(start);
        dist[start] = 0;

        int farthestNode = start;

        while (!q.empty()) {
            int node = q.front();
            q.pop();

            for (int neighbor : adj[node]) {
                if (dist[neighbor] == -1) {
                    dist[neighbor] = dist[node] + 1;
                    q.push(neighbor);

                    if (dist[neighbor] > dist[farthestNode]) {
                        farthestNode = neighbor;
                    }
                }
            }
        }

        return {farthestNode, dist[farthestNode]};
    }

    int diameter(vector<vector<int>>& adj) {
        int n = adj.size();

        // First BFS: Find the farthest node from node 0
        pair<int, int> first = bfs(0, adj);

        // Second BFS: Find the maximum distance from that node
        pair<int, int> second = bfs(first.first, adj);

        return second.second;
    }
};
