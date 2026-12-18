
class Solution {
public:
    vector<int> shortestPath(vector<vector<vector<int>>> &adj, int src, int dest) {
        
        int n = adj.size();
        const int INF = 1e9;

        vector<int> dist(n + 1, INF);

        priority_queue<
            pair<int, int>,
            vector<pair<int, int>>,
            greater<pair<int, int>>
        > pq;

        dist[dest] = 0;
        pq.push({0, dest});

        // Step 1: Dijkstra's Algorithm
        while (!pq.empty()) {
            
            auto [d, u] = pq.top();
            pq.pop();

            if (d > dist[u])
                continue;

            for (auto &edge : adj[u - 1]) {
                
                int v = edge[0];
                int w = edge[1];

                if (dist[u] + w < dist[v]) {
                    
                    dist[v] = dist[u] + w;
                    pq.push({dist[v], v});
                }
            }
        }

        // Step 2: Check if destination is reachable
        if (dist[src] == INF)
            return {-1};

        // Step 3: Construct lexicographically smallest path
        vector<int> path;
        int curr = src;

        path.push_back(curr);

        while (curr != dest) {
            
            int nextNode = -1;

            for (auto &edge : adj[curr - 1]) {
                
                int v = edge[0];
                int w = edge[1];

                if (dist[curr] == w + dist[v]) {
                    
                    if (nextNode == -1 || v < nextNode) {
                        nextNode = v;
                    }
                }
            }

            if (nextNode == -1)
                return {-1};

            curr = nextNode;
            path.push_back(curr);
        }

        return path;
    }
};
