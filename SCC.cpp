
class Solution {
public:
    vector<vector<int>> adj, rev;
    vector<bool> visited;
    vector<int> order, comp;

    void dfs1(int u) {
        visited[u] = true;

        for (int v : adj[u]) {
            if (!visited[v])
                dfs1(v);
        }

        order.push_back(u);
    }

    void dfs2(int u, int id, int &sz) {
        visited[u] = true;
        comp[u] = id;
        sz++;

        for (int v : rev[u]) {
            if (!visited[v])
                dfs2(v, id, sz);
        }
    }

    int reachableRooms(int n, vector<vector<int>>& gates) {
        adj.assign(n + 1, {});
        rev.assign(n + 1, {});

        for (auto &e : gates) {
            int u = e[0];
            int v = e[1];

            adj[u].push_back(v);
            rev[v].push_back(u);
        }

        visited.assign(n + 1, false);
        order.clear();

        // First DFS
        for (int i = 1; i <= n; i++) {
            if (!visited[i])
                dfs1(i);
        }

        // Second DFS: Find SCCs
        visited.assign(n + 1, false);
        comp.assign(n + 1, -1);

        vector<int> sz;
        int id = 0;

        for (int i = n - 1; i >= 0; i--) {
            int u = order[i];

            if (!visited[u]) {
                int count = 0;
                dfs2(u, id, count);
                sz.push_back(count);
                id++;
            }
        }

        // Find sink SCCs
        vector<bool> hasOutgoing(id, false);

        for (auto &e : gates) {
            int u = e[0];
            int v = e[1];

            if (comp[u] != comp[v]) {
                hasOutgoing[comp[u]] = true;
            }
        }

        int sinkCount = 0;
        int answer = 0;

        for (int i = 0; i < id; i++) {
            if (!hasOutgoing[i]) {
                sinkCount++;
                answer = sz[i];
            }
        }

        return sinkCount == 1 ? answer : 0;
    }
};
